#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PID_FILE="$SCRIPT_DIR/.zscripts/dev.pid"

if [ ! -f "$PID_FILE" ]; then
	echo "No dev server PID file found"
	exit 1
fi

PID=$(cat "$PID_FILE")

if kill -0 "$PID" 2>/dev/null; then
	echo "Stopping dev server (PID: $PID)..."
	kill "$PID"
	echo "Dev server stopped"
else
	echo "No dev server running (PID: $PID not found)"
fi

rm "$PID_FILE"
