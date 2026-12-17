#!/bin/sh
# Notion Custom Blocks Bootcamp · tool version check (macOS / Linux).
# Read-only: prints versions only. Installs nothing, changes nothing, sends nothing.
# Thresholds match the Daylight example's package.json "engines" field.

NODE_MIN="22.18.0"
NPM_MIN="10.9.3"

# Returns 0 if $1 >= $2 (dotted numeric versions).
version_ge() {
  a=$(printf '%s' "$1" | sed 's/^v//')
  b=$(printf '%s' "$2" | sed 's/^v//')
  first=$(printf '%s\n%s\n' "$a" "$b" | sort -t. -k1,1n -k2,2n -k3,3n | head -n1)
  [ "$first" = "$b" ]
}

check() {
  label="$1"; cmd="$2"; min="$3"
  if command -v "$cmd" >/dev/null 2>&1; then
    v=$("$cmd" --version 2>/dev/null | head -n1 | grep -Eo '[0-9]+\.[0-9]+\.[0-9]+' | head -n1)
    if [ -z "$v" ]; then
      echo "$label: unknown (installed, version not readable)"
    elif [ -z "$min" ]; then
      echo "$label: $v (ok)"
    elif version_ge "$v" "$min"; then
      echo "$label: $v (ok)"
    else
      echo "$label: $v (below $min)"
    fi
  else
    echo "$label: missing"
  fi
}

check "Node" node "$NODE_MIN"
check "npm" npm "$NPM_MIN"
check "ntn CLI" ntn ""
check "Git" git ""
