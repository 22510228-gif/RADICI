import L from 'leaflet';
import { Landmark, MapPin, Users } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PLACES_DATA } from '../data/places';
import { getUIText } from '../data/translations';
import type { CityOrVillage, Language, PlaceCategory } from '../types/radici';

interface AtlasSectionProps {
  lang: Language;
  isDark: boolean;
  selectedPlaceId: string;
  onSelectPlace: (id: string) => void;
}

// Simplified historic Palestine boundary & water bodies for resilient Leaflet vector backing
const HISTORIC_PALESTINE_POLY: [number, number][] = [
  [33.09, 35.11],
  [33.28, 35.58],
  [33.24, 35.67],
  [32.71, 35.62],
  [32.55, 35.56],
  [31.78, 35.55],
  [31.11, 35.38],
  [29.49, 34.91],
  [29.55, 34.86],
  [31.22, 34.26],
  [31.32, 34.22],
  [31.59, 34.48],
  [32.06, 34.75],
  [32.54, 34.90],
  [32.83, 34.96],
  [32.92, 35.07],
  [33.09, 35.11],
];

const DEAD_SEA_POLY: [number, number][] = [
  [31.76, 35.46],
  [31.76, 35.56],
  [31.12, 35.46],
  [31.12, 35.36],
  [31.76, 35.46],
];

const LAKE_TIBERIAS_POLY: [number, number][] = [
  [32.89, 35.56],
  [32.88, 35.64],
  [32.72, 35.62],
  [32.74, 35.55],
  [32.89, 35.56],
];

