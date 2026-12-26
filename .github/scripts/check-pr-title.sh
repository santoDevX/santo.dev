#!/usr/bin/env bash
# Valida o título do PR no formato Conventional Commits e explica o erro encontrado.
set -u

title="$1"
types="feat fix docs style refactor perf test build ci chore revert"
example="fix(seo): add canonical url"

fail() {
  echo "::error title=Invalid PR title::$1"
  echo "Title: '$title'"
  echo "Expected: type(scope): description (scope is optional). Example: '$example'"
  echo "Allowed types: $types"
  echo "Fix: edit the PR title, the check runs again automatically."
  exit 1
}

[[ "$title" != *—* ]] || fail "Title contains an em dash. Use a comma, colon or parentheses instead."

[[ "$title" == "${title%[[:space:]]}" ]] || fail "Title ends with a space. Remove the trailing whitespace."

case "$title" in
  *:*) ;;
  *) fail "Missing ':' after the type. Start the title with a type, e.g. 'fix: ...'." ;;
esac

header="${title%%:*}"
description="${title#*:}"

type="${header%%[(!]*}"
rest="${header#"$type"}"

if [[ " $types " != *" $type "* ]]; then
  lower="${type,,}"
  if [[ " $types " == *" $lower "* ]]; then
    fail "Type must be lowercase: use '$lower' instead of '$type'."
  fi
  fail "Unknown type '$type'."
fi

rest="${rest%!}"
if [[ -n "$rest" ]]; then
  [[ "$rest" != "()" ]] || fail "Scope is empty. Remove '()' or write a scope, e.g. 'fix(seo): ...'."
  [[ "$rest" =~ ^\(.+\)$ ]] || fail "Malformed scope '$rest'. Use parentheses right after the type, e.g. 'fix(seo): ...'."
  [[ "$rest" =~ ^\([A-Za-z0-9._-]+\)$ ]] || fail "Scope '$rest' has invalid characters. Use letters, numbers, '.', '_' or '-'."
fi

[[ "$description" == " "* ]] || fail "Missing space after ':'. Write 'type: description'."
[[ "$description" != "  "* ]] || fail "More than one space after ':'. Use a single space."
[[ -n "${description# }" ]] || fail "Description is empty. Describe the change after 'type: '."

echo "PR title is valid: '$title'"
