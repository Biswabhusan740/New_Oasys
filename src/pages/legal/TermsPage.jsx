import LegalLayout from "./LegalLayout";
import { renderLegalNodes } from "./LegalContent";
import { getSection } from "@/services/content/pageContent";
import page from "@/content/pages/legal/terms-of-service.json";

const header = getSection(page, "terms-of-service-header");

const SECTIONS = page.sections
  .filter((s) => s.id !== "terms-of-service-header")
  .map((s) => ({
    id: s.content.anchorId,
    num: s.content.num,
    title: s.content.title,
    content: renderLegalNodes(s.content.body),
  }));

export default function TermsPage() {
  return (
    <LegalLayout
      title={header.title}
      crumb={header.crumb}
      effective={header.effective}
      updated={header.updated}
      sections={SECTIONS}
      docTitle={page.metadata.title}
      description={page.metadata.description}
      ui={header.ui}
      intro={renderLegalNodes(header.intro)}
    />
  );
}
