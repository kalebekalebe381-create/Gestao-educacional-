#!/bin/sh
# Monta a pasta public: arquivos novos daqui + os que já estavam no ar (banco de ideias e estilos).
set -e
mkdir -p public
cp index.html app.js styles.css estilos3.css estilos4.css ideias-mulher.js ideias-virais.js ideias-urgencia.js ideias-roteiros.js ideias-natal.js ideias-cronograma.js ideias-stories.js ideias-mais.js public/
BASE=https://estudio-conteudo-inova.vercel.app
for f in ideias.js ideias-extra.js ideias-extra2.js estilos2.css manifest.webmanifest; do
  curl -fsSL "$BASE/$f" -o "public/$f"
  test -s "public/$f"
done
ls -la public
