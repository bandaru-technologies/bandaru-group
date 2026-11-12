# Pepperzo deployment (AWS, Docker Compose)

Stage 1: everything on one EC2 instance behind Caddy (automatic HTTPS).

## Hostnames (DNS A records -> the Elastic IP)
| Host | Service |
|---|---|
| DOMAIN (apex) | customer web (www/app redirect here) |
| partner.DOMAIN | restaurant web |
| rider.DOMAIN | driver web |
| admin.DOMAIN | admin web |
| api / restaurant-api / driver-api / admin-api . DOMAIN | the four APIs |

## Steps
1. EC2: Ubuntu 24.04, t3.large (2 vCPU / 8 GB), 40 GB gp3. Allocate and attach an Elastic IP.
2. Security group: inbound 22 (your IP only), 80 and 443 (anywhere). Nothing else; Postgres and Kafka stay internal.
3. In Route 53 (or your DNS), create the A records above.
4. SSH in, `scp -r pepperzo-deploy ubuntu@IP:~/` and run `bash pepperzo-deploy/bootstrap.sh` from `~`.
5. `cd pepperzo-deploy && cp .env.example .env`, then edit `.env` (strong secrets, real DOMAIN, live Razorpay keys, Gmail app password).
6. `docker compose up -d --build` (first build takes a few minutes). Check `docker compose ps` and `docker compose logs -f customer-api`.
7. Update: `git pull` in each repo, then `docker compose up -d --build <service>`.

## Mobile apps
Set the API base URLs to `https://api.DOMAIN`, `https://restaurant-api.DOMAIN`, etc. in each app's config, then build with EAS (`eas build`) and submit to the App Store and Play Store.

## Before real customers
- Rotate any secret that was ever shared in chat or committed.
- Back up Postgres daily (`pg_dump` to S3, or EBS snapshots).
- Move to RDS and MSK when traffic grows (change `DB_URL` and `KAFKA_BOOTSTRAP_SERVERS`).
- Restaurant documents and photos are stored by the API; mount or move to S3 before scaling beyond one server.
