import { Link } from "react-router-dom";
import { images } from "@/features/system/source-pending/site";
import { getSection } from "@/services/content/pageContent";
import page from "@/content/pages/system/source-pending.json";
const content = getSection(page, "source-pending-placeholder");
export function SourcePendingPage({
  title,
  imageKey
}) {
  return <section className="grid min-h-[calc(100vh-76px)] bg-[#17241e] text-white lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-[max(5vw,64px)] lg:py-24">
        <div className="my-20">
          <h1 className="text-[clamp(2rem,1.35rem+2.9vw,3.5rem)] font-semibold leading-[1.12] tracking-[-.03em]">
            {title}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-white/65">
            {content.description}
          </p>
        </div>
        <Link className="arrow-link text-white" to={content.backLink.href}>
          {`${content.backLink.label} `}<span>{content.backLink.arrow}</span>
        </Link>
      </div>
      <div className="min-h-[460px] overflow-hidden">
        <img
    className="h-full w-full object-cover"
    src={images[imageKey]}
    alt={`${title}${content.imageAltSuffix}`}
  />
      </div>
    </section>;
}
export default SourcePendingPage;
