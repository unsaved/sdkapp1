#!/usr/bin/env bash
# appInitialSetup.bash - One-time workstation setup for this ServiceNow SDK app repository.
#
# Usage: ./appInitialSetup.bash [INSTANCE_URL [ALIAS]]
#   INSTANCE_URL  e.g. https://dev12345.service-now.com
#                 Prompted for if omitted. A blank answer skips credential setup.
#   ALIAS         Credential alias used by now-sdk --auth (default: pdi)
#
# Steps: tool checks -> Node.js version check -> npm ci/install -> now-sdk auth
#        -> now-sdk dependencies -> local smoke-test build (nothing is sent to the instance)

set +u
set -o pipefail
shopt -s xpg_echo

PROGNAME=$(basename "$0")
MIN_NODE_VERSION='20.18.0'  # Raise to match the @servicenow/sdk version pinned in package.json
DEFAULT_ALIAS='pdi'
SDK='node_modules/.bin/now-sdk'

Abort() { echo "$PROGNAME: ERROR: $*" >&2; exit 1; }
Warn() { echo "$PROGNAME: WARNING: $*" >&2; }
Info() { echo "\n=== $* ==="; }

for bin in node npm git; do
    type -t $bin >/dev/null || Abort "$PROGNAME requires '$bin' in your search path"
done

cd "$(dirname "$0")" || Abort 'Failed to cd to the script directory'
[ -f package.json ] && [ -f now.config.json ] ||
    Abort 'Script must be in the app repo root (next to package.json and now.config.json)'

Info 'Checking Node.js version'
node -e '
const toNumbers = version => version.split(".").map(Number);
const [actual, minimum] = [process.versions.node, process.argv[1]].map(toNumbers);
const difference = actual.map((part, index) => part - minimum[index]).find(d => d !== 0) ?? 0;
process.exit(difference < 0 ? 1 : 0);
' "$MIN_NODE_VERSION" || Abort "Node.js $(node -v) is older than required v$MIN_NODE_VERSION"
echo "Node.js $(node -v), npm $(npm -v)"

Info 'Installing npm dependencies'
installCommand='install'
[ -f package-lock.json ] && installCommand='ci'
npm "$installCommand" || Abort "npm $installCommand failed"
[ -x "$SDK" ] || Abort "$SDK not found; is @servicenow/sdk in package.json devDependencies?"
"$SDK" --version || Abort 'now-sdk failed to run'

Info 'Configuring instance credentials'
instanceUrl=$1
aliasName=${2:-$DEFAULT_ALIAS}
[ -z "$instanceUrl" ] && read -r -p 'Instance URL (blank to skip): ' instanceUrl

# 'auth --list' prints each alias alone on a line as "[alias]", or "*[alias]" for the default
# (format verified in @servicenow/sdk-cli 3.0.0 through 4.15.0). FORCE_COLOR=0 suppresses ANSI.
AliasExists() {
    FORCE_COLOR=0 "$SDK" auth --list 2>/dev/null |
        grep -qxF -e "[$aliasName]" -e "*[$aliasName]"
}

ConfigureAuth() {
    [ -z "$instanceUrl" ] && { Warn 'No instance URL; skipping auth and dependencies'; return 1; }
    AliasExists &&
        echo "Alias '$aliasName' already exists; not re-adding" ||
        "$SDK" auth --add "$instanceUrl" --type basic --alias "$aliasName" ||
        { Warn 'now-sdk auth --add failed'; return 1; }
    "$SDK" auth --use "$aliasName" || { Warn 'now-sdk auth --use failed'; return 1; }
}

ConfigureAuth && {
    Info 'Downloading script type definitions'
    "$SDK" dependencies || Warn 'now-sdk dependencies failed (non-fatal)'
}

Info 'Smoke-test build (local only)'
"$SDK" build || Abort 'now-sdk build failed'

[ "$installCommand" = 'ci' ] || Warn "package-lock.json was just created. Commit it once:
    git add package-lock.json && git commit -m 'Add package-lock.json' && git push"

Info 'Setup complete'
