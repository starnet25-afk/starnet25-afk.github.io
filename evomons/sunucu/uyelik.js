// Evo Mons üyelik sunucusu (Cloudflare Worker + D1). Kurulum: BENIOKU.md "Üyelik".
// Şifre buraya hiç gelmez: telefon şifreden PBKDF2 ile anahtar üretir, burada anahtarın tuzlu özeti saklanır. Oturum ve kurtarma kodunun da yalnız özeti durur.
const IZIN = new Set(['https://starnet25-afk.github.io', 'https://appassets.androidplatform.net']);
const EN_BUYUK = 400000, OTURUM = 180 * 864e5, GUN = 864e5;
const yaz = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const ozet = async t => hex(await crypto.subtle.digest('SHA-256', yaz.encode(t)));
const rast = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const HARF = 'ABCDEFGHJKMNPQRSTVWXYZ23456789';
const kodUret = () => { let s = ''; while (s.length < 16) for (const b of crypto.getRandomValues(new Uint8Array(24))) if (b < 240 && s.length < 16) s += HARF[b % 30]; return s; };
const ayni = (a, b) => { if (a.length !== b.length) return false; let f = 0; for (let i = 0; i < a.length; i++) f |= a.charCodeAt(i) ^ b.charCodeAt(i); return !f; };
class Hata extends Error { constructor(kod, ne) { super(ne); this.kod = kod; } }

// pencere içinde en çok "enCok" istek
async function hiz(db, k, enCok, sure) {
  const z = Date.now(), r = await db.prepare('INSERT INTO hiz(k,n,bitis) VALUES(?1,1,?2) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN bitis<?3 THEN 1 ELSE n+1 END, bitis=CASE WHEN bitis<?3 THEN ?2 ELSE bitis END RETURNING n').bind(k, z + sure, z).first();
  if (r.n > enCok) throw new Hata(429, 'cok-deneme');
}
const adOku = a => { if (typeof a !== 'string' || !/^[A-Za-z0-9_]{3,16}$/.test(a)) throw new Hata(400, 'ad'); return a; };
const anahtarOku = a => { if (typeof a !== 'string' || !/^[0-9a-f]{64}$/.test(a)) throw new Hata(400, 'istek'); return a; };
async function oturumAc(db, uye) { const t = rast(32); await db.prepare('INSERT INTO oturum(ozet,uye,son) VALUES(?,?,?)').bind(await ozet(t), uye, Date.now()).run(); return t; }
async function kim(db, q) {
  const m = /^Bearer ([0-9a-f]{64})$/.exec(q.headers.get('authorization') || ''); if (!m) throw new Hata(401, 'oturum');
  const o = await ozet(m[1]), z = Date.now(), r = await db.prepare('SELECT o.uye,o.son,u.gad,u.tuz,u.ozet FROM oturum o JOIN uye u ON u.id=o.uye WHERE o.ozet=?').bind(o).first();
  if (!r || r.son < z - OTURUM) throw new Hata(401, 'oturum');
  if (r.son < z - GUN) await db.prepare('UPDATE oturum SET son=? WHERE ozet=?').bind(z, o).run();
  return { ...r, oturum: o };
}
const oku = (db, uye) => db.prepare('SELECT veri,bicim,surum,zaman FROM kayit WHERE uye=?').bind(uye).first();
const BOS = { surum: 0 };

