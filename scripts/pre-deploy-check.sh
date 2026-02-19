#!/bin/bash
# ForgeTools Pre-Deploy Check
# Run before every commit/push. Catches issues before they hit production.

set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

pass() { echo -e "${GREEN}✓${NC} $1"; }
fail() { echo -e "${RED}✗${NC} $1"; exit 1; }
warn() { echo -e "${YELLOW}⚠${NC} $1"; }

echo "Running pre-deploy checks..."
echo "─────────────────────────────"

# 1. TypeScript
echo "Checking TypeScript..."
npx tsc --noEmit 2>&1 && pass "TypeScript OK" || fail "TypeScript errors found"

# 2. Prisma
echo "Checking Prisma schema..."
npx prisma validate 2>&1 && pass "Prisma schema OK" || fail "Prisma schema invalid"

# 3. Required env vars
echo "Checking environment variables..."
REQUIRED_VARS=(
  "DATABASE_URL"
  "NEXTAUTH_SECRET"
  "NEXTAUTH_URL"
)
for var in "${REQUIRED_VARS[@]}"; do
  if [ -z "${!var}" ]; then
    fail "Missing required env var: $var"
  fi
done
pass "Environment variables OK"

# 4. Build
echo "Running production build..."
npm run build 2>&1 && pass "Build OK" || fail "Build failed"

echo "─────────────────────────────"
echo -e "${GREEN}All checks passed. Safe to deploy.${NC}"
