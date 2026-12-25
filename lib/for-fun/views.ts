import { createHash } from 'node:crypto';
import { funApps } from './apps';

const escape = (text: string) => text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]!));

const styles = `
*{box-sizing:border-box}body{margin:0;background:#f5f3ec;color:#173c32;font-family:"Avenir Next",Avenir,"Segoe UI",sans-serif;min-height:100dvh}a{color:inherit}button,input{font:inherit}button,a,input{touch-action:manipulation}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #bd8533;outline-offset:4px}main{max-width:960px;margin:0 auto;padding:36px 24px 64px}nav{display:flex;justify-content:space-between;align-items:center;margin-bottom:64px;gap:16px}.home{text-decoration:none;font:23px Georgia,serif}.lock{border:0;background:none;color:#626a62;cursor:pointer;text-decoration:underline;text-underline-offset:4px;font-size:13px}h1{font:clamp(48px,8vw,76px)/1.08 Georgia,serif;letter-spacing:-2px;margin:0 0 20px}.intro{color:#626a62;font-size:16px;line-height:1.7;max-width:520px;margin-bottom:36px}.eyebrow{font-size:11px;letter-spacing:1.7px;text-transform:uppercase;margin:0 0 20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px;margin-top:32px}.app{border:1px solid #d9ddd2;border-radius:16px;overflow:hidden;background:#fffef9;max-width:450px}.art{display:flex;align-items:center;justify-content:center;min-height:155px;background:#173c32;color:#f5f3ec;font:85px Georgia,serif}.copy{padding:24px}.category{color:#626a62;font-size:11px;margin:0 0 9px}.copy h2{font:28px Georgia,serif;margin:0 0 10px}.copy p{font-size:14px;line-height:1.7;color:#626a62}.open,.submit{display:inline-block;background:#236346;color:white;border:0;border-radius:8px;padding:13px 20px;text-decoration:none;font-size:14px;font-weight:600;cursor:pointer}.login{max-width:430px;padding-top:12px}.login label{display:block;font-size:13px;font-weight:600;margin-bottom:9px}.login input{width:100%;padding:14px 15px;border:1px solid #cbd3c4;border-radius:8px;background:#fffef9;color:#173c32;font-size:18px}.submit{width:100%;margin-top:14px}.error{color:#a83832;font-size:13px;line-height:1.6}.foot{margin-top:48px;color:#626a62;font-size:12px;line-height:1.7}.back{font-size:13px;text-underline-offset:4px}@media(max-width:480px){main{padding:24px 20px 40px}nav{margin-bottom:44px}.grid{grid-template-columns:1fr}.art{min-height:125px}}
`;

function shell(title: string, body: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#173c32"><title>${escape(title)} · Brian Coombs</title><style>${styles}</style></head><body><main>${body}</main></body></html>`;
}

export function loginPage(next: string, error = '') {
  return shell('For fun', `<nav><a class="home" href="/">bcoombs.</a><a class="back" href="/">Back to the main site</a></nav><div class="login"><p class="eyebrow">A little room to play</p><h1>For fun.</h1><p class="intro">Games, experiments, and things made out of curiosity. Enter the shared password to come in.</p><form method="post" action="/for-fun/login"><input type="hidden" name="next" value="${escape(next)}"><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required maxlength="256" autofocus${error ? ' aria-describedby="login-error" aria-invalid="true"' : ''}>${error ? `<p id="login-error" class="error" role="alert">${escape(error)}</p>` : ''}<button class="submit" type="submit">Unlock For Fun</button></form><p class="foot">This area stays unlocked in this browser for seven days. You can lock it again whenever you like.</p></div>`);
}

export function galleryPage() {
  const cards = funApps.map(app => `<article class="app"><div class="art" aria-hidden="true">${escape(app.symbol)}</div><div class="copy"><p class="category">${escape(app.category)}</p><h2>${escape(app.title)}</h2><p>${escape(app.description)}</p><a class="open" href="/for-fun/apps/${app.slug}">Open ${escape(app.title)} <span aria-hidden="true">↗</span></a></div></article>`).join('');
  return shell('For fun', `<nav><a class="home" href="/">bcoombs.</a><form method="post" action="/for-fun/logout"><button class="lock" type="submit">Lock this area</button></form></nav><p class="eyebrow">The side projects shelf</p><h1>For fun.</h1><p class="intro">A growing collection of games and small experiments. Pick something and play a little.</p><section class="grid" aria-label="Apps">${cards}</section><p class="foot">More experiments will find a home here.</p>`);
}

export function wrapApp(html: string) {
  const navigation = `<nav aria-label="For Fun navigation" style="max-width:920px;margin:16px auto 0;padding:0 24px;display:flex;justify-content:space-between;align-items:center;gap:16px;font:13px 'Avenir Next',sans-serif"><a href="/for-fun" style="color:#173c32;text-underline-offset:4px">← All apps</a><form method="post" action="/for-fun/logout"><button type="submit" style="border:0;background:none;color:#626a62;cursor:pointer;font:inherit;text-decoration:underline;text-underline-offset:4px">Lock this area</button></form></nav>`;
  return html.replace('<body>', `<body>${navigation}`);
}

export function contentPolicy(html: string) {
  const scripts = Array.from(html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi), match => `'sha256-${createHash('sha256').update(match[1]).digest('base64')}'`);
  return `default-src 'self'; script-src ${scripts.length ? scripts.join(' ') : "'none'"}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'`;
}
