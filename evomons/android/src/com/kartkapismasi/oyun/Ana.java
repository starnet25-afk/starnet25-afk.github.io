package com.kartkapismasi.oyun;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.*;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;

/** Oyunun web dosyalarını uygulamanın içinden, güvenli bir adresten açar; kamera ancak böyle çalışır. */
public class Ana extends Activity {
    private static final String KOK = "appassets.androidplatform.net";
    private static final int KAMERA = 1, DOSYA = 2, KONUM = 3;
    private WebView w;
    private PermissionRequest bekleyen;
    private ValueCallback<Uri[]> secim;
    private GeolocationPermissions.Callback konum;
    private String konumYeri;
    private Guncelle g;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        w = new WebView(this);
        w.setBackgroundColor(0xFF21123B);
        setContentView(w);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        w.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                return KOK.equals(u.getHost()) ? dosya(u.getPath()) : null;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (KOK.equals(r.getUrl().getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (Exception e) { /* açacak uygulama yok */ }
                return true;
            }
        });
        w.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest r) {
                runOnUiThread(() -> izin(r));
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest r) {
                if (bekleyen == r) bekleyen = null;
            }
            @Override public void onGeolocationPermissionsShowPrompt(String o, GeolocationPermissions.Callback c) {
                if (!KOK.equals(Uri.parse(o).getHost())) { c.invoke(o, false, false); return; }
                if (konumVar()) { c.invoke(o, true, false); return; }
                konum = c;
                konumYeri = o;
                requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, KONUM);
            }
            @Override public void onGeolocationPermissionsHidePrompt() { konum = null; }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> c, FileChooserParams p) {
                if (secim != null) secim.onReceiveValue(null);
                secim = c;
                try {
                    Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*");
                    startActivityForResult(i, DOSYA);
                } catch (Exception e) { secim = null; return false; }
                return true;
            }
        });
        g = new Guncelle(getApplicationContext(), js -> runOnUiThread(() -> { if (!isDestroyed()) w.evaluateJavascript(js, null); }));
        w.addJavascriptInterface(new Kopru(), "Android");
        w.loadUrl(adres(getIntent()));
    }

    /** Davet linkinden (…/evomons/?k=12345) açıldıysa kod oyuna geçer. */
    private static String adres(Intent i) {
        Uri u = i == null ? null : i.getData();
        String k = u == null || !u.isHierarchical() ? null : u.getQueryParameter("k");
        return "https://" + KOK + "/index.html" + (k != null && k.matches("[0-9]{5}") ? "?k=" + k : "");
    }

    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        String a = adres(i);
        if (a.contains("?k=")) w.evaluateJavascript("window.davetGeldi&&window.davetGeldi('" + a.substring(a.indexOf("?k=") + 3) + "')", null);
    }

    /** Oyunun çağırabildiği işler. Sayfa yalnız uygulamanın kendi adresinden açılır. */
    private final class Kopru {
        @JavascriptInterface public String version() { return g.surum(); }
        @JavascriptInterface public void checkNow() { g.denetle(true); }
        @JavascriptInterface public void ready() { g.acildi(); g.denetle(false); }
        @JavascriptInterface public void reload() { runOnUiThread(() -> { g.gec(); w.clearCache(false); w.loadUrl("https://" + KOK + "/index.html"); }); }
        @JavascriptInterface public void share(String t) {
            runOnUiThread(() -> startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), null)));
        }
    }

    private void izin(PermissionRequest r) {
        boolean video = false;
        for (String x : r.getResources()) if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(x)) video = true;
        if (!video || !KOK.equals(r.getOrigin().getHost())) { r.deny(); return; }
        if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) { ver(r); return; }
        if (bekleyen != null) bekleyen.deny();
        bekleyen = r;
        requestPermissions(new String[]{Manifest.permission.CAMERA}, KAMERA);
    }

    private boolean konumVar() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
            || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    private void ver(PermissionRequest r) { r.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE}); }

    @Override public void onRequestPermissionsResult(int k, String[] p, int[] s) {
        if (k == KONUM && konum != null) {
            konum.invoke(konumYeri, konumVar(), false);
            konum = null;
        }
        if (k != KAMERA || bekleyen == null) return;
        PermissionRequest r = bekleyen;
        bekleyen = null;
        if (s.length > 0 && s[0] == PackageManager.PERMISSION_GRANTED) ver(r); else r.deny();
    }

    @Override protected void onActivityResult(int k, int sonuc, Intent d) {
        if (k != DOSYA || secim == null) return;
        Uri u = sonuc == RESULT_OK && d != null ? d.getData() : null;
        secim.onReceiveValue(u == null ? null : new Uri[]{u});
        secim = null;
    }

    private WebResourceResponse dosya(String yol) {
        String ad = yol == null || yol.equals("/") || yol.isEmpty() ? "index.html" : yol.substring(1);
        HashMap<String, String> h = new HashMap<>();
        h.put("Cache-Control", "no-cache");
        try {
            InputStream i = g.ac(ad);
            return new WebResourceResponse(tur(ad), ad.endsWith(".woff2") || ad.startsWith("karakter/") ? null : "utf-8", 200, "OK", h, i);
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new java.io.ByteArrayInputStream(new byte[0]));
        }
    }

    private static String tur(String a) {
        if (a.endsWith(".html")) return "text/html";
        if (a.endsWith(".js")) return "text/javascript";
        if (a.endsWith(".css")) return "text/css";
        if (a.endsWith(".woff2")) return "font/woff2";
        if (a.endsWith(".webp")) return "image/webp";
        if (a.endsWith(".mp3")) return "audio/mpeg";
        if (a.endsWith(".png")) return "image/png";
        return "application/octet-stream";
    }

    @Override public void onBackPressed() {
        w.evaluateJavascript("!!(window.geriTus&&window.geriTus())", v -> { if (!"true".equals(v)) moveTaskToBack(true); });
    }
    /** Yatay ekranda yer kazanmak için durum ve gezinme çubuklarını gizler. */
    @SuppressWarnings("deprecation")
    private void tamEkran() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }
    @Override public void onWindowFocusChanged(boolean o) { super.onWindowFocusChanged(o); if (o) tamEkran(); }
    @Override protected void onPause() { super.onPause(); w.onPause(); }
    @Override protected void onResume() { super.onResume(); w.onResume(); }
    @Override protected void onDestroy() { w.destroy(); super.onDestroy(); }
}
