#!/bin/bash

set -e

# Update and install necessary packages
sudo apt-get update -y
sudo apt-get install -y nodejs npm postgresql-client

# Install global npm packages
echo "Installing global npm packages..."
npm install -g typescript pm2

# Set up environment variables
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Environment file created from example."
else
  echo ".env file already exists."
fi

# Install local dependencies
echo "Installing local npm dependencies..."
npm install

# Build the project
echo "Building the project..."
./scripts/build.sh

# Finish setup
echo "Setup completed successfully."