import { useState } from 'react';
import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip, ZoomControl } from 'react-leaflet';
import { journeyList } from '../data/portfolioData';
import './JourneyMap.css';

const route = journeyList.map(({ coords }) => [coords.lat, coords.lng]);

const JourneyMap = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeItem = journeyList[activeIndex];

    return (
        <section id="journey" className="w-full bg-[#070707] px-6 py-8 font-sans text-white md:px-12 md:py-10">
            <div className="mx-auto max-w-5xl">
                <header data-aos="fade-up" className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end md:mb-5">
                    <div>
                        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-yellow-400/70">A journey through Bengaluru</p>
                        <h2 className="text-3xl font-black md:text-5xl">
                            My Journey, <span className="text-yellow-400">Mapped</span>
                        </h2>
                    </div>
                    <p className="max-w-sm text-sm leading-relaxed text-white/55 md:text-base">
                        From Devanahalli to the city, each stop marks a chapter in my education and work.
                    </p>
                </header>

                <div className="grid overflow-hidden border border-white/10 bg-[#0b0b0b] lg:grid-cols-[minmax(300px,0.9fr)_minmax(0,1fr)]">
                    <div data-aos="fade-right" className="order-2 flex flex-col p-5 sm:p-7 lg:order-1">
                        <div className="mb-5 border-b border-white/10 pb-5">
                            <div className="mb-3 flex items-center justify-between">
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">Selected stop</p>
                                <p className="font-mono text-xs text-yellow-400">0{activeIndex + 1} / 0{journeyList.length}</p>
                            </div>
                            <h3 className="text-2xl font-bold leading-tight text-white">{activeItem.name}</h3>
                            <p className="mt-1 text-sm font-medium text-yellow-400/80">{activeItem.location}</p>
                            <p className="mt-4 text-sm leading-relaxed text-white/60">{activeItem.details}</p>
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs">
                                <span className="font-semibold uppercase tracking-wide text-white/50">{activeItem.type}</span>
                                <span className="font-mono text-white/40">{activeItem.duration}</span>
                            </div>
                        </div>

                        <nav aria-label="Journey locations" className="divide-y divide-white/[0.08]">
                            {journeyList.map((item, index) => {
                                const isActive = activeIndex === index;
                                return (
                                    <button
                                        key={item.name}
                                        type="button"
                                        aria-pressed={isActive}
                                        onClick={() => setActiveIndex(index)}
                                        className={`flex w-full items-center gap-3 py-3 text-left transition-colors ${isActive ? 'text-yellow-300' : 'text-white/60 hover:text-white'}`}
                                    >
                                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${isActive ? 'bg-yellow-400 text-black' : 'bg-white/[0.06] text-white/50'}`}>
                                            0{index + 1}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-sm font-semibold">{item.name}</span>
                                            <span className="mt-0.5 block truncate text-xs text-white/40">{item.location}</span>
                                        </span>
                                        <span aria-hidden="true" className={`text-lg ${isActive ? 'text-yellow-400' : 'text-white/30'}`}>
                                            →
                                        </span>
                                    </button>
                                );
                            })}
                        </nav>
                    </div>

                    <div data-aos="fade-left" data-aos-delay="100" className="journey-map order-1 flex h-[320px] flex-col border-b border-white/10 bg-[#10100f] lg:order-2 lg:h-[420px] lg:border-b-0 lg:border-l">
                        <div className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 bg-[#10100f] px-4 sm:px-5">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wide text-white/80">Bengaluru Region</p>
                            </div>
                            <a
                                href="https://www.openstreetmap.org/?mlat=13.12&mlon=77.66#9/13.12/77.66"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-semibold text-yellow-400 underline decoration-yellow-400/30 underline-offset-4 hover:decoration-yellow-400"
                            >
                                Open map
                            </a>
                        </div>

                        <div className="min-h-0 flex-1">
                            <MapContainer
                                center={[13.12, 77.66]}
                                zoom={9}
                                minZoom={8}
                                maxZoom={16}
                                scrollWheelZoom={false}
                                zoomControl={false}
                                className="h-full w-full"
                            >
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <ZoomControl position="topright" />
                                <Polyline positions={route} pathOptions={{ color: '#d4af37', weight: 3, opacity: 0.9, dashArray: '7 8' }} />
                                {journeyList.map((item, index) => {
                                    const isActive = activeIndex === index;
                                    return (
                                        <CircleMarker
                                            key={item.name}
                                            center={[item.coords.lat, item.coords.lng]}
                                            radius={isActive ? 9 : 6}
                                            eventHandlers={{ click: () => setActiveIndex(index) }}
                                            pathOptions={{ color: '#f5e6ad', weight: 2, fillColor: isActive ? '#d4af37' : '#80661c', fillOpacity: 1 }}
                                        >
                                            <Tooltip direction="top" offset={[0, -8]} opacity={1} permanent={isActive}>
                                                {item.name}
                                            </Tooltip>
                                        </CircleMarker>
                                    );
                                })}
                            </MapContainer>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JourneyMap;