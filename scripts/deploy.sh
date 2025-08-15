#!/bin/bash

set -e

# Build the project
./scripts/build.sh

# Restart server using PM2
pm2 stop all || true
pm2 start dist/server.js --name enterprise-app

# Output deployment status
pm2 status

echo "Deployment completed successfully."