import type { ElementType, Key, ReactNode } from "react";
import * as ReactJsxDev from "react/jsx-dev-runtime";
import { prepare } from "./jsx-runtime";

export type { JSX } from "react/jsx-runtime";
export const Fragment = ReactJsxDev.Fragment;

export function jsxDEV(
  type: ElementType,
  props: Record<string, unknown>,
  key: Key | undefined,
  isStaticChildren: boolean,
  source?: unknown,
  self?: unknown,
): ReactNode {
  const [t, p] = prepare(type, props);
  return (ReactJsxDev.jsxDEV as (...args: unknown[]) => ReactNode)(t, p, key, isStaticChildren, source, self);
}
