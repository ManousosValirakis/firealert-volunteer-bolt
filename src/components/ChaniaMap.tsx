import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MAP_CENTER, SENSOR_STATIONS, USER_LOCATION } from '../simulation/data';
import type { Scenario } from '../simulation/types';

interface Props {
  scenario: Scenario;
  /** Station the measurements panel is open for, or null when hidden. */
  selectedStationId: string | null;
  onSelectStation: (id: string) => void;
}

function stationMarkerHtml(scenario: Scenario, active: boolean): string {
  const pulse = active ? 'station-pulse' : '';
  return `<span class="station-pin station-pin--antenna ${pulse}" style="--pin-color: ${scenario.color}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1"/></svg></span>`;
}

function userMarkerHtml(): string {
  return `<span class="user-pin"></span>`;
}

export default function ChaniaMap({
  scenario,
  selectedStationId,
  onSelectStation,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const scenarioRef = useRef(scenario);
  scenarioRef.current = scenario;

  // Create the map once, centered on Mournies, Chania.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: MAP_CENTER,
      zoom: 15,
      zoomControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.marker([USER_LOCATION.latitude, USER_LOCATION.longitude], {
      icon: L.divIcon({
        className: 'user-marker',
        html: userMarkerHtml(),
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      }),
      zIndexOffset: 500,
    })
      .addTo(map)
      .bindTooltip('Θέση Νίκου', { direction: 'top', permanent: true });

    for (const station of SENSOR_STATIONS) {
      const marker = L.marker([station.latitude, station.longitude], {
        icon: L.divIcon({
          className: 'station-marker',
          html: stationMarkerHtml(scenarioRef.current, false),
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        }),
      }).addTo(map);

      marker.bindTooltip('Αισθητήρας καπνού', {
        direction: 'top',
        permanent: true,
      });
      marker.on('click', () => onSelectStation(station.id));
      markersRef.current[station.id] = marker;
    }

    mapRef.current = map;
    // Ensure correct layout when the container is sized by its parent
    // (the smartphone screen) after the first paint.
    setTimeout(() => map.invalidateSize(), 0);
    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update marker colors + pulse when scenario or selection change.
  useEffect(() => {
    for (const station of SENSOR_STATIONS) {
      const marker = markersRef.current[station.id];
      if (!marker) continue;

      marker.setIcon(
        L.divIcon({
          className: 'station-marker',
          html: stationMarkerHtml(scenario, station.id === selectedStationId),
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        }),
      );
    }
  }, [scenario, selectedStationId]);

  const recenter = () => {
    mapRef.current?.flyTo(MAP_CENTER, 15, { duration: 0.8 });
  };

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full" />
      <button
        type="button"
        onClick={recenter}
        className="absolute left-3 top-3 z-[500] rounded-lg bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-md ring-1 ring-slate-200 transition hover:bg-white hover:shadow-lg"
      >
        Επαναφορά εστίασης
      </button>
      {/* Compact map legend */}
      <div className="absolute bottom-3 left-3 z-[500] space-y-1 rounded-lg bg-white/95 px-3 py-2 text-[10px] font-medium text-slate-700 shadow-md ring-1 ring-slate-200">
        <p className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-600" />
          Θέση Νίκου (εικονική)
        </p>
        <p className="flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: scenario.color }}
          />
          Αισθητήρας καπνού
        </p>
      </div>
    </div>
  );
}
