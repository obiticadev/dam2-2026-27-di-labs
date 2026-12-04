"""Subtítulos .vtt de YouTube -> texto compacto con marcas [mm:ss] cada ~20 s.
Uso: python3 -I vtt2txt.py <carpeta_salida> <archivo.vtt>...
Los subtítulos automáticos repiten líneas: se guarda la primera aparición de cada una."""
import sys, re, pathlib
for f in sys.argv[2:]:
    p = pathlib.Path(f); seen = set(); out = []; t = None; buf = []; last = -99
    for line in p.read_text(encoding='utf-8').splitlines():
        m = re.match(r'(\d+):(\d+):(\d+)\.\d+ -->', line)
        if m: t = int(m[1])*3600 + int(m[2])*60 + int(m[3]); continue
        s = re.sub(r'<[^>]+>', '', line).strip()
        if not s or t is None or s in seen or line.startswith(('WEBVTT', 'Kind:', 'Language:')): continue
        seen.add(s)
        if t - last >= 20:
            if buf: out.append(' '.join(buf))
            buf = [f'[{t//60:02d}:{t%60:02d}]']; last = t
        buf.append(s)
    if buf: out.append(' '.join(buf))
    (pathlib.Path(sys.argv[1]) / (p.name.split('.')[0] + '.txt')).write_text('\n'.join(out), encoding='utf-8')
