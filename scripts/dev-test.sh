#!/usr/bin/env bash
# ----------------------------------------------------------------------------
# BestEco — Test Server (localhost) manager
# ----------------------------------------------------------------------------
# Usage:
#   ./scripts/dev-test.sh start    # launch dev server on http://localhost:3000
#   ./scripts/dev-test.sh stop     # kill anything bound to :3000
#   ./scripts/dev-test.sh restart  # stop then start
#   ./scripts/dev-test.sh status   # show whether :3000 is listening
#   ./scripts/dev-test.sh logs     # tail /tmp/besteco-dev.log
# ----------------------------------------------------------------------------
# RULES — set in AGENTS.md:
#   1. Every code change MUST be verified on localhost (this test server)
#      BEFORE pushing to production (origin/main → Vercel).
#   2. Only after the user says "迭代到正式服" / "deploy to production"
#      may the agent run `git push origin main`.
# ----------------------------------------------------------------------------
set -euo pipefail

PORT="${PORT:-3000}"
LOG_FILE="${LOG_FILE:-/tmp/besteco-dev.log}"
PID_FILE="${PID_FILE:-/tmp/besteco-dev.pid}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"

cmd="${1:-start}"

is_listening() {
  lsof -i ":${PORT}" -sTCP:LISTEN >/dev/null 2>&1
}

case "$cmd" in
  start)
    if is_listening; then
      echo "✓ Test server already running on http://localhost:${PORT}"
      exit 0
    fi
    cd "$HERE"
    nohup npm run dev > "$LOG_FILE" 2>&1 &
    echo $! > "$PID_FILE"
    sleep 4
    if is_listening; then
      echo "✓ Test server started — http://localhost:${PORT}"
      echo "  logs: tail -f $LOG_FILE"
      echo "  stop: ./scripts/dev-test.sh stop"
    else
      echo "✗ Server failed to start. Last log lines:"
      tail -20 "$LOG_FILE" || true
      exit 1
    fi
    ;;

  stop)
    if [[ -f "$PID_FILE" ]]; then
      PID="$(cat "$PID_FILE")"
      kill "$PID" 2>/dev/null || true
      rm -f "$PID_FILE"
    fi
    # Belt-and-braces: kill anything else still bound to PORT
    if is_listening; then
      lsof -ti ":${PORT}" -sTCP:LISTEN | xargs kill -9 2>/dev/null || true
    fi
    pkill -f "vite" 2>/dev/null || true
    sleep 1
    if is_listening; then
      echo "✗ Port ${PORT} still busy."
      lsof -i ":${PORT}" -sTCP:LISTEN
      exit 1
    fi
    echo "✓ Test server stopped."
    ;;

  restart)
    "$0" stop || true
    "$0" start
    ;;

  status)
    if is_listening; then
      echo "✓ Test server is running on http://localhost:${PORT}"
      lsof -i ":${PORT}" -sTCP:LISTEN
    else
      echo "✗ Test server is NOT running. Use: ./scripts/dev-test.sh start"
      exit 1
    fi
    ;;

  logs)
    tail -f "$LOG_FILE"
    ;;

  *)
    echo "Usage: $0 {start|stop|restart|status|logs}"
    exit 1
    ;;
esac
