import { PageHeader } from "@/components/data/page-header";
import { site } from "@/config/site";

export default function HomePage() {
  return <PageHeader title={site.name} description={site.description} />;
}
