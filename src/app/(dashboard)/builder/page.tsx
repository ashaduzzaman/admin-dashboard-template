import type { Metadata } from "next";
import { BuilderView } from "./builder-view";

export const metadata: Metadata = { title: "Form builder" };

export default function BuilderPage() {
  return <BuilderView />;
}
