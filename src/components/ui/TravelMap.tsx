
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Tooltip,
} from "react-leaflet";

import {
  visitedCities,
  totalCities,
  totalTrips,
} from "../../data/visitedCities";

export default function TravelMap() {
  const mostVisited = [...visitedCities]
    .filter((city) => !city.isHome)
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 3);

  return (
    <section id="explore" className="w-full space-y-8">
      {/* Section heading */}
      <div className="space-y-2">
        <p className="text-xs tracking-[0.25em] text-red-400 uppercase">
          Lorem ipsum dolor sit amet consectetur adipiscing elit quisque
        </p>

        <h2 className="text-3xl font-semibold text-white">
          Lorem ipsum dolor sit amet consectetur adipiscing elit quisque
        </h2>

        <p className="max-w-xl text-sm leading-relaxed text-neutral-400">
          Lorem ipsum dolor sit amet consectetur adipiscing elit quisque
          faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi
          pretium tellus duis convallis. Tempus leo eu aenean sed diam urna
          tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-2xl font-semibold text-white">
            {totalCities}
          </p>
          <p className="text-xs text-neutral-500">
            Cities explored
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-2xl font-semibold text-white">
            {totalTrips}
          </p>
          <p className="text-xs text-neutral-500">
            Total trips
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-2xl font-semibold text-white">
            test
          </p>
          <p className="text-xs text-neutral-500">
            test 
          </p>
        </div>
      </div>

      {/* Map */}
      <div className="travel-map h-[460px] w-full overflow-hidden rounded-2xl border border-white/10">
        <MapContainer
          center={[52.0, 19.1]}
          zoom={6}
          minZoom={5}
          maxZoom={12}
          scrollWheelZoom={false}
          zoomControl={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=cb1_5i74_1_9b1ab06ea67b5a20680d1ba0"
            subdomains="abcd"
          />

          {visitedCities.map((city) => (
            <CircleMarker
              key={city.id}
              center={city.coordinates}
              radius={city.isHome ? 8 : 5 + city.visits}
              pathOptions={{
                color: city.isHome ? "#ffffff" : "#ef4444",
                fillColor: city.isHome ? "#ffffff" : "#ef4444",
                fillOpacity: 0.9,
                weight: 2,
              }}
            >
              <Tooltip direction="top" offset={[0, -8]}>
                {city.name}
              </Tooltip>

              <Popup>
                <div className="min-w-[130px] space-y-1">
                  <p className="font-semibold">
                    {city.name}
                  </p>

                  {city.isHome ? (
                    <p>Home</p>
                  ) : (
                    <p>
                      {city.visits}{" "}
                      {city.visits === 1 ? "visit" : "visits"}
                    </p>
                  )}
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      {/* Most visited */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium uppercase tracking-wider text-neutral-400">
          Most visited
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {mostVisited.map((city, index) => (
            <div
              key={city.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm text-red-400">
                  0{index + 1}
                </span>

                <span className="text-sm font-medium text-white">
                  {city.name}
                </span>
              </div>

              <span className="text-xs text-neutral-400">
                {city.visits} visits
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
