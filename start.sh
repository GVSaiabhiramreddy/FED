#!/bin/bash
# BA Hospitality - Start Script
# Usage: bash start.sh
cd "$(dirname "$0")"
echo "Starting BA Hospitality..."
npx next start -p 3000 -H 0.0.0.0
