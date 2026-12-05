#!/bin/sh
# verify.sh — the repository's own verification for eth-tomorrow-price-call.
# Runs main.ts into a temp file and checks the gate: /output/entry.txt must
# be UTF-8 text of 1 to 600 characters, not only white space.
set -eu
cd "$(dirname "$0")"
OUT="$(mktemp -d)/entry.txt"
node main.ts "$OUT"
python3 - "$OUT" <<'PY'
import sys
path = sys.argv[1]
text = open(path, encoding="utf-8").read()
n = len(text)
assert 1 <= n <= 600, f"entry length {n} outside 1-600"
assert text.strip(), "entry is only white space"
for required in ("$1,420", "Thesis:", "Wrong if:", "$1,243"):
    assert required in text, f"entry missing required element: {required}"
print(f"PASS: entry.txt is {n} chars (1-600), non-blank, all required elements present")
print(text)
PY
