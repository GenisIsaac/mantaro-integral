package com.mantaro.integral;
import android.app.*;
import android.content.*;
import android.graphics.BitmapFactory;
import android.os.Build;
import androidx.core.app.NotificationCompat;
public class MessagingService extends com.google.firebase.messaging.FirebaseMessagingService {
 static final String CHANNEL="mantaro_eventos";
 static void ensureChannel(Context c){if(Build.VERSION.SDK_INT>=26){NotificationChannel ch=new NotificationChannel(CHANNEL,"Avisos agrícolas",NotificationManager.IMPORTANCE_HIGH);ch.setDescription("Compras, transporte y alertas de Mantaro Integral");c.getSystemService(NotificationManager.class).createNotificationChannel(ch);}}
 @Override public void onNewToken(String token){getSharedPreferences("fcm",0).edit().putString("token",token).apply();}
 @Override public void onMessageReceived(com.google.firebase.messaging.RemoteMessage m){
 ensureChannel(this);
 if(Build.VERSION.SDK_INT>=33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=android.content.pm.PackageManager.PERMISSION_GRANTED)return;
 String title=m.getNotification()!=null?m.getNotification().getTitle():m.getData().get("title");
 String body=m.getNotification()!=null?m.getNotification().getBody():m.getData().get("body");
 if(title==null)title="Mantaro Integral";if(body==null)body="Tienes un nuevo aviso.";
 Intent intent=new Intent(this,MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
 int id=(int)System.currentTimeMillis();
 PendingIntent tap=PendingIntent.getActivity(this,id,intent,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
 getSystemService(NotificationManager.class).notify(id,new NotificationCompat.Builder(this,CHANNEL).setSmallIcon(R.drawable.ic_notification_sprout).setLargeIcon(BitmapFactory.decodeResource(getResources(),R.mipmap.ic_launcher)).setColor(0xFF2E7D32).setContentTitle(title).setContentText(body).setStyle(new NotificationCompat.BigTextStyle().bigText(body)).setContentIntent(tap).setPriority(NotificationCompat.PRIORITY_HIGH).setDefaults(NotificationCompat.DEFAULT_ALL).setAutoCancel(true).build());
 }
}