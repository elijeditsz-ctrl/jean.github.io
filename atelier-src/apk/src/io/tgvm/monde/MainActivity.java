package io.tgvm.monde;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ContentValues;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.util.Base64;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/** TGV M - Le Monde : ouvre le jeu, range dans l'application elle-meme (aucun site a ouvrir). */
public class MainActivity extends Activity {
  /** Adresse reservee par Android aux fichiers d'une application : elle n'existe pas sur Internet. */
  static final String HOTE = "appassets.androidplatform.net";
  static final String BASE = "https://" + HOTE + "/";
  private FrameLayout cadre;
  private WebView web;
  private ValueCallback<Uri[]> choix;
  private int chutes = 0;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    Window w = getWindow();
    w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) {
      try { // l'image va jusque sous l'encoche
        WindowManager.LayoutParams p = w.getAttributes();
        WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(p, 1);
        w.setAttributes(p);
      } catch (Exception e) { /* sans importance */ }
    }
    cadre = new FrameLayout(this);
    cadre.setBackgroundColor(Color.rgb(11, 18, 32));
    setContentView(cadre);
    ouvre(depart());
    pleinEcran();
  }

  /** Vrai dans l'application « TGVM Studio » : elle ouvre le site, toujours a jour. Faux dans l'application du jeu. */
  private boolean studio() {
    int i = getResources().getIdentifier("studio", "bool", getPackageName());
    return i != 0 && getResources().getBoolean(i);
  }

  /** Clavier et souris (Chromebook) : edition Chromebook. Doigts : edition Mobile. */
  private String depart() {
    if (studio()) return SITE + "/index.html";
    boolean ordi = getPackageManager().hasSystemFeature("org.chromium.arc")
        || getPackageManager().hasSystemFeature("org.chromium.arc.device_management")
        || !getPackageManager().hasSystemFeature("android.hardware.touchscreen")
        || getResources().getConfiguration().keyboard == Configuration.KEYBOARD_QWERTY;
    return BASE + (ordi ? "chromebook/index.html" : "mobile/index.html");
  }

  private void ouvre(String adresse) {
    web = new WebView(this);
    web.setBackgroundColor(Color.rgb(11, 18, 32));
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setUseWideViewPort(true);
    s.setLoadWithOverviewMode(true);
    s.setTextZoom(100);
    s.setSupportZoom(false);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    web.setWebViewClient(new Client());
    web.setWebChromeClient(new Ecran());
    web.addJavascriptInterface(new Pont(), "TGVMApp");
    web.setDownloadListener(new DownloadListener() {
      @Override public void onDownloadStart(String u, String a, String c, String t, long n) {
        if (u == null || !(u.startsWith("http://") || u.startsWith("https://"))) return; // blob: et data: passent par le crochet
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u)).addCategory(Intent.CATEGORY_BROWSABLE)); }
        catch (Exception e) { dit("Impossible de t\u00e9l\u00e9charger ce fichier."); }
      }
    });
    cadre.removeAllViews();
    cadre.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    web.requestFocus();
    web.loadUrl(adresse);
  }

  private void pleinEcran() {
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) pleinEcran(); }
  @Override protected void onPause() { super.onPause(); if (web != null) web.onPause(); }
  @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); pleinEcran(); }
  @Override protected void onDestroy() {
    if (web != null) { cadre.removeAllViews(); web.destroy(); web = null; }
    super.onDestroy();
  }

  @Override public void onBackPressed() {
    if (web != null && web.canGoBack()) { web.goBack(); return; }
    new AlertDialog.Builder(this).setTitle("Quitter le jeu ?").setMessage("Ta partie est enregistr\u00e9e toute seule.")
        .setPositiveButton("Continuer \u00e0 jouer", null)
        .setNegativeButton("Quitter", new DialogInterface.OnClickListener() {
          @Override public void onClick(DialogInterface d, int n) { finish(); }
        }).show();
  }

  @Override protected void onActivityResult(int code, int res, Intent i) {
    if (code != 7 || choix == null) { super.onActivityResult(code, res, i); return; }
    Uri[] r = null;
    if (res == RESULT_OK && i != null) {
      ClipData c = i.getClipData();
      if (c != null && c.getItemCount() > 0) { r = new Uri[c.getItemCount()]; for (int k = 0; k < r.length; k++) r[k] = c.getItemAt(k).getUri(); }
      else if (i.getData() != null) r = new Uri[] { i.getData() };
    }
    choix.onReceiveValue(r); choix = null;
  }

  // ---------------------------------------------------------------- les fichiers du jeu
  static final Map<String, String> TYPES = new HashMap<String, String>();
  static {
    String[] t = { "html", "text/html", "js", "text/javascript", "json", "application/json", "webmanifest", "application/manifest+json",
        "css", "text/css", "png", "image/png", "jpg", "image/jpeg", "webp", "image/webp", "svg", "image/svg+xml", "ico", "image/x-icon",
        "mp3", "audio/mpeg", "wav", "audio/wav", "ogg", "audio/ogg", "mp4", "video/mp4", "wasm", "application/wasm", "glb", "model/gltf-binary", "txt", "text/plain" };
    for (int i = 0; i < t.length; i += 2) TYPES.put(t[i], t[i + 1]);
  }

  /** Chemin d'un fichier du jeu pour une adresse, ou null si ce n'est pas un fichier du jeu. */
  static String chemin(Uri u) {
    if (u == null || !HOTE.equals(u.getHost())) return null;
    String p = u.getPath();
    if (p == null || p.length() == 0) p = "/";
    if (p.endsWith("/")) p += "index.html";
    if (p.contains("..")) return "";
    return "site" + p;
  }

  /** Le site en ligne, pour les pages qui ne sont pas dans l'application. */
  static final String SITE = "https://elijeditsz-ctrl.github.io/jean.github.io";

  /** Fichiers que le navigateur telecharge mieux que nous (videos, archives, applications, documents). */
  static boolean lourd(String p) {
    if (p == null) return false;
    String e = p.toLowerCase(Locale.ROOT);
    return e.endsWith(".apk") || e.endsWith(".zip") || e.endsWith(".pdf") || e.endsWith(".mp4");
  }

  private boolean existe(String p) {
    if (p == null || p.length() == 0) return false;
    try { getAssets().open(p).close(); return true; } catch (IOException e) { return false; }
  }

  static String type(String p) {
    int i = p.lastIndexOf('.');
    String t = i < 0 ? null : TYPES.get(p.substring(i + 1).toLowerCase(Locale.ROOT));
    return t == null ? "application/octet-stream" : t;
  }

  WebResourceResponse fichier(Uri u) {
    String p = chemin(u);
    if (p == null) return null; // une vraie adresse Internet (jeu en ligne)
    Map<String, String> h = new HashMap<String, String>();
    h.put("Cache-Control", "no-cache");
    h.put("Access-Control-Allow-Origin", "*");
    try {
      InputStream f = getAssets().open(p);
      String t = type(p);
      return new WebResourceResponse(t, t.startsWith("text/") || t.contains("json") ? "utf-8" : null, 200, "OK", h, f);
    } catch (IOException e) {
      return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0]));
    }
  }

  private class Client extends WebViewClient {
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return fichier(r.getUrl()); }

    @Override public boolean shouldOverrideUrlLoading(WebView v, String adresse) {
      Uri u = Uri.parse(adresse);
      if (studio() && adresse.startsWith(SITE) && !lourd(u.getPath())) return false;
      if (HOTE.equals(u.getHost())) {
        if (existe(chemin(u))) return false;
        u = Uri.parse(SITE + (u.getPath() == null ? "" : u.getPath())); // galerie, documents : sur le site
      }
      try { startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)); }
      catch (Exception e) { dit("Aucune application ne peut ouvrir ce lien."); }
      return true;
    }

    @Override public void onPageFinished(WebView v, String a) { v.evaluateJavascript(CROCHET, null); }

    /** Android a repris la memoire du jeu : on rouvre, avec le pays seul (plus leger). */
    public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
      if (v != web) return true;
      String a = v.getUrl();
      cadre.removeAllViews(); v.destroy(); web = null;
      if (++chutes > 2) { dit("Ce t\u00e9l\u00e9phone manque de m\u00e9moire pour le jeu."); finish(); return true; }
      if (a == null || !(a.startsWith(BASE) || a.startsWith(SITE))) a = depart();
      int q = a.indexOf('?'); if (q > 0) a = a.substring(0, q);
      q = a.indexOf('#'); if (q > 0) a = a.substring(0, q);
      dit("La m\u00e9moire \u00e9tait pleine. Je rouvre le jeu en plus l\u00e9ger.");
      ouvre(a + "?petit");
      return true;
    }
  }

  private class Ecran extends WebChromeClient {
    private View vue; private CustomViewCallback fin;
    @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> c, FileChooserParams p) {
      if (choix != null) choix.onReceiveValue(null);
      choix = c;
      try {
        Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
        if (p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
        startActivityForResult(Intent.createChooser(i, "Choisir un fichier"), 7);
      } catch (Exception e) { choix.onReceiveValue(null); choix = null; dit("Impossible d'ouvrir les fichiers."); }
      return true;
    }
    @Override public void onShowCustomView(View v, CustomViewCallback c) {
      if (vue != null) { c.onCustomViewHidden(); return; }
      vue = v; fin = c;
      cadre.addView(v, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
      pleinEcran();
    }
    @Override public void onHideCustomView() {
      if (vue == null) return;
      cadre.removeView(vue); vue = null;
      if (fin != null) fin.onCustomViewHidden();
      fin = null; pleinEcran();
    }
  }

  // ---------------------------------------------------------------- enregistrer un fichier (sauvegarde, photo)
  /** Le jeu enregistre avec un lien « download » : Android ne sait pas lire ces liens, on passe le fichier a l'application. */
  static final String CROCHET = "(function(){if(window.__tgvmApp)return;window.__tgvmApp=1;"
      + "function va(a){var n=a.download||'TGVM.txt',u=a.href;fetch(u).then(function(r){return r.blob()}).then(function(b){var f=new FileReader();"
      + "f.onload=function(){var s=String(f.result);TGVMApp.enregistre(n,b.type||'application/octet-stream',s.slice(s.indexOf(',')+1))};f.readAsDataURL(b)}).catch(function(){TGVMApp.rate()})}"
      + "function bon(a){return a&&a.hasAttribute&&a.hasAttribute('download')&&/^(blob:|data:)/.test(a.href)}"
      + "var c=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(bon(this))va(this);else c.call(this)};"
      + "document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a'):null;if(bon(a)){e.preventDefault();va(a)}},true)})()";

  static String propre(String n) {
    String r = n == null ? "" : n.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "-").trim();
    while (r.startsWith(".")) r = r.substring(1);
    if (r.length() > 90) r = r.substring(r.length() - 90);
    return r.length() == 0 ? "TGVM.txt" : r;
  }

  private class Pont {
    @JavascriptInterface public void rate() { dit("Le fichier n'a pas pu \u00eatre enregistr\u00e9."); }
    @JavascriptInterface public void enregistre(String nom, String type, String base64) {
      String n = propre(nom);
      try {
        byte[] d = Base64.decode(base64, Base64.DEFAULT);
        if (Build.VERSION.SDK_INT >= 29) {
          ContentValues v = new ContentValues();
          v.put("_display_name", n);
          v.put("mime_type", type == null || type.length() == 0 ? "application/octet-stream" : type.split(";")[0]);
          v.put("relative_path", "Download/TGVM");
          Uri u = getContentResolver().insert(Uri.parse("content://media/external/downloads"), v);
          if (u == null) throw new IOException("refus");
          OutputStream o = getContentResolver().openOutputStream(u);
          try { o.write(d); } finally { o.close(); }
          dit("Enregistr\u00e9 dans T\u00e9l\u00e9chargements, dossier TGVM : " + n);
        } else {
          File dossier = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
          FileOutputStream o = new FileOutputStream(new File(dossier, n));
          try { o.write(d); } finally { o.close(); }
          dit("Enregistr\u00e9 : " + new File(dossier, n).getPath());
        }
      } catch (Exception e) { rate(); }
    }
  }

  private void dit(final String t) {
    runOnUiThread(new Runnable() { @Override public void run() { Toast.makeText(MainActivity.this, t, Toast.LENGTH_LONG).show(); } });
  }
}
