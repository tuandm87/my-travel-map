import React, { useState, useMemo } from 'react';
import { MapPin, Compass, Globe, Search, Route, Sparkles, Navigation } from 'lucide-react';
import TravelMap from './components/TravelMap';
import { DESTINATIONS, REGIONS } from './data/destinations';

export default function App() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showRoutes, setShowRoutes] = useState(true);

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((item) => {
      const matchesRegion = selectedRegion === 'all' || item.region === selectedRegion;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.country.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesRegion && matchesQuery;
    });
  }, [selectedRegion, searchQuery]);

  const countriesCount = useMemo(() => {
    return new Set(DESTINATIONS.map((d) => d.country)).size;
  }, []);

  const handleResetView = () => {
    setSelectedId(null);
    setSelectedRegion('all');
    setSearchQuery('');
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside className="w-full lg:w-[420px] h-[46vh] lg:h-full flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800 bg-slate-900/95 z-10">
        {/* Header */}
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-white">Nhật Ký Hành Trình</h1>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Tổng hợp từ thư viện Google Photos
                </p>
              </div>
            </div>

            <button
              onClick={handleResetView}
              title="Xem toàn bộ bản đồ"
              className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
            >
              Toàn cảnh
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2.5 mt-4">
            <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-2.5 text-center">
              <div className="text-lg font-bold text-sky-400">{DESTINATIONS.length}</div>
              <div className="text-[11px] text-slate-400">Điểm đến</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-2.5 text-center">
              <div className="text-lg font-bold text-emerald-400">{countriesCount}</div>
              <div className="text-[11px] text-slate-400">Quốc gia</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-2.5 text-center flex flex-col items-center justify-center">
              <button
                onClick={() => setShowRoutes((prev) => !prev)}
                className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg transition ${
                  showRoutes
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                <Route className="w-3.5 h-3.5" />
                {showRoutes ? 'Đang nối tuyến' : 'Ẩn tuyến'}
              </button>
              <div className="text-[10px] text-slate-500 mt-1">Đường bay/đi</div>
            </div>
          </div>

          {/* Search */}
          <div className="relative mt-3.5">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm địa điểm (VD: Phú Quốc, Sa Pa, Jakarta...)"
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* Region Filters */}
          <div className="flex gap-1.5 overflow-x-auto pt-3 pb-1 no-scrollbar">
            {REGIONS.map((region) => {
              const active = selectedRegion === region.id;
              return (
                <button
                  key={region.id}
                  onClick={() => {
                    setSelectedRegion(region.id);
                    setSelectedId(null);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition border ${
                    active
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/50'
                      : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {region.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destination List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {filteredDestinations.length === 0 ? (
            <div className="text-center py-10 text-slate-500 text-sm">
              Không tìm thấy địa điểm phù hợp.
            </div>
          ) : (
            filteredDestinations.map((place, idx) => {
              const isSelected = place.id === selectedId;
              return (
                <div
                  key={place.id}
                  onClick={() => setSelectedId(place.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-sky-500/15 border-sky-500/60 shadow-lg shadow-sky-950/30'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ backgroundColor: place.badgeColor }}
                      >
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold text-sm text-white leading-snug">
                          {place.name}
                        </h3>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          {place.category}
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: `${place.badgeColor}22`,
                        color: place.badgeColor,
                      }}
                    >
                      {place.regionLabel}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                    {place.highlights[0]}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </aside>

      {/* Interactive Map */}
      <main className="flex-1 h-[54vh] lg:h-full relative">
        <TravelMap
          destinations={filteredDestinations}
          selectedId={selectedId}
          onSelect={setSelectedId}
          showRoutes={showRoutes}
        />

        {/* Floating Legend */}
        <div className="hidden sm:flex items-center gap-3 absolute top-4 left-4 z-[500] bg-slate-900/90 backdrop-blur-md border border-slate-800 px-3.5 py-2 rounded-xl text-xs text-slate-300 shadow-xl">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Miền Bắc
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Miền Trung & Tây Nguyên
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span> Miền Nam
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500"></span> Quốc tế
          </span>
        </div>
      </main>
    </div>
  );
}
