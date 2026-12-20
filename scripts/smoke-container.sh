#!/usr/bin/env bash
set -euo pipefail

image=${1:?Usage: bash scripts/smoke-container.sh IMAGE}
container=$(docker run --detach --publish 127.0.0.1::8080 --env PORT=8080 "$image")
html=$(mktemp)
cleanup() {
  status=$?
  if [[ $status -ne 0 ]]; then
    docker logs "$container" >&2
  fi
  docker rm --force "$container" >/dev/null
  rm -f "$html"
}
trap cleanup EXIT

port=$(docker port "$container" 8080/tcp)
curl --fail --silent --show-error --retry 20 --retry-all-errors --retry-delay 1 --retry-max-time 25 --max-time 5 \
  "http://$port/" --output "$html"
grep -qi '<title>Tabulax' "$html"
curl --fail --silent --show-error --max-time 5 "http://$port/logo/icon.svg" --output /dev/null
curl --fail --silent --show-error --max-time 5 "http://$port/icon.svg" --output /dev/null
