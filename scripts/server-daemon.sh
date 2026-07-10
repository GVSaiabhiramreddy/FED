#!/bin/bash
# ============================================
# BA Hospitality - Permanent Self-Healing Server
# Uses production mode (next start) for stability
# ============================================

PROJECT_DIR="/home/z/my-project"
LOG="/tmp/ba-server.log"
NEXT_PORT=3000

echo "[$(date)] BA Server Daemon Starting (Production Mode)..." > "$LOG"

while true; do
    # Check if Next.js is already running and responding
    RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 5 "http://localhost:${NEXT_PORT}/" 2>/dev/null)
    if [ "$RESPONSE" = "200" ] || [ "$RESPONSE" = "301" ] || [ "$RESPONSE" = "302" ]; then
        sleep 10
        continue
    fi

    # Check if something is on our port but not responding
    if ss -tlnp 2>/dev/null | grep -q ":${NEXT_PORT}"; then
        echo "[$(date)] Port ${NEXT_PORT} occupied but not responding, clearing..." >> "$LOG"
        # Find and kill only node processes on this port
        PORT_PID=$(lsof -ti :${NEXT_PORT} 2>/dev/null | head -1)
        if [ -n "$PORT_PID" ]; then
            kill -9 $PORT_PID 2>/dev/null
        fi
        sleep 2
    fi

    echo "[$(date)] Starting Next.js (production) on port ${NEXT_PORT}..." >> "$LOG"

    cd "$PROJECT_DIR"
    PORT=$NEXT_PORT npx next start --port $NEXT_PORT >> "$LOG" 2>&1 &
    NEXT_PID=$!

    # Wait for it to be ready (up to 30 seconds)
    READY=0
    for i in $(seq 1 30); do
        if ! kill -0 $NEXT_PID 2>/dev/null; then
            echo "[$(date)] Process exited early, waiting before retry..." >> "$LOG"
            break
        fi
        RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 3 "http://localhost:${NEXT_PORT}/" 2>/dev/null)
        if [ "$RESPONSE" = "200" ]; then
            echo "[$(date)] Server ready (PID: $NEXT_PID)" >> "$LOG"
            READY=1
            break
        fi
        sleep 1
    done

    if [ "$READY" = "0" ]; then
        echo "[$(date)] Failed to start, retrying in 5s..." >> "$LOG"
        # Clean up
        kill -9 $NEXT_PID 2>/dev/null
        sleep 5
    fi
done