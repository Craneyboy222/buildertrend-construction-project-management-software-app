#!/bin/bash

set -e

# Clean previous builds
rm -rf dist

# Compile TypeScript to JavaScript
echo "Compiling TypeScript..."
tsc

# Copy static assets
echo "Copying static assets..."
cp -R src/public dist/public

# Output build status
echo "Build completed successfully."