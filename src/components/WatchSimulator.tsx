import { useEffect, useRef, useState } from 'react';
import { BellRing, CheckCircle2, Watch } from 'lucide-react';
import type { Scenario } from '../simulation/types';

interface Props {
  scenario: Scenario;
  acknowledged: boolean;
  onAcknowledge: () => void;
}

export default function WatchSimulator({
  scenario,
  acknowledged,
  onAcknowledge,
}: Props) {
  const [vibrating, setVibrating] = useState(false);
  const firstRender = useRef(true);

  // Short visual vibration each time a new scenario alert arrives.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setVibrating(true);
    const timer = window.setTimeout(() => setVibrating(false), 1500);
    return () => window.clearTimeout(timer);
  }, [scenario.id]);

  return (
    <section className="flex flex-col items-center">
      <div className={vibrating ? 'animate-vibrate' : ''}>
        <div className="w-[190px] rounded-[2.4rem] bg-slate-900 p-[10px] shadow-xl shadow-slate-900/30">
          <div className="overflow-hidden rounded-[1.9rem] bg-slate-50">
            {/* Watch header */}
            <div
              className="flex items-center justify-center gap-1.5 px-3 py-2 text-[11px] font-semibold text-white transition-colors duration-500"
              style={{ backgroundColor: scenario.color }}
            >
              <Watch className="h-3.5 w-3.5" />
              FireAlert
            </div>

            <div className="space-y-2 p-3">
              {vibrating && (
                <div className="flex items-center justify-center gap-1.5">
                  <BellRing className="h-4 w-4 animate-pulse text-red-600" />
                  <span className="text-[10px] font-bold uppercase tracking-wide text-red-600">
                    Δόνηση — νέα ειδοποίηση
                  </span>
                </div>
              )}

              {scenario.id === 'official-warning' && (
                <p className="text-center text-[10px] font-bold uppercase tracking-wide text-red-700">
                  Προειδοποίηση έκτακτης ανάγκης
                </p>
              )}
              <p className="text-center text-xs font-semibold leading-snug text-slate-800">
                {scenario.riskWord}
              </p>
              <p className="rounded-lg bg-white p-2 text-center text-[11px] leading-snug text-slate-600 ring-1 ring-slate-200">
                {scenario.notification}
              </p>

              {scenario.caution && (
                <p
                  className="rounded-lg p-1.5 text-center text-[9px] font-semibold leading-snug"
                  style={{
                    backgroundColor: `${scenario.color}1a`,
                    color: scenario.color,
                  }}
                >
                  {scenario.caution}
                </p>
              )}

              {acknowledged ? (
                <p className="flex items-center justify-center gap-1 py-1 text-[11px] font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Ελήφθη — επιβεβαιώθηκε
                </p>
              ) : (
                <button
                  type="button"
                  onClick={onAcknowledge}
                  className="w-full rounded-full bg-amber-500 py-1.5 text-[11px] font-bold text-white transition hover:bg-amber-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  Ελήφθη
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs font-medium text-slate-500">
        Προσομοίωση smartwatch
      </p>
    </section>
  );
}
