#!/bin/bash
# Start Next.js on port 3001 + simple proxy on port 3000
# Next.js can't accept connections on port 3000 in this environment,
# so we proxy :3000 -> :3001

cd /home/z/my-project

# Cleanup
kill $(lsof -t -i:3000) 2>/dev/null
kill $(lsof -t -i:3001) 2>/dev/null
sleep 1

# Start Next.js production server on 3001
npx next start -H 0.0.0.0 -p 3001 &>/tmp/next-3001.log &
NEXTPID=$!

# Start proxy on 3000
node /home/z/my-project/scripts/proxy-only.js &>/tmp/proxy-3000.log &
PROXYPID=$!

echo "Started Next.js (pid=$NEXTPID) on :3001, Proxy (pid=$PROXYPID) on :3000"

# Monitor and restart if either dies
while true; do
  sleep 5
  
  # Check proxy
  if ! kill -0 $PROXYPID 2>/dev/null; then
    echo "[$(date)] Proxy died, restarting..."
    node /home/z/my-project/scripts/proxy-only.js &>/tmp/proxy-3000.log &
    PROXYPID=$!
  fi
  
  # Check Next.js
  if ! kill -0 $NEXTPID 2>/dev/null; then
    echo "[$(date)] Next.js died, restarting..."
    npx next start -H 0.0.0.0 -p 3001 &>/tmp/next-3001.log &
    NEXTPID=$!
  fi
done