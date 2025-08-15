#!/bin/bash

set -e

# Apply database migrations
npx sequelize-cli db:migrate

# Output migration status
echo "Database migrations applied successfully."