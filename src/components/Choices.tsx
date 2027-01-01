"use client";
import { type ReactNode, useId, useSyncExternalStore } from "react";
const subscribe = () => () => {};
const client = () => true;
const server = () => false;

export function Choices({
  label,
  items,
  value,
  select,
  render,
  className,
}: {
  label: string;
  items: string[];
  value: number;
  select: (n: number) => void;
  render?: (name: string, index: number) => ReactNode;
  className: string;
}) {
  const id = useId();
  const ready = useSyncExternalStore(subscribe, client, server);
  return (
    <div className={className} role="radiogroup" aria-label={label}>
      {items.map((name, i) => (
        <label key={name} className={i === value ? "chosen" : i < value ? "past" : ""}>
          <input
            type="radio"
            disabled={!ready}
            name={id}
            aria-label={name}
            checked={value === i}
            onChange={() => select(i)}
          />
          {render?.(name, i) ?? <span>{name}</span>}
        </label>
      ))}
    </div>
  );
}
