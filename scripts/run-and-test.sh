#!/bin/bash
fuser -k 3000/tcp 2>/dev/null
fuser -k 3001/tcp 2>/dev/null
sleep 1

npx next start -H 0.0.0.0 -p 3001 &>/tmp/next-3001.log &
NEXT_PID=$!
sleep 5

node /home/z/my-project/scripts/proxy-only.cjs &>/tmp/proxy-3000.log &
PROXY_PID=$!
sleep 2

echo "SERVER_READY"
echo "NEXT_PID=$NEXT_PID"
echo "PROXY_PID=$PROXY_PID"

# Keep alive by waiting
wait $NEXT_PID $PROXY_PID 2>/dev/null
