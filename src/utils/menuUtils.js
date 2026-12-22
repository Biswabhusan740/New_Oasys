/**
 * Utility functions for normalizing, mapping, and formatting backend Menu API data
 * for UI components across the website application.
 */

/**
 * Resolves a valid target URL from a menu item DTO.
 * Prefers `menuUrl` if provided, otherwise constructs route from `pageSlug`, or defaults to `#`.
 *
 * @param {Object} item - MenuItemResponse DTO
 * @returns {string} Normalized href URL
 */
export const resolveMenuItemUrl = (item) => {
  if (!item) return "#";

  const normalise = (url) => {
    if (typeof url !== "string" || url.trim() === "") return null;

    const trimmedUrl = url.trim();
    try {
      const parsedUrl = new URL(trimmedUrl);
      if (
        parsedUrl.hostname.includes("oasystspl.com") ||
        parsedUrl.hostname.includes("demoapplication.in")
      ) {
        return `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}` || "/";
      }
    } catch {
      // Keep relative and otherwise non-URL menu targets unchanged.
    }

    return trimmedUrl;
  };

  const fromUrl = normalise(item.menuUrl);
  let resolved = fromUrl;
  if (!resolved && item.pageSlug && item.pageSlug.trim() !== "") {
    resolved = item.pageSlug.startsWith("/") ? item.pageSlug : `/${item.pageSlug}`;
  }

  // Canonical mapping for primary top-level routes
  const title = (item.menuTitle || "").toLowerCase().trim();
  if (title === "home" || title === "homepage") {
    return "/";
  }
  if (title === "about" || title === "about us" || title === "overview" || title === "who we are") {
    return "/about";
  }
  if (title === "products" || title === "all products" || title === "product") {
    return "/products";
  }
  if (title === "services" || title === "all services" || title === "our services") {
    return "/services";
  }
  if (title === "platforms" || title === "platform") {
    return "/platforms";
  }
  if (title === "industries" || title === "industry") {
    return "/industries";
  }
  if (title === "contact" || title === "contact us" || title === "get in touch") {
    return "/contact";
  }
  if (title === "resources" || title === "resource" || title === "knowledge" || title === "knowledge base") {
    return "/resources";
  }
  if (title === "careers" || title === "career" || title === "jobs") {
    return "/contact/careers";
  }
  if (title === "open positions" || title === "careers jobs") {
    return "/contact/careers/jobs";
  }
  if (title === "leadership" || title === "leadership & management" || title === "leadership management") {
    return "/leadership-management";
  }

  // Canonical mapping for service titles/routes
  if (title === "erp solutions" || title === "erp" || title === "oracle fusion erp") {
    return "/services/erp-solutions";
  }
  if (title === "sap s/4hana" || title === "s/4hana" || title === "sap s4hana") {
    return "/services/sap-solutions/s4hana";
  }
  if (title === "sap" || title === "sap solutions") {
    return "/services/sap-solutions";
  }
  if (title === "e-governance" || title === "egovernance") {
    return "/e-governance";
  }
  if (title === "artificial intelligence" || title === "ai") {
    return "/services/artificial-intelligence";
  }
  if (title === "digital transformation") {
    return "/digital-transformation";
  }
  if (title === "product engineering") {
    return "/product-engineering";
  }
  if (title === "software development") {
    return "/software-development";
  }
  if (title === "cyber security" || title === "cybersecurity") {
    return "/cyber-security";
  }
  if (title === "cloud computing") {
    return "/cloud-computing";
  }
  if (title === "technology" || title === "technology stack" || title === "tech stack" || title === "capabilities") {
    return "/technology";
  }
  if (title === "awards" || title === "awards & recognition" || title === "awards and recognition" || title === "recognition" || title === "awards-recognition") {
    return "/awards-recognition";
  }

  // Canonical mapping for products
  if (title === "people o" || title === "people-o" || title === "hrms - people o" || title === "hrms") {
    return "/products/people-o";
  }
  if (title === "dravya o" || title === "dravya-o" || title === "dravya") {
    return "/products/dravya-o";
  }
  if (title === "sales o" || title === "sales-o" || title === "sales") {
    return "/products/sales-o";
  }
  if (title === "ino-o" || title === "ino o" || title === "ino") {
    return "/products/ino-o";
  }
  if (title === "task-o" || title === "task o" || title === "pms (task - o)" || title === "task") {
    return "/products/task-o";
  }
  if (title === "meetatime" || title === "meeta time" || title === "meet - o" || title === "meet-o") {
    return "/products/meetatime";
  }
  if (title === "vims-o" || title === "vims o" || title === "vims" || title === "vehicle tracking system") {
    return "/products/vims-o";
  }
  if (title === "products" || title === "product" || title === "all products" || title === "our products") {
    return "/products";
  }

  // Canonical mapping for resources
  if (title === "resources" || title === "resource" || title === "knowledge" || title === "knowledge base") {
    return "/resources";
  }
  if (title === "blog" || title === "blogs" || title === "articles") {
    return "/blog";
  }
  if (title === "webinar" || title === "webinars" || title === "sessions" || title === "live sessions") {
    return "/webinar";
  }
  if (title === "case studies" || title === "case study" || title === "case-studies" || title === "customer stories" || title === "client stories") {
    return "/case-studies";
  }
  if (title === "white paper" || title === "white papers" || title === "whitepaper" || title === "whitepapers") {
    return "/white-papers";
  }
  if (title === "press" || title === "press release" || title === "press releases" || title === "news" || title === "company news") {
    return "/press";
  }
  if (title === "career" || title === "careers" || title === "jobs") {
    return "/contact/careers";
  }

  if (resolved) {
    if (resolved === "#home") return "/";
    if (resolved.startsWith("#") && resolved.length > 1) {
      return `/${resolved.replace(/^#+/, "")}`;
    }
    return resolved;
  }

  return "#";
};

