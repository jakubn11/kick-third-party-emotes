#!/usr/bin/env bash
#
# Cuts a release locally, the way AGENTS.md describes it ("Before Every Commit"):
#
#   1. refuses unless the working tree is clean and `## [Unreleased]` has entries
#   2. turns `## [Unreleased]` into an empty `## [Unreleased]` above `## [x.y.z] - <date>`
#   3. sets the new version everywhere it is stored:
#      - `// @version` and the `VERSION` constant in kick-third-party-emotes.user.js
#   4. runs the release gate: test/run.sh
#   5. commits those files as `Release x.y.z` and creates the annotated tag `vx.y.z`
#
# It never pushes and never publishes: it ends by printing the commands that do.
# If anything fails before the commit, every file it changed is put back.

set -euo pipefail

cd "$(dirname "$0")"

fail() {
  echo "bump-version: $*" >&2
  exit 1
}

# Replaces in place with a Perl substitution that must match at least once.
# The new version is $ENV{NEW} inside the expression, a new build number $ENV{NEW_BUILD}.
edit() {
  local file=$1 expr=$2
  NEW="$NEW_VERSION" NEW_BUILD="${NEW_BUILD:-}" perl -0pi -e "\$n += ($expr); END { exit(\$n ? 0 : 3) }" "$file" \
    || fail "could not set the version in $file"
}

preflight() { :; }
on_abort() { :; }

SCRIPT=kick-third-party-emotes.user.js
EXAMPLE_VERSION=2.22.0
VERSION_SOURCE="// @version in $SCRIPT"
VERSION_FILES=("$SCRIPT")

read_version() {
  sed -n 's|^// @version  *\(.*\)$|\1|p' "$SCRIPT" | head -1
}

set_version() {
  edit "$SCRIPT" 's{^(// \@version\s+)\S+}{${1}$ENV{NEW}}m'
  edit "$SCRIPT" 's{^(  const VERSION = \x27)[^\x27]*(\x27;)}{${1}$ENV{NEW}${2}}m'
}

gate() {
  test/run.sh
}

publish_hint() {
  cat <<HINT

To publish it, write the release notes with the release-notes skill, refresh **Latest changes** in
GREASYFORK.md (the skill does this; commit and push it to main before creating the release), and run:

  git push origin $BRANCH
  git push origin $TAG
  gh release create $TAG $SCRIPT --title "$TAG" --notes-file <release-notes.md> --verify-tag --latest

To undo it instead:

  git tag -d $TAG && git reset --hard HEAD~1
HINT
}

NEW_VERSION="${1:-}"
if [[ -z "$NEW_VERSION" ]]; then
  echo "Usage: ./bump-version.sh <new-version>" >&2
  echo "Example: ./bump-version.sh $EXAMPLE_VERSION" >&2
  exit 1
fi
[[ "$NEW_VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || fail "'$NEW_VERSION' is not a version like $EXAMPLE_VERSION"

CURRENT_VERSION=$(read_version)
[[ "$CURRENT_VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || fail "cannot read the current version ($VERSION_SOURCE)"

TAG="v$NEW_VERSION"
TODAY=$(date +%Y-%m-%d)

is_newer() {
  local new current i
  IFS=. read -r -a new <<<"$1"
  IFS=. read -r -a current <<<"$2"
  for i in 0 1 2; do
    if ((10#${new[i]} > 10#${current[i]})); then return 0; fi
    if ((10#${new[i]} < 10#${current[i]})); then return 1; fi
  done
  return 1
}

is_newer "$NEW_VERSION" "$CURRENT_VERSION" || fail "$NEW_VERSION is not newer than the current $CURRENT_VERSION"

if git rev-parse -q --verify "refs/tags/$TAG" >/dev/null; then
  fail "tag $TAG already exists"
fi
[[ -z "$(git status --porcelain)" ]] || fail "the working tree is not clean; commit or stash first"

grep -q '^## \[Unreleased\]' CHANGELOG.md || fail "CHANGELOG.md has no '## [Unreleased]' heading"
if grep -q "^## \[$NEW_VERSION\]" CHANGELOG.md; then
  fail "CHANGELOG.md already has a section for $NEW_VERSION"
fi

UNRELEASED=$(awk '/^## \[Unreleased\]/ { inside = 1; next } /^## \[/ { inside = 0 } inside' CHANGELOG.md)
if ! grep -q '^[[:space:]]*[-*] ' <<<"$UNRELEASED"; then
  fail "'## [Unreleased]' has no entries; there is nothing to release"
fi

preflight

echo "Releasing $CURRENT_VERSION → $NEW_VERSION"

COMMITTED=0
restore_on_failure() {
  if [[ "$COMMITTED" -eq 0 ]]; then
    rm -f CHANGELOG.md.tmp
    git checkout HEAD -- CHANGELOG.md "${VERSION_FILES[@]}"
    on_abort
    echo "bump-version: stopped before the commit; every file it changed is as it was" >&2
  fi
}
trap restore_on_failure EXIT

awk -v heading="## [$NEW_VERSION] - $TODAY" '
  !done && /^## \[Unreleased\]/ { print; print ""; print heading; done = 1; next }
  { print }
' CHANGELOG.md > CHANGELOG.md.tmp
mv CHANGELOG.md.tmp CHANGELOG.md
grep -q "^## \[$NEW_VERSION\] - $TODAY\$" CHANGELOG.md || fail "could not write the $NEW_VERSION heading to CHANGELOG.md"

set_version
[[ "$(read_version)" == "$NEW_VERSION" ]] || fail "the version still reads $(read_version) after setting it"

gate

EXPECTED=$(printf '%s\n' CHANGELOG.md "${VERSION_FILES[@]}" | sort -u | tr '\n' ' ')
CHANGED=$(git status --porcelain | sed 's/^...//' | sort -u | tr '\n' ' ')
[[ "$CHANGED" == "$EXPECTED" ]] || fail "expected changes in $EXPECTED but found: $CHANGED"

git add CHANGELOG.md "${VERSION_FILES[@]}"
git commit -m "Release $NEW_VERSION"
COMMITTED=1
git tag -a "$TAG" -m "$TAG"

BRANCH=$(git rev-parse --abbrev-ref HEAD)

echo
echo "Release $NEW_VERSION is committed and tagged $TAG locally. Nothing was pushed."
publish_hint
