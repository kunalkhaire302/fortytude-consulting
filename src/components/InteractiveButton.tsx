"use client";
import { useSyncExternalStore, type ComponentProps } from "react";

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

// Static exports can paint before the event handlers are attached.
// Keep the native disabled state until React owns this particular control.
export function InteractiveButton({ disabled, ...props }: ComponentProps<"button">) {
  const ready = useSyncExternalStore(subscribe, client, server);
  return <button {...props} disabled={!ready || disabled} />;
}
