import React, { useMemo, useState } from 'react';
import clsx from 'clsx';
import { Boxes, CalendarDays, DollarSign, Gauge, Lightbulb, MonitorSmartphone, Navigation, Search, Settings2, ShieldCheck, Sigma, Target, Wallet, X } from 'lucide-react';
import useApi from '@/hooks/useApi';
import biService from '@/services/biService';
import { PageHeader } from '@/components/ui';
import AsyncSection from '@/components/ui/AsyncSection';

const SECTION_STYLE = {
  basics: { icon: Boxes, tile: 'bg-primary-50 text-primary-600 ring-primary-100', bar: 'border-primary-400 bg-primary-50/60 text-primary-900', chip: 'bg-primary-600' },
  revenue: { icon: DollarSign, tile: 'bg-success-50 text-success-600 ring-success-100', bar: 'border-success-400 bg-success-50/60 text-success-900', chip: 'bg-success-600' },
  expected: { icon: Target, tile: 'bg-warning-50 text-warning-600 ring-warning-100', bar: 'border-warning-400 bg-warning-50/60 text-warning-900', chip: 'bg-warning-500' },
  time: { icon: Gauge, tile: 'bg-primary-50 text-primary-700 ring-primary-100', bar: 'border-primary-500 bg-primary-50/60 text-primary-900', chip: 'bg-primary-700' },
  drive: { icon: Navigation, tile: 'bg-dark-100 text-dark-700 ring-dark-200', bar: 'border-dark-400 bg-dark-50 text-dark-900', chip: 'bg-dark-600' },
  calendar: { icon: CalendarDays, tile: 'bg-success-50 text-success-700 ring-success-100', bar: 'border-success-500 bg-success-50/60 text-success-900', chip: 'bg-success-700' },
  quality: { icon: ShieldCheck, tile: 'bg-danger-50 text-danger-600 ring-danger-100', bar: 'border-danger-400 bg-danger-50/60 text-danger-900', chip: 'bg-danger-600' },
  cost: { icon: Wallet, tile: 'bg-warning-50 text-warning-700 ring-warning-100', bar: 'border-warning-500 bg-warning-50/60 text-warning-900', chip: 'bg-warning-600' },
};
const styleOf = (key) => SECTION_STYLE[key] || SECTION_STYLE.drive;

const matches = (item, term) => {
  if (!term) return true;
  const hay = [item.name, item.formula, item.plain, item.example, ...(item.where || [])].join(' ').toLowerCase();
  return hay.includes(term);
};

