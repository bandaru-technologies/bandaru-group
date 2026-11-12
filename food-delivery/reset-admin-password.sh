#!/bin/bash
# Run on the server: resets admin@pepperzo.com to the password Admin@123.
set -e
cd ~/pepperzo-group/pepperzo-deploy
H='$2a$10$KdZXIVXU3Js3F59r2ds92.hpTNxY7ARqsdfb352gqP6PayvX6aB2m'
docker compose exec -T postgres psql -U pepperzo -d pepperzo_admin -c "update admin_users set password_hash='$H', token_version=token_version+1 where email='bandarutechnologies@gmail.com'"
