import { CONTACT_EMAIL, OPERATOR, type LegalDoc } from "./legalData";

// Update this whenever the text below changes.
const UPDATED = "2026-12-18";

// Public "delete your account" page. Google Play and the App Store ask for
// a link to it. Check each statement against what SecureVest really does.
export const deleteAccount: LegalDoc = {
  title: "Delete your account",
  description:
    "How to ask SecureVest to close your account and delete your data, and what we keep.",
  updated: UPDATED,
  intro: `You can ask ${OPERATOR} to close your SecureVest account and delete your personal data at any time. This page explains how, what we delete, and what we must keep.`,
  other: { label: "Privacy Policy", href: "/privacy" },
  sections: [
    {
      id: "how-to-request",
      title: "How to ask us to delete your account",
      blocks: [
        { type: "p", text: "From inside the app (the quickest way):" },
        {
          type: "ul",
          items: [
            "Open the SecureVest app and sign in.",
            "Go to your Profile and choose Close account.",
            "Confirm with your PIN.",
          ],
        },
        {
          type: "p",
          text: `If you can't sign in, or you no longer have the app, email us at ${CONTACT_EMAIL} from the email address on your account. Use the subject "Delete my account" and include your full name and username so we can find your account.`,
        },
        {
          type: "p",
          text: "Never send us your password, PIN or one-time code. We will never ask for them. We may ask you a few questions to check that the request really comes from you, then we'll confirm by email once it's done.",
        },
      ],
    },
    {
      id: "your-money",
      title: "Before you close your account",
      blocks: [
        {
          type: "p",
          text: "We return the money in your account to you when you close it, subject to the rules of any active savings plan. A fixed savings plan stays locked until it matures, and withdrawing early forfeits interest. Move or withdraw any money you want before you ask us to close your account.",
        },
      ],
    },
    {
      id: "what-we-delete",
      title: "What we delete",
      blocks: [
        {
          type: "p",
          text: "When your account is closed, we delete or anonymise the personal data we don't need to keep, including:",
        },
        {
          type: "ul",
          items: [
            "Your profile details, such as your name, username, email address and phone number.",
            "Your sign-in details and your device and notification information.",
            "Your messages to our support team, where we are not required to keep them.",
          ],
        },
      ],
    },
    {
      id: "what-we-keep",
      title: "What we must keep",
      blocks: [
        {
          type: "p",
          text: "The law requires us, and our partner bank, to keep some records after an account is closed, such as identity verification and transaction records. We keep these only for the period the law requires. After that, we delete them or make them anonymous. During that time we use them only to meet our legal and regulatory duties.",
        },
      ],
    },
    {
      id: "after-closing",
      title: "After your account is closed",
      blocks: [
        {
          type: "p",
          text: "You will no longer be able to sign in or use the account. If you want to use SecureVest again, you can create a new account and verify your identity again.",
        },
      ],
    },
  ],
};
