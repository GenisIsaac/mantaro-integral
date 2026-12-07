package com.mantaro.integral;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Message;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {
    private WebView web;
    private android.webkit.ValueCallback<Uri[]> photoCallback;
    private android.webkit.GeolocationPermissions.Callback geoCallback;
    private String geoOrigin;
    private android.location.LocationManager locationManager;
    private android.location.LocationListener locationListener;
    private final android.os.Handler gpsHandler = new android.os.Handler(android.os.Looper.getMainLooper());
    private String gpsRequest;
    private final Runnable gpsTimeout = () -> finishGps(null, "No se obtuvo ubicación. Intenta al aire libre.");
    private boolean hasLocation() { return checkSelfPermission(android.Manifest.permission.ACCESS_FINE_LOCATION)==0 || checkSelfPermission(android.Manifest.permission.ACCESS_COARSE_LOCATION)==0; }
    private void startGps(String id) {
        if (gpsRequest != null) finishGps(null, "Solicitud reemplazada");
        gpsRequest=id;
        if (!hasLocation()) { requestPermissions(new String[]{android.Manifest.permission.ACCESS_FINE_LOCATION,android.Manifest.permission.ACCESS_COARSE_LOCATION},3); return; }
        acquireGps();
    }
    private void acquireGps() {
        locationManager=(android.location.LocationManager)getSystemService(LOCATION_SERVICE);
        if(locationManager==null){finishGps(null,"Ubicación no disponible");return;}
        locationListener=new android.location.LocationListener(){
            @Override public void onLocationChanged(android.location.Location l){finishGps(l,null);}
            @Override public void onProviderEnabled(String p){}
            @Override public void onProviderDisabled(String p){}
            @Override public void onStatusChanged(String p,int status,Bundle extras){}
        };
        boolean started=false;
        for(String provider:new String[]{android.location.LocationManager.GPS_PROVIDER,android.location.LocationManager.NETWORK_PROVIDER}) {
            try { if(locationManager.isProviderEnabled(provider)){locationManager.requestLocationUpdates(provider,0,0,locationListener,android.os.Looper.getMainLooper());started=true;} } catch(RuntimeException ignored){}
        }
        if(!started){finishGps(null,"Activa la ubicación del teléfono y permite el acceso.");return;}
        gpsHandler.postDelayed(gpsTimeout,45000);
    }
    private void finishGps(android.location.Location l,String error){
        if(gpsRequest==null)return;
        String id=gpsRequest;gpsRequest=null;gpsHandler.removeCallbacks(gpsTimeout);
        if(locationManager!=null&&locationListener!=null){try{locationManager.removeUpdates(locationListener);}catch(RuntimeException ignored){}}
        locationListener=null;
        org.json.JSONObject result=new org.json.JSONObject();
        try{if(l!=null){result.put("latitude",l.getLatitude());result.put("longitude",l.getLongitude());result.put("accuracy",l.getAccuracy());}else result.put("error",error);}catch(org.json.JSONException ignored){}
        web.evaluateJavascript("window.mantaroGpsResult && window.mantaroGpsResult("+org.json.JSONObject.quote(id)+","+result.toString()+")",null);
    }
    @Override protected void onDestroy(){finishGps(null,"Solicitud cancelada");super.onDestroy();}


    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        MessagingService.ensureChannel(this);
        getWindow().setStatusBarColor(0xFF2E7D32);
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setGeolocationEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setSupportMultipleWindows(true);
        web.addJavascriptInterface(new Object() {
            @android.webkit.JavascriptInterface public void requestLocation(String id) { runOnUiThread(() -> startGps(id)); }
            @android.webkit.JavascriptInterface public String token() { return getSharedPreferences("fcm",0).getString("token", ""); }
            @android.webkit.JavascriptInterface public void openLocationPermissions() {
                runOnUiThread(() -> startActivity(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName()))));
            }
            @android.webkit.JavascriptInterface public void openLocationSettings() {
                runOnUiThread(() -> startActivity(new Intent(android.provider.Settings.ACTION_LOCATION_SOURCE_SETTINGS)));
            }
            @android.webkit.JavascriptInterface public boolean locationEnabled() {
                android.location.LocationManager lm = (android.location.LocationManager) getSystemService(LOCATION_SERVICE);
                return lm != null && (lm.isProviderEnabled(android.location.LocationManager.GPS_PROVIDER) || lm.isProviderEnabled(android.location.LocationManager.NETWORK_PROVIDER));
            }
        }, "MantaroNative");
        if (android.os.Build.VERSION.SDK_INT >= 33) requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 1);
        com.google.firebase.messaging.FirebaseMessaging.getInstance().getToken().addOnSuccessListener(t -> getSharedPreferences("fcm",0).edit().putString("token",t).apply());
        androidx.webkit.WebViewAssetLoader loader = new androidx.webkit.WebViewAssetLoader.Builder().addPathHandler("/assets/", new androidx.webkit.WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.setWebViewClient(new WebViewClient() {
            @Override public android.webkit.WebResourceResponse shouldInterceptRequest(WebView v, android.webkit.WebResourceRequest r) { return loader.shouldInterceptRequest(r.getUrl()); }
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, android.webkit.WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("https".equals(u.getScheme()) && "appassets.androidplatform.net".equals(u.getHost())) return false;
                startActivity(new Intent(Intent.ACTION_VIEW, u));
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, android.webkit.ValueCallback<Uri[]> cb, FileChooserParams params) {
                if(photoCallback!=null)photoCallback.onReceiveValue(null);
                photoCallback=cb;
                Intent intent=new Intent(Intent.ACTION_OPEN_DOCUMENT);intent.setType("image/*");intent.addCategory(Intent.CATEGORY_OPENABLE);
                try{startActivityForResult(intent,44);}catch(RuntimeException e){photoCallback.onReceiveValue(null);photoCallback=null;}
                return true;
            }
            @Override public void onGeolocationPermissionsShowPrompt(String origin, android.webkit.GeolocationPermissions.Callback cb) {
                if (!"https://appassets.androidplatform.net".equals(origin)) { cb.invoke(origin,false,false); return; }
                if (checkSelfPermission(android.Manifest.permission.ACCESS_FINE_LOCATION)==android.content.pm.PackageManager.PERMISSION_GRANTED || checkSelfPermission(android.Manifest.permission.ACCESS_COARSE_LOCATION)==android.content.pm.PackageManager.PERMISSION_GRANTED) { cb.invoke(origin,true,false); return; }
                geoCallback=cb; geoOrigin=origin;
                requestPermissions(new String[]{android.Manifest.permission.ACCESS_FINE_LOCATION,android.Manifest.permission.ACCESS_COARSE_LOCATION},2);
            }
            @Override
            public boolean onCreateWindow(WebView v, boolean d, boolean g, Message m) {
                WebView t = new WebView(MainActivity.this);
                t.setWebViewClient(new WebViewClient() {
                    @Override
                    public boolean shouldOverrideUrlLoading(WebView x, android.webkit.WebResourceRequest r) {
                        startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl()));
                        return true;
                    }
                });
                ((WebView.WebViewTransport) m.obj).setWebView(t);
                m.sendToTarget();
                return true;
            }
        });
        web.loadUrl("https://appassets.androidplatform.net/assets/www/real.html");
    }

    @Override protected void onActivityResult(int request,int result,Intent data){
        super.onActivityResult(request,result,data);
        if(request==44&&photoCallback!=null){photoCallback.onReceiveValue(result==RESULT_OK&&data!=null&&data.getData()!=null?new Uri[]{data.getData()}:null);photoCallback=null;}
    }
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] results) {
        super.onRequestPermissionsResult(code,permissions,results);
        if(code==3 && gpsRequest!=null){if(hasLocation())acquireGps();else finishGps(null,"Permiso denegado. Abre los permisos de ubicación.");}
        if(code==2 && geoCallback!=null){boolean allowed=false;for(int r:results) if(r==android.content.pm.PackageManager.PERMISSION_GRANTED) allowed=true;geoCallback.invoke(geoOrigin,allowed,false);geoCallback=null;}
    }
    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
}
