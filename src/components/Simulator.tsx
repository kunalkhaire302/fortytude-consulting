"use client";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  ChevronDown,
  Package,
  MapPin,
  Mail,
  Route,
  Truck,
  Bookmark,
  LockKeyhole,
  FilePenLine,
  UserRoundCheck,
} from "lucide-react";
import { stages } from "@/content";
import { Choices } from "./Choices";
import { InteractiveButton } from "./InteractiveButton";
const handoffs = [
  ["Inbox", "Order 482"],
  ["AI model", "Carrier lookup"],
  ["Carrier API", "Delayed"],
  ["Task memory", "Date retained"],
  ["Policy check", "Shipping blocked"],
  ["Draft saved", "Awaiting checks"],
  ["Facts matched", "Human review"],
];
const icons = [Mail, Route, Truck, Bookmark, LockKeyhole, FilePenLine, UserRoundCheck];
export function Simulator() {
  const [step, setStep] = useState(0);
  const [playing, play] = useState(false);
  const last = stages.length - 1;
  function go(i: number) {
    setStep(Math.max(0, Math.min(last, i)));
    play(false);
  }
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === last) play(false);
    }, 6500);
    const stop = () => {
      if (document.hidden) play(false);
    };
    document.addEventListener("visibilitychange", stop);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", stop);
    };
  }, [step, playing, last]);
  const [name, title, result, description, detail] = stages[step];
  return (
    <div className="studio">
      <div className="customer">
        <Mail />
        <q>My parcel hasn’t arrived. Can I get a replacement?</q>
      </div>
      <div className="workspace">
        <Choices
          className="track"
          label="Request stages"
          items={stages.map((s) => s[0])}
          value={step}
          select={go}
          render={(label, i) => {
            const Icon = icons[i];
            return (
              <>
                <span>
                  <Icon />
                </span>
                <b>{label}</b>
              </>
            );
          }}
        />
        <div className="desk">
          <div className="controls">
            <InteractiveButton
              className="play"
              onClick={() => {
                if (step === last) setStep(0);
                play(!playing);
              }}
            >
              {playing ? <Pause /> : <Play />}
              {playing ? "Pause" : step === last ? "Replay" : "Play"}
            </InteractiveButton>
            <InteractiveButton aria-label="Reset simulation" onClick={() => go(0)}>
              <RotateCcw />
            </InteractiveButton>
            <span className="mono">
              {step + 1} / {stages.length}
            </span>
            <InteractiveButton aria-label="Previous step" disabled={!step} onClick={() => go(step - 1)}>
              <ArrowLeft />
            </InteractiveButton>
            <InteractiveButton
              aria-label="Next step"
              disabled={step === last}
              onClick={() => go(step + 1)}
            >
              <ArrowRight />
            </InteractiveButton>
          </div>
          <div className="progress">
            <i style={{ transform: "scaleX(" + (step + 1) / stages.length + ")" }} />
          </div>
          <div aria-live="polite" aria-atomic="true" className="sr">
            {name}. {title}. {result}
          </div>
          <div className="report">
            <span className="smallStage mono">{name}</span>
            <div key={name} className="fade">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <div className="handoff" key={step}>
              <span>{handoffs[step][0]}</span>
              <i aria-hidden="true">
                <ArrowRight />
              </i>
              <strong>{handoffs[step][1]}</strong>
            </div>
            <div className="record">
              <div className="facts">
                <span>Ticket 014</span>
                {step >= 2 && (
                  <span>
                    <Truck />
                    Delayed
                  </span>
                )}
                {step >= 3 && (
                  <span>
                    <Bookmark />
                    Due tomorrow
                  </span>
                )}
                {step >= 4 && (
                  <span>
                    <LockKeyhole />
                    Draft only
                  </span>
                )}
              </div>
              <p className="fade" key={result}>
                {step === last ? stages[5][2] : result}
              </p>
              {step < 4 && (
                <div className="shipment">
                  <span>
                    <Package />
                    Order 482
                  </span>
                  <i className={step >= 2 ? "linked" : ""} />
                  <span>
                    <Truck />
                    {step === 0 ? "Carrier" : step === 1 ? "Lookup" : "In transit"}
                  </span>
                  <i />
                  <span>
                    <MapPin />
                    {step >= 2 ? "Tomorrow" : "ETA unknown"}
                  </span>
                </div>
              )}
              {step === 4 && (
                <strong className="approval">
                  <LockKeyhole />
                  Replacement on hold
                </strong>
              )}
              {step === last && (
                <strong className="approval">
                  <UserRoundCheck />
                  {result}
                </strong>
              )}
            </div>
          </div>
        </div>
      </div>
      <details
        onToggle={(e) => {
          if (e.currentTarget.open) play(false);
        }}
      >
        <summary>
          Technical details
          <ChevronDown />
        </summary>
        <p>{detail}</p>
      </details>
      <details
        onToggle={(e) => {
          if (e.currentTarget.open) play(false);
        }}
      >
        <summary>
          Read the complete example
          <ChevronDown />
        </summary>
        <ol>
          {stages.map(([n, , r, d]) => (
            <li key={n}>
              <strong>{n}.</strong> {d} {r}
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
