"use client";
import { InteractiveButton } from "./InteractiveButton";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { layers, services } from "@/content";
import { CTA, number, TextLink } from "./shared";
import { ChevronDown, ArrowUpRight, Minus, Plus } from "lucide-react";

export function Explorer() {
  const [index, select] = useState(0);
  const [title, body] = layers[index];
  return (
    <>
      <div className="explorer">
        <div role="group" aria-label="Architecture layers" className="layers">
          {layers.map(([name], i) => (
            <InteractiveButton key={name} aria-pressed={i === index} onClick={() => select(i)}>
              <span className="mono">{number(i)}</span>
              {name}
              <ArrowUpRight />
            </InteractiveButton>
          ))}
        </div>
        <div className="layerText" aria-live="polite">
          <svg viewBox="0 0 320 220" aria-hidden="true">
            {layers
              .map(([name], i) => (
                <g
                  key={name}
                  className={i === index ? "activePlane" : ""}
                  transform={"translate(0 " + (i * 24 + 4) + ")"}
                >
                  <path d="M40 42L160 0 280 42 280 50 160 93 40 50Z" />
                  <path d="M40 42L160 85 280 42M160 85V93" fill="none" />
                </g>
              ))
              .reverse()}
          </svg>
          <div className="enter" key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        </div>
      </div>
      <details className="technical">
        <summary>
          Explore the technical architecture
          <ChevronDown />
        </summary>
        {layers.map(([name, , detail]) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{detail}</p>
          </div>
        ))}
      </details>
    </>
  );
}

export function Catalogue() {
  const category = useSearchParams().get("service");
  return (
    <ServiceIndex
      key={category}
      full
      initial={Math.max(
        0,
        services.findIndex((s) => s.title === category),
      )}
    />
  );
}
export function ServiceIndex({ full = false, initial = 0 }) {
  const [active, setActive] = useState<number | null>(initial);
  return (
    <div className="services">
      {services.map((service, i) => {
        const selected = active === i;
        return (
          <div className="service" key={service.title}>
            <h3>
              <InteractiveButton
                aria-expanded={selected}
                aria-controls={"service-" + i}
                onClick={() => setActive(selected ? null : i)}
              >
                <span className="mono">{number(i)}</span>
                {service.title}
                {selected ? <Minus /> : <Plus />}
              </InteractiveButton>
            </h3>
            <div className="reveal" inert={!selected} id={"service-" + i}>
              <div>
                <div className="serviceBody">
                  {full ? (
                    <>
                      <p>{service.problem}</p>
                      <p>{service.build}</p>
                      <dl>
                        <dt>Useful for</dt>
                        <dd>{service.audience}</dd>
                        <dt>Connects to</dt>
                        <dd>{service.systems}</dd>
                      </dl>
                    </>
                  ) : (
                    <p>{service.intro}</p>
                  )}
                  <p>
                    <strong>Example</strong> {service.example}
                  </p>
                  {full ? (
                    <CTA label="Discuss this service" service={service.title} />
                  ) : (
                    <TextLink
                      href={
                        i === 0
                          ? "/agent-harnesses/"
                          : "/capabilities/?service=" + encodeURIComponent(service.title)
                      }
                    >
                      {i === 0 ? "How harnesses work" : "Explore this capability"}
                    </TextLink>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
