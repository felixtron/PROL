import { auth } from "@/lib/auth";
import { PUBLIC_SIGNUP_ENABLED } from "@/lib/brand";
import { toNextJsHandler } from "better-auth/next-js";

const { GET: authGET, POST: authPOST } = toNextJsHandler(auth);

// Alta pública apagada por instancia (PUBLIC_SIGNUP_ENABLED=false).
function guardSignup(req: Request): Response | null {
  if (PUBLIC_SIGNUP_ENABLED) return null;
  if (!new URL(req.url).pathname.startsWith("/api/auth/sign-up")) return null;
  return Response.json(
    { error: "El registro público está deshabilitado." },
    { status: 403 },
  );
}

const handlers = { GET: authGET, POST: authPOST };
export async function GET(req: Request) {
  return guardSignup(req) ?? handlers.GET(req);
}
export async function POST(req: Request) {
  return guardSignup(req) ?? handlers.POST(req);
}
