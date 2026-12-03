// IndexNow: dopo ogni deploy di PRODUZIONE su arelgroup.it avvisa Bing (e gli altri motori che usano
// IndexNow: Yandex, Seznam, Naver...) delle pagine nuove o cambiate, senza inviarle a mano.
//
// Come capisce cosa è cambiato: a ogni build calcola un'impronta del contenuto di ogni pagina della
// sitemap (senza script e stili) e la pubblica in /indexnow.json. Prima del deploy legge il file del
// deploy precedente dal sito online e invia solo le pagine con impronta diversa o nuove.
// La chiave è pubblica per definizione (file /<chiave>.txt nella cartella public): non è un segreto.
// Qualsiasi errore viene solo segnalato nel log: il deploy non si blocca mai per IndexNow.
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const HOST = 'arelgroup.it';
const SITE = 'https://' + HOST;
const KEY = '269238ed6bde563f577b8bee113eb0a9';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
// stessa regola di src/lib/site.js (LIVE): solo la produzione con dominio arelgroup.it
const LIVE = process.env.CONTEXT === 'production' && /(^|\/\/)(www\.)?arelgroup\.it/.test(process.env.URL || '');

let urlList = [];

const fingerprint = (html) => createHash('sha256')
  .update(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''))
  .digest('hex').slice(0, 16);

export const onPostBuild = async ({ constants: { PUBLISH_DIR } }) => {
  if (!LIVE) { console.log('IndexNow: non è la produzione di arelgroup.it, salto.'); return; }
  try {
    if (!existsSync(join(PUBLISH_DIR, KEY + '.txt'))) throw new Error('file chiave ' + KEY + '.txt mancante in public/');
    const urls = readdirSync(PUBLISH_DIR)
      .filter((f) => /^sitemap-\d+\.xml$/.test(f))
      .flatMap((f) => [...readFileSync(join(PUBLISH_DIR, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
    const now = {};
    for (const u of urls) {
      const file = join(PUBLISH_DIR, new URL(u).pathname, 'index.html');
      if (existsSync(file)) now[u] = fingerprint(readFileSync(file, 'utf8'));
    }
    writeFileSync(join(PUBLISH_DIR, 'indexnow.json'), JSON.stringify(now));
    let prev = null;
    try {
      const r = await fetch(SITE + '/indexnow.json', { signal: AbortSignal.timeout(10000) });
      if (r.ok) prev = await r.json();
    } catch {}
    urlList = Object.keys(now).filter((u) => !prev || prev[u] !== now[u]);
    console.log('IndexNow: ' + urlList.length + ' pagine nuove o cambiate su ' + Object.keys(now).length + (prev ? '' : ' (primo invio: tutte)'));
  } catch (e) {
    urlList = [];
    console.log('IndexNow: preparazione non riuscita, nessun invio. ' + e.message);
  }
};

// onSuccess parte quando il nuovo deploy è già online, così Bing trova le pagine aggiornate
export const onSuccess = async ({ utils }) => {
  if (!LIVE || !urlList.length) return;
  try {
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: SITE + '/' + KEY + '.txt', urlList }),
      signal: AbortSignal.timeout(15000),
    });
    const msg = 'IndexNow: inviate ' + urlList.length + ' pagine, risposta ' + r.status;
    console.log(msg + '\n' + urlList.join('\n'));
    utils.status.show({ title: 'IndexNow', summary: msg });
  } catch (e) {
    console.log('IndexNow: invio non riuscito. ' + e.message);
  }
};
