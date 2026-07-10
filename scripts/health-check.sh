#!/bin/bash
# Health check: uses actual HTTP request, not just port check
# Called by cron or manually. Restarts if proxy returns non-200.

LOG="/tmp/server-health.log"

# Test via proxy (this is what the user's preview URL hits)
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 http://127.0.0.1:3000/ 2>/dev/null || echo "000")

if [ "$HTTP_CODE" != "200" ]; then
  echo "[$(date '+%H:%M:%S')] UNHEALTHY (http=$HTTP_CODE). Full restart..." >> "$LOG"
  
  # Kill everything on both ports
  fuser -k 3000/tcp 2>/dev/null
  fuser -k 3001/tcp 2>/dev/null
  sleep 2
  
  cd /home/z/my-project
  
  # Start Next.js on 3001
  nohup npx next start -H 0.0.0.0 -p 3001 </dev/null &>/tmp/next-3001.log &
  sleep 6
  
  # Start proxy on 3000
  nohup node /home/z/my-project/scripts/proxy-only.js </dev/null &>/tmp/proxy-3000.log &
  sleep 2
  
  # Verify with actual HTTP
  FINAL=$(curl -s -o /dev/null -w "%{http_code}" --max-time 15 http://127.0.0.1:3000/ 2>/dev/null || echo "000")
  echo "[$(date '+%H:%M:%S')] After restart: http=$FINAL" >> "$LOG"
else
  # Only log every 5 minutes to avoid spam
  MINUTE=$(date '+%M')
  if [ "$((MINUTE % 5))" -eq 0 ]; then
    echo "[$(date '+%H:%M:%S')] HEALTHY (http=200)" >> "$LOG"
  fi
fi