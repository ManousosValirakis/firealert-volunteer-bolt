import type { Scenario, ScenarioId, SensorStation, SensorReading } from './types';

export const SCENARIOS: Scenario[] = [
  {
    id: 'normal',
    label: 'Κανονικές συνθήκες',
    description: 'Χαμηλός κίνδυνος πυρκαγιάς στην περιοχή περιπολίας.',
    temperatureC: 28,
    humidityPct: 48,
    smokeDetected: false,
    color: '#16a34a',
    riskWord: 'Χαμηλός κίνδυνος',
    notification:
      'Κανονικές συνθήκες. Δεν έχει ανιχνευθεί καπνός από τους αισθητήρες.',
    affectedArea: 'Δεν έχει οριστεί πληγείσα περιοχή.',
  },
  {
    id: 'possible-fire',
    label: 'Πιθανή πυρκαγιά',
    description:
      'Ο αισθητήρας ανέφερε καπνό. Η ειδοποίηση είναι ΜΗ ΕΠΙΒΕΒΑΙΩΜΕΝΗ.',
    temperatureC: 39,
    humidityPct: 19,
    smokeDetected: true,
    color: '#ea580c',
    riskWord: 'Αυξημένος κίνδυνος',
    notification:
      'Μη επιβεβαιωμένο σήμα συναγερμού από αισθητήρα: ανιχνεύθηκε καπνός στην περιοχή περιπολίας.',
    affectedArea: 'Περιοχή Μουρνιών Χανίων.',
    caution: 'Μη επιβεβαιωμένη ένδειξη αισθητήρων',
  },
  {
    id: 'official-warning',
    label: 'Επίσημη προειδοποίηση',
    description:
      'Προσομοίωση επίσημης ειδοποίησης 112. Εντελώς ΦΑΝΤΑΣΤΙΚΗ.',
    temperatureC: 39,
    humidityPct: 19,
    smokeDetected: true,
    color: '#dc2626',
    riskWord: 'Υψηλός κίνδυνος',
    notification:
      'ΠΡΟΣΟΜΟΙΩΣΗ: Επίσημη προειδοποίηση έκτακτης ανάγκης για πυρκαγιά. Ακολουθήστε τις οδηγίες προστασίας.',
    affectedArea: 'Περιοχή Μουρνιών Χανίων.',
    caution: 'Φανταστική επίσημη προειδοποίηση – Προσομοίωση',
  },
];

export function getScenario(id: ScenarioId): Scenario {
  const scenario = SCENARIOS.find((s) => s.id === id);
  if (!scenario) throw new Error(`Unknown scenario: ${id}`);
  return scenario;
}

/* Simulated patrol position of the volunteer in Mournies, Chania. */
export const USER_LOCATION = { latitude: 35.4772, longitude: 24.0205 };
export const MAP_CENTER: [number, number] = [35.4772, 24.0205];

/* Single environmental sensor station serving the patrol area. */
export const SENSOR_STATIONS: SensorStation[] = [
  {
    id: 'FA-02',
    name: 'Μουρνιές',
    latitude: 35.479,
    longitude: 24.0248,
  },
];

/* Exact simulated values per scenario — no random variation or offsets. */
export function buildReading(
  _station: SensorStation,
  scenario: Scenario,
  measuredAt: Date = new Date(),
): SensorReading {
  return {
    temperatureC: scenario.temperatureC,
    humidityPct: scenario.humidityPct,
    smokeDetected: scenario.smokeDetected,
    measuredAt,
  };
}
