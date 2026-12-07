
import { createClient } from "npm:@supabase/supabase-js@2";

// =====================================================
// MANTARO INTEGRAL - PUSH FIREBASE FCM
// =====================================================

const sb = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  }
);

const CHANNEL_ID = "mantaro_eventos";

let cachedToken: {
  token: string;
  expires: number;
} | null = null;

// =====================================================
// 1. RESPUESTAS JSON
// =====================================================

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json"
    }
  });
}

// =====================================================
// 2. REGISTRO DE ERRORES
// =====================================================

function errorDetail(error: unknown) {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message
    };
  }

  return error;
}

// =====================================================
// 3. CODIFICACION BASE64 URL
// =====================================================

function base64url(data: ArrayBuffer | string) {
  const bytes =
    typeof data === "string"
      ? new TextEncoder().encode(data)
      : new Uint8Array(data);

  let result = "";

  bytes.forEach((byte) => {
    result += String.fromCharCode(byte);
  });

  return btoa(result)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// =====================================================
// 4. OBTENER CREDENCIALES FIREBASE
// =====================================================

function getFirebaseAccount() {
  const raw = Deno.env.get("FCM_SERVICE_ACCOUNT");

  if (!raw) {
    throw new Error("Falta FCM_SERVICE_ACCOUNT");
  }

  const account = JSON.parse(raw);

  if (
    !account.project_id ||
    !account.client_email ||
    !account.private_key
  ) {
    throw new Error(
      "FCM_SERVICE_ACCOUNT incompleto"
    );
  }

  return account;
}

// =====================================================
// 5. GENERAR TOKEN DE ACCESO GOOGLE
// =====================================================

async function getAccessToken(account: any) {
  const now = Math.floor(Date.now() / 1000);

  if (
    cachedToken &&
    cachedToken.expires - 60 > now
  ) {
    return cachedToken.token;
  }

  const header = base64url(
    JSON.stringify({
      alg: "RS256",
      typ: "JWT"
    })
  );

  const claims = base64url(
    JSON.stringify({
      iss: account.client_email,
      scope:
        "https://www.googleapis.com/auth/firebase.messaging",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600
    })
  );

  const pem = String(account.private_key)
    .replace(/-----[^-]+-----/g, "")
    .replace(/\s+/g, "");

  const der = Uint8Array.from(
    atob(pem),
    (character) => character.charCodeAt(0)
  );

  const key = await crypto.subtle.importKey(
    "pkcs8",
    der,
    {
      name: "RSASSA-PKCS1-v1_5",
      hash: "SHA-256"
    },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(
      `${header}.${claims}`
    )
  );

  const assertion =
    `${header}.${claims}.${base64url(signature)}`;

  const response = await fetch(
    "https://oauth2.googleapis.com/token",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        grant_type:
          "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion
      }),
      signal: AbortSignal.timeout(15000)
    }
  );

  const result = await response.json();

  if (!response.ok || !result.access_token) {
    throw new Error(
      `Google OAuth HTTP ${response.status}: ${
        result.error ?? "Token no disponible"
      }`
    );
  }

  cachedToken = {
    token: result.access_token,
    expires: now + (result.expires_in ?? 3600)
  };

  return cachedToken.token;
}

// =====================================================
// 6. ENVIAR NOTIFICACION A FIREBASE
// =====================================================

async function sendPush(
  account: any,
  accessToken: string,
  deviceToken: string,
  notification: any
) {
  const response = await fetch(
    `https://fcm.googleapis.com/v1/projects/${account.project_id}/messages:send`,
    {
      method: "POST",

      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message: {
          token: deviceToken,

          notification: {
            title: String(notification.title),
            body: String(notification.body ?? "")
          },

          data: {
            event_id: String(notification.id),
            notification_id: String(notification.id),
            kind: String(notification.kind ?? ""),
            title: String(notification.title),
            body: String(notification.body ?? ""),
            target_type: String(
              notification.target_type ?? ""
            ),
            target_id: String(
              notification.target_ref ?? ""
            )
          },

          android: {
            priority: "HIGH",
            ttl: "86400s",

            notification: {
              channel_id: CHANNEL_ID,
              icon: "ic_notification_sprout",
              color: "#2E7D32",
              sound: "default",
              notification_priority: "PRIORITY_HIGH",
              visibility: "PRIVATE",
              default_vibrate_timings: true,
              tag: String(notification.id)
            }
          }
        }
      }),

      signal: AbortSignal.timeout(15000)
    }
  );

  const result = await response.json();

  if (!response.ok) {
    const fcmCode = result.error?.details?.find(
      (detail: any) => detail.errorCode
    )?.errorCode;

    console.error(
      "FCM_ERROR",
      JSON.stringify({
        http: response.status,
        status: result.error?.status,
        code: fcmCode,
        notification_id: notification.id
      })
    );

    return {
      success: false,
      code: fcmCode ?? result.error?.status,
      http: response.status
    };
  }

  console.log(
    "FCM_ENVIADO",
    JSON.stringify({
      notification_id: notification.id,
      message_id: result.name
    })
  );

  return {
    success: true,
    message_id: result.name
  };
}

