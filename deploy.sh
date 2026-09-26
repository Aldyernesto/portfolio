#!/bin/bash
# Tarik versi terbaru dari GitHub, build ulang, restart service.
set -e
cd /opt/portfolio
git pull --ff-only
bun install
NODE_OPTIONS=--max-old-space-size=1536 bun run build
systemctl restart portfolio
sleep 3
systemctl --no-pager --lines=0 status portfolio | head -3
