import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Autoplay, Pagination, Navigation, Keyboard, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../itInfra.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";

const whyContent = getSection(page, "infra-why");

const WHY = whyContent.items.map((w) => ({ ...w, desc: w.description, image: resolveAsset(w.image) }));

const WHY_CSS = `
.wc { --wc-blue: #0085B5; --wc-orange: #F58220; --wc-navy: #10243A; --wc-text: #475569; --wc-border: #E2E8F0; }
.wc-wrap { position: relative; width: 100%; max-width: 1400px; margin-inline: auto; }
.wc-swiper { width: 100%; overflow: visible !important; padding: 8px 0 0; }
.wc-swiper .swiper-slide {
  width: min(1040px, 76vw); height: auto; border-radius: 12px; transform-origin: center;
  transition: filter .6s cubic-bezier(.65,0,.35,1), opacity .6s cubic-bezier(.65,0,.35,1), transform .6s cubic-bezier(.65,0,.35,1);
  filter: blur(16px) saturate(.6); opacity: .2; transform: scale(.8); z-index: 1; pointer-events: none; will-change: filter, opacity, transform;
}
.wc-swiper .swiper-slide-prev, .wc-swiper .swiper-slide-next { filter: blur(10px) saturate(.75); opacity: .4; transform: scale(.88); z-index: 2; }
.wc-swiper .swiper-slide-active { filter: none; opacity: 1; transform: scale(1); z-index: 10; pointer-events: auto; }
.wc-card { display: grid; grid-template-columns: 48fr 52fr; min-height: 440px; background: #fff; border: 1px solid var(--wc-border); border-radius: 12px; overflow: hidden; box-shadow: 0 18px 40px -22px rgba(16, 36, 58, .25); }
.wc-img { position: relative; min-width: 0; background: #dfe6ee; }
.wc-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
.wc-content { display: flex; flex-direction: column; justify-content: center; padding: 32px 36px; }
.wc-title { font-family: var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif); font-size: clamp(1.6rem, 2.2vw, 1.95rem); font-weight: 700; line-height: 1.2; color: var(--wc-navy); margin: 0 0 16px; }
.wc-desc { font-family: var(--font-body, Calibri, 'Segoe UI', Arial, sans-serif); font-size: 16px; line-height: 1.6; color: var(--wc-text); margin: 0 0 24px; }
.wc-track { height: 3px; border-radius: 2px; background: var(--wc-border); margin-top: 24px; overflow: hidden; }
.wc-fill { height: 100%; background: var(--wc-orange); }
.wc-nav { position: absolute; top: 50%; transform: translateY(-50%); z-index: 30; width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #fff; color: var(--wc-navy); border: 1px solid var(--wc-border); box-shadow: 0 2px 8px rgba(16, 36, 58, .12); cursor: pointer; transition: background .2s, color .2s, border-color .2s; }
.wc-nav:hover { background: var(--wc-navy); color: #fff; border-color: var(--wc-navy); }
.wc-nav:focus-visible { outline: 3px solid var(--wc-blue); outline-offset: 3px; }
.wc-prev { left: max(8px, calc(50% - min(1040px, 76vw) / 2 - 72px)); }
.wc-next { right: max(8px, calc(50% - min(1040px, 76vw) / 2 - 72px)); }
.wc-dots { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 24px; }
.wc-dots .swiper-pagination-bullet { width: 8px; height: 8px; margin: 0 !important; border-radius: 999px; background: #CBD5E1; opacity: 1; transition: width .3s, background .3s; }
.wc-dots .swiper-pagination-bullet-active { width: 28px; background: var(--wc-blue); }
@media (max-width: 1023px) { .wc-swiper .swiper-slide { width: min(760px, 80vw); } .wc-prev { left: 8px; } .wc-next { right: 8px; } }
@media (max-width: 767px) {
  .wc-wrap { overflow: hidden; padding-bottom: 64px; }
  .wc-swiper .swiper-slide { width: 100%; }
  .wc-swiper .swiper-slide:not(.swiper-slide-active) { visibility: hidden; }
  .wc-card { grid-template-columns: 1fr; min-height: 0; }
  .wc-img { aspect-ratio: 16 / 9; }
  .wc-content { padding: 24px; }
  .wc-nav { top: auto; bottom: 0; transform: none; }
  .wc-prev { left: calc(50% - 116px); } .wc-next { right: calc(50% - 116px); }
  .wc-dots { position: absolute; left: 0; right: 0; bottom: 16px; margin: 0; }
}
@media (prefers-reduced-motion: reduce) { .wc-swiper .swiper-slide { transition: none; } }
`;

