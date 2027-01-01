"use client";
import { InteractiveButton } from "./InteractiveButton";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import { services } from "@/content";
import { ArrowRight, Copy, ChevronDown, LoaderCircle } from "lucide-react";

const categories = [...services.map((s) => s.title), "Help me decide"];
const fields = [
  ["category", "Project category", "select", "Choose a category"],
  [
    "description",
    "Project objective",
    "textarea",
    "For example, we need to reserve stock across two stores without double bookings.",
  ],
  ["name", "Name", "text", "Your name"],
  ["email", "Work email", "email", "you@company.com"],
  ["organization", "Organization", "text", "Company or team"],
  ["timeline", "Timeline", "text", "When would you like to start?"],
  ["budget", "Budget range", "text", "Amount and currency"],
] as const;
const schema = z.object({
  category: z.enum(categories, { error: "Choose a project category." }),
  description: z.string().trim().min(10, "Describe your goal in at least 10 characters.").max(3000),
  name: z.string().trim().min(1, "Enter your name.").max(100),
  email: z.email("Enter a valid email address.").max(254),
  organization: z.string().max(150),
  timeline: z.string().max(150),
  budget: z.string().max(150),
  website: z.literal("", { error: "The spam check was filled in. Clear it to continue." }),
});
type Values = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Values, string>>;
export function PrefilledInquiry() {
  const category = useSearchParams().get("service");
  return <Inquiry key={category} category={category ?? ""} />;
}
export function Inquiry({ category = "" }) {
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState("");
  const [message, setMessage] = useState("");
  const output = useRef<HTMLTextAreaElement>(null);
  const status = useRef<HTMLHeadingElement>(null);
  const first = useRef<HTMLSelectElement>(null);
  const [show, setShow] = useState(false);
  const trap = useRef<HTMLInputElement>(null);
  function focus(target: HTMLElement | null) {
    requestAnimationFrame(() => {
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "center", behavior: "instant" });
    });
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setMessage("Copied to clipboard.");
    } catch {
      output.current?.select();
      setMessage("Text selected. Use your device’s Copy command.");
    }
  }
  const previewTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(previewTimer.current), []);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      const messages: Errors = {};
      for (const issue of parsed.error.issues) messages[issue.path[0] as keyof Values] ??= issue.message;
      setErrors(messages);
      const invalid = form.elements.namedItem(Object.keys(messages)[0]);
      if (invalid instanceof HTMLElement) focus(invalid);
      return;
    }
    setErrors({});
    setBusy(true);
    previewTimer.current = setTimeout(() => {
      setSummary(
        fields
          .filter(([key]) => parsed.data[key])
          .map(([key, label]) => label + " — " + parsed.data[key])
          .join("\n\n"),
      );
      setBusy(false);
      requestAnimationFrame(() => focus(status.current));
    }, 350);
  }
  function field([key, label, type, placeholder]: (typeof fields)[number]) {
    const props = {
      name: key,
      id: key,
      required: ["name", "email", "description", "category"].includes(key),
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? key + "-error" : key === "description" ? "goalHint" : undefined,
      disabled: busy,
    };
    return (
      <div
        className={"field " + key}
        key={key}
        onChange={() => {
          if (errors[key]) setErrors({ ...errors, [key]: undefined });
        }}
      >
        <label htmlFor={key}>{label}</label>
        {key === "description" && (
          <small id="goalHint">What should change for your team? Use at least 10 characters.</small>
        )}
        {type === "select" ? (
          <select {...props} ref={first} defaultValue={categories.includes(category) ? category : ""}>
            <option value="">{placeholder}</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        ) : type === "textarea" ? (
          <textarea {...props} rows={4} maxLength={3000} placeholder={placeholder} />
        ) : (
          <input
            {...props}
            type={type}
            inputMode={key === "email" ? "email" : "text"}
            maxLength={key === "name" ? 100 : key === "email" ? 254 : 150}
            autoComplete={key === "budget" || key === "timeline" ? "off" : key}
            placeholder={placeholder}
          />
        )}
        {errors[key] && (
          <span className="error fade" role="alert" id={key + "-error"}>
            {errors[key]}
          </span>
        )}
      </div>
    );
  }
  return (
    <div className="inquiry">
      {summary && (
        <div className="brief fade">
          <h2 ref={status} tabIndex={-1}>
            Your project brief
          </h2>
          <p>Local preview only. No email was sent.</p>
          <textarea aria-label="Project brief" ref={output} readOnly value={summary} rows={12} />
          <div>
            <button className="cta" onClick={copy}>
              Copy brief <Copy />
            </button>
            <button
              className="textLink"
              onClick={() => {
                setSummary("");
                setMessage("");
                focus(first.current);
              }}
            >
              Edit inquiry
            </button>
          </div>
          <p role="status">{message}</p>
        </div>
      )}
      <form method="dialog" hidden={!!summary} onSubmit={submit} noValidate aria-busy={busy}>
        <h2>Project details</h2>
        <p>These four fields are required.</p>
        <div className="fields">{fields.slice(0, 4).map(field)}</div>
        <details open={show} onToggle={(e) => setShow(e.currentTarget.open)}>
          <summary>
            Organization, timeline &amp; budget (optional)
            <ChevronDown />
          </summary>
          <div className="fields">{fields.slice(4).map(field)}</div>
        </details>
        <label hidden>
          Spam check, leave empty
          <input ref={trap} name="website" autoComplete="off" tabIndex={-1} />
        </label>
        {errors.website && (
          <button
            type="button"
            className="error"
            onClick={() => {
              if (trap.current) trap.current.value = "";
              setErrors({ ...errors, website: undefined });
            }}
          >
            Clear spam check to continue
          </button>
        )}
        <InteractiveButton type="submit" className="cta" disabled={busy}>
          {busy ? (
            <>
              Checking…
              <LoaderCircle className="spin" />
            </>
          ) : (
            <>
              Preview inquiry
              <ArrowRight />
            </>
          )}
        </InteractiveButton>
      </form>
    </div>
  );
}
