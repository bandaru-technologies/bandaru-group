#!/bin/bash
set -e
for db in pepperzo_resturant pepperzo_driver pepperzo_admin; do
  psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -c "CREATE DATABASE $db"
done
