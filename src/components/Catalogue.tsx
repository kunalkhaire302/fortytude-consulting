"use client";
import { useSyncExternalStore } from "react";
import { services } from "@/content";
import { CTA } from "./shared";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Circle,
  Clock,
  FileText,
  MapPin,
  Package,
  ScanLine,
  Search,
  ShieldCheck,
  Truck,
  WifiOff,
} from "lucide-react";
const deliverables = [
  "A tool registry, permissions policy and repeatable evaluation suite.",
  "A working planner, scheduling rules and a change history.",
  "A searchable index, retrieval API and answer quality checks.",
  "A mobile inspection flow, sync service and review interface.",
  "A reservation service, API documentation and integration tests.",
  "An intake connector, matching rules and an exception queue.",
];
const demoLabels = [
  "Support desk",
  "Dispatch schedule",
  "Internal search",
  "On-site inspection",
  "Shared inventory",
  "Invoice check",
];
function Sample({ i }: { i: number }) {
  return (
    <div className={"sample sample" + i}>
      <div className="mono">Illustration · {demoLabels[i]}</div>
      {i === 0 ? (
        <div className="miniTicket">
          <div>
            <Package />
            Order 482
          </div>
          <ArrowRight />
          <div>
            <Truck />
            Delayed
          </div>
          <ArrowRight />
          <div>
            <ShieldCheck />
            Review draft
          </div>
        </div>
      ) : i === 1 ? (
        <div className="calendar">
          <span>09:00</span>
          <span>10:00</span>
          <span>11:00</span>
          <b>
            <MapPin />
            North site · Jo
          </b>
          <b>
            <Clock />
            Travel
          </b>
          <b>Depot · Jo</b>
        </div>
      ) : i === 2 ? (
        <div className="lookup">
          <div>
            <Search />
            When can I return an item?
          </div>
          <p>Within 30 days of delivery.</p>
          <small>
            <FileText />
            Returns policy &nbsp; § 4.2
          </small>
        </div>
      ) : i === 3 ? (
        <div className="handset">
          <div>
            <WifiOff />
            Offline
          </div>
          <strong>Site inspection</strong>
          <span>
            <Check />
            Photo saved
          </span>
          <span>
            <Circle />
            Sync when online
          </span>
        </div>
      ) : i === 4 ? (
        <div className="stock">
          <div>
            Stock <strong>1</strong>
          </div>
          <div>
            Store A <strong>Reserved</strong>
          </div>
          <div>
            Store B <strong>Waitlist</strong>
          </div>
        </div>
      ) : (
        <div className="bill">
          <div>
            <ScanLine />
            Invoice 024 <b>$640</b>
          </div>
          <div>
            Purchase order <b>$600</b>
          </div>
          <div>
            Review difference <b>$40</b>
          </div>
        </div>
      )}
    </div>
  );
}
function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("servicechange", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("servicechange", notify);
  };
}
export function Catalogue() {
  // Keep the link and native select in the same synchronous render, even under CPU throttling.
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => null,
  );
  if (search === null)
    return (
      <div role="status" className="pending">
        Opening the service index…
      </div>
    );
  const query = new URLSearchParams(search).get("service");
  const active = Math.max(
    0,
    services.findIndex((s) => s.title === query),
  );
  const service = services[active];
  function select(index: number) {
    window.history.pushState(null, "", "?service=" + encodeURIComponent(services[index].title));
    window.dispatchEvent(new Event("servicechange"));
  }
  return (
    <div className="catGrid">
      <div>
        <nav aria-label="Service index" className="index">
          {services.map(({ title }, i) => (
            <a
              href={"?service=" + encodeURIComponent(title)}
              aria-current={i === active ? "true" : undefined}
              key={title}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
                e.preventDefault();
                if (i !== active) select(i);
              }}
            >
              {title}
              {i === active ? <ArrowRight /> : <ArrowUpRight />}
            </a>
          ))}
        </nav>
        <label className="compact">
          Choose a service
          <select value={active} onChange={(e) => select(Number(e.target.value))}>
            {services.map(({ title }, i) => (
              <option key={title} value={i}>
                {title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <section className="serviceView fade" key={active} aria-label="Selected service">
        <h2 aria-live="polite">{service.title}</h2>
        <p className="lead">{service.problem}</p>
        <Sample i={active} />
        <p>{service.build}</p>
        <dl>
          {[
            ["Example", service.example],
            ["Connects to", service.systems],
            ["Deliverables", deliverables[active]],
            ["Useful for", service.audience],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <CTA service={service.title} label="Discuss this service" />
      </section>
    </div>
  );
}
