"use client";

import { useId, useState } from "react";
import { Send } from "lucide-react";
import { company } from "@/lib/site";

const TOPICS = ["Tűzifa", "Fabrikett", "Építőanyag", "Szóródó anyag", "Földmunka", "Egyéb"];

/** Ajánlatkérés: a levelet a látogató saját levelezőjében állítja össze (nincs szerveroldali tárolás) */
export function QuoteForm() {
  const id = useId();
  const [topic, setTopic] = useState("Tűzifa");
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    if (!name || !phone) {
      setError("Adja meg a nevét és a telefonszámát, hogy vissza tudjuk hívni.");
      return;
    }
    setError(null);
    const body = [
      `Név: ${name}`,
      `Telefon: ${phone}`,
      `Téma: ${topic}`,
      `Szállítási cím: ${f.get("address") || "-"}`,
      "",
      String(f.get("message") || ""),
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Ajánlatkérés: ${topic}`)}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "mt-2 block h-12 w-full rounded-xl bg-white px-4 text-[16px] text-navy-900 ring-1 ring-navy-900/12 outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <fieldset>
        <legend className="text-sm font-semibold text-navy-900">Mire kér ajánlatot?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <label
              key={t}
              className={`cursor-pointer rounded-full px-4 py-2.5 text-[15px] ring-1 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-500 ${
                topic === t ? "bg-navy-900 font-semibold text-white ring-navy-900" : "bg-white text-ink-2 ring-navy-900/10 hover:text-navy-900"
              }`}
            >
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-n`} className="text-sm font-semibold text-navy-900">Név</label>
          <input id={`${id}-n`} name="name" autoComplete="name" className={field} aria-invalid={!!error} />
        </div>
        <div>
          <label htmlFor={`${id}-p`} className="text-sm font-semibold text-navy-900">Telefonszám</label>
          <input id={`${id}-p`} name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!error} />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-a`} className="text-sm font-semibold text-navy-900">
          Szállítási cím <span className="font-normal text-ink-3">(ha kéri a kiszállítást)</span>
        </label>
        <input id={`${id}-a`} name="address" autoComplete="street-address" className={field} />
      </div>
      <div>
        <label htmlFor={`${id}-m`} className="text-sm font-semibold text-navy-900">Mennyiség, részletek</label>
        <textarea
          id={`${id}-m`}
          name="message"
          rows={4}
          placeholder="Például: 8 erdei m³ hasított akác, november elejére"
          className={`${field} h-auto py-3`}
        />
      </div>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[15px] text-red-800">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="group inline-flex h-14 items-center gap-3 rounded-full bg-navy-900 py-1.5 pl-6 pr-1.5 text-[15px] font-bold text-white transition-colors hover:bg-navy-800"
        >
          Ajánlatkérés e-mailben
          <span className="flex size-11 items-center justify-center rounded-full bg-white text-navy-900">
            <Send className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </span>
        </button>
        <p className="max-w-xs text-xs leading-relaxed text-ink-3">
          A gomb megnyitja a levelezőprogramját a kitöltött üzenettel. Az adatokat nem tároljuk.
        </p>
      </div>
    </form>
  );
}
