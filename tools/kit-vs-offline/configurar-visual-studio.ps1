<#
.SYNOPSIS
    Kit SIN INTERNET: deja Visual Studio 2022 formateando XAML y C# al guardar (.NET MAUI).

.DESCRIPTION
    Todo lo necesario esta en esta carpeta (copiala a un USB):
      XamlStyler2022.vsix          -> extension XAML Styler (formatea .xaml al guardar)
      Settings.XamlStyler          -> estilo de XAML
      .editorconfig                -> reglas de formato de C# y XAML
      configurar-visual-studio.ps1 -> este script
      INSTALAR.bat                 -> doble clic para ejecutarlo

    Que hace:
      1. Instala XAML Styler desde el .vsix local.
      2. Copia .editorconfig y Settings.XamlStyler a la carpeta del usuario (%USERPROFILE%),
         asi se aplican a cualquier proyecto que crees dentro (Documentos, source\repos, Escritorio...).
      3. Activa la limpieza de codigo al guardar (Perfil 1: formatear + quitar/ordenar usings).
      4. Configura XAML Styler: formatear al guardar y usar el Settings.XamlStyler global.

    Requisito: Visual Studio 2022 instalado y abierto AL MENOS UNA VEZ (bienvenida completada) y cerrado.
#>
[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$kit = $PSScriptRoot

function Write-Paso([string]$texto) { Write-Host "==> $texto" -ForegroundColor Cyan }
function Write-Ok([string]$texto) { Write-Host "    OK: $texto" -ForegroundColor Green }

# --- 0. Comprobaciones -------------------------------------------------------
foreach ($f in 'XamlStyler2022.vsix', 'Settings.XamlStyler', '.editorconfig') {
    if (-not (Test-Path (Join-Path $kit $f))) { throw "Falta $f en la carpeta del kit ($kit)." }
}

$vswhere = "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe"
if (-not (Test-Path $vswhere)) { throw 'No se encuentra Visual Studio (falta vswhere.exe).' }

$instanceId = & $vswhere -latest -version '[17.8,18.0)' -property instanceId
$installPath = & $vswhere -latest -version '[17.8,18.0)' -property installationPath
$devenv = & $vswhere -latest -version '[17.8,18.0)' -property productPath
if (-not $instanceId) { throw 'No se encuentra Visual Studio 2022 (17.8 o superior).' }

if (Get-Process devenv -ErrorAction SilentlyContinue) {
    throw 'Cierra Visual Studio antes de ejecutar este script.'
}

$vsData = Join-Path $env:LOCALAPPDATA "Microsoft\VisualStudio\17.0_$instanceId"
if (-not (Test-Path (Join-Path $vsData 'privateregistry.bin'))) {
    throw 'Abre Visual Studio una vez (completa la bienvenida), cierralo y vuelve a ejecutar el script.'
}
Write-Ok "Visual Studio encontrado en $installPath"

# --- 1. XAML Styler (desde el .vsix local) -----------------------------------
Write-Paso 'Extension XAML Styler'
$carpetasExt = @((Join-Path $installPath 'Common7\IDE\Extensions'), (Join-Path $vsData 'Extensions'))
$styler = $carpetasExt | Where-Object { Test-Path $_ } |
    ForEach-Object { Get-ChildItem $_ -Recurse -Filter extension.vsixmanifest -ErrorAction SilentlyContinue } |
    Where-Object { Select-String -Path $_.FullName -Pattern 'XAML Styler' -SimpleMatch -Quiet }

if ($styler) {
    Write-Ok 'Ya estaba instalada'
}
else {
    $vsixInstaller = Join-Path $installPath 'Common7\IDE\VSIXInstaller.exe'
    $vsix = Join-Path $kit 'XamlStyler2022.vsix'
    $p = Start-Process $vsixInstaller -ArgumentList "/quiet /instanceIds:$instanceId `"$vsix`"" -Wait -PassThru
    if ($p.ExitCode -ne 0) { throw "VSIXInstaller ha fallado (codigo $($p.ExitCode))." }
    Write-Ok 'Instalada'
}

# --- 2. Archivos de formato en la carpeta del usuario ------------------------
Write-Paso "Reglas de formato en $env:USERPROFILE"
foreach ($f in '.editorconfig', 'Settings.XamlStyler') {
    $origen = Join-Path $kit $f
    $destino = Join-Path $env:USERPROFILE $f
    if ((Test-Path $destino) -and ((Get-FileHash $destino).Hash -ne (Get-FileHash $origen).Hash)) {
        Copy-Item $destino "$destino.bak" -Force
        Write-Host "    (habia un $f distinto; copia de seguridad en $f.bak)"
    }
    Copy-Item $origen $destino -Force
    Write-Ok $f
}

# --- 3. Limpieza de codigo al guardar: configuracion unificada (17.14+) ------
Write-Paso 'Limpieza de codigo al guardar (Perfil 1)'
$settingsJson = Join-Path $vsData 'settings.json'
$clave = 'textEditor.codeCleanup.profile'
if (Test-Path $settingsJson) {
    $obj = Get-Content $settingsJson -Raw | ConvertFrom-Json
    if ($obj.PSObject.Properties[$clave]) { $obj.$clave = 'profile1' }
    else { $obj | Add-Member -NotePropertyName $clave -NotePropertyValue 'profile1' }
    $json = $obj | ConvertTo-Json -Depth 20
}
else {
    $json = "{`r`n  `"$clave`": `"profile1`"`r`n}"
}
[IO.File]::WriteAllText($settingsJson, $json + "`r`n")
Write-Ok "settings.json -> $clave = profile1"

# --- 4. Ajustes de VS (limpieza al guardar + XAML Styler) via .vssettings ----
Write-Paso 'Importando ajustes en Visual Studio (se abrira y se cerrara solo)'
$configXaml = [Security.SecurityElement]::Escape((Join-Path $env:USERPROFILE 'Settings.XamlStyler'))
$vssettings = Join-Path $env:TEMP 'kit-vs-offline.vssettings'
@"
<UserSettings>
  <ApplicationIdentity version="17.0"/>
  <ToolsOptions>
    <ToolsOptionsCategory name="Environment" RegisteredName="Environment"/>
  </ToolsOptions>
  <Category name="Text Editor_Code Cleanup" Category="{D15E80D1-F395-4D76-9C1B-5C0923248E4F}" Package="{e269b994-ef71-4ce0-8bcd-581c217372e8}" RegisteredName="Text Editor_Code Cleanup" PackageName="Microsoft.VisualStudio.Editor.Implementation.EditorPackage">
    <PropertyValue name="EnableCodeCleanupOnSaveOption">true</PropertyValue>
  </Category>
  <Category name="XAML Styler_XAML Styler Settings" Category="{4c2d115f-260b-37ff-8d69-57fa3daa9632}" Package="{a224be3c-88d1-4a57-9804-181dbef68021}" RegisteredName="XAML Styler_XAML Styler Settings" PackageName="StylerPackage">
    <PropertyValue name="FormatOnSave">True</PropertyValue>
    <PropertyValue name="ConfigPath">$configXaml</PropertyValue>
  </Category>
</UserSettings>
"@ | Set-Content -Path $vssettings -Encoding UTF8

Start-Process $devenv -ArgumentList "/Command `"Tools.ImportandExportSettings /import:$vssettings`""

$limite = (Get-Date).AddMinutes(4)
do {
    Start-Sleep -Seconds 5
    $vs = Get-Process devenv -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 }
} until ($vs -or (Get-Date) -gt $limite)
Start-Sleep -Seconds 30   # margen para que cargue la extension y termine la importacion
Get-Process devenv -ErrorAction SilentlyContinue | ForEach-Object { $null = $_.CloseMainWindow() }

$limite = (Get-Date).AddMinutes(1)
while ((Get-Process devenv -ErrorAction SilentlyContinue) -and (Get-Date) -lt $limite) { Start-Sleep -Seconds 2 }

# --- 5. Verificacion ---------------------------------------------------------
$actual = Join-Path $vsData 'Settings\CurrentSettings.vssettings'
if (Get-Process devenv -ErrorAction SilentlyContinue) {
    Write-Warning 'Visual Studio sigue abierto: cierralo tu para que guarde la configuracion.'
}
elseif (Test-Path $actual) {
    $txt = Get-Content $actual -Raw
    if ($txt -match 'EnableCodeCleanupOnSaveOption">true') { Write-Ok 'Limpieza al guardar activada' }
    else { Write-Warning 'No se ha podido confirmar la limpieza al guardar.' }
    if ($txt -match 'name="ConfigPath">[^<]*Settings\.XamlStyler') { Write-Ok 'XAML Styler usa el Settings.XamlStyler global' }
    else { Write-Warning 'No se ha podido confirmar la configuracion de XAML Styler (vuelve a ejecutar el script).' }
}

Write-Host ''
Write-Host 'Listo. Comprobacion: abre un .cs o .xaml, desordena la indentacion y pulsa Ctrl+S.' -ForegroundColor Green
