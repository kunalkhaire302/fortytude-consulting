"use client";
import { InteractiveButton } from "./InteractiveButton";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Play, Pause, RotateCcw, Check, ChevronDown } from "lucide-react";
import { stages } from "@/content";
import { number } from "./shared";
export function Simulator() {
  const [step, setStep] = useState(0);
  const [playing, play] = useState(false);
  const last = stages.length - 1;
  function go(i: number) {
    setStep(i);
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
  const [, title, result, description, detail] = stages[step];
  return (
    <div className="sim">
      <div className="track" role="group" aria-label="Simulation stages">
        {stages.map(([name], i) => (
          <InteractiveButton
            key={name}
            aria-pressed={step === i}
            onClick={() => go(i)}
            className={step > i ? "done" : ""}
          >
            <span>{step > i ? <Check size={17} /> : number(i)}</span> <b>{name}</b>
          </InteractiveButton>
        ))}
      </div>
      <div className="simBody" aria-live="polite" aria-atomic="true">
        <div key={title} className="enter">
          <span className="mono">
            Step {number(step)} / 07 · {stages[step][0]}
          </span>
          <h3>{title}</h3>
          <p>{description}</p>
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
        </div>
        <div className="output">
          <span className="mono">Support ticket / 014</span>
          <p key={result} className="enter">
            {result}
          </p>
        </div>
      </div>
      <div className="controls">
        <InteractiveButton
          className="cta"
          onClick={() => {
            if (step === last) setStep(0);
            play(!playing);
          }}
        >
          {playing ? <Pause /> : <Play />}
          {playing ? "Pause" : step === last ? "Replay" : "Play simulation"}
        </InteractiveButton>
        <InteractiveButton className="round" aria-label="Reset simulation" onClick={() => go(0)}>
          <RotateCcw />
        </InteractiveButton>
        <InteractiveButton
          className="round"
          aria-label="Previous step"
          disabled={!step}
          onClick={() => go(step - 1)}
        >
          <ArrowLeft />
        </InteractiveButton>
        <InteractiveButton
          className="round"
          aria-label="Next step"
          disabled={step === last}
          onClick={() => go(step + 1)}
        >
          <ArrowRight />
        </InteractiveButton>
      </div>
    </div>
  );
}
