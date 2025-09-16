"use server";

import createDOMPurify from "dompurify";
import { JSDOM } from "jsdom";

// Setup server-side DOMPurify (jsdom)
const window = new JSDOM("").window as unknown as Window;
const DOMPurify = createDOMPurify(window as any);

export async function sanitizeHtml(html: string = "") {
  return DOMPurify.sanitize(html ?? "");
}

// Helper to strip HTML tags and normalize whitespace
export async function stripHtml(html: string = "") {
  return String(html).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}
