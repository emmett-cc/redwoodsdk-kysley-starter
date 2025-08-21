#!/bin/bash

set -e

PROJECT_NAME=$(basename "$PWD")
VERSION=$(node -p "require('./package.json').version")

ZIP_NAME="../${PROJECT_NAME} - ${VERSION} - bump.zip"

echo "Creating zip: $ZIP_NAME"
zip -r "$ZIP_NAME" . -x "node_modules/*" ".git/*" ".wrangler/*"

echo "✅ Zip created: $ZIP_NAME"

open ..