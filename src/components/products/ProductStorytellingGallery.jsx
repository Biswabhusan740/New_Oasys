import { Link } from "react-router-dom";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import "./ProductStorytellingGallery.css";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Landmark,
  Link2,
  LockKeyhole,
  ShieldCheck,
  Users
} from "lucide-react";
const TRUST_ITEMS = [
  { title: "Enterprise Ready", detail: "Secure & Reliable", Icon: ShieldCheck },
  { title: "State Data Center", detail: "(SDC)", Icon: Landmark },
  { title: "Air-Gapped", detail: "Deployment", Icon: LockKeyhole },
  { title: "ISO Certified", detail: "Standards", Icon: BadgeCheck },
  { title: "Multi Department", detail: "Support", Icon: Users },
  { title: "Aadhaar Integration", detail: "Identity Ready", Icon: Link2 }
];
function ProductSelector({
  product,
  index,
  active,
  onClick
}) {
  return <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`group flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-left shadow-[0_8px_24px_rgba(47,76,151,0.07)] backdrop-blur-md transition-all duration-200 ${active ? "border-blue-300 bg-white shadow-[0_12px_28px_rgba(47,76,151,0.14)]" : "border-white/80 bg-white/70 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white"}`}
  >
      <span
    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[10px] font-bold"
    style={{ color: product.color, backgroundColor: `${product.color}15` }}
  >
        {product.num}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-bold text-[#111b3b]">
          {product.id === "vims-o" ? "VIMS-O" : product.name}
        </span>
        <span className="block truncate text-[10px] font-medium text-slate-500">
          {product.category.split("//")[0].trim()}
        </span>
      </span>
      <span className="ml-auto h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: product.color }} />
      <span className="sr-only">Select product {index + 1}</span>
    </button>;
}
function ProductMockupTransition({ children }) {
  const isPresent = useIsPresent();
  return <motion.div
    className={`product-storytelling-mockup ${isPresent ? "product-storytelling-mockup--entering" : "product-storytelling-mockup--exiting"} relative w-full`}
    initial={{ opacity: 0, scale: 0.9, filter: "blur(12px)" }}
    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
    exit={{ opacity: 0, scale: 0.9, filter: "blur(12px)" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
  >
      {children}
    </motion.div>;
}
function EmployeePhoneScreen() {
  return <div
    role="img"
    aria-label="People-O employee mobile app mockup"
    className="h-full w-full overflow-hidden rounded-[14%] bg-[#f8fafd] text-slate-950"
    style={{ containerType: "inline-size" }}
  >
      <div className="h-full px-[6%] pt-[5%]">
        <div className="flex items-center gap-[5%]">
          <span
    className="grid aspect-square w-[18%] shrink-0 place-items-center rounded-[24%] bg-[#1657ff] font-black text-white"
    style={{ fontSize: "clamp(5px, 7cqi, 9px)" }}
  >
            P
          </span>
          <span className="min-w-0">
            <span
    className="block truncate font-extrabold leading-tight"
    style={{ fontSize: "clamp(5px, 7cqi, 9px)" }}
  >
              People-O
            </span>
            <span
    className="block truncate font-bold uppercase tracking-wide text-[#1657ff]"
    style={{ fontSize: "clamp(4px, 4.5cqi, 6px)" }}
  >
              Employee app
            </span>
          </span>
        </div>

        <div className="mt-[8%]">
          <p
    className="font-medium text-slate-500"
    style={{ fontSize: "clamp(4px, 5cqi, 6px)" }}
  >
            Good morning, Ananya
          </p>
          <p
    className="mt-[1%] font-extrabold leading-tight"
    style={{ fontSize: "clamp(5px, 7cqi, 9px)" }}
  >
            Your workday at a glance
          </p>
        </div>

        <div className="mt-[5%] rounded-[8%] bg-gradient-to-br from-[#1657ff] to-[#0b3fd6] p-[6%] text-white shadow-md">
          <p
    className="font-semibold uppercase tracking-wider text-blue-100"
    style={{ fontSize: "clamp(4px, 4.5cqi, 6px)" }}
  >
            Net pay this month
          </p>
          <p
    className="mt-[2%] font-extrabold leading-none"
    style={{ fontSize: "clamp(7px, 12cqi, 14px)" }}
  >
            ₹68,450
          </p>
          <p
    className="mt-[3%] text-blue-100"
    style={{ fontSize: "clamp(4px, 4.5cqi, 6px)" }}
  >
            Payslip available · May 2025
          </p>
        </div>

        <div className="mt-[5%] grid grid-cols-2 gap-[4%]">
          {[
    ["Attendance", "Present", "bg-emerald-100 text-emerald-700"],
    ["Leave balance", "12 days", "bg-amber-100 text-amber-700"],
    ["Payslips", "View latest", "bg-blue-100 text-blue-700"],
    ["My requests", "2 updates", "bg-violet-100 text-violet-700"]
  ].map(([label, value, color]) => <div key={label} className="min-w-0 rounded-[8%] border border-slate-200 bg-white p-[5%]">
              <span
    className={`inline-block max-w-full truncate rounded-full px-[5%] py-[2%] font-bold ${color}`}
    style={{ fontSize: "clamp(4px, 4cqi, 5px)" }}
  >
                {label}
              </span>
              <p
    className="mt-[4%] truncate font-bold text-slate-800"
    style={{ fontSize: "clamp(4px, 5cqi, 6px)" }}
  >
                {value}
              </p>
            </div>)}
        </div>
      </div>
    </div>;
}
export function ProductStorytellingGallery({
  items,
  activeIndex,
  onSelect
}) {
  const activeProduct = items[activeIndex];
  const otherProducts = items.map((product, index) => ({ product, index })).filter(({ index }) => index !== activeIndex);
  const goTo = (direction) => {
    onSelect((activeIndex + direction + items.length) % items.length);
  };
  return <section
    id="deep-dive-gallery"
    aria-labelledby="storytelling-gallery-title"
    className="relative isolate overflow-hidden border-y border-[#e6edf8] bg-[#f7f9ff] text-[#111b3b] lg:min-h-screen"
  >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(255,255,255,0.98)_0%,rgba(248,250,255,0.96)_42%,rgba(230,239,255,0.9)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.8)_0%,transparent_38%,rgba(210,225,250,0.22)_72%,rgba(255,255,255,0.55)_100%)]" />
        <div className="absolute -left-[22%] top-[25%] h-[38rem] w-[38rem] rounded-full bg-white/70 blur-[110px]" />
        <div className="absolute -right-[20%] top-[34%] h-[42rem] w-[42rem] rounded-full bg-[#dce8ff]/45 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1480px] px-5 pb-8 pt-24 sm:px-8 sm:pt-24 lg:px-10 lg:pb-12 lg:pt-28">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[620px]">
            <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#3655ff] sm:text-xs">
              SECTION 02 // STORYTELLING GALLERY
            </p>
            <h2
    id="storytelling-gallery-title"
    className="text-[clamp(2.4rem,5vw,4.7rem)] font-extrabold leading-[0.96] tracking-[-0.055em] text-[#10183a]"
  >
              Explore Our
              <br />
              <span className="text-[#273de5]">Digital Solutions</span>
            </h2>
            <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-[#536384] sm:text-base">
              Innovative products designed to empower businesses, government and communities.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 lg:mb-1 lg:min-w-[380px] lg:justify-end">
            <div className="min-w-0" aria-live="polite">
              <p className="truncate text-base font-extrabold text-[#10183a] sm:text-lg">
                {activeProduct.id === "vims-o" ? "VIMS-O" : activeProduct.name}
              </p>
              <p className="max-w-[220px] truncate text-xs font-medium text-[#5266a4] sm:max-w-[280px]">
                {activeProduct.category.split("//")[1]?.trim() ?? activeProduct.category}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
    type="button"
    onClick={() => goTo(-1)}
    aria-label="Previous product"
    className="grid h-10 w-10 place-items-center rounded-full border border-white bg-white/80 text-[#17203f] shadow-[0_6px_18px_rgba(47,76,151,0.12)] transition hover:-translate-y-0.5 hover:bg-white"
  >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[52px] text-center font-mono text-[11px] font-bold text-[#17203f]">
                {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button
    type="button"
    onClick={() => goTo(1)}
    aria-label="Next product"
    className="grid h-10 w-10 place-items-center rounded-full border border-white bg-white/80 text-[#17203f] shadow-[0_6px_18px_rgba(47,76,151,0.12)] transition hover:-translate-y-0.5 hover:bg-white"
  >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {items.map((product, index) => <ProductSelector
    key={product.id}
    product={product}
    index={index}
    active={index === activeIndex}
    onClick={() => onSelect(index)}
  />)}
        </div>

        <div className="relative mt-3 grid items-center gap-5 lg:mt-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,4.8fr)_minmax(0,1.2fr)] lg:gap-8">
          <div className="z-10 hidden flex-col gap-7 lg:flex">
            {otherProducts.slice(0, 3).map(({ product, index }) => <ProductSelector
    key={product.id}
    product={product}
    index={index}
    active={false}
    onClick={() => onSelect(index)}
  />)}
          </div>

          <div className="relative z-10 mx-auto w-full min-w-0 max-w-[920px]">
            <div
    className={`pointer-events-none absolute -inset-x-8 top-8 bottom-4 rounded-[50%] blur-3xl ${activeProduct.id === "meetatime" ? "bg-violet-300/40" : activeProduct.id === "sales-o" ? "bg-[#0002ce]" : "bg-blue-300/30"}`}
  />
            <AnimatePresence mode="wait" initial={false}>
              <ProductMockupTransition key={activeProduct.id}>
                {activeProduct.id === "meetatime" ? <img
    src="/images/products/iphone-15-pro-meetatime.svg"
    alt="MeetaTime appointment management app displayed on two iPhone 15 Pro devices"
    draggable={false}
    loading="eager"
    decoding="async"
    className="block h-auto w-full select-none"
    style={{
      filter: "saturate(1.35) contrast(1.08) brightness(1.02) drop-shadow(0 26px 40px rgba(60, 39, 130, 0.2))"
    }}
  /> : activeProduct.id === "sales-o" ? <img
    src="/images/products/iphone-16-pro-sales-o.svg"
    alt="Sales-O field operations app displayed on an iPhone 16 Pro"
    draggable={false}
    loading="eager"
    decoding="async"
    className="mx-auto block h-auto w-full max-w-[500px] select-none object-contain"
    style={{
      maxHeight: "min(72vh, 680px)",
      filter: "saturate(1.35) contrast(1.08) brightness(1.02) drop-shadow(0 26px 40px rgba(0, 2, 206, 0.2))"
    }}
  /> : <div className="relative w-full">
                    <img
    src="/images/products/product-device-mockup.png"
    alt=""
    aria-hidden="true"
    draggable={false}
    className="pointer-events-none block h-auto w-full select-none"
  />
                    <div
    className="absolute left-[31.1%] top-[19.1%] h-[43.6%] w-[40.5%] overflow-hidden bg-[#0a0f1d]"
    style={{ clipPath: "polygon(1% 7%, 100% 0%, 94% 98%, 0% 100%)" }}
  >
                      <div className="absolute left-0 top-0 w-[238%] origin-top-left scale-[0.42]">
                        {activeProduct.cockpit}
                      </div>
                    </div>
                    <div className="absolute left-[69.8%] top-[44.1%] z-20 h-[37.7%] w-[15%] overflow-hidden rounded-b-[10%]">
                      <EmployeePhoneScreen />
                    </div>
                  </div>}
              </ProductMockupTransition>
            </AnimatePresence>
          </div>

          <div className="z-10 hidden flex-col gap-7 lg:flex">
            {otherProducts.slice(3, 6).map(({ product, index }) => <ProductSelector
    key={product.id}
    product={product}
    index={index}
    active={false}
    onClick={() => onSelect(index)}
  />)}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="grid flex-1 grid-cols-2 overflow-hidden rounded-[22px] border border-white/90 bg-white/65 shadow-[0_12px_34px_rgba(49,75,140,0.1)] backdrop-blur-xl sm:grid-cols-3 xl:grid-cols-6">
            {TRUST_ITEMS.map(({ title, detail, Icon }, index) => <div
    key={title}
    className={`flex min-w-0 items-center gap-2.5 px-3 py-3 sm:px-4 ${index % 2 === 0 ? "" : "border-l border-blue-100/80"} xl:border-l xl:border-blue-100/80 xl:first:border-l-0`}
  >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#e6edff] text-[#3151ff]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[10px] font-bold text-[#17203f] sm:text-[11px]">
                    {title}
                  </span>
                  <span className="block truncate text-[9px] font-medium text-[#63729c]">
                    {detail}
                  </span>
                </span>
              </div>)}
          </div>

          <Link
    to={activeProduct.href}
    className="oasys-cta oasys-cta--primary shrink-0 justify-center gap-3 rounded-full px-6 shadow-[0_12px_24px_rgba(49,61,239,0.28)]"
  >
            <span>Explore Product</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>;
}