const YOL = {
  async uye(db, g, ip) {
    const gad = adOku(g.ad), a = anahtarOku(g.anahtar); await hiz(db, 'u:' + ip, 20, 36e5);
    const id = rast(12), tuz = rast(16), kod = kodUret();
    const r = await db.prepare('INSERT INTO uye(id,ad,gad,tuz,ozet,kozet,olus) VALUES(?,?,?,?,?,?,?) ON CONFLICT(ad) DO NOTHING').bind(id, gad.toLowerCase(), gad, tuz, await ozet(tuz + a), await ozet(tuz + kod), Date.now()).run();
    if (!r.meta.changes) throw new Hata(409, 'ad-dolu');
    return { ad: gad, oturum: await oturumAc(db, id), kod, kayit: BOS };
  },
  async gir(db, g, ip) {
    const ad = adOku(g.ad).toLowerCase(), a = anahtarOku(g.anahtar), k = 'g:' + ip + ':' + ad;
    await hiz(db, 'gi:' + ip, 80, 9e5); await hiz(db, k, 10, 9e5); await hiz(db, 'ga:' + ad, 200, 36e5);
    const u = await db.prepare('SELECT * FROM uye WHERE ad=?').bind(ad).first(), o = await ozet((u ? u.tuz : '0') + a);
    if (!u || !ayni(o, u.ozet)) throw new Hata(401, 'yanlis');
    await db.prepare('DELETE FROM hiz WHERE k=?').bind(k).run();
    return { ad: u.gad, oturum: await oturumAc(db, u.id), kayit: await oku(db, u.id) || BOS };
  },
  // kurtarma kodu bir kez kullanılır, yenisi verilir; açık oturumların hepsi kapanır
  async kurtar(db, g, ip) {
    const ad = adOku(g.ad).toLowerCase(), a = anahtarOku(g.anahtar), kod = String(g.kod || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 32);
    await hiz(db, 'k:' + ip, 10, 36e5); await hiz(db, 'ka:' + ad, 50, GUN);
    const u = await db.prepare('SELECT * FROM uye WHERE ad=?').bind(ad).first(), o = await ozet((u ? u.tuz : '0') + kod);
    if (!u || !ayni(o, u.kozet)) throw new Hata(401, 'yanlis-kod');
    const tuz = rast(16), yeni = kodUret(), r = await db.prepare('UPDATE uye SET tuz=?,ozet=?,kozet=? WHERE id=? AND kozet=?').bind(tuz, await ozet(tuz + a), await ozet(tuz + yeni), u.id, u.kozet).run();
    if (!r.meta.changes) throw new Hata(401, 'yanlis-kod');
    await db.prepare('DELETE FROM oturum WHERE uye=?').bind(u.id).run();
    return { ad: u.gad, oturum: await oturumAc(db, u.id), kod: yeni, kayit: await oku(db, u.id) || BOS };
  },
  async cik(db, g, ip, q) { const m = await kim(db, q); await db.prepare('DELETE FROM oturum WHERE ozet=?').bind(m.oturum).run(); return {}; },
  // telefondaki sürüm aynıysa veri yeniden gönderilmez
  async oku(db, g, ip, q) { const m = await kim(db, q), k = await oku(db, m.uye) || BOS; return { kayit: k.surum === g.surum ? { surum: k.surum, zaman: k.zaman } : k }; },
  // yalnız bilinen son sürümün üstüne yazılır; araya başka cihaz girdiyse 409 döner ve hiçbir şey ezilmez
  async yaz(db, g, ip, q) {
    const m = await kim(db, q), taban = g.surum | 0, z = Date.now(), v = g.veri; let k;
    if (typeof v !== 'string' || v.length > EN_BUYUK) throw new Hata(413, 'buyuk');
    try { k = JSON.parse(v); } catch (e) { throw new Hata(400, 'istek'); } if (!k || k.v !== 3 || !Array.isArray(k.Y) || !k.Y.length) throw new Hata(400, 'istek');
    await hiz(db, 'y:' + m.uye, 240, 36e5);
    const r = taban ? await db.prepare('UPDATE kayit SET onceki=CASE WHEN ?1 OR onceki_zaman IS NULL OR onceki_zaman<?2 THEN veri ELSE onceki END, onceki_zaman=CASE WHEN ?1 OR onceki_zaman IS NULL OR onceki_zaman<?2 THEN zaman ELSE onceki_zaman END, veri=?3, bicim=?4, surum=surum+1, zaman=?5 WHERE uye=?6 AND surum=?7').bind(g.degis ? 1 : 0, z - GUN, v, g.bicim | 0, z, m.uye, taban).run()
      : await db.prepare('INSERT INTO kayit(uye,veri,bicim,surum,zaman) VALUES(?,?,?,1,?) ON CONFLICT(uye) DO NOTHING').bind(m.uye, v, g.bicim | 0, z).run();
    if (!r.meta.changes) throw new Hata(409, 'cakisma');
    return { surum: taban + 1, zaman: z };
  },
  // şifreyle yeni kurtarma kodu
  async kod(db, g, ip, q) {
    const m = await kim(db, q); await hiz(db, 's:' + m.uye, 10, 36e5);
    if (!ayni(await ozet(m.tuz + anahtarOku(g.anahtar)), m.ozet)) throw new Hata(401, 'yanlis');
    const kod = kodUret(); await db.prepare('UPDATE uye SET kozet=? WHERE id=?').bind(await ozet(m.tuz + kod), m.uye).run(); return { kod };
  },
  async sil(db, g, ip, q) {
    const m = await kim(db, q); await hiz(db, 's:' + m.uye, 10, 36e5);
    if (!ayni(await ozet(m.tuz + anahtarOku(g.anahtar)), m.ozet)) throw new Hata(401, 'yanlis');
    await db.batch(['kayit WHERE uye', 'oturum WHERE uye', 'uye WHERE id'].map(t => db.prepare('DELETE FROM ' + t + '=?').bind(m.uye))); return {};
  }
};

export default {
  async fetch(q, env, ctx) {
    const o = q.headers.get('origin'), izin = IZIN.has(o) || env.DENEME && /^http:\/\/localhost(:\d+)?$/.test(o || ''), H = { 'content-type': 'application/json;charset=utf-8', 'cache-control': 'no-store', vary: 'origin', ...(izin ? { 'access-control-allow-origin': o, 'access-control-allow-headers': 'authorization,content-type', 'access-control-allow-methods': 'POST', 'access-control-max-age': '86400' } : {}) }, ver = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: H });
    if (q.method === 'OPTIONS') return new Response(null, { status: izin ? 204 : 403, headers: H });
    const y = new URL(q.url).pathname.slice(1);
    if (q.method !== 'POST' || !Object.prototype.hasOwnProperty.call(YOL, y)) return ver({ hata: 'yok' }, 404);
    if (!izin) return ver({ hata: 'izin' }, 403);
    try {
      if (+q.headers.get('content-length') > EN_BUYUK * 3) throw new Hata(413, 'buyuk');
      let g; try { g = JSON.parse(await q.text()); } catch (e) { throw new Hata(400, 'istek'); } if (!g || typeof g !== 'object') throw new Hata(400, 'istek');
      // IP adresi açık yazılmaz, günlük özeti kısa süre deneme sınırı için durur
      const ip = (await ozet('evomons' + Math.floor(Date.now() / GUN) + (q.headers.get('cf-connecting-ip') || ''))).slice(0, 24);
      const c = await YOL[y](env.DB, g, ip, q);
      if (Math.random() < .03) ctx.waitUntil(env.DB.batch([env.DB.prepare('DELETE FROM hiz WHERE bitis<?').bind(Date.now()), env.DB.prepare('DELETE FROM oturum WHERE son<?').bind(Date.now() - OTURUM)]));
      return ver(c);
    } catch (e) { if (e instanceof Hata) return ver({ hata: e.message }, e.kod); console.error(e && e.message); return ver({ hata: 'sunucu' }, 503); }
  }
};
