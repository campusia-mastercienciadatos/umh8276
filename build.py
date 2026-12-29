#!/usr/bin/env python3
"""Monta index.html (un solo fichero) a partir de app.json, src/ y forja/.   Uso: python3 build.py"""
import json, pathlib, re, html
R = pathlib.Path(__file__).resolve().parent
A = json.loads((R/'app.json').read_text(encoding='utf-8')); lee = lambda *p: (R.joinpath(*p)).read_text(encoding='utf-8')
MOD = ['00-utils', '10-persist', '20-providers', '30-verify', '60-nav', '65-i18n', '70-report']
SRC = ['i18n_comun', 'textos_base', 'curriculum', 'labs', 'nucleo_base', 'nucleo', 'retos_base', 'retos', 'motor', 'sims', 'motor_fin']
slug = 'umh' + A['codigo']; e = html.escape
F = {k: A[k] for k in ('codigo', 'asignatura', 'eyebrow', 'h1', 'lede', 'title', 'que', 'modelo', 'tutor', 'guia')}
js = f"const APP={json.dumps(slug)};const APP_NAME=APP;const LOGO_ICON={json.dumps(A.get('icono', 'bulb'))};const LANGS_ON=[\"es\",\"en\",\"pt\"];\nconst FICHA={json.dumps(F, ensure_ascii=False)};\n"
js += ''.join(lee('forja', 'js', m + '.js') + '\n' for m in MOD) + ''.join(lee('src', m + '.js') + '\n' for m in SRC)
assert '</script' not in js
css = lee('forja', 'forja-base.css') + lee('src', 'app.css')
ic = lee('forja', 'icons.svg'); ic = ic[:ic.rfind('</svg>')] + lee('src', 'icons-extra.svg') + '</svg>'
C = ['#A1222B', '#1F5673', '#6A4C93', '#7A5200', '#0E7C66']
def tarjeta(i, a):
    ini = ''.join(x[0] for x in (a['nombre'].split()[0], a['apellidos'].split()[0])).upper()
    orc = f'<a class="fa-orcid" href="https://orcid.org/{a["orcid"]}" target="_blank" rel="noopener">ORCID {a["orcid"]}</a>' if a.get('orcid') else ''
    return f'<div class="fa-autor"><span class="fa-av" style="--c:{C[i % 5]}">{ini}</span><div><b>{e(a["nombre"])} {e(a["apellidos"])}</b><small>{e(a["afiliacion"])}</small>{orc}</div></div>'
nombres = [a['nombre'] + ' ' + a['apellidos'] for a in A['autores']]
body = lee('src', 'body.html')
for k, v in {'codigo': A['codigo'], 'eyebrow': A['eyebrow']['es'], 'h1': A['h1']['es'], 'lede': A['lede']['es'], 'autores': ''.join(tarjeta(i, a) for i, a in enumerate(A['autores'])), 'autores_txt': ' · '.join(nombres)}.items(): body = body.replace('{{' + k + '}}', v)
assert '{{' not in body
csp = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src data: blob:; connect-src https://api.openai.com https://generativelanguage.googleapis.com https://api.anthropic.com; base-uri 'none'; form-action 'none'"
out = f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#1B1D2A">
<meta http-equiv="Content-Security-Policy" content="{csp}">
<meta name="author" content="{e('; '.join(nombres))}">
<meta name="description" content="{e(A['desc']['es'])}">
<title>{e(A['title']['es'])}</title>{lee('forja', 'head-links.html')}
<style>{css}</style></head>
<body>
{ic}
{body}
<script>{js}</script>
</body></html>'''
(R/'index.html').write_text(out, encoding='utf-8'); (R/'all.js').write_text(js, encoding='utf-8')
print(f'{slug}: index.html {len(out.encode()):,} bytes')
