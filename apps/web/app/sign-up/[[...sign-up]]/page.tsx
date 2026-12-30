import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentTenant } from "@/lib/tenant";
import { getCurrentUser } from "@/lib/auth";
import { SignUpForm } from "./sign-up-form";
import { BRAND_NAME, POWERED_BY, PUBLIC_SIGNUP_ENABLED } from "@/lib/brand";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getCurrentTenant();
  if (tenant) {
    return {
      title: `Crear cuenta — ${tenant.name}`,
      icons: tenant.favicon ? { icon: tenant.favicon } : undefined,
    };
  }
  return { title: `Crear cuenta — ${BRAND_NAME}` };
}

/**
 * Tenant-branded sign-up page.
 *
 * Visitar `<slug>.prol.prosuite.pro/sign-up` resuelve el tenant via el header
 * `x-tenant-slug` puesto por `middleware.ts`. El form se renderiza con logo,
 * primaryColor y accentColor del tenant. El hook `databaseHooks.user.create.before`
 * en `lib/auth.ts` además ata el user al tenant durante el sign-up — el visitante
 * que llega de bmb.mx termina como STUDENT del tenant Ibiza sin pasos extra.
 */
export default async function SignUpPage() {
  // Ver el comentario de sign-in: el rebote se decide contra la sesión real,
  // no contra la mera presencia de la cookie.
  // Alta pública apagada en esta instancia: el admin da de alta.
  if (!PUBLIC_SIGNUP_ENABLED) {
    redirect("/sign-in");
  }

  const user = await getCurrentUser();
  if (user) {
    redirect("/dashboard");
  }

  const tenant = await getCurrentTenant();
  return (
    <SignUpForm
      tenant={
        tenant
          ? {
              name: tenant.name,
              logo: tenant.logo,
              primaryColor: tenant.primaryColor,
              accentColor: tenant.accentColor,
            }
          : null
      }
      turnstileSiteKey={process.env.TURNSTILE_SITE_KEY || null}
      poweredBy={POWERED_BY}
      brandName={BRAND_NAME}
    />
  );
}
