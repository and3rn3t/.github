#!/usr/bin/env bash
# Decides whether the tests of the shared workflows passed.
#   RESULTS  the `needs` context of test.yml, as JSON: {"codeql": {"result": "success"}, ...}
#   EVENT    the event that started the run: pull_request or workflow_dispatch
# A result is success, failure, cancelled or skipped. Ends with 0 only when v1 may move.
set -euo pipefail

jq -r 'to_entries[] | "\(.value.result)\t\(.key)"' <<<"$RESULTS"

# TODO(human): decide which results may pass
echo "The gate is not written yet." >&2
exit 1
