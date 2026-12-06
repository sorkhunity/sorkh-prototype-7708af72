import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Building2, ExternalLink, Search, X } from "lucide-react";
import { ORGANIZATION_CATEGORIES, type OrganizationCategory } from "../data/organizations";

type Props = { business?: string; className?: string };
const general = ORGANIZATION_CATEGORIES.find((item) => item.id === "general")!;

function matchCategory(value: string): OrganizationCategory {
  const text = value.toLocaleLowerCase("fa").replace(/[يئ]/g, "ی").replace(/ك/g, "ک");
  let best = general;
  let score = 0;
  for (const category of ORGANIZATION_CATEGORIES) {
    const next = category.keywords.reduce((sum, keyword) => sum + (text.includes(keyword.toLocaleLowerCase("fa")) ? 1 : 0), 0);
    if (next > score) { best = category; score = next; }
  }
  return best;
}

export default function OrganizationServices({ business = "", className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const [categoryId, setCategoryId] = useState(() => matchCategory(business).id);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  
  const businessSelectId = useId();
  const searchInputId = useId();
  const titleId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setCategoryId(matchCategory(business).id);
    setSelectedId("");
  }, [business]);

  useEffect(() => {
    if (!open || !dialogRef.current) return;
    const prior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    const node = dialogRef.current;
    
    if (!node.open) {
      node.showModal();
    }
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (node.open) {
        node.close();
      }
      document.body.style.overflow = overflow;
      prior?.focus();
    };
  }, [open, close]);

  const category = ORGANIZATION_CATEGORIES.find((item) => item.id === categoryId) ?? general;
  
  const organizations = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("fa");
    return category.organizations.filter((item) => !needle || (item.name + " " + item.kind + " " + item.fit).toLocaleLowerCase("fa").includes(needle));
  }, [category, query]);
  
  const selected = category.organizations.find((item) => item.id === selectedId);

  return <>
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={"inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-current/20 px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 " + className}
    >
      <Building2 className="size-4" aria-hidden="true" />
      <span>خدمات سازمان‌ها</span>
    </button>

    {open && createPortal(
      <dialog
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(e) => {
          // Close on backdrop click
          const rect = dialogRef.current?.getBoundingClientRect();
          if (rect && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) {
            close();
          }
        }}
        className="fixed inset-0 m-auto flex h-[min(84dvh,780px)] w-[min(940px,calc(100%-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-0 text-slate-100 shadow-2xl backdrop:bg-slate-950/80"
      >
        <div className="flex items-start gap-3 border-b border-slate-800 p-4 sm:p-5 bg-slate-900">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-500/10 text-sky-400">
            <Building2 className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-lg font-bold">خدمات سازمان‌ها</h2>
            <p className="mt-1 text-xs leading-5 text-slate-400">سازمان مرتبط را پیدا کن و ببین کسب‌وکارت چه خدماتی می‌تواند به آن پیشنهاد دهد.</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="بستن پنجره"
            className="grid size-11 shrink-0 place-items-center rounded-xl hover:bg-slate-800 text-slate-300 transition-colors focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5 bg-slate-900" dir="rtl">
          {!selected ? (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor={businessSelectId} className="block text-xs font-medium text-slate-300">
                    کسب‌وکار شما
                  </label>
                  <select
                    id={businessSelectId}
                    value={category.id}
                    onChange={(event) => {
                      setCategoryId(event.target.value);
                      setSelectedId("");
                    }}
                    className="h-11 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 text-sm text-slate-100 focus:border-sky-500 focus:outline-none"
                  >
                    {ORGANIZATION_CATEGORIES.map((item) => (
                      <option key={item.id} value={item.id}>{item.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor={searchInputId} className="block text-xs font-medium text-slate-300">
                    جست‌وجوی سازمان
                  </label>
                  <div className="relative block">
                    <Search className="absolute start-3 top-3.5 size-4 text-slate-400" aria-hidden="true" />
                    <input
                      id={searchInputId}
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="نام یا نوع سازمان…"
                      className="h-11 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 ps-10 text-sm text-slate-100 focus:border-sky-500 focus:outline-none placeholder:text-slate-500"
                    />
                  </div>
                </div>
              </div>

              <p className="my-4 text-xs text-slate-400">{(organizations.length ?? 0).toLocaleString("fa")} سازمان مرتبط</p>

              <div className="grid gap-3 sm:grid-cols-2">
                {organizations.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className="flex min-h-[140px] flex-col rounded-xl border border-slate-800 bg-slate-800/50 p-4 text-start transition-all hover:border-sky-500 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-sky-400"
                  >
                    <span className="font-semibold leading-6 text-slate-100">{item.name}</span>
                    <span className="mt-1 text-xs text-sky-400">{item.kind}</span>
                    <span className="mt-3 flex-1 text-xs leading-6 text-slate-300">{item.fit}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-sky-400">
                      مشاهدهٔ خدمات <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>

              {organizations.length === 0 && (
                <p className="py-12 text-center text-sm text-slate-400">سازمانی با این عبارت پیدا نشد؛ عبارت کوتاه‌تری بنویس.</p>
              )}
            </>
          ) : (
            <section className="space-y-4">
              <button
                type="button"
                onClick={() => setSelectedId("")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-medium text-sky-400 hover:bg-slate-800 transition-colors"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
                <span>بازگشت به فهرست</span>
              </button>

              <div>
                <h3 className="text-xl font-bold text-slate-100">{selected.name}</h3>
                <p className="mt-1 text-sm font-medium text-sky-400">{selected.kind}</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">{selected.fit}</p>
              </div>

              <div className="pt-2">
                <h4 className="font-semibold text-slate-200">خدماتی که می‌توانی پیشنهاد بدهی</h4>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {category.services.map((service) => (
                    <li key={service} className="rounded-xl border border-slate-800 bg-slate-800/50 p-4 text-sm leading-6 text-slate-200">
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-medium text-slate-950 hover:bg-sky-400 transition-colors"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  <span>رفتن به سایت رسمی</span>
                </a>
                <span className="text-xs text-slate-400">برای همکاری، از راه‌های ارتباطی رسمی خود سازمان اقدام کن.</span>
              </div>
            </section>
          )}

          <p className="mt-8 border-t border-slate-800 pt-4 text-xs leading-6 text-slate-500">
            این فهرست پیشنهاد فرصت همکاری است و به معنی قرارداد، تأیید یا همکاری فعلی با سازمان‌ها نیست.
          </p>
        </div>
      </dialog>,
      document.body
    )}
  </>;
}
