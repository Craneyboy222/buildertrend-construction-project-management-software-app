#!/bin/bash

set -e

# Seed the database
npx sequelize-cli db:seed:all

# Output seeding status
echo "Database seeding completed successfully."