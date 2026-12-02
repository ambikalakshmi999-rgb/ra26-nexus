# RA26 Nexus

RIZ × ALK26’s inventory groups devices by location, shows their upstream device when recorded, and keeps troubleshooting notes alongside ownership. Connectivity observations are grouped by endpoint alias so the latest result and older checks can be read together.

![Location inventory and approved endpoint observations with sample data](docs/workflow.png)

## Local diagnostics

With Node 24+, copy `.env.example` to `.env` and configure `CHECK_TARGETS` as an alias-to-URL JSON map for infrastructure you administer. Set a temporary 12+ character `APP_PASSWORD`, provision the account with `node --env-file-if-exists=.env server.mjs user workspace-admin admin`, and unset the password. Start with `npm start` and visit http://127.0.0.1:3000.

Register a device and fill Connected via with its known upstream device. Choose Check approved endpoint and enter a configured alias to get an HTTP response and latency observation. The inventory is maintained manually. It does not discover networks, run port scans or infer physical links. The local HTTP regression suite runs with `npm test`.
