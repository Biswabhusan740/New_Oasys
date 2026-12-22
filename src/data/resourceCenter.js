import { BLOG_CATEGORIES, BLOG_POSTS } from "./blog";
import { CASE_STUDIES, SECTORS } from "./caseStudies";
import { PRESS_RELEASES } from "./pressReleases";
import { WEBINARS } from "./webinars";
import { JOB_OPENINGS } from "./careersData";
const toImage = (src, alt) => ({ src, alt });
const currentBlogPosts = BLOG_POSTS;
const featuredPost = currentBlogPosts.find((post) => post.featured);
if (!featuredPost) {
  throw new Error("The resource center requires a featured blog post.");
}
const toBlogArticle = (post) => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  tag: post.tag || "UPDATE",
  author: post.author,
  publishedAt: post.date,
  readingTime: post.readTime,
  image: toImage(post.image, post.title)
});
export const blogContent = {
  eyebrow: "OASYS / RESOURCE CENTER / JOURNAL",
  title: "Engineering knowledge built through real projects.",
  intro: "Field notes and practical perspectives on the systems, decisions, and engineering practices behind digital services.",
  featured: toBlogArticle(featuredPost),
  categories: BLOG_CATEGORIES.filter((category) => category !== "All"),
  articles: currentBlogPosts.filter((post) => post.id !== featuredPost.id).map(toBlogArticle)
};
const monthIndexes = {
  JAN: 0,
  FEB: 1,
  MAR: 2,
  APR: 3,
  MAY: 4,
  JUN: 5,
  JUL: 6,
  AUG: 7,
  SEP: 8,
  OCT: 9,
  NOV: 10,
  DEC: 11
};
function toWebinarStart(dateLabel, yearLabel, timeLabel, status) {
  const [monthLabel, dayLabel] = dateLabel.split(" ");
  const month = monthIndexes[monthLabel?.toUpperCase()];
  const day = Number(dayLabel);
  const year = Number(yearLabel);
  if (month === void 0 || !Number.isInteger(day) || !Number.isInteger(year)) {
    throw new Error(`Invalid webinar date: ${dateLabel} ${yearLabel}`);
  }
  const match = timeLabel.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)(?:\s*IST)?$/i);
  let hours = status === "recorded" ? 12 : 0;
  let minutes = 0;
  if (match) {
    hours = Number(match[1]) % 12;
    if (match[3].toUpperCase() === "PM") hours += 12;
    minutes = Number(match[2]);
  } else if (status === "upcoming") {
    throw new Error(`Invalid webinar time: ${timeLabel}`);
  }
  const istOffsetMinutes = 330;
  return new Date(
    Date.UTC(year, month, day, hours, minutes) - istOffsetMinutes * 6e4
  ).toISOString();
}
function toWebinarTopic(category) {
  if (category === "Artificial Intelligence") return "AI";
  if (category === "Cybersecurity") return "Security";
  if (category === "Cloud & Infrastructure") return "Infrastructure";
  if (category === "Enterprise ERP") return "Enterprise";
  if (category === "GIS") return "GIS";
  return "Digital Services";
}
function toWebinarAudience(category) {
  if (category === "Enterprise ERP") return "Enterprise teams";
  if (category === "Digital Transformation") return "Government";
  if (category === "Artificial Intelligence") return "Decision-makers";
  return "Engineers";
}
const currentWebinars = WEBINARS;
const toWebinarSession = (webinar) => ({
  id: webinar.id,
  title: webinar.title,
  description: webinar.description,
  startsAt: toWebinarStart(webinar.date, webinar.year, webinar.time, webinar.status),
  duration: webinar.duration,
  speaker: webinar.speaker,
  topic: toWebinarTopic(webinar.category),
  audience: toWebinarAudience(webinar.category),
  delivery: "Online",
  format: webinar.status === "upcoming" ? "Live webinar" : "Session overview",
  image: toImage(webinar.thumbnail, webinar.title),
  takeaways: webinar.takeaways || [],
  hasVideo: Boolean(webinar.hasVideo),
  ...webinar.status === "upcoming" ? {
    registration: {
      label: "Register",
      href: `mailto:info@oasystspl.com?subject=${encodeURIComponent(`Webinar registration: ${webinar.title}`)}`
    }
  } : {}
});
export const webinarsContent = {
  eyebrow: "OASYS / RESOURCE CENTER / WEBINARS",
  title: "Learn from real enterprise projects.",
  intro: "Focused conversations on architecture, delivery, and operations\u2014grounded in the questions technology teams encounter in practice.",
  upcoming: currentWebinars.filter((webinar) => webinar.status === "upcoming").map(toWebinarSession),
  past: currentWebinars.filter((webinar) => webinar.status === "recorded").map(toWebinarSession)
};
export const careersContent = {
  eyebrow: "OASYS / CAREERS",
  title: "Build technology that powers essential services.",
  intro: "Explore the people, disciplines, and public-service contexts behind OASYS technology work.",
  heroImage: toImage(
    "/images/oasys-ai-operations.png",
    "OASYS team reviewing digital operations in a bright workplace"
  ),
  culture: [
    {
      title: "Engineering with context",
      description: "Understand the users, operating constraints, and service responsibilities behind the systems you build.",
      image: toImage(
        "/images/oasys-ai-operations.png",
        "Technology team collaborating around an operations display"
      )
    },
    {
      title: "Technology for essential services",
      description: "Explore the public-service and enterprise environments where digital platforms support day-to-day work.",
      image: toImage(
        "/egov/images/digital-governance-core.jpg",
        "Digital governance platform representing connected public services"
      )
    },
    {
      title: "Collaboration across disciplines",
      description: "Bring engineering, infrastructure, design, and security perspectives into the same delivery conversation.",
      image: toImage(
        "/egov/images/ashoka-governance.jpg",
        "Ashoka emblem and government buildings representing public-service work"
      )
    }
  ],
  jobs: JOB_OPENINGS.map((job) => ({
    id: job.id,
    title: job.title,
    department: job.department,
    location: job.location,
    experience: job.experience,
    employmentType: job.employmentType,
    summary: job.summary
  })),
  hiringSteps: []
};
const currentCaseStudies = CASE_STUDIES;
const toCaseStudy = (study) => ({
  slug: study.slug,
  title: study.title,
  client: study.client,
  sector: study.sector,
  summary: study.summary,
  challenge: study.summary,
  approach: study.techStack.join(" \xB7 "),
  outcome: study.outcomeDetail,
  image: toImage(study.image, study.title)
});
if (currentCaseStudies.length === 0) {
  throw new Error("The resource center requires at least one case study.");
}
export const caseStudiesContent = {
  eyebrow: "OASYS / RESOURCE CENTER / CASE STUDIES",
  title: "Complex challenges, carefully engineered.",
  intro: "Explore how digital platforms and connected systems can be shaped around practical service and operational needs.",
  categories: SECTORS.filter((sector) => sector !== "All"),
  featured: toCaseStudy(currentCaseStudies[0]),
  studies: currentCaseStudies.slice(1).map(toCaseStudy)
};
const currentPressReleases = PRESS_RELEASES;
export const pressContent = {
  eyebrow: "OASYS / RESOURCE CENTER / NEWSROOM",
  title: "Company announcements and updates.",
  intro: "A considered record of OASYS announcements, project milestones, and company information.",
  categories: [...new Set(currentPressReleases.map((release) => release.category))],
  items: currentPressReleases.map((release) => ({
    slug: release.slug,
    title: release.title,
    summary: release.lede,
    category: release.category,
    publishedAt: `${release.dateSort}-01`,
    content: release.fullContent,
    image: toImage(release.image, release.title),
    readLabel: "Read announcement"
  }))
};
