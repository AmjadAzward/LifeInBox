'use client';

import { useState } from 'react';
import { CalendarDays, FileText, Plane, Receipt, RotateCcw } from 'lucide-react';

const items = [
  { title: 'Pay electricity bill', date: 'Today', icon: Receipt, color: 'bg-amber-100 text-amber-900' },
  { title: 'Confirm dental appointment', date: 'Tomorrow', icon: CalendarDays, color: 'bg-teal-100 text-teal-900' },
  { title: 'Check in for Colombo flight', date: 'Friday', icon: Plane, color: 'bg-sky-100 text-sky-900' },
  { title: 'Renew car insurance', date: 'Next week', icon: FileText, color: 'bg-violet-100 text-violet-900' },
];

export default function SampleInbox() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 sm:py-16">
      <header className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xl font-bold"><FileText /> LifeInbox</span>
        <span className="rounded-full bg-teal-100 px-3 py-1 text-sm font-medium text-teal-900">Interactive demo</span>
      </header>
      <section className="my-7 rounded-2xl bg-gradient-to-r from-[#142357] to-[#15576b] p-7 text-white">
        <h1 className="text-3xl font-semibold">Upcoming reminders</h1>
        <p className="my-3 text-slate-100" aria-live="polite">{done.length} of {items.length} completed</p>
        <div className="h-2 overflow-hidden rounded-full bg-white/25">
          <div className="h-full bg-amber-300 transition-all" style={{ width: (done.length / items.length) * 100 + '%' }} />
        </div>
      </section>
      <ul className="divide-y overflow-hidden rounded-2xl border bg-card shadow-sm">
        {items.map(({ title, date, icon: Icon, color }) => (
          <li key={title}>
            <label className="flex cursor-pointer items-center gap-4 p-5 hover:bg-muted">
              <span className={'rounded-xl p-3 ' + color}><Icon size={21} /></span>
              <span className="flex-1">
                <span className={done.includes(title) ? 'line-through' : 'font-semibold'}>{title}</span>
                <span className="block text-sm text-muted-foreground">{date}</span>
              </span>
              <input type="checkbox" className="h-5 w-5 accent-teal-700" checked={done.includes(title)}
                onChange={() => setDone(current => current.includes(title)
                  ? current.filter(item => item !== title) : [...current, title])} />
            </label>
          </li>
        ))}
      </ul>
      <footer className="mt-6 flex flex-wrap justify-between gap-3 text-sm">
        <p>Check off sample reminders. Refreshing clears your changes.</p>
        <button className="flex items-center gap-2 font-semibold" onClick={() => setDone([])}><RotateCcw size={15} /> Reset demo</button>
      </footer>
    </main>
  );
}
