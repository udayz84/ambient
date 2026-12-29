import type { Metadata } from "next";
import { DocumentsPage } from "@/components/documents/DocumentsPage";

export const metadata: Metadata = {
  title: "Documents | Ambient Scientific",
  description:
    "Browse and download Ambient Scientific product briefs, whitepapers, case studies, technical documentation, and SDK packages.",
};

export default function DocumentsRoutePage() {
  return <DocumentsPage />;
}
