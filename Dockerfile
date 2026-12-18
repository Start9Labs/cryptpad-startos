# DO NOT add nginx / Caddy / Traefik or any other reverse proxy to this image.
# CryptPad's Node server already serves the correct CSP / COEP / CORP headers
# for the /checkup/ self-test (cryptpad-server http.worker setHeaders);
# an in-container proxy duplicates them and breaks browser security checks.
# StartOS terminates TLS at the platform layer — there is nothing for an
# in-container proxy to do.
#
# CryptPad's HTTP server on port 3000 accepts the /cryptpad_websocket upgrade
# itself and relays it to its internal front nodes (cryptpad-server
# http.worker: httpServer.on("upgrade", wsProxyUpgrade)). Those internal
# ports, set in the generated infra.js, must NEVER be bound externally.

# Overlay a newer Node from the same major and distro release.
ARG NODE_OVERLAY_VERSION=26.15.1
FROM node:${NODE_OVERLAY_VERSION}-trixie-slim@sha256:733cc443cf6497f7bbaa3e522c0367f36a806b53713eae68cbc28bfbc5e8849b AS node

FROM cryptpad/cryptpad:version-2026.10.2@sha256:b6755f9337ffbf84636ab76031362896547ade43cab5c56023132b592d9486e7

# Bake the office editors (Document / Sheet / Presentation, Euro-Office based) into the image
# at build time so users don't pay a 10–15 minute first-start download.
#
# install-office.sh writes to TWO paths:
#   - /cryptpad/www/common/onlyoffice/dist/   ← per-version assets, image rootfs
#   - /cryptpad/onlyoffice-conf/              ← state, MUST be a volume mount
#
# Only `dist/` is baked here. `onlyoffice-conf/` is mounted from the StartOS
# main volume at runtime (see startos/main.ts mountVolume); the install
# script idempotently re-checks state on subsequent runs against the
# onlyoffice.properties file in conf/.
#
# Flags (install-office.sh):
#   --accept-license     — bypass the interactive license review
#   --trust-repository   — git safe.directory for the cloned onlyoffice-builds
#                          repo (the build runs as root which mismatches the
#                          UID gitconfig would otherwise want)
#
# Build-time network deps: github.com (clones cryptpad/onlyoffice-builds
# and the editor / x2t release archives), plus raw.githubusercontent.com for
# the (license-header) curl. Documented in
# README "Building from Source".
USER root
COPY --from=node /usr/local/bin/node /usr/local/bin/node
ARG NODE_OVERLAY_VERSION
ENV NODE_VERSION=$NODE_OVERLAY_VERSION
RUN [ "$(node --version)" = "v$NODE_VERSION" ]
RUN ./install-office.sh --accept-license --trust-repository

# Restore the unprivileged runtime user (UID/GID 4001) the upstream
# Dockerfile sets via `USER cryptpad`. CryptPad MUST run as 4001 — that's
# what the volume's data files are owned by (see startos/main.ts ensureDir
# + chown).
USER cryptpad
