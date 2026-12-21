// Offline build: `draft` and `check --smart` need the Claude Agent SDK, which is not installed in this repo.
// `frai-gate check` and `frai-gate init` do not use this module and work with no network and no dependencies.
function unavailable() {
    throw new Error('frai-gate draft and check --smart are not available in this offline install (Claude Agent SDK not installed). Use: frai-gate check <spec.md>');
}
export async function draftGateSection() {
    return unavailable();
}
export async function smartReview() {
    return unavailable();
}
