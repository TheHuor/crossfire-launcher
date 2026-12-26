// Shared markup for the beta download gate (history entry, guide and feature page).
// Without JavaScript only the hint is shown; the direct link is revealed by
// assets/js/beta.mjs after a matching code.
export function renderBetaGate(c,{e,icon},idSuffix){
 const u=c.ui,id='beta-code-'+idSuffix;
 return `<form class="beta-gate" data-beta-gate data-hash="${e(c.links.betaCodeSha256)}" data-href="${e(c.links.beta)}"><p class="beta-gate-hint">${e(u.betaCodeHint)}</p><div class="beta-gate-row js-only"><label for="${id}">${e(u.betaCodeLabel)}</label><input id="${id}" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="button secondary" type="submit">${e(u.betaCodeButton)}</button></div><p class="no-js-only small-note">${e(u.betaCodeNoScript)}</p><p class="beta-gate-status small-note" data-beta-status role="status" aria-live="polite"></p><a class="button primary" data-beta-link hidden>${e(u.historyBetaDownload)}${icon('download')}</a></form>`;
}
