// Page text is written in English in the components. This JSX runtime swaps each piece of
// text for the visitor's language when the element is rendered, so components need no changes.
import { useContext, type ElementType, type Key, type ReactNode } from "react";
import * as ReactJsx from "react/jsx-runtime";
import { localizePath, type Locale } from "./config";
import { LocaleContext } from "./context";
import { translate } from "./dict";

export type { JSX } from "react/jsx-runtime";
export const Fragment = ReactJsx.Fragment;

type Props = Record<string, unknown>;

const HAS_LETTER = /\p{L}|→/u;
const TEXT_ATTRS = ["aria-label", "alt", "placeholder", "title"] as const;
const SKIPPED_HOSTS = new Set(["script", "style", "html", "head", "body", "code", "pre"]);

function isText(value: unknown): value is string {
  return typeof value === "string" && HAS_LETTER.test(value);
}

function hasText(children: unknown): boolean {
  return Array.isArray(children) ? children.some(isText) : isText(children);
}

function TrText({ s }: { s: string }): ReactNode {
  return translate(useContext(LocaleContext), s);
}

function translateChildren(children: unknown, locale: Locale): unknown {
  if (Array.isArray(children)) return children.map((c) => (isText(c) ? translate(locale, c) : c));
  return isText(children) ? translate(locale, children) : children;
}

function TrHost({ __host, ...props }: Props & { __host: string }): ReactNode {
  const locale = useContext(LocaleContext);
  if (hasText(props["children"])) props["children"] = translateChildren(props["children"], locale);
  for (const attr of TEXT_ATTRS) {
    const value = props[attr];
    if (isText(value)) props[attr] = translate(locale, value);
  }
  const href = props["href"];
  if (__host === "a" && typeof href === "string" && props["hrefLang"] === undefined) {
    props["href"] = localizePath(href, locale);
  }
  const make = Array.isArray(props["children"]) ? ReactJsx.jsxs : ReactJsx.jsx;
  return make(__host as ElementType, props);
}

/** Decides how an element takes part in translation. Returns the element type and props to create. */
export function prepare(type: ElementType, props: Props): [ElementType, Props] {
  if (typeof type === "string") {
    if (SKIPPED_HOSTS.has(type)) return [type, props];
    const needsHref = type === "a" && typeof props["href"] === "string" && (props["href"] as string).startsWith("/");
    if (needsHref || hasText(props["children"]) || TEXT_ATTRS.some((a) => isText(props[a]))) {
      return [TrHost as ElementType, { ...props, __host: type }];
    }
    return [type, props];
  }
  if (type === TrHost || type === TrText) return [type, props];
  // Components (links, animated elements) hand their text to elements this runtime never sees.
  const children = props["children"];
  if (Array.isArray(children)) {
    if (children.some(isText)) {
      return [type, { ...props, children: children.map((c) => (isText(c) ? ReactJsx.jsx(TrText, { s: c }) : c)) }];
    }
  } else if (isText(children)) {
    return [type, { ...props, children: ReactJsx.jsx(TrText, { s: children }) }];
  }
  return [type, props];
}

export function jsx(type: ElementType, props: Props, key?: Key): ReactNode {
  const [t, p] = prepare(type, props);
  return ReactJsx.jsx(t, p, key);
}

export function jsxs(type: ElementType, props: Props, key?: Key): ReactNode {
  const [t, p] = prepare(type, props);
  return ReactJsx.jsxs(t, p, key);
}
