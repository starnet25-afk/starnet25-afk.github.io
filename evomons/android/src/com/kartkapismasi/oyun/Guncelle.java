package com.kartkapismasi.oyun;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.Iterator;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Oyunun dosyalarını GitHub'dan günceller. Yalnız değişen dosyalar iner ve özetiyle (sha256) saklanır.
 * Hepsi doğrulanmadan yeni sürüme geçilmez. Yeni sürüm üç denemede açılmazsa uygulamanın içindekine dönülür.
 */
final class Guncelle {
    interface Haber { void ver(String js); }

    /** android/ klasörü değişip yeni APK gerekince artar (surum.json içindeki native ile aynı). */
    static final int YERLI = 1;
    // İkinci adres aynı dosyaların GitHub'daki ham hâli; site açılmazsa kullanılır.
    private static final String[] SITE = {
        "https://starnet25-afk.github.io/evomons/",
        "https://raw.githubusercontent.com/starnet25-afk/starnet25-afk.github.io/main/evomons/"
    };
    private final Context c;
    private final File kok;
    private final SharedPreferences p;
    private final Haber haber;
    private JSONObject ic, etkin;
    private boolean calisiyor;

    Guncelle(Context c, Haber h) {
        this.c = c;
        haber = h;
        kok = new File(c.getFilesDir(), "oyun");
        kok.mkdirs();
        p = c.getSharedPreferences("guncelle", 0);
        try { ic = new JSONObject(new String(oku(c.getAssets().open("web/version.json")), "UTF-8")); } catch (Exception e) { ic = new JSONObject(); }
        etkin = ic;
        File f = new File(kok, "active.json");
        try {
            if (f.exists()) {
                JSONObject j = new JSONObject(new String(oku(new FileInputStream(f)), "UTF-8"));
                if (j.getInt("v") > ic.optInt("v") && j.optInt("native") <= YERLI && tamam(j)) etkin = j; else f.delete();
            }
        } catch (Exception e) { f.delete(); }
        if (etkin != ic) {
            int n = p.getInt("deneme", 0);
            if (n >= 3) {
                p.edit().putInt("bozuk", etkin.optInt("v")).putInt("deneme", 0).commit();
                f.delete();
                etkin = ic;
            } else p.edit().putInt("deneme", n + 1).commit();
        }
    }

    /** Oyun açıldı, sürüm sağlam. */
    void acildi() { p.edit().putInt("deneme", 0).apply(); }

    synchronized String surum() { return etkin.optString("vn"); }

    /** Etkin sürümdeki dosya; listede yoksa ya da bulunamazsa IOException. */
    synchronized InputStream ac(String ad) throws IOException {
        String o = ozet(etkin, ad);
        if (o != null && !o.equals(ozet(ic, ad))) return new FileInputStream(new File(kok, o));
        return c.getAssets().open("web/" + ad);
    }

    /** Yeni inen sürümü etkin yapar. */
    synchronized void gec() {
        try {
            JSONObject j = new JSONObject(new String(oku(new FileInputStream(new File(kok, "active.json"))), "UTF-8"));
            if (tamam(j)) etkin = j;
            p.edit().putInt("deneme", 1).commit();
        } catch (Exception e) { /* eski sürümle devam */ }
    }

    synchronized void denetle(boolean elle) {
        if (calisiyor) return;
        calisiyor = true;
        new Thread(() -> {
            try { calis(elle); }
            catch (Exception e) { if (elle) haber.ver("window.sonHata&&window.sonHata(" + JSONObject.quote("siteye ulaşılamadı, internetini kontrol et") + ")"); }
            finally { synchronized (Guncelle.this) { calisiyor = false; } }
        }).start();
    }