function FormulaCard({ item, style }) {
  return (
    <div className="card flex flex-col gap-3 p-4">
      <h4 className="text-base font-semibold text-dark-900">{item.name}</h4>
      <div className={clsx('rounded-md border-l-4 px-3 py-2 font-mono text-sm font-medium leading-relaxed', style.bar)}>{item.formula}</div>
      <p className="text-sm leading-relaxed text-dark-600">{item.plain}</p>
      {item.table && (
        <div className="overflow-hidden rounded-md border border-dark-200">
          <table className="w-full text-sm">
            <thead className="bg-dark-50 text-left text-xs uppercase tracking-wide text-dark-500">
              <tr>{item.table.columns.map((c) => <th key={c} className="px-3 py-2 font-semibold">{c}</th>)}</tr>
            </thead>
            <tbody>
              {item.table.rows.map((r) => (
                <tr key={r[0]} className="border-t border-dark-100">
                  {r.map((v, i) => <td key={i} className={clsx('px-3 py-1.5', i ? 'font-semibold text-dark-800 tabular-nums' : 'text-dark-600')}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {item.example && (
        <div className="flex gap-2 rounded-md bg-dark-50 px-3 py-2 text-sm text-dark-700">
          <Lightbulb size={16} className="mt-0.5 shrink-0 text-warning-500" />
          <span><span className="font-semibold text-dark-800">Example: </span>{item.example}</span>
        </div>
      )}
      {item.where && item.where.length > 0 && (
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
          <MonitorSmartphone size={13} className="text-dark-400" />
          {item.where.map((w) => <span key={w} className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-dark-600 ring-1 ring-dark-200">{w}</span>)}
        </div>
      )}
    </div>
  );
}

export default function Formulas() {
  const { data, loading, error, reload } = useApi(() => biService.formulas(), []);
  const [term, setTerm] = useState('');
  const [active, setActive] = useState('all');
  const q = term.trim().toLowerCase();

  const sections = useMemo(() => ((data && data.sections) || [])
    .filter((s) => active === 'all' || s.key === active)
    .map((s) => ({ ...s, items: s.items.filter((it) => matches(it, q)) }))
    .filter((s) => s.items.length > 0), [data, active, q]);
  const total = ((data && data.sections) || []).reduce((t, s) => t + s.items.length, 0);
  const shown = sections.reduce((t, s) => t + s.items.length, 0);

  return (
    <div>
      <PageHeader title="Formulas" subtitle="How every number in this BI is calculated, in plain language, with a worked example and where you'll see it." />
      <AsyncSection loading={loading} error={error} data={data} reload={reload}>
        {(d) => (
          <div className="space-y-6">
            <div className="card overflow-hidden">
              <div className="flex items-center gap-3 bg-gradient-to-r from-primary-600 to-primary-800 px-5 py-4 text-white">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-white/15"><Sigma size={22} /></span>
                <div>
                  <div className="text-lg font-semibold">{total} formulas in {d.sections.length} groups</div>
                  <div className="text-sm text-primary-100">Every screen uses these same rules, so the numbers match everywhere.</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-px bg-dark-100 sm:grid-cols-3 lg:grid-cols-5">
                {d.settings.map((s) => (
                  <div key={s.label} className="bg-white px-4 py-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-dark-400"><Settings2 size={12} />{s.label}</div>
                    <div className="mt-0.5 text-sm font-semibold text-dark-800">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card flex flex-col gap-3 p-3 lg:flex-row lg:items-center">
              <div className="relative lg:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
                <input className="field pl-9 pr-8" placeholder="Search formulas — e.g. utilization, tax, stop" value={term} onChange={(e) => setTerm(e.target.value)} />
                {term && <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-700" onClick={() => setTerm('')} aria-label="Clear search"><X size={15} /></button>}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[{ key: 'all', title: 'All' }, ...d.sections].map((s) => (
                  <button key={s.key} type="button" onClick={() => setActive(s.key)}
                    className={clsx('rounded-full px-3 py-1.5 text-xs font-medium transition', active === s.key ? 'bg-dark-800 text-white' : 'bg-dark-100 text-dark-600 hover:bg-dark-200')}>
                    {s.title}
                  </button>
                ))}
              </div>
              {q && <span className="text-xs text-dark-500 lg:ml-auto">{shown} of {total} match</span>}
            </div>

            {sections.length === 0 && (
              <div className="card p-10 text-center text-sm text-dark-400">No formula matches “{term}”.</div>
            )}

            {sections.map((s) => {
              const st = styleOf(s.key);
              const Icon = st.icon;
              return (
                <section key={s.key} className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className={clsx('grid h-10 w-10 shrink-0 place-items-center rounded-lg ring-1', st.tile)}><Icon size={20} /></span>
                    <div className="min-w-0">
                      <h2 className="flex items-center gap-2 text-lg font-semibold text-dark-900">
                        {s.title}
                        <span className={clsx('rounded-full px-2 py-0.5 text-[11px] font-semibold text-white', st.chip)}>{s.items.length}</span>
                      </h2>
                      <p className="text-sm text-dark-500">{s.summary}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {s.items.map((it) => <FormulaCard key={it.key} item={it} style={st} />)}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </AsyncSection>
    </div>
  );
}
