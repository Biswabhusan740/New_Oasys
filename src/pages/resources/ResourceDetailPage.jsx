import { motion, useScroll } from "motion/react";
import { ScrollMarquee } from "./CaseStudiesMotion";
import CaseStudyHero from "./CaseStudyHero";
import { Navigate, useParams } from "react-router-dom";
import {
  blogContent,
  careersContent,
  caseStudiesContent,
  pressContent,
  webinarsContent
} from "../../data/resourceCenter";
import { EditorialImage, Reveal, TextLink } from "../../components/Editorial";
import ResourceLayout from "../../components/ResourceChrome";
import BlogArticleDetail from "./BlogArticleDetail";
import PressReleaseDetail from "./PressReleaseDetail";
import blogPage from "@/content/pages/resources/blog-detail.json";
import pressPage from "@/content/pages/resources/press-detail.json";
import webinarPage from "@/content/pages/resources/webinar-detail.json";
import caseStudyPage from "@/content/pages/resources/case-study-detail.json";
import { getSection } from "@/services/content/pageContent";

const notFoundRedirects = {
  blog: getSection(blogPage, "blog-detail-not-found").redirectTo,
  press: getSection(pressPage, "press-detail-not-found").redirectTo,
  webinar: getSection(webinarPage, "webinar-detail-not-found").redirectTo,
  "case-study": getSection(caseStudyPage, "case-study-detail-not-found").redirectTo
};
// Career job detail has no template page in the manifest; it keeps the Resource Center fallback.
const defaultNotFoundRedirect = "/resources";
const webinarHeading = getSection(webinarPage, "webinar-detail-heading");
const webinarStage = getSection(webinarPage, "webinar-detail-video-stage");
const webinarSidebar = getSection(webinarPage, "webinar-detail-sidebar");
const webinarResources = getSection(webinarPage, "webinar-detail-resources");
const webinarCta = getSection(webinarPage, "webinar-detail-cta");
const caseBody = getSection(caseStudyPage, "case-study-detail-body");
const caseNext = getSection(caseStudyPage, "case-study-detail-next-project");
export default function ResourceDetailPage({
  kind,
  slug: providedSlug
}) {
  const { slug: routeSlug } = useParams();
  const slug = providedSlug ?? routeSlug ?? "";
  const { scrollYProgress } = useScroll();
  const article = kind === "blog" ? [blogContent.featured, ...blogContent.articles].find((item) => item.slug === slug) : void 0;
  const study = kind === "case-study" ? [caseStudiesContent.featured, ...caseStudiesContent.studies].find(
    (item) => item.slug === slug
  ) : void 0;
  const release = kind === "press" ? pressContent.items.find((item) => item.slug === slug) : void 0;
  const job = kind === "career" ? careersContent.jobs.find((item) => item.id === slug) : void 0;
  const webinar = kind === "webinar" ? webinarsContent.past[Math.max(0, Number(slug) - 1)] : void 0;
  if (!article && !study && !release && !job && !webinar) {
    return <Navigate to={notFoundRedirects[kind] ?? defaultNotFoundRedirect} replace />;
  }
  const title = article?.title ?? study?.title ?? release?.title ?? job?.title ?? webinar?.title ?? "Resource";
  const summary = article?.excerpt ?? study?.summary ?? release?.summary ?? job?.summary ?? webinar?.description ?? "";
  const image = article?.image ?? study?.image ?? release?.image ?? webinar?.image ?? careersContent.heroImage;
  if (article) {
    return <BlogArticleDetail article={article} />;
  }
  if (release) {
    return (
      <PressReleaseDetail release={release} allReleases={pressContent.items} />
    );
  }
  if (job) {
    return <ResourceLayout>
        <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} />
        <article className="detail-page job-detail">
          <a className="detail-back" href="/contact/careers">
            ← All open positions
          </a>
          <h1>{job.title}</h1>
          <div className="detail-meta">
            <span>{job.location}</span>
            <span>{job.experience}</span>
            <span>{job.employmentType}</span>
          </div>
          <p className="detail-intro">{job.summary}</p>
          <div className="job-detail-body">
            <aside>
              <TextLink href="mailto:careers@oasystspl.com">Apply now</TextLink>
            </aside>
            <div>
              <h2>What you’ll work on</h2>
              <p>
                Help design, build, test, and launch reliable software systems from start to finish.
              </p>
              <h2>What we’re looking for</h2>
              <p>
                Strong problem-solving skills, teamwork, attention to detail, and clear communication.
              </p>
              <h2>Working at Oasys</h2>
              <p>
                Our engineers, security specialists, designers, and domain experts work closely
                together to solve real-world problems.
              </p>
            </div>
          </div>
        </article>
      </ResourceLayout>;
  }
  if (webinar) {
    return <ResourceLayout>
        <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} />
        <article className="webinar-detail">
          <a className="detail-back" href={webinarHeading.backLink.href}>
            {webinarHeading.backLink.label}
          </a>
          <div className="webinar-detail-heading">
            <div>
              <h1>{webinar.title}</h1>
            </div>
            <div>
              <span>{webinar.duration}</span>
              <span>{webinar.speaker.name}</span>
              <span>
                {new Date(webinar.startsAt).toLocaleDateString("en", {
      dateStyle: "long",
      timeZone: "Asia/Kolkata"
    })}
              </span>
            </div>
          </div>
          <section className="webinar-video-stage" id="watch">
            <img src={webinar.image.src} alt={webinar.image.alt} />
            <div>
              <span>{webinarStage.badge}</span>
              <a href={webinarStage.link.href}>{webinarStage.link.label}</a>
            </div>
          </section>
          <div className="webinar-detail-grid">
            <aside>
              <span>{webinarSidebar.title}</span>
              {webinarSidebar.links.map((link) => (
                <a key={link.href} href={link.href}>{link.label}</a>
              ))}
            </aside>
            <div>
              <section className="webinar-summary" id="article">
                <p>{webinar.description}</p>
              </section>
              <section className="webinar-speaker-detail" id="speaker">
                <h2>{webinar.speaker.name}</h2>
                <p>{webinar.speaker.role}</p>
              </section>
              <section className="webinar-resources" id="resources">
                {webinarResources.items.map((item) => (
                  <a key={item.href} href={item.href}>
                    <span>{item.label}</span>
                    <b>{item.title}</b>
                    <i>{item.icon}</i>
                  </a>
                ))}
              </section>
            </div>
          </div>
        </article>
        <section className="single-cta publication-width">
          <h2>{webinarCta.heading}</h2>
          <a href={webinarCta.button.href} className="btn-primary-oasys">
            <span>{webinarCta.button.label}</span>
            <span className="circle">{webinarCta.button.icon}</span>
          </a>
        </section>
      </ResourceLayout>;
  }
  return <ResourceLayout>
      <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} />
      <article className={`detail-page${kind === "case-study" ? " detail-page--case" : ""}`}>
        {study ? <CaseStudyHero key={study.slug} slug={study.slug} title={study.title} summary={study.summary} client={study.client} sector={study.sector} image={study.image} /> : <>
        <a
    className="detail-back"
    href={kind === "case-study" ? "/case-studies" : kind === "press" ? "/press" : kind === "webinar" ? "/webinar" : "/blog"}
  >
          {kind === "press" ? "\u2190 Back to press releases" : kind === "case-study" ? "\u2190 All case studies" : "\u2190 Back to blog"}
        </a>
        <h1>{title}</h1>
        <p className="detail-intro">{summary}</p>
        <div className="detail-meta">
          {article && <>
              <span>{article.author.name}</span>
              <span>{article.publishedAt}</span>
              <span>{article.readingTime}</span>
            </>}
          {release && <>
              <span>OASYS Newsroom</span>
              <span>{release.publishedAt}</span>
            </>}
          {webinar && <>
              <span>{webinar.speaker.name}</span>
              <span>{webinar.duration}</span>
            </>}
        </div>
        <EditorialImage src={image.src} alt={image.alt} className="detail-hero-image" />
        </>}
        {study && <div className="article-layout">
            <div className="article-copy">
              <Reveal>
                <section id={caseBody.context.id}>
                  <h2>{caseBody.context.heading}</h2>
                  <p>{study.client}</p>
                </section>
              </Reveal>
              <Reveal>
                <section id={caseBody.approach.id}>
                  <h2>{caseBody.approach.heading}</h2>
                  <p>{study.approach}</p>
                </section>
              </Reveal>
              <Reveal>
                <section id={caseBody.outcome.id}>
                  <h2>{caseBody.outcome.heading}</h2>
                  <p>{study.outcome}</p>
                </section>
              </Reveal>
            </div>
          </div>}
        {release && <section className="article-copy publication-width">
            <p>{release.content}</p>
          </section>}
      </article>
      {kind === "case-study" ? (() => {
        const all = [caseStudiesContent.featured, ...caseStudiesContent.studies];
        const i = all.findIndex((item) => item.slug === slug);
        const next = all[(i + 1) % all.length];
        if (!next || next.slug === slug) return null;
        return <a href={`/case-studies/${next.slug}`} className="next-project" aria-label={`${caseNext.ariaLabelPrefix}${next.title}`}>
            <ScrollMarquee text={caseNext.marqueeText} bordered={false} />
            <span className="next-project__title">{next.title}<b aria-hidden="true">{"\u2197"}</b></span>
          </a>;
      })() : <section className="single-cta publication-width">
        <h2>Explore more in the Resource Center.</h2>
        <a
          href={kind === "press" ? "/press" : "/blog"}
          className="btn-primary-oasys"
        >
          <span>{kind === "press" ? "View all announcements" : "View all articles"}</span>
          <span className="circle">→</span>
        </a>
      </section>}
    </ResourceLayout>;
}
