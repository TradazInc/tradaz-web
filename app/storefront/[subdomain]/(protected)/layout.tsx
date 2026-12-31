import { LayoutContainer } from "@/components/shared/LayoutContainer";
import { SESSION_KEY } from "@/data/cacheKeys";
import { getRole, requireSession } from "@/server/auth";
import { cache } from "@/utilities/cacheKey";
import { hasRole } from "@/utilities/hasRole";
import { forbidden, unauthorized } from "next/navigation";
import { SWRConfig, unstable_serialize } from "swr";

export default async function CustomerLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ subdomain: string }>;
}>) {
  const { subdomain } = await params;

  const session = await requireSession();
  const role = await getRole({ organizationSlug: subdomain });

  // Not a member of this store yet. Signing in here joins it
  if (!role) unauthorized();

  // Owners and staff. Signing in wouldn't change their role
  // if (!hasRole(role, "customer")) forbidden();

  return (
    <LayoutContainer>
      <SWRConfig
        value={{
          fallback: {
            [unstable_serialize(cache.key(SESSION_KEY))]: session,
          },
        }}
      >
        {children}
      </SWRConfig>
    </LayoutContainer>
  );
}
