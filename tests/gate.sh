#!/usr/bin/env bash
# Decides whether the tests of the shared workflows passed.
#   RESULTS  the `needs` context of test.yml, as JSON: {"codeql": {"result": "success"}, ...}
#   EVENT    the event that started the run: pull_request or workflow_dispatch
# A result is success, failure, cancelled or skipped. Ends with 0 only when v1 may move.
set -euo pipefail

jq -r 'to_entries[] | "\(.value.result)\t\(.key)"' <<<"$RESULTS"

# Everything has to succeed. Only the review of dependencies may be skipped, and
# only without a pull request, which it needs. A run with no results is no pass.
if jq -e --arg event "$EVENT" '
  length > 0 and all(to_entries[];
    .value.result == "success"
    or (.key == "dependency-review" and .value.result == "skipped" and $event != "pull_request"))
' <<<"$RESULTS" >/dev/null; then
  echo "All passed."
else
  echo "::error::Not every shared workflow passed, so v1 may not move."
  exit 1
fi
