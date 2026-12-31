import { getGlobalSync } from "@/services/content/contentService";

export const EASE = [0.22, 1, 0.36, 1];

export const COPY = getGlobalSync("enquiry-form");

export const INTERESTS = COPY.interests.options;

export const inputCls =
  "h-10.5 w-full rounded-xl border bg-[linear-gradient(180deg,#F3F8FC_0%,#FFFFFF_100%)] px-3.5 text-[15px] text-[#0F2A45] shadow-[inset_0_1px_2px_rgba(15,42,69,0.06),0_1px_0_rgba(255,255,255,0.9)] outline-none transition-all duration-200 placeholder:text-[#8E9CAC] focus:border-[#0085B5] focus:bg-white focus:shadow-[0_0_0_3px_rgba(0,133,181,0.14)]";
