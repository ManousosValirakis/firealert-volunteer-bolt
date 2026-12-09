import {
  BellRing,
  CheckCircle2,
  ChevronRight,
  Droplets,
  Flame,
  Home,
  Map as MapIcon,
  ScrollText,
  ShieldAlert,
  Thermometer,
} from 'lucide-react';
import ChaniaMap from './ChaniaMap';
import { SENSOR_STATIONS } from '../simulation/data';
import type { Scenario, ScenarioId } from '../simulation/types';

export type PhoneScreenId = 'home' | 'map' | 'safety' | 'warnings';

interface SensorState {
  temperatureC: number;
  humidityPct: number;
  smokeDetected: boolean;
}

interface BaseProps {
  scenario: Scenario;
  readings: Record<ScenarioId, Record<string, SensorState>>;
  selectedStationId: string | null;
  onSelectStation: (id: string) => void;
  onNavigate: (screen: PhoneScreenId) => void;
}

/* ---------- Shared pieces ---------- */

function RiskBanner({ scenario }: { scenario: Scenario }) {
  return (
    <div
      className="px-4 py-2.5 text-white transition-colors duration-500"
      style={{ backgroundColor: scenario.color }}
    >
      <div className="flex items-center gap-2">
        <BellRing className="h-4 w-4 shrink-0" />
        <p className="text-xs font-semibold leading-snug">
          Ενεργός κίνδυνος: {scenario.riskWord}
        </p>
      </div>
      {scenario.caution && (
        <p className="mt-1 text-[10px] font-medium leading-snug opacity-95">
          {scenario.caution}
        </p>
      )}
    </div>
  );
}

function NavButton({
  label,
  onClick,
  icon,
  variant = 'primary',
  color,
}: {
  label: string;
  onClick: () => void;
  icon: React.ReactNode;
  variant?: 'primary' | 'secondary';
  color?: string;
}) {
  const styles =
    variant === 'primary'
      ? 'text-white shadow-sm hover:opacity-90'
      : 'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${styles}`}
      style={
        variant === 'primary'
          ? { backgroundColor: color ?? '#0f172a' }
          : undefined
      }
    >
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
      <ChevronRight className="h-4 w-4 opacity-70" />
    </button>
  );
}

/* ---------- Screen 1 — Home ---------- */

function HomeScreen({ scenario, onNavigate }: BaseProps) {
  const isNormal = scenario.id === 'normal';
  const isOfficial = scenario.id === 'official-warning';

  const eventTitle = isNormal
    ? 'Κανονικές συνθήκες'
    : isOfficial
      ? 'Επίσημη προειδοποίηση πυρκαγιάς'
      : 'Πιθανός κίνδυνος πυρκαγιάς';

  const confirmation = isNormal
    ? 'Κανένα ενεργό συμβάν'
    : isOfficial
      ? 'Επιβεβαιωμένο συμβάν · Προσομοίωση'
      : 'Μη επιβεβαιωμένο συμβάν';

  return (
    <div className="space-y-4 p-4">
      {/* Volunteer profile */}
      <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <ShieldAlert className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900">Νίκος</p>
            <p className="text-xs text-slate-600">Εθελοντής πυροπροστασίας</p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Περιοχή περιπολίας: Μουρνιές Χανίων
            </p>
          </div>
        </div>
      </div>

      {/* Current risk level */}
      <div
        className="rounded-xl border p-4 transition-colors duration-500"
        style={{
          backgroundColor: `${scenario.color}15`,
          borderColor: `${scenario.color}40`,
          color: scenario.color,
        }}
      >
        <div className="flex items-center gap-3">
          <Flame className="h-6 w-6 shrink-0" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide opacity-80">
              Τρέχον επίπεδο κινδύνου
            </p>
            <p className="text-sm font-bold">{scenario.riskWord}</p>
          </div>
        </div>
      </div>

      {/* Current emergency warning / event */}
      <div
        className="space-y-2 rounded-xl border border-slate-200 border-l-4 bg-white p-4"
        style={{ borderLeftColor: scenario.color }}
      >
        <h3 className="text-sm font-bold" style={{ color: scenario.color }}>
          {eventTitle}
        </h3>
        <p className="text-xs leading-relaxed text-slate-700">
          {scenario.notification}
        </p>
        <p className="text-xs leading-relaxed text-slate-700">
          Ενδεχόμενα πληγείσα περιοχή: {scenario.affectedArea}
        </p>
        <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
          <CheckCircle2
            className="h-4 w-4 shrink-0"
            style={{ color: scenario.color }}
          />
          Κατάσταση: {confirmation}
        </p>
      </div>

      <NavButton
        label="Προβολή στον χάρτη"
        icon={<MapIcon className="h-4 w-4" />}
        color={scenario.color}
        onClick={() => onNavigate('map')}
      />
    </div>
  );
}

