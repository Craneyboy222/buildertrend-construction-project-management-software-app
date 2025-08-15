#!/bin/bash

set -e

# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Output test results
echo "All tests completed successfully."