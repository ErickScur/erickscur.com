#!/bin/sh
# Monta em dist/ só o que é o site. A Railway roda isto a cada push e publica a pasta.
# Arquivo novo na raiz (um ícone, uma página)? Acrescente na lista.
set -eu
cd "$(dirname "$0")/.."
rm -rf dist
mkdir dist
cp index.html links.html 404.html robots.txt sitemap.xml site.webmanifest \
  favicon.svg favicon-32.png apple-touch-icon.png icon-192.png icon-512.png dist/
cp -R projetos assets dist/