/* ---------- Screen 2 — Map ---------- */

function MapScreen({
  scenario,
  readings,
  selectedStationId,
  onSelectStation,
  onNavigate,
}: BaseProps) {
  const station = SENSOR_STATIONS.find((s) => s.id === selectedStationId);
  const reading = station ? readings[scenario.id][station.id] : undefined;

  return (
    <div>
      <RiskBanner scenario={scenario} />
      <div className="border-b border-slate-100 px-4 py-2">
        <h3 className="text-sm font-bold text-slate-900">
          Χάρτης περιοχής – Μουρνιές Χανίων
        </h3>
        <p className="text-[11px] text-slate-500">
          Πατήστε τον αισθητήρα καπνού για εμφάνιση μετρήσεων
        </p>
      </div>

      <div className="h-72 border-b border-slate-100">
        <ChaniaMap
          scenario={scenario}
          selectedStationId={selectedStationId}
          onSelectStation={onSelectStation}
        />
      </div>

      {/* Sensor measurements — only after clicking the sensor marker */}
      {station && reading && (
        <div className="border-b border-slate-200 bg-white p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-slate-900">
                Μετρήσεις αισθητήρων
              </p>
              <p className="text-[11px] text-slate-600">
                Μουρνιές – FA-02 · Νότια Μουρνιών
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectStation('')}
              className="shrink-0 rounded p-1 text-[10px] font-semibold text-slate-500 hover:text-slate-700"
            >
              Απόκρυψη
            </button>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200">
              <div className="flex items-center justify-center gap-1 text-[10px] font-medium text-slate-500">
                <Thermometer className="h-3 w-3" />
                Θερμοκρασία
              </div>
              <div className="mt-0.5 text-sm font-semibold text-slate-800">
                {reading.temperatureC} °C
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200">
              <div className="flex items-center justify-center gap-1 text-[10px] font-medium text-slate-500">
                <Droplets className="h-3 w-3" />
                Υγρασία
              </div>
              <div className="mt-0.5 text-sm font-semibold text-slate-800">
                {reading.humidityPct}%
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200">
              <div className="flex items-center justify-center gap-1 text-[10px] font-medium text-slate-500">
                <Flame className="h-3 w-3" />
                Καπνός
              </div>
              <div
                className="mt-0.5 text-sm font-semibold"
                style={{ color: reading.smokeDetected ? '#b91c1c' : '#16a34a' }}
              >
                {reading.smokeDetected ? 'Ανιχνεύτηκε' : 'Όχι'}
              </div>
            </div>
          </div>

          <p className="mt-2 text-[10px] font-medium text-slate-400">
            Προσομοιωμένα δεδομένα · Τελευταία μέτρηση:{' '}
            {new Date().toLocaleTimeString('el-GR', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })}
          </p>
        </div>
      )}

      <div className="space-y-2 p-3">
        <NavButton
          label="Οδηγίες προστασίας εθελοντή"
          icon={<ScrollText className="h-4 w-4" />}
          color={scenario.color}
          onClick={() => onNavigate('safety')}
        />
        <NavButton
          label="Επιστροφή στην αρχική οθόνη"
          icon={<Home className="h-4 w-4" />}
          variant="secondary"
          onClick={() => onNavigate('home')}
        />
      </div>
    </div>
  );
}

/* ---------- Screen 3 — Volunteer safety instructions ---------- */

const SAFETY_ITEMS = [
  'Παραμείνετε σε ασφαλή απόσταση από τη φωτιά και τον καπνό.',
  'Μην προσεγγίζετε την πυρκαγιά χωρίς εντολή των αρμόδιων αρχών.',
  'Ενημερώστε τον υπεύθυνο της εθελοντικής ομάδας.',
  'Ακολουθήστε τις οδηγίες της Πυροσβεστικής και της Πολιτικής Προστασίας.',
  'Σε περίπτωση άμεσου κινδύνου, απομακρυνθείτε και καλέστε το 112.',
];

