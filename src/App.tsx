import { useMemo, useState } from 'react';
import { Radio, ShieldAlert } from 'lucide-react';
import ControlPanel from './components/ControlPanel';
import PhoneSimulator from './components/PhoneSimulator';
import type { PhoneScreenId } from './components/PhoneScreens';
import WatchSimulator from './components/WatchSimulator';
import { buildReading, getScenario, SENSOR_STATIONS } from './simulation/data';
import type { ScenarioId } from './simulation/types';

type SensorState = {
  temperatureC: number;
  humidityPct: number;
  smokeDetected: boolean;
};

type Readings = Record<ScenarioId, Record<string, SensorState>>;

function buildReadings(): Readings {
  const out = {} as Readings;
  for (const scenario of ['normal', 'possible-fire', 'official-warning'] as ScenarioId[]) {
    out[scenario] = {};
    for (const station of SENSOR_STATIONS) {
      const r = buildReading(station, getScenario(scenario));
      out[scenario][station.id] = {
        temperatureC: r.temperatureC,
        humidityPct: r.humidityPct,
        smokeDetected: r.smokeDetected,
      };
    }
  }
  return out;
}

export default function App() {
  // The fictional official-warning scenario is active initially.
  const [scenarioId, setScenarioId] = useState<ScenarioId>('official-warning');
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [acknowledged, setAcknowledged] = useState(false);
  const [phoneScreen, setPhoneScreen] = useState<PhoneScreenId>('home');

  const readings = useMemo(buildReadings, []);
  const scenario = getScenario(scenarioId);

  const changeScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setAcknowledged(false); // New alert: acknowledgement resets.
  };

  const navigate = (screen: PhoneScreenId) => {
    setPhoneScreen(screen);
    if (screen === 'map') setSelectedStationId(null); // Reset sensor selection.
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                FireAlert
              </h1>
              <p className="text-xs text-slate-500">
                Πρωτότυπο για εθελοντή πυροπροστασίας · Μουρνιές, Χανιά
              </p>
            </div>
          </div>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
            Ακαδημαϊκό πρωτότυπο · προσομοιωμένα δεδομένα
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid items-start gap-8 md:grid-cols-2">
          {/* Smartphone — left */}
          <PhoneSimulator
            scenario={scenario}
            readings={readings}
            selectedStationId={selectedStationId}
            onSelectStation={setSelectedStationId}
            screen={phoneScreen}
            onNavigate={navigate}
          />

          {/* Smartwatch + simulation control panel — right */}
          <div className="flex flex-col items-center gap-8">
            <WatchSimulator
              scenario={scenario}
              acknowledged={acknowledged}
              onAcknowledge={() => setAcknowledged(true)}
            />
            <div className="w-full max-w-md">
              <ControlPanel scenarioId={scenarioId} onChangeScenario={changeScenario} />
            </div>
          </div>
        </div>
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 text-center text-xs leading-relaxed text-slate-400 sm:px-6">
        FireAlert — ακαδημαϊκό πρωτότυπο τεχνολογικής σκοπιμότητας για εθελοντή
        πυροπροστασίας. Δεν επικοινωνεί με υπηρεσίες έκτακτης ανάγκης,
        πραγματικούς αισθητήρες ή το σύστημα 112. Όλα τα δεδομένα και οι
        ειδοποιήσεις είναι προσομοιωμένα.
      </footer>
    </div>
  );
}
