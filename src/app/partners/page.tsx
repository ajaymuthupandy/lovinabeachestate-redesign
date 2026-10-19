import LegalPage, { legalMetadata } from "@/components/LegalPage";

export const metadata = legalMetadata("partners");

export default function Page() {
  return <LegalPage slug="partners" />;
}
