#!/bin/bash
while true; do
    if ! pgrep -f "next-server" > /dev/null 2>&1; then
        cd /home/z/my-project
        npx next start -p 3000 -H 0.0.0.0 > /tmp/next-server.log 2>&1 &
        echo "$(date): Started Next.js server" >> /tmp/daemon.log
    fi
    sleep 10
done