export function AtlasSection({
  lang,
  isDark,
  selectedPlaceId,
  onSelectPlace,
}: AtlasSectionProps) {
  const t = getUIText(lang);
  const [filter, setFilter] = useState<'all' | PlaceCategory>('all');
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const boundaryLayerRef = useRef<L.LayerGroup | null>(null);

  const filteredPlaces = useMemo(() => {
    if (filter === 'all') return PLACES_DATA;
    return PLACES_DATA.filter((p) => p.category === filter);
  }, [filter]);

  const selectedPlace: CityOrVillage = useMemo(() => {
    return (
      PLACES_DATA.find((p) => p.id === selectedPlaceId) ??
      PLACES_DATA[0]
    );
  }, [selectedPlaceId]);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [32.08, 35.05],
      zoom: 8,
      minZoom: 7,
      maxZoom: 13,
      scrollWheelZoom: false,
    });

    const boundaryGroup = L.layerGroup().addTo(map);
    const markersGroup = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;
    boundaryLayerRef.current = boundaryGroup;
    markersLayerRef.current = markersGroup;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update tile & vector boundary styles when theme changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const boundaryGroup = boundaryLayerRef.current;
    if (!map || !boundaryGroup) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileUrl = isDark
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

    const tileLayer = L.tileLayer(tileUrl, {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    });
    tileLayer.addTo(map);
    tileLayerRef.current = tileLayer;

    boundaryGroup.clearLayers();

    // Resilient vector outline of Historic Palestine + major water bodies
    L.polygon(HISTORIC_PALESTINE_POLY, {
      color: isDark ? '#C5A059' : '#2C3E2D',
      weight: 2,
      dashArray: '4 4',
      fillColor: isDark ? '#2C3E2D' : '#C5A059',
      fillOpacity: isDark ? 0.14 : 0.08,
    }).addTo(boundaryGroup);

    L.polygon(DEAD_SEA_POLY, {
      color: isDark ? '#5A8C99' : '#3B7A8C',
      weight: 1,
      fillColor: isDark ? '#3B7A8C' : '#6AA6B8',
      fillOpacity: 0.35,
    }).addTo(boundaryGroup);

    L.polygon(LAKE_TIBERIAS_POLY, {
      color: isDark ? '#5A8C99' : '#3B7A8C',
      weight: 1,
      fillColor: isDark ? '#3B7A8C' : '#6AA6B8',
      fillOpacity: 0.4,
    }).addTo(boundaryGroup);
  }, [isDark]);

  // Update markers when filter, language, or selectedPlace changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersGroup = markersLayerRef.current;
    if (!map || !markersGroup) return;

    markersGroup.clearLayers();

    for (const place of filteredPlaces) {
      const isSelected = place.id === selectedPlace.id;
      const isVillage = place.category === 'village';

      const marker = L.circleMarker([place.lat, place.lng], {
        radius: isSelected ? 9 : isVillage ? 6 : 7,
        color: isSelected ? '#C5A059' : '#FFFFFF',
        weight: isSelected ? 3 : 1.5,
        fillColor: isVillage ? '#8B1E1E' : '#2C3E2D',
        fillOpacity: 0.95,
      });

      marker.bindTooltip(place.name[lang], {
        direction: 'top',
        offset: [0, -6],
      });

      marker.on('click', () => {
        onSelectPlace(place.id);
      });

      marker.addTo(markersGroup);
    }
  }, [filteredPlaces, selectedPlace.id, lang, onSelectPlace]);

  // Pan map smoothly when user selects a place from the list or search bar
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    map.panTo([selectedPlace.lat, selectedPlace.lng], { animate: true });
  }, [selectedPlace.id, selectedPlace.lat, selectedPlace.lng]);

  return (
    <section
      id="atlas"
      className="py-16 lg:py-24 border-b border-[#2C3E2D]/12 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#8B1E1E] dark:text-[#C5A059]">
              {t.atlasSection.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2] text-balance">
              {t.atlasSection.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D5149] dark:text-[#B4B0A6] leading-relaxed">
              {t.atlasSection.subtitle}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label={t.atlasSection.title}
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EAE5DA] dark:bg-[#1D201D] border border-[#2C3E2D]/10 dark:border-white/10 self-start"
          >
            {(
              [
                { id: 'all', label: t.atlasSection.filterAll },
                { id: 'city', label: t.atlasSection.filterCities },
                { id: 'village', label: t.atlasSection.filterVillages },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#2C3E2D] text-[#F7F4EE] dark:bg-[#C5A059] dark:text-[#121412] shadow-sm'
                    : 'text-[#3F433C] dark:text-[#B4B0A6] hover:text-[#1C1D1B] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Split: Leaflet Map + Directory Index & Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left/First: Interactive Map + Legend */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden border border-[#2C3E2D]/15 dark:border-white/12 bg-white/60 dark:bg-[#181B18]">
            <div
              ref={mapContainerRef}
              className="w-full h-[380px] sm:h-[460px] lg:h-[520px] z-10"
              aria-label={t.atlasSection.title}
            />
            <div className="px-5 py-3.5 border-t border-[#2C3E2D]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4D5149] dark:text-[#B4B0A6]">
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#2C3E2D] border border-white inline-block" />
                  <span>{t.atlasSection.filterCities} (18)</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#8B1E1E] border border-white inline-block" />
                  <span>{t.atlasSection.filterVillages} (12)</span>
                </span>
              </div>
              <span className="tabular-nums opacity-80">
                {selectedPlace.lat.toFixed(3)}°N · {selectedPlace.lng.toFixed(3)}°E
              </span>
            </div>
          </div>

          {/* Right/Second: Curatorial Dossier Card + Quick Selector */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Active Dossier */}
            <article className="rounded-2xl border border-[#2C3E2D]/15 dark:border-white/12 bg-white/80 dark:bg-[#191C19]/90 backdrop-blur-md overflow-hidden flex-1 flex flex-col">
              {selectedPlace.image ? (
                <div className="relative h-48 w-full overflow-hidden bg-[#2C3E2D]/10">
                  <img
                    src={selectedPlace.image}
                    alt={selectedPlace.name[lang]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute bottom-3 start-4 end-4 text-white">
                    <div className="text-xs opacity-90">
                      {selectedPlace.district[lang]}
                      {' · '}
                      {selectedPlace.category === 'village'
                        ? t.atlasSection.villageBadge
                        : t.atlasSection.cityBadge}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative h-36 w-full overflow-hidden bg-gradient-to-br from-[#2C3E2D] via-[#223023] to-[#171B17] p-5 flex flex-col justify-between text-[#F7F4EE]">
                  <svg
                    viewBox="0 0 240 80"
                    className="absolute inset-0 w-full h-full opacity-15"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 60 Q60 20 120 50 T240 35"
                      fill="none"
                      stroke="#C5A059"
                      strokeWidth="1.5"
                    />
                    <circle cx="190" cy="24" r="14" fill="none" stroke="#C5A059" strokeWidth="1" />
                  </svg>
                  <div className="relative flex items-center justify-between text-xs text-[#C5A059]">
                    <span>
                      {selectedPlace.category === 'village'
                        ? t.atlasSection.villageBadge
                        : t.atlasSection.cityBadge}
                    </span>
                    <span className="tabular-nums">
                      {selectedPlace.lat.toFixed(2)}°N, {selectedPlace.lng.toFixed(2)}°E
                    </span>
                  </div>
                  <div className="relative font-editorial text-2xl font-bold">
                    {selectedPlace.name[lang]}
                  </div>
                </div>
              )}

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="text-xs text-[#5D6158] dark:text-[#A39F94] flex flex-wrap items-center gap-2">
                    <span>{selectedPlace.district[lang]}</span>
                    {selectedPlace.elevationOrCoast && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{selectedPlace.elevationOrCoast[lang]}</span>
                      </>
                    )}
                    {selectedPlace.depopulationDate && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8B1E1E] dark:text-[#E07A7A] font-medium">
                          {t.atlasSection.depopulationLabel}: {selectedPlace.depopulationDate[lang]}
                        </span>
                      </>
                    )}
                    {selectedPlace.population1948 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {t.atlasSection.populationLabel}: {selectedPlace.population1948.toLocaleString()}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-editorial text-2xl font-bold text-[#1C1D1B] dark:text-[#EDEAE2]">
                    {selectedPlace.name[lang]}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#3A3D37] dark:text-[#CFCBC0]">
                    <p>
                      <strong className="font-semibold text-[#2C3E2D] dark:text-[#C5A059]">
                        {t.atlasSection.geographyLabel}:{' '}
                      </strong>
                      {selectedPlace.geography[lang]}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#2C3E2D] dark:text-[#C5A059]">
                        {t.atlasSection.historyLabel}:{' '}
                      </strong>
                      {selectedPlace.history[lang]}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#2C3E2D]/10 dark:border-white/10">
                  <div className="text-xs font-semibold text-[#2C3E2D] dark:text-[#C5A059] mb-2 flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5" />
                    <span>{t.atlasSection.landmarksLabel}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-[#4D5149] dark:text-[#B4B0A6]">
                    {selectedPlace.landmarks.map((lm, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span aria-hidden="true" className="text-[#C5A059]">•</span>
                        <span>{lm[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            {/* Compact Scrollable Gazetteer Selector */}
            <div className="rounded-2xl border border-[#2C3E2D]/15 dark:border-white/12 bg-white/70 dark:bg-[#191C19]/80 p-3">
              <div className="max-h-44 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-1.5">
                {filteredPlaces.map((place) => {
                  const active = place.id === selectedPlace.id;
                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() => onSelectPlace(place.id)}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs text-start transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#2C3E2D] text-[#F7F4EE] dark:bg-[#C5A059] dark:text-[#121412] font-semibold'
                          : 'hover:bg-[#2C3E2D]/8 dark:hover:bg-white/8 text-[#2B2E29] dark:text-[#D5D1C7]'
                      }`}
                    >
                      <span className="truncate">{place.name[lang]}</span>
                      {place.category === 'village' ? (
                        <Users className="w-3 h-3 shrink-0 opacity-75" />
                      ) : (
                        <MapPin className="w-3 h-3 shrink-0 opacity-75" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
