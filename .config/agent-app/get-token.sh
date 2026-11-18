#!/usr/bin/env bash
# Reference:
# https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-json-web-token-jwt-for-a-github-app#example-using-bash-to-generate-a-jwt
# https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app#generating-an-installation-access-token

set -euo pipefail

cd "$(dirname "$(readlink -f "$0")")"

caller_env=$(export -p)
[[ -f ./.env ]] && source ./.env
eval "$caller_env"

: "${GITHUB_APP_CLIENT_ID:?set GITHUB_APP_CLIENT_ID (Client ID from the General page of the app)}"
: "${GITHUB_APP_INSTALLATION_ID:?set GITHUB_APP_INSTALLATION_ID (from github.com/settings/installations/<id>)}"
: "${GITHUB_APP_KEY_PATH:=./key.pem}"
# GITHUB_APP_REPO="<user>/<repo>"
: "${GITHUB_APP_REPO:=}"

b64enc() { openssl base64 | tr -d '=' | tr '/+' '_-' | tr -d '\n'; }

now=$(date +%s)
iat=$((now - 60)) # Issues 60 seconds in the past
exp=$((now + 540))
pem=$(cat "$GITHUB_APP_KEY_PATH")

header_json='{
    "typ":"JWT",
    "alg":"RS256"
}'
# Header encode
header=$(echo -n "${header_json}" | b64enc)

payload_json="{
    \"iat\":${iat},
    \"exp\":${exp},
    \"iss\":\"$GITHUB_APP_CLIENT_ID\"
}"
# Payload encode
payload=$(echo -n "${payload_json}" | b64enc)

# Signature
header_payload="${header}"."${payload}"
signature=$(
	openssl dgst -sha256 -sign <(echo -n "$pem") \
		<(echo -n "${header_payload}") | b64enc
)

# Create JWT
jwt="$header_payload.$signature"

body=()
if [[ -n "${GITHUB_APP_REPO:-}" ]]; then
	request_body=$(jq -n --arg repo "$GITHUB_APP_REPO" '{
		repositories: [$repo]
	}')
	body=(-d "$request_body")
fi

response=$(
	curl -sS -X POST \
		--url "https://api.github.com/app/installations/$GITHUB_APP_INSTALLATION_ID/access_tokens" \
		-H "Accept: application/vnd.github+json" \
		-H "Authorization: Bearer $jwt" \
		-H "X-GitHub-Api-Version: 2026-03-10" \
		"${body[@]}"
)

token=$(jq -r '.token // empty' <<<"$response")
if [[ -z "$token" ]]; then
	echo "failed to get token: $response" >&2
	exit 1
fi
echo "$token"