// =====================================================
// 7. PROCESAR NOTIFICACIONES PENDIENTES
// =====================================================

async function processNotifications() {
  // Cargar credenciales solo cuando haya un envío real.

  const since = new Date(
    Date.now() - 24 * 60 * 60 * 1000
  ).toISOString();

  const { data: notifications, error } = await sb
    .from("notifications")
    .select(
      "id,user_id,kind,title,body,target_type,target_ref"
    )
    .eq("direction", "in")
    .contains("channels", ["app"])
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    throw { stage: "notifications.select", ...error };
  }

  let sent = 0;
  let failed = 0;
  let skipped = 0;
  let noDevice = 0;
  let uncertain = 0;

  const started = Date.now();

  for (const notification of notifications ?? []) {
    if (Date.now() - started > 20000) break;

    // Buscar celulares del usuario destinatario.

    const { data: devices, error: deviceError } =
      await sb
        .from("device_tokens")
        .select("device_id,token")
        .eq("user_id", notification.user_id)
        .not("token", "is", null);

    if (deviceError) {
      throw { stage: "device_tokens.select", ...deviceError };
    }

    if (!devices?.length) {
      noDevice++;
      continue;
    }

    for (const device of devices) {
      if (Date.now() - started > 20000) break;

      if (!device.token) {
        skipped++;
        continue;
      }

      // Comprobar si ya fue procesada.

      const { data: existing, error: checkError } =
        await sb
          .from("push_delivery")
          .select("notification_id")
          .eq("notification_id", notification.id)
          .eq("device_id", device.device_id)
          .maybeSingle();

      if (checkError) throw { stage: "push_delivery.select", ...checkError };

      if (existing) {
        skipped++;
        continue;
      }

      const account = getFirebaseAccount();
      const accessToken = await getAccessToken(account);

      // Reservar el envio para evitar duplicados.

      const { error: claimError } = await sb
        .from("push_delivery")
        .insert({
          notification_id: notification.id,
          device_id: device.device_id
        });

      if (claimError) {
        if (claimError.code === "23505") {
          skipped++;
          continue;
        }

        throw { stage: "push_delivery.insert", ...claimError };
      }

      let result;

      try {
        result = await sendPush(
          account,
          accessToken,
          device.token,
          notification
        );
      } catch (sendError) {
        // Si no conocemos el resultado del envio,
        // conservar la reserva para evitar duplicados.

        uncertain++;

        console.error(
          "FCM_RESULTADO_INCIERTO",
          JSON.stringify({
            notification_id: notification.id,
            error: errorDetail(sendError)
          })
        );

        continue;
      }

      if (result.success) {
        sent++;
        continue;
      }

      failed++;

      // Firebase confirmo que el envio fallo.
      // Liberar la reserva para permitir reintentos.

      const { error: releaseError } = await sb
        .from("push_delivery")
        .delete()
        .eq("notification_id", notification.id)
        .eq("device_id", device.device_id);

      if (releaseError) throw releaseError;

      // Desactivar un token que Firebase confirme
      // como no registrado, sin borrar el dispositivo.

      if (result.code === "UNREGISTERED") {
        const { error: tokenError } = await sb
          .from("device_tokens")
          .update({ token: null })
          .eq("device_id", device.device_id)
          .eq("token", device.token);

        if (tokenError) throw tokenError;
      }
    }
  }

  return {
    success: failed === 0 && uncertain === 0,
    notifications: notifications?.length ?? 0,
    sent,
    failed,
    skipped,
    no_device: noDevice,
    uncertain
  };
}

// =====================================================
// 8. SERVIDOR EDGE FUNCTION
// =====================================================

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return json(
      { error: "Metodo no permitido" },
      405
    );
  }

  // Seguridad del proceso automatico.

  const secret = Deno.env.get("WORKER_SECRET");

  const receivedSecret =
    req.headers.get("x-worker-secret");

  if (!secret || receivedSecret !== secret) {
    console.error("WORKER_SECRET no valido");

    return json(
      { error: "Unauthorized" },
      401
    );
  }

  try {
    const result = await processNotifications();

    console.log(
      "PUSH_RESULTADO",
      JSON.stringify(result)
    );

    return json(result);

  } catch (error) {
    console.error(
      "PUSH_ERROR_DETALLADO",
      JSON.stringify(errorDetail(error))
    );

    return json(
      {
        success: false,
        error: "Error procesando notificaciones push"
      },
      500
    );
  }
});
