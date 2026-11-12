#!/bin/bash
# Run on a fresh Ubuntu EC2 instance (as ubuntu user) from the folder that will hold all repos.
set -e
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker "$USER"

ORG=https://github.com/bandaru-technologies
mkdir -p pepperzo pepperzo-resturant pepperzo-driver pepperzo-admin
clone() { [ -d "$2" ] || git clone -b dev "$ORG/$1.git" "$2"; }
clone pepperzo-api pepperzo/pepperzo-api
clone pepperzo-web pepperzo/pepperzo-web
clone pepperzo-resturant-api pepperzo-resturant/pepperzo-resturant-api
clone pepperzo-resturant-web pepperzo-resturant/pepperzo-resturant-web
clone pepperzo-driver-api pepperzo-driver/pepperzo-driver-api
clone pepperzo-driver-web pepperzo-driver/pepperzo-driver-web
clone pepperzo-admin-api pepperzo-admin/pepperzo-admin-api
clone pepperzo-admin-web pepperzo-admin/pepperzo-admin-web
echo "Done. Log out and back in (docker group), copy pepperzo-deploy here, create .env, then: docker compose up -d --build"
