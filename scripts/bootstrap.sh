#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FABRIC_VERSION="${1:-2.5}"

echo "Fabric supply chain bootstrap starter"
echo "Project root: ${PROJECT_ROOT}"
echo "Target Fabric version: ${FABRIC_VERSION}"
echo
cat <<'EOF'
Required manual steps:
1. Install Docker Desktop.
2. Download Fabric binaries and samples.
3. Generate crypto material with Fabric CA or cryptogen.
4. Start the network with docker compose.
5. Deploy the chaincode and create a wallet identity.
EOF
