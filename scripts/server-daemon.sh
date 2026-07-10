#!/bin/bash
DIR="/home/z/my-project"
NEXT_CMD="npx next start -p 3001"
PROXY_CMD="node $DIR/scripts/proxy-only.cjs"
LOG_DIR="/tmp"

keep_alive() {
    local name="$1"
    local cmd="$2"
    local log="$3"
    while true; do
        cd "$DIR" && $cmd &> "$log" &
        local pid=$!
        echo "[$(date)] $name started (PID: $pid)" >> "$LOG_DIR/daemon.log"
        wait $pid
        echo "[$(date)] $name died, restarting in 2s..." >> "$LOG_DIR/daemon.log"
        sleep 2
    done
}

echo "[$(date)] Daemon starting..." > "$LOG_DIR/daemon.log"
keep_alive "Next.js" "$NEXT_CMD" "$LOG_DIR/nextstart.log" &
keep_alive "Proxy" "$PROXY_CMD" "$LOG_DIR/proxy.log" &

# Monitor both
while true; do
    sleep 5
    if ! ss -tlnp 2>/dev/null | grep -q ':3001 '; then
        echo "[$(date)] Port 3001 not listening!" >> "$LOG_DIR/daemon.log"
    fi
    if ! ss -tlnp 2>/dev/null | grep -q ':3000 '; then
        echo "[$(date)] Port 3000 not listening!" >> "$LOG_DIR/daemon.log"
    fi
done
