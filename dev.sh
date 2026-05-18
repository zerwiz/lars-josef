#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PID_FILE="$SCRIPT_DIR/.zscripts/dev.pid"

cd "$SCRIPT_DIR"

if [ -f "$PID_FILE" ]; then
	PID=$(cat "$PID_FILE")
	if kill -0 "$PID" 2>/dev/null; then
		echo "Dev server already running (PID: $PID)"
		exit 1
	fi
	rm "$PID_FILE"
fi

echo "Starting dev server..."
bun run dev &
DEV_PID=$!
echo "$DEV_PID" > "$PID_FILE"
echo "Dev server started (PID: $DEV_PID)"
echo "Waiting for server to be ready..."

for i in $(seq 1 30); do
	if curl -s --connect-timeout 1 --max-time 2 http://localhost:3000 >/dev/null 2>&1; then
		echo "Server is ready!"
		xdg-open http://localhost:3000 2>/dev/null || open http://localhost:3000 2>/dev/null || true
		exit 0
	fi
	sleep 1
done

echo "Server started but not yet responding — open http://localhost:3000 manually"
