import { getGlobalSync } from "./contentService";

/**
 * Helpers over content/global/contact-details.json so components reference canonical records by id
 * instead of repeating phone numbers and email addresses.
 */
const details = () => getGlobalSync("contact-details");

export const getContactDetails = details;
export const getPhone = (id) => details().phones.find((p) => p.id === id);
export const getEmail = (id) => details().emails.find((e) => e.id === id);
export const telHref = (phone) => `tel:${phone.tel}`;
export const mailtoHref = (email) => `mailto:${email.address}`;
