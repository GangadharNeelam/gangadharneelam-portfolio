import { cookies } from "next/headers";
import { getVaultProfileById } from "../data/vaultProfiles";
import { VAULT_COOKIE_NAME, verifySessionToken } from "../lib/vaultAuth";
import VaultClient from "../components/VaultClient";

export const metadata = {
  title: "Private Vault",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function VaultPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(VAULT_COOKIE_NAME)?.value;
  const userId = verifySessionToken(token);
  const initialProfile = userId ? getVaultProfileById(userId) : null;

  return <VaultClient initialProfile={initialProfile} />;
}
