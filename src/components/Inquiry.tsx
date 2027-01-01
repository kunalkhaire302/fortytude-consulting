"use client";
import { InteractiveButton } from "./InteractiveButton";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import { services } from "@/content";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";

const categories = [...services.map((s) => s.title), "Help me decide"];
const fields = [
  ["name", "Name", "text"],
  ["email", "Work email", "email"],
  ["organization", "Organization", "text"],
  ["category", "Project category", "select"],
  ["description", "Project description", "textarea"],
  ["timeline", "Timeline", "text"],
  ["budget", "Budget range", "text"],
] as const;
const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100),
  email: z.email("Enter a valid email address.").max(254),
  category: z.enum(categories, { error: "Choose a project category." }),
  description: z.string().trim().min(10, "Describe the project in at least 10 characters.").max(3000),
  organization: z.string().max(150),
  timeline: z.string().max(150),
  budget: z.string().max(150),
  website: z.literal("", { error: "Unable to check this inquiry. Please leave the spam check empty." }),
});
type Field = keyof z.infer<typeof schema>;
type Errors = Partial<Record<Field, string>>;

export function PrefilledInquiry() {
  const category = useSearchParams().get("service");
  return <Inquiry key={category} category={category ?? ""} />;
}
export function Inquiry({ category = "" }) {
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState<z.infer<typeof schema> | null>(null);
  const status = useRef<HTMLHeadingElement>(null);
  const first = useRef<HTMLInputElement>(null);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      const messages: Errors = {};
      for (const issue of parsed.error.issues) messages[issue.path[0] as Field] ??= issue.message;
      setErrors(messages);
      const invalid = form.elements.namedItem(Object.keys(messages)[0]);
      if (invalid instanceof HTMLElement) invalid.focus();
      return;
    }
    setErrors({});
    setBusy(true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSummary(parsed.data);
    setBusy(false);
    requestAnimationFrame(() => status.current?.focus());
  }
  return (
    <div className="inquiry">
      <p className="notice">
        <strong>Demo form</strong> · Preview your inquiry on this device. Nothing is sent or saved by
        this site.
      </p>
      {summary && (
        <div className="summary enter" role="status">
          <h2 ref={status} tabIndex={-1}>
            <Check /> Demo complete
          </h2>
          <p>This is a local preview. No email was sent.</p>
          <dl>
            {fields.map(
              ([key, label]) =>
                summary[key] && (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{summary[key]}</dd>
                  </div>
                ),
            )}
          </dl>
          <InteractiveButton
            className="cta black"
            onClick={() => {
              setSummary(null);
              requestAnimationFrame(() => first.current?.focus());
            }}
          >
            Edit inquiry
          </InteractiveButton>
        </div>
      )}
      <form method="dialog" hidden={!!summary} onSubmit={submit} noValidate aria-busy={busy}>
        <p>Required fields are marked with an asterisk (*).</p>
        <div className="fields">
          {fields.map(([key, label, type]) => {
            const required = ["name", "email", "description", "category"].includes(key);
            const props = {
              name: key,
              id: key,
              required,
              "aria-invalid": !!errors[key],
              "aria-describedby": errors[key] ? key + "-error" : undefined,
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
                <label htmlFor={key}>
                  {label} {required ? "*" : "(optional)"}
                </label>
                {type === "select" ? (
                  <select {...props} defaultValue={categories.includes(category) ? category : ""}>
                    <option value="">Choose a category</option>
                    {categories.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                ) : type === "textarea" ? (
                  <textarea
                    {...props}
                    rows={5}
                    maxLength={3000}
                    placeholder="What would you like to change or build?"
                  />
                ) : (
                  <input
                    {...props}
                    ref={key === "name" ? first : undefined}
                    type={type}
                    maxLength={key === "name" ? 100 : key === "email" ? 254 : 150}
                    autoComplete={key === "budget" || key === "timeline" ? "off" : key}
                    placeholder={
                      key === "timeline"
                        ? "Target date or timeframe"
                        : key === "budget"
                          ? "Amount and currency"
                          : undefined
                    }
                  />
                )}
                {errors[key] && (
                  <span className="error enter" role="alert" id={key + "-error"}>
                    {errors[key]}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <label hidden>
          Spam check, leave empty
          <input name="website" autoComplete="off" tabIndex={-1} />
        </label>
        {errors.website && (
          <p className="error" role="alert">
            {errors.website}
          </p>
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
              <ArrowUpRight />
            </>
          )}
        </InteractiveButton>
      </form>
    </div>
  );
}
