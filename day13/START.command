#!/bin/bash
set -e
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "Node.js and npm are required. Install the LTS version from https://nodejs.org/"
  read -r -p "Press Enter to close..."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Installing project dependencies..."
  npm install
fi

echo ""
echo "Starting Northstar Product Catalogue..."
echo "Keep this Terminal window open while using the website."
echo "Press Control+C to stop the server."
open "http://localhost:5173" 2>/dev/null || true
npm run dev
