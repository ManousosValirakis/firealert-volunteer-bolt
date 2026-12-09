import { Info, Radio } from 'lucide-react';
import { SCENARIOS } from '../simulation/data';
import type { ScenarioId } from '../simulation/types';

interface Props {
  scenarioId: ScenarioId;
  onChangeScenario: (id: ScenarioId) => void;
}

export default function ControlPanel({
  scenarioId,
  onChangeScenario,
}: Props) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-xl shadow-slate-900/5 ring-1 ring-slate-200">
      <header className="mb-4 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
          <Radio className="h-4.5 w-4.5" />
        </span>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Πίνακας προσομοίωσης
          </h2>
          <p className="text-sm text-slate-600">
            Επιλέξτε σενάριο για ενημέρωση smartphone, smartwatch και χάρτη.
          </p>
        </div>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {SCENARIOS.map((scenario) => {
          const active = scenario.id === scenarioId;
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onChangeScenario(scenario.id)}
              aria-pressed={active}
              className={`rounded-xl border-2 p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
                active
                  ? 'bg-slate-50 shadow-md'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow'
              }`}
              style={active ? { borderColor: scenario.color } : undefined}
            >
              <span
                className="mb-2 inline-flex h-3 w-3 rounded-full"
                style={{ backgroundColor: scenario.color }}
                aria-hidden
              />
              <span className="block text-sm font-semibold text-slate-800">
                {scenario.label}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-500">
                {scenario.description}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 ring-1 ring-amber-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        Ακαδημαϊκό πρωτότυπο τεχνολογικής σκοπιμότητας. Όλα τα δεδομένα είναι
        προσομοιωμένα και δεν προέρχονται από πραγματικούς αισθητήρες ή
        υπηρεσίες έκτακτης ανάγκης.
      </p>
    </section>
  );
}
