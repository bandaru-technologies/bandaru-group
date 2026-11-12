#!/bin/bash
# Run on the server: sets password "test" for seeded test1..50 / rest1..50 / driver1..50 accounts.
set -e
cd ~/pepperzo-group/pepperzo-deploy
H='$2a$10$jnzXdQ1wJgp5BIoP3NGiQuOvVAoSlDSrQpeiRzsHCQXfiLIb.H74e'
fix() {
  docker compose exec -T postgres psql -U pepperzo -d "$1" -c "update app_users set password_hash='$H' where email ~ '^$2[0-9]+@t.com\$'"
}
fix pepperzo test
fix pepperzo_resturant rest
fix pepperzo_driver driver
