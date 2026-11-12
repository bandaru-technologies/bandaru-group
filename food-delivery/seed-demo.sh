#!/usr/bin/env bash
# Loads demo restaurants, menus and drivers into the Docker Postgres. Logins are by OTP (see seed-demo.sql).
set -euo pipefail
cd "$(dirname "$0")"
docker compose exec -T postgres psql -U pepperzo < seed-demo.sql