/**
 * Exact 7 Products from User Reference:
 * People O, Dravya O, Sales O, INO-O, Task-O, MeetaTime, VIMS-O
 */
export const PRODUCT_SUBMENU = [
  { label: "People O", href: "/products/people-o" },
  { label: "Dravya O", href: "/products/dravya-o" },
  { label: "Sales O", href: "/products/sales-o" },
  { label: "INO-O", href: "/products/ino-o" },
  { label: "Task-O", href: "/products/task-o" },
  { label: "MeetaTime", href: "/products/meetatime" },
  { label: "VIMS-O", href: "/products/vims-o" },
];

export const PEOPLE_O_SUBMENU = PRODUCT_SUBMENU;

export const CONTACT_SUBMENU = [
  { label: "Contact Us", href: "/contact" },
  { label: "Careers", href: "/contact/careers" },
];

/**
 * Recursively maps MenuItemResponse tree into standard UI item objects.
 *
 * @param {Array} items - List of MenuItemResponse DTOs
 * @returns {Array} List of UI link objects { id, label, href, pageSlug, children, openInNewTab, sequence }
 */
export const mapMenuItemsToTree = (items = []) => {
  if (!Array.isArray(items)) return [];

  return items
    .filter((item) => {
      if (item.status !== undefined && item.status !== 1) return false;
      return true;
    })
    .sort((a, b) => (a.sequence || 0) - (b.sequence || 0))
    .map((item) => {
      const titleLower = (item.menuTitle || "").toLowerCase().trim();
      const isProductNode =
        titleLower === "products" ||
        titleLower.includes("people-o") ||
        titleLower.includes("hrms");
      const isResourceNode =
        titleLower === "resources" ||
        titleLower === "resource" ||
        titleLower.includes("resource center");
      const isContactNode =
        titleLower === "contact" ||
        titleLower === "contact us" ||
        titleLower === "get in touch";

      let children = [];
      if (isProductNode) {
        children = PRODUCT_SUBMENU;
      } else if (item.children && item.children.length > 0) {
        children = mapMenuItemsToTree(item.children);
      }

      if (isResourceNode && children.length > 0) {
        children = children.filter(
          (child) =>
            !/career|job/i.test(child.label || "") &&
            !/career/i.test(child.href || "")
        );
      }

      if (isContactNode) {
        children = children.filter(
          (c) =>
            !/open\s*(?:position|role)/i.test(c.label || "") &&
            !/\/careers\/jobs/i.test(c.href || "")
        );
        const existingHrefs = new Set(children.map((c) => c.href));
        CONTACT_SUBMENU.forEach((contactItem) => {
          if (!existingHrefs.has(contactItem.href)) {
            children.push(contactItem);
          }
        });
      }

      return {
        id: item.id || item.uuid,
        label: isProductNode && titleLower === "products"
          ? "Products"
          : item.menuTitle || "Untitled",
        href: resolveMenuItemUrl(item),
        pageSlug: item.pageSlug || null,
        children,
      };
    });
};

/**
 * Helper to extract menu items from Redux `menusByLocation` state with case-insensitive matching.
 *
 * @param {Object} menusByLocationState - state.menu?.menusByLocation
 * @param {string|Array<string>} locations - location key or list of candidate location keys
 * @returns {Array} Array of UI link objects or empty array
 */
export const getMenuItemsByLocation = (menusByLocationState = {}, locations = []) => {
  const locArray = Array.isArray(locations) ? locations : [locations];
  
  for (const loc of locArray) {
    if (!loc) continue;
    // Look up exact or case-insensitive match in state object
    const exactMatch = menusByLocationState[loc];
    if (exactMatch?.data?.items && exactMatch.data.items.length > 0) {
      return mapMenuItemsToTree(exactMatch.data.items);
    }
    
    // Case insensitive search
    const locLower = loc.toLowerCase();
    const keyMatch = Object.keys(menusByLocationState).find(
      (k) => k.toLowerCase() === locLower
    );
    if (keyMatch && menusByLocationState[keyMatch]?.data?.items?.length > 0) {
      return mapMenuItemsToTree(menusByLocationState[keyMatch].data.items);
    }
  }

  return [];
};
