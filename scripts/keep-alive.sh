#!/bin/bash
cd /home/z/my-project
while true; do
    npx next start -p 3000 -H 0.0.0.0 </dev/null &>>/tmp/nextstart.log &
    CHILD=$!
    echo "$(date) Started Next.js PID $CHILD" >>/tmp/keepalive.log
    wait $CHILD
    echo "$(date) Next.js died, restarting in 2s..." >>/tmp/keepalive.log
    sleep 2
done
