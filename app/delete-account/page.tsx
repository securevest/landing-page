import { deleteAccount } from "@/component/deleteAccountData";
import { LegalPage } from "@/component/Legalpage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: deleteAccount.title,
  description: deleteAccount.description,
};

export default function DeleteAccountPage() {
  return <LegalPage doc={deleteAccount} />;
}
