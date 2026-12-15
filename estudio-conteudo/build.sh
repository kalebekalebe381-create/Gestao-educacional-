#!/bin/sh
# Monta a pasta public: arquivos novos daqui + os que já estavam no ar (banco de ideias e estilos).
set -e
mkdir -p public
cp index.html app.js estilos3.css ideias-natal.js ideias-cronograma.js ideias-stories.js ideias-mais.js public/
BASE=https://estudio-conteudo-inova.vercel.app
for f in ideias.js ideias-extra.js ideias-extra2.js styles.css estilos2.css manifest.webmanifest; do
  curl -fsSL "$BASE/$f" -o "public/$f"
  test -s "public/$f"
done
ls -la public
