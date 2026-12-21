#!/usr/bin/env python3
"""
Gera as imagens de prévia (assets/img/og/*.png, 1200×630) com o Chrome instalado.
Mudou o cargo ou a frase de um projeto? Edite abaixo e rode:

  python3 scripts/gerar-og.py            → todas
  python3 scripts/gerar-og.py home links → só essas
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
CARGO = "Tech Lead"

# slug: (fundo, título, texto, cor do título, rótulo, nome em linhas, frase)
CASOS = {
    "nerso": ("#FF5A36", "#121110", "#121110", "engenharia + conteúdo", "Nerso", "Um assistente com IA que lembra com nível de confiança e pede permissão antes de escrever."),
    "programador-2027": ("#5FE08D", "#0D1218", "#0D1218", "conteúdo + engenharia · programador2027.com.br", "Programador<br>2027", "O mapa gratuito para virar programador, com fonte e data em cada página."),
    "kaisen": ("#FF5A36", "#121110", "#121110", "engenharia", "Kaisen", "Um time de agentes de IA que trabalha com o meu notebook fechado."),
    "reels-pipeline": ("#FFC21A", "#121110", "#121110", "conteúdo + engenharia", "Reels<br>Pipeline", "O roteiro vira o vídeo editado. Edição virou montagem."),
    "maquina-1porcento": ("#FFC21A", "#121110", "#121110", "conteúdo + engenharia", "A máquina<br>do 1%", "Do Reel à nota fiscal sem ninguém abrir planilha."),
    "consultores": ("#0A0908", "#DDBE6E", "#F2EEE6", "software house · juntos360.com.br", "Juntos360", "Gestão financeira e CRM para consultores, operados por IA. Toda escrita confirmada."),
    "candidatus": ("#114E5C", "#FFFFFF", "#C4EEF2", "software house · app.candidatus.com.br", "Candidatus", "Copiloto de carreira: vagas certas, materiais por vaga e treino de entrevista com IA."),
}

BASE = f"""<!DOCTYPE html><meta charset="utf-8"><base href="{ROOT.as_uri()}/">
<style>
@font-face {{ font-family: Archivo; src: url(assets/fonts/archivo-var-5.3.0.woff2); font-weight: 300 850; font-stretch: 75% 125%; }}
@font-face {{ font-family: Mono; src: url(assets/fonts/martian-mono-var-5.3.0.woff2); font-weight: 300 600; font-stretch: 75% 100%; }}
* {{ box-sizing: border-box; margin: 0; }}
body {{ width: 1200px; height: 630px; overflow: hidden; position: relative; font-family: Archivo; -webkit-font-smoothing: antialiased; }}
.m {{ font-family: Mono; font-stretch: 87.5%; }}
h1 {{ font-weight: 820; font-stretch: 125%; letter-spacing: -.05em; line-height: .86; }}
</style>"""


def caso(slug):
    fundo, titulo, texto, rotulo, nome, frase = CASOS[slug]
    return BASE + f"""<body style="background:{fundo};color:{texto};padding:58px 64px 56px;display:flex;flex-direction:column">
<div class="m" style="display:flex;justify-content:space-between;font-size:20px;opacity:.85"><b style="font-weight:500">estudo de caso · {rotulo}</b><span>erickscur.com.br</span></div>
<h1 style="margin-top:auto;font-size:{128 if '<br>' in nome else 140}px;color:{titulo};margin-left:-6px;line-height:{1 if slug == 'programador-2027' else .86}">{nome}</h1>
<p style="margin-top:34px;font-weight:620;font-stretch:112%;font-size:31px;line-height:1.17;letter-spacing:-.015em;max-width:20.5em;text-wrap:balance">{frase}</p>
<div style="margin-top:36px;display:flex;gap:16px;align-items:center;font-size:20px;line-height:1.3">
<span style="width:64px;height:64px;border-radius:50%;background:#FF5A36;box-shadow:0 0 0 2px {texto};overflow:hidden"><img src="assets/img/erick-scur-recorte.webp" style="width:100%;height:100%;object-fit:cover;object-position:50% 4%;transform:scale(1.5);transform-origin:50% 12%"></span>
<span><b style="font-weight:700">Erick Scur</b><br>{CARGO} · 1% Programador</span></div></body>"""


def pessoa(endereco, frase, rodape):
    camada = "position:absolute;left:770px;top:124px;width:520px;height:640px;border-radius:32px"
    return BASE + f"""<body style="background:#F3EFE7;color:#121110">
<i style="{camada};background:#3552EC;transform:translate(30px,-10px) rotate(5deg)"></i><i style="{camada};background:#FFC21A;transform:translate(14px,-4px) rotate(2.6deg)"></i><i style="{camada};background:#FF5A36"></i>
<img src="assets/img/erick-scur-recorte.webp" style="position:absolute;left:868px;top:66px;width:372px">
<div style="position:absolute;left:64px;top:56px;bottom:64px;width:690px;display:flex;flex-direction:column">
<p class="m" style="font-size:20px;color:#45423A;display:flex;align-items:center;gap:13px"><i style="width:36px;height:3px;background:#FF5A36"></i>{endereco}</p>
<h1 style="font-size:150px;margin:28px 0 0 -8px">Erick<br>Scur<span style="color:#FF5A36">.</span></h1>
<p style="margin-top:38px;font-weight:660;font-stretch:115%;font-size:38px;line-height:1.05;letter-spacing:-.025em;max-width:11em">{frase}</p>
<p class="m" style="margin-top:auto;font-size:19px;color:#625E53">{rodape}</p></div></body>"""


PAGINAS = {s: (lambda s=s: caso(s)) for s in CASOS}
PAGINAS["home"] = lambda: pessoa("erickscur.com.br", "Eu construo sistemas. E ensino a construir.", f"{CARGO} · 1% Programador · Acordi &amp; Scur")
PAGINAS["links"] = lambda: pessoa("erickscur.com.br/links", "Guias, e-book, media kit e contato.", f"{CARGO} · 1% Programador")


def gerar(slug):
    with tempfile.TemporaryDirectory() as d:
        html, png = Path(d, "p.html"), Path(d, "p.png")
        html.write_text(PAGINAS[slug](), encoding="utf-8")
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", f"--user-data-dir={d}/perfil",
                        "--window-size=1200,630", "--virtual-time-budget=2000", f"--screenshot={png}", html.as_uri()],
                       check=True, capture_output=True, timeout=50)
        shutil.copy(png, ROOT / "assets" / "img" / "og" / f"{slug}.png")
    return slug


if __name__ == "__main__":
    alvos = sys.argv[1:] or list(PAGINAS)
    if erro := set(alvos) - set(PAGINAS):
        raise SystemExit(f"não conheço: {', '.join(sorted(erro))}. Opções: {', '.join(PAGINAS)}")
    with ThreadPoolExecutor(4) as ex:
        for s in ex.map(gerar, alvos):
            print("gerada:", s)
