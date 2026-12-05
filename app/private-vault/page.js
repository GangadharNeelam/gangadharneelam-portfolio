import { redirect } from "next/navigation";

export default function PrivateVaultRedirectPage() {
  redirect("/chosen-family/vault");
}
