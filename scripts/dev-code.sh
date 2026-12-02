#!/usr/bin/env bash
# Prints the most recent 2FA / email-verification codes (dev mode, no SMTP).
# Usage: scripts/dev-code.sh [N]   (N = how many recent codes, default 3)
docker logs notification_service_api 2>&1 | grep "NO DELIVERY" | tail -n "${1:-3}" | python3 -c '
import sys, json
for line in sys.stdin:
    d = json.loads(line)
    print(d["@t"][11:19], "%-30s %-14s %s" % (d["Email"], d["CodeType"], d["Code"]))'