/* Same centre-focused carousel used on the Product Engineering page: sharp active card, blurred neighbours */
export function Why() {
  const reduce = useReducedMotion();
  return (
    <section
      className="wc relative overflow-hidden"
      aria-label={whyContent.ariaLabel}
      style={{ background: "#F3F6F9", paddingTop: "clamp(3rem, 5vw, 3.5rem)", paddingBottom: "clamp(3rem, 5vw, 3.5rem)" }}
    >
      <style>{WHY_CSS}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(rgba(0,133,181,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,133,181,0.035) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="relative z-[2] w-full">
        <ScrollReveal className="flex flex-col items-center px-6 text-center" ><div style={{ paddingBottom: "clamp(2rem, 3.5vw, 2.75rem)" }}>
          <h2
            className="m-0 max-w-[54rem]"
            style={{ ...HEADING, fontSize: "clamp(2.1rem, 4.2vw, 3.5rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.035em", color: "#10243A" }}
          >
            {`${whyContent.headingLine} `}<span style={{ color: "#0085B5" }}>{whyContent.headingAccent}</span>
          </h2>
        </div></ScrollReveal>

        <div className="wc-wrap">
          <button type="button" className="wc-nav wc-prev why-prev-btn" aria-label={whyContent.prevLabel}>
            <ChevronLeft size={22} strokeWidth={2.2} />
          </button>
          <button type="button" className="wc-nav wc-next why-next-btn" aria-label={whyContent.nextLabel}>
            <ChevronRight size={22} strokeWidth={2.2} />
          </button>
          <Swiper
            className="wc-swiper"
            modules={[Autoplay, Pagination, Navigation, Keyboard, A11y]}
            slidesPerView="auto"
            centeredSlides
            loop
            loopAdditionalSlides={2}
            spaceBetween={32}
            speed={600}
            grabCursor
            keyboard={{ enabled: true }}
            autoplay={reduce ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            navigation={{ nextEl: ".why-next-btn", prevEl: ".why-prev-btn" }}
            pagination={{ clickable: true, el: ".wc-dots" }}
            onInit={(sw) => sw.slides.forEach((el) => el.setAttribute("aria-hidden", el.classList.contains("swiper-slide-active") ? "false" : "true"))}
            onSlideChange={(sw) => sw.slides.forEach((el) => el.setAttribute("aria-hidden", el.classList.contains("swiper-slide-active") ? "false" : "true"))}
          >
            {WHY.map((w, i) => (
              <SwiperSlide key={w.title}>
                <article className="wc-card">
                  <div className="wc-img">
                    <img src={w.image} alt={w.title} loading="lazy" />
                  </div>
                  <div className="wc-content">
                    <div role="heading" aria-level={3} className="wc-title">{w.title}</div>
                    <p className="wc-desc" style={{ marginBottom: 0 }}>{w.desc}</p>
                    <div className="wc-track" role="progressbar" aria-valuemin={1} aria-valuemax={WHY.length} aria-valuenow={i + 1} aria-label={`${whyContent.progressLabel} ${i + 1} ${whyContent.ofLabel} ${WHY.length}`}>
                      <div className="wc-fill" style={{ width: `${((i + 1) / WHY.length) * 100}%` }} />
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="wc-dots" />
        </div>
      </div>
    </section>
  );
}
