import api from "@/api/apiServices";
import { ContentNotFoundError } from "./localContentProvider";

/**
 * API provider: integration point for a future CMS backend.
 *
 * It is deliberately NOT wired to invented endpoints. Only endpoints that already exist in
 * src/api/apiConstant.js can be listed in `endpoints`; the backend team adds the rest once the
 * contract exists. Responses go through contentAdapter.normalizePage before reaching components.
 *
 * endpoints shape: { pages: { [pageId]: "/api/v1/..." }, collections: { [name]: url }, global: { [name]: url } }
 */
export function createApiContentProvider(endpoints = { pages: {}, collections: {}, global: {} }) {
  const get = async (kind, map, key) => {
    const url = map?.[key];
    if (!url) throw new ContentNotFoundError(kind, key);
    return (await api.get(url)).data;
  };
  return {
    name: "api",
    getPageEntry: () => null,
    getPage: (pageId) => get("page", endpoints.pages, pageId),
    getCollection: (name) => get("collection", endpoints.collections, name),
    getGlobal: (name) => get("global", endpoints.global, name),
  };
}