    private void calis(boolean elle) throws Exception {
        JSONObject j = null;
        String site = null;
        Exception hata = null;
        for (String s : SITE) {
            try { j = new JSONObject(new String(indir(s + "version.json?t=" + System.currentTimeMillis()), "UTF-8")); site = s; break; }
            catch (Exception e) { hata = e; }
        }
        if (j == null) throw hata;
        int v = j.getInt("v"), simdi;
        synchronized (this) { simdi = etkin.optInt("v"); }
        String ad = JSONObject.quote(j.optString("vn"));
        if (v <= simdi) { if (elle) haber.ver("window.sonGuncel&&window.sonGuncel()"); return; }
        if (j.optInt("native") > YERLI) { haber.ver("window.sonApk&&window.sonApk(" + ad + ")"); return; }
        if (!elle && p.getInt("bozuk", 0) == v) return;
        ArrayList<String> eksik = new ArrayList<>();
        long toplam = 0, inen = 0;
        JSONObject d = j.getJSONObject("files");
        for (Iterator<String> i = d.keys(); i.hasNext(); ) {
            String y = i.next();
            if (y.contains("..") || y.startsWith("/")) throw new IOException("geçersiz ad");
            if (!var(j, y)) { eksik.add(y); toplam += d.getJSONArray(y).getLong(1); }
        }
        int son = -10;
        for (String y : eksik) {
            JSONArray a = d.getJSONArray(y);
            byte[] b = indir(site + y + "?v=" + v);
            if (!a.getString(0).equals(sha(b))) throw new IOException("dosya doğrulanamadı");
            yaz(new File(kok, a.getString(0)), b);
            inen += b.length;
            int yuzde = (int) (inen * 100 / Math.max(1, toplam));
            if (yuzde - son >= 10) { son = yuzde; haber.ver("window.sonIniyor&&window.sonIniyor(" + yuzde + ")"); }
        }
        yaz(new File(kok, "active.json"), j.toString().getBytes("UTF-8"));
        temizle(j);
        haber.ver("window.sonHazir&&window.sonHazir(" + ad + ")");
    }

    /** Ne yeni ne de şu an açık olan sürümün kullandığı dosyaları siler. */
    private synchronized void temizle(JSONObject yeni) {
        HashSet<String> tut = new HashSet<>();
        for (JSONObject j : new JSONObject[]{yeni, etkin}) {
            JSONObject d = j.optJSONObject("files");
            if (d != null) for (Iterator<String> i = d.keys(); i.hasNext(); ) tut.add(ozet(j, i.next()));
        }
        File[] l = kok.listFiles();
        if (l != null) for (File f : l) if (!f.getName().equals("active.json") && !tut.contains(f.getName())) f.delete();
    }

    private boolean tamam(JSONObject j) {
        JSONObject d = j.optJSONObject("files");
        if (d == null || !d.has("index.html")) return false;
        for (Iterator<String> i = d.keys(); i.hasNext(); ) if (!var(j, i.next())) return false;
        return true;
    }

    private boolean var(JSONObject j, String ad) {
        String o = ozet(j, ad);
        return o != null && o.matches("[0-9a-f]{64}") && (o.equals(ozet(ic, ad)) || new File(kok, o).exists());
    }

    private static String ozet(JSONObject j, String ad) {
        JSONObject d = j.optJSONObject("files");
        JSONArray a = d == null ? null : d.optJSONArray(ad);
        return a == null ? null : a.optString(0);
    }

    private static byte[] indir(String u) throws IOException {
        HttpURLConnection h = (HttpURLConnection) new URL(u).openConnection();
        h.setConnectTimeout(10000);
        h.setReadTimeout(20000);
        h.setUseCaches(false);
        try {
            if (h.getResponseCode() != 200) throw new IOException("yanıt " + h.getResponseCode());
            return oku(h.getInputStream());
        } finally { h.disconnect(); }
    }

    private static byte[] oku(InputStream i) throws IOException {
        try (InputStream g = i) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[16384];
            for (int n; (n = g.read(b)) > 0; ) o.write(b, 0, n);
            return o.toByteArray();
        }
    }

    private static void yaz(File f, byte[] b) throws IOException {
        File t = new File(f.getPath() + ".yeni");
        try (FileOutputStream o = new FileOutputStream(t)) { o.write(b); o.getFD().sync(); }
        if (!t.renameTo(f)) throw new IOException("yazılamadı");
    }

    private static String sha(byte[] b) throws Exception {
        StringBuilder s = new StringBuilder();
        for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format(java.util.Locale.ROOT, "%02x", x));
        return s.toString();
    }
}
