import type { Metadata } from "next";
import { CertificatesView } from "./certificates-view";

export const metadata: Metadata = { title: "Certificates" };

export default function MatrixPage() {
  return <CertificatesView />;
}
