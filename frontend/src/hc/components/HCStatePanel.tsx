import type React from "react";
import { AlertCircle, Database, LoaderCircle } from "lucide-react";

type State = "loading" | "empty" | "error" | "disabled";

interface HCStatePanelProps {
  state: State;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function HCStatePanel({ state, title, description, action }: HCStatePanelProps) {
  const Icon = state === "loading" ? LoaderCircle : state === "error" ? AlertCircle : Database;
  return (
    <div className="rounded-xl border border-dashed border-line bg-white px-6 py-12 text-center">
      <Icon className={`mx-auto h-8 w-8 text-muted ${state === "loading" ? "animate-spin" : ""}`} aria-hidden="true" />
      <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
