import ResourceLayout from "../../components/ResourceChrome";

/**
 * White Papers — placeholder page. The full design and content
 * will be added later; the route and menu entries are already live.
 */
export default function WhitePapersPage() {
  return (
    <ResourceLayout>
      <section
        className="mx-auto flex min-h-[60vh] max-w-[1180px] flex-col justify-center px-6 pb-24 pt-36"
        style={{ fontFamily: "var(--font-body, Calibri, sans-serif)" }}
      >
        <h1
          className="max-w-3xl font-semibold text-[#0F2A45]"
          style={{ fontFamily: "var(--font-heading, 'Helvetica Neue', sans-serif)", fontSize: "var(--font-hero-size)", lineHeight: "var(--font-hero-line-height)", letterSpacing: "var(--font-hero-letter-spacing)" }}
        >
          White Papers
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
          In-depth research and engineering perspectives from OASYS are coming soon.
        </p>
      </section>
    </ResourceLayout>
  );
}