function SafetyScreen({ scenario, onNavigate }: BaseProps) {
  return (
    <div className="space-y-4 p-4">
      <RiskBanner scenario={scenario} />

      <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <h3 className="text-sm font-bold text-slate-900">
          Οδηγίες προστασίας εθελοντή
        </h3>
        <ul className="mt-3 space-y-2">
          {SAFETY_ITEMS.map((item, index) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white">
                {index + 1}
              </span>
              <span className="text-xs leading-relaxed text-slate-700">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2">
        <NavButton
          label="Έλεγχος επίσημων προειδοποιήσεων"
          icon={<BellRing className="h-4 w-4" />}
          color={scenario.color}
          onClick={() => onNavigate('warnings')}
        />
        <NavButton
          label="Επιστροφή στον χάρτη"
          icon={<MapIcon className="h-4 w-4" />}
          variant="secondary"
          onClick={() => onNavigate('map')}
        />
        <NavButton
          label="Επιστροφή στην αρχική οθόνη"
          icon={<Home className="h-4 w-4" />}
          variant="secondary"
          onClick={() => onNavigate('home')}
        />
      </div>
    </div>
  );
}

/* ---------- Screen 4 — Official warnings ---------- */

function WarningsScreen({ scenario, onNavigate }: BaseProps) {
  const active = scenario.id === 'official-warning';

  return (
    <div className="space-y-4 p-4">
      <RiskBanner scenario={scenario} />

      <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
        <h3 className="text-sm font-bold text-slate-900">
          Επίσημες προειδοποιήσεις
        </h3>
        <div className="mt-1 divide-y divide-slate-100">
          <div className="flex items-start justify-between gap-3 py-2">
            <span className="text-xs text-slate-500">Περιοχή</span>
            <span className="text-right text-xs font-semibold text-slate-800">
              Μουρνιές Χανίων
            </span>
          </div>
          <div className="flex items-start justify-between gap-3 py-2">
            <span className="text-xs text-slate-500">
              Κατάσταση προειδοποίησης
            </span>
            <span
              className={`text-right text-xs font-semibold ${
                active ? 'text-red-700' : 'text-emerald-700'
              }`}
            >
              {active
                ? 'Ενεργή προσομοιωμένη προειδοποίηση (ΦΑΝΤΑΣΤΙΚΗ)'
                : 'Καμία ενεργή προσομοιωμένη προειδοποίηση'}
            </span>
          </div>
        </div>

        {active && (
          <p className="mt-2 rounded-lg bg-red-50 p-2 text-[11px] font-semibold leading-snug text-red-800 ring-1 ring-red-200">
            Φανταστική επίσημη προειδοποίηση – Προσομοίωση
          </p>
        )}
      </div>

      <p className="rounded-xl bg-amber-50 p-3 text-[11px] font-medium leading-relaxed text-amber-900 ring-1 ring-amber-200">
        Εκπαιδευτική προσομοίωση · Δεν γίνεται ζωντανός έλεγχος 112. Για
        πραγματικές προειδοποιήσεις συμβουλευτείτε το 112 και την Πολιτική
        Προστασία.
      </p>

      <div className="space-y-2">
        <NavButton
          label="Επιστροφή στον χάρτη"
          icon={<MapIcon className="h-4 w-4" />}
          variant="secondary"
          onClick={() => onNavigate('map')}
        />
        <NavButton
          label="Επιστροφή στην αρχική οθόνη"
          icon={<Home className="h-4 w-4" />}
          variant="secondary"
          onClick={() => onNavigate('home')}
        />
      </div>
    </div>
  );
}

/* ---------- Router ---------- */

export default function PhoneScreens(
  props: BaseProps & { screen: PhoneScreenId },
) {
  const { screen } = props;

  return (
    <div className="h-full overflow-y-auto">
      {screen === 'home' && <HomeScreen {...props} />}
      {screen === 'safety' && <SafetyScreen {...props} />}
      {screen === 'warnings' && <WarningsScreen {...props} />}
      {screen === 'map' && <MapScreen {...props} />}
    </div>
  );
}
