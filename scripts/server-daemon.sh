#!/bin/bash
# Ultra-resilient server daemon for BA Hospitality preview
# Next.js on :3001, Proxy on :3000
# Self-heals every 3s, logs to /tmp/daemon.log

cd /home/z/my-project
echo "[$(date '+%Y-%m-%d %H:%M:%S')] DAEMON STARTED" >> /tmp/daemon.log

NEXT_PID=""
PROXY_PID=""
RESTART_COUNT=0

start_next() {
  # Kill any zombie on 3001
  fuser -k 3001/tcp 2>/dev/null
  sleep 1
  npx next start -H 0.0.0.0 -p 3001 </dev/null &>/tmp/next-3001.log &
  NEXT_PID=$!
  echo "[$(date '+%H:%M:%S')] Next.js started (pid=$NEXT_PID)" >> /tmp/daemon.log
}

start_proxy() {
  # Kill any zombie on 3000
  fuser -k 3000/tcp 2>/dev/null
  sleep 1
  node /home/z/my-project/scripts/proxy-only.js </dev/null &>/tmp/proxy-3000.log &
  PROXY_PID=$!
  echo "[$(date '+%H:%M:%S')] Proxy started (pid=$PROXY_PID)" >> /tmp/daemon.log
}

# Initial start
start_next
sleep 5
start_proxy
sleep 2
echo "[$(date '+%H:%M:%S')] Both services up. Entering heal loop." >> /tmp/daemon.log

# Self-heal loop
while true; do
  sleep 3
  
  NEXT_ALIVE=0
  PROXY_ALIVE=0
  
  # Check proxy by trying to connect
  if curl -s -o /dev/null -w "%{http_code}" --max-time 5 --connect-timeout 2 http://127.0.0.1:3000/ 2>/dev/null | rg -q "200"; then
    PROXY_ALIVE=1
  fi
  
  # If proxy is down, restart both (proxy depends on next)
  if [ "$PROXY_ALIVE" -eq 0 ]; then
    RESTART_COUNT=$((RESTART_COUNT + 1))
    echo "[$(date '+%H:%M:%S')] RESTART #$RESTART_COUNT - Proxy down, restarting both..." >> /tmp/daemon.log
    start_next
    sleep 5
    start_proxy
    sleep 2
    # Verify
    if curl -s -o /dev/null -w "%{http_code}" --max-time 10 http://127.0.0.1:3000/ 2>/dev/null | rg -q "200"; then
      echo "[$(date '+%H:%M:%S')] Restart successful" >> /tmp/daemon.log
    else
      echo "[$(date '+%H:%M:%S')] Restart failed, will retry in 3s" >> /tmp/daemon.log
    fi
  fi
done