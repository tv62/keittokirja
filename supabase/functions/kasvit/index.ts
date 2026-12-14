// Supabase Edge Function "kasvit": push-ilmoitukset ja kalenteri (ks. server.ts ja KASVIT.md).
import { handle } from "./server.ts";

Deno.serve(async (req: Request) => {
  try {
    return await handle(req, Deno.env.toObject());
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: String(e).slice(0, 300) }), {
      status: 500, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    });
  }
});
