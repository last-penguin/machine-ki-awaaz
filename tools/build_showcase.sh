#!/bin/bash
# Builds the online showcase (landing page + demo video) into ./showcase, for Vercel.
# The laptop app in web/dist is not touched.
set -e
cd "$(dirname "$0")/.."
export PATH="/opt/homebrew/bin:$PATH"
(cd web && VITE_SHOWCASE=1 npx vite build --outDir ../showcase --emptyOutDir)
.venv/bin/python -c "import json, web_server; json.dump(web_server.results(), open('showcase/results.json', 'w'))"
cp Demo_Video_with_voice.mp4 showcase/demo.mp4
cp tools/showcase_poster.jpg showcase/poster.jpg
cat > showcase/vercel.json <<'JSON'
{ "headers": [{ "source": "/(.*)", "headers": [{ "key": "X-Content-Type-Options", "value": "nosniff" }] }] }
JSON
printf '.env*\n.vercel\n' > showcase/.vercelignore
echo "Showcase ready in ./showcase"
if [ "$1" = "deploy" ]; then              # tools/build_showcase.sh deploy  -> puts it online (needs: vercel login)
  cd showcase && vercel link --yes --project machine-ki-awaaz >/dev/null && vercel deploy --prod --yes
  rm -f .env.local
fi
