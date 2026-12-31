import { createElement, Fragment } from "react";
import { Link } from "react-router-dom";

/**
 * Renders the serializable element tree stored in legal page JSON
 * (src/content/pages/legal/*.json): a node is either a string or
 * { tag, props?, children? }. Children are passed as separate arguments so
 * adjacent text nodes render exactly as the original JSX did.
 * Tag "Link" renders a react-router Link; every other tag, attribute and URL protocol must be allow-listed.
 */
const ALLOWED_TAGS = new Set([
  "p", "ul", "li", "h3", "a", "strong", "br", "address", "div", "table", "thead", "tbody", "tr", "th", "td",
]);

// Attributes a legal node may carry. Anything else (event handlers, style, dangerouslySetInnerHTML, ...) is rejected,
// so CMS-managed JSON can never inject executable content.
const ALLOWED_PROPS = new Set(["className", "href", "rel", "target", "scope", "to"]);
const ALLOWED_TARGETS = new Set(["_blank", "_self"]);
const SAFE_URL = /^(?:https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i; // http(s), mailto, tel, site-relative, in-page anchors

function checkProps(tag, props) {
  for (const [name, value] of Object.entries(props || {})) {
    if (!ALLOWED_PROPS.has(name)) throw new Error(`Unsupported legal content attribute "${name}" on <${tag}>`);
    if (typeof value !== "string") throw new Error(`Legal content attribute "${name}" on <${tag}> must be a string`);
    if ((name === "href" || name === "to") && !SAFE_URL.test(value.trim())) throw new Error(`Unsafe legal content URL "${value}"`);
    if (name === "target" && !ALLOWED_TARGETS.has(value)) throw new Error(`Unsupported legal content target "${value}"`);
  }
}

function renderNode(node) {
  if (typeof node === "string") return node;
  const { tag, props, children } = node;
  const type = tag === "Link" ? Link : tag;
  if (tag !== "Link" && !ALLOWED_TAGS.has(tag)) throw new Error(`Unsupported legal content tag "${tag}"`);
  checkProps(tag, props);
  return createElement(type, props || null, ...(children || []).map(renderNode));
}

export function renderLegalNodes(nodes) {
  return createElement(Fragment, null, ...nodes.map(renderNode));
}
