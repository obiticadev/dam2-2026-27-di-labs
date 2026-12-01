#!/usr/bin/env python3
"""Auditoría estática sin dependencias. No compila XAML ni ejecuta MAUI."""

from __future__ import annotations

import glob
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote
import xml.etree.ElementTree as ET

RAIZ = Path(__file__).resolve().parents[1]
X = "{http://schemas.microsoft.com/winfx/2009/xaml}"
EVENTOS = {"Clicked", "SelectionChanged", "TextChanged", "ValueChanged", "SelectedIndexChanged", "Tapped"}


def incluidos(proyecto: Path) -> dict[str, set[Path]]:
    """Resuelve únicamente los imports/includes locales usados por este material.

    No pretende ser un evaluador MSBuild general. Las rutas Include relativas se
    evalúan desde el proyecto; MSBuildThisFileDirectory desde el archivo importado.
    """
    resultado = {"Compile": set(), "MauiXaml": set(), "ApplicationDefinition": set()}
    for extension, clase in (("*.cs", "Compile"), ("*.xaml", "MauiXaml")):
        resultado[clase].update(p.resolve() for p in proyecto.parent.rglob(extension)
                                if not {"obj", "bin"}.intersection(p.parts))

    def visitar(archivo: Path) -> None:
        for elemento in ET.parse(archivo).getroot():
            if elemento.tag == "Import":
                destino = (archivo.parent / elemento.attrib["Project"]).resolve()
                if not destino.is_file():
                    raise ValueError(f"Import inexistente: {destino}")
                visitar(destino)
            if elemento.tag != "ItemGroup":
                continue
            for item in elemento:
                if item.tag not in resultado or "Include" not in item.attrib:
                    continue
                patron = item.attrib["Include"].replace("$(MSBuildThisFileDirectory)", str(archivo.parent) + "/")
                ruta = str(proyecto.parent / patron)
                coincidencias = glob.glob(ruta)
                if not coincidencias:
                    raise ValueError(f"Include sin destino: {archivo}: {patron}")
                resultado[item.tag].update(Path(p).resolve() for p in coincidencias)

    visitar(proyecto)
    return resultado


def slug(titulo: str) -> str:
    return re.sub(r"[^\w\- ]", "", titulo.lower()).replace(" ", "-")


def verificar() -> int:
    errores: list[str] = []
    xmls = [p for p in RAIZ.rglob("*") if p.suffix in {".xaml", ".csproj", ".props", ".manifest"}]
    for archivo in xmls:
        try:
            ET.parse(archivo)
        except ET.ParseError as ex:
            errores.append(f"XML inválido {archivo.relative_to(RAIZ)}: {ex}")

    proyectos = sorted(RAIZ.glob("*/*/*.csproj"))
    # Este glob cubre las cuatro apps; la consola es un proyecto aparte.
    if len(proyectos) != 4:
        errores.append(f"Se esperaban cuatro apps, encontradas {len(proyectos)}")
    for proyecto in proyectos:
        try:
            archivos = incluidos(proyecto)
            fuentes = {p: p.read_text(encoding="utf-8") for p in archivos["Compile"]}
            clases: dict[str, list[str]] = {}
            for ruta, texto in fuentes.items():
                espacio = re.search(r"namespace\s+([\w.]+)\s*;", texto)
                if not espacio:
                    continue
                for nombre in re.findall(r"(?:partial\s+)?class\s+(\w+)", texto):
                    clases.setdefault(espacio[1] + "." + nombre, []).append(texto)
                if proyecto.parent.name == "inicio" and "solucion" in ruta.parts:
                    errores.append(f"El proyecto inicial incluye una solución: {ruta}")
                if proyecto.parent.name == "solucion" and "TODO" in texto:
                    errores.append(f"Solución con TODO: {ruta}")
            claves: set[str] = set()
            vistas = archivos["MauiXaml"] | archivos["ApplicationDefinition"]
            for vista in vistas:
                raiz = ET.parse(vista).getroot()
                claves.update(e.attrib[X + "Key"] for e in raiz.iter() if X + "Key" in e.attrib)
            for vista in vistas:
                raiz = ET.parse(vista).getroot()
                clase = raiz.attrib.get(X + "Class", raiz.attrib.get("{http://schemas.microsoft.com/winfx/2006/xaml}Class", ""))
                codigo = "\n".join(clases.get(clase, []))
                if not codigo:
                    errores.append(f"Sin clase parcial para {vista.relative_to(RAIZ)}: {clase}")
                nombres = [e.attrib[X + "Name"] for e in raiz.iter() if X + "Name" in e.attrib]
                if len(nombres) != len(set(nombres)):
                    errores.append(f"x:Name duplicado en {vista}")
                for nodo in raiz.iter():
                    for atributo, valor in nodo.attrib.items():
                        if atributo in EVENTOS and not re.search(r"\b" + re.escape(valor) + r"\s*\(", codigo):
                            errores.append(f"Evento sin método: {vista.name}: {atributo}={valor}")
                        for clave in re.findall(r"\{StaticResource\s+([^}]+)\}", valor):
                            if clave not in claves:
                                errores.append(f"Recurso inexistente en {vista.name}: {clave}")
            print(f"OK · {proyecto.relative_to(RAIZ)}: {len(fuentes)} fuentes, {len(vistas)} vistas/entrada")
        except (ValueError, OSError, ET.ParseError) as ex:
            errores.append(str(ex))

    enlaces = 0
    for archivo in RAIZ.rglob("*.md"):
        texto = archivo.read_text(encoding="utf-8")
        if texto.count("```") % 2:
            errores.append(f"Valla de código sin cerrar: {archivo}")
        for enlace in re.findall(r"\[[^\]]*\]\(([^)]+)\)", texto):
            if "://" in enlace or enlace.startswith("mailto:"):
                continue
            ruta, _, ancla = unquote(enlace).partition("#")
            destino = (archivo.parent / ruta).resolve() if ruta else archivo
            enlaces += 1
            if not destino.exists():
                errores.append(f"Enlace roto {archivo.relative_to(RAIZ)} → {enlace}")
            elif ancla and destino.suffix == ".md":
                encabezados = re.findall(r"^#+\s+(.+)$", destino.read_text(encoding="utf-8"), re.M)
                if ancla not in {slug(t) for t in encabezados}:
                    errores.append(f"Ancla inexistente {archivo.relative_to(RAIZ)} → {enlace}")
    for solucion in RAIZ.glob("*.sln"):
        for referencia in re.findall(r'"([^"\n]+\.csproj)"', solucion.read_text(encoding="utf-8")):
            if not (solucion.parent / referencia.replace("\\", "/")).is_file():
                errores.append(f"Proyecto inexistente en {solucion.name}: {referencia}")
    for archivo in RAIZ.rglob("*.json"):
        try:
            json.loads(archivo.read_text(encoding="utf-8"))
        except json.JSONDecodeError as ex:
            errores.append(f"JSON inválido {archivo}: {ex}")
    print(f"Revisados {len(xmls)} archivos XML y {enlaces} enlaces locales.")
    if errores:
        print("\n".join("ERROR · " + error for error in errores), file=sys.stderr)
        return 1
    print("Estructura coherente. Esto NO equivale a compilar ni probar MAUI en Windows.")
    return 0


if __name__ == "__main__":
    raise SystemExit(verificar())
