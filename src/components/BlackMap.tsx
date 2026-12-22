import { useEffect, useRef, useState } from "react";
import { Map, Lock } from "lucide-react";

declare global {
  interface Window {
    L: any;
  }
}

export default function BlackMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const boundaryLayerRef = useRef<any>(null);

  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const [isMapActive, setIsMapActive] = useState(false);

  // Load Leaflet
  useEffect(() => {
    if (window.L) {
      setLeafletLoaded(true);
      return;
    }

    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href =
      "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src =
      "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";

    script.onload = () => {
      setLeafletLoaded(true);
    };

    document.body.appendChild(script);
  }, []);

  // Handle map interaction controls dynamically
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;
    
    if (isMapActive) {
      map.dragging.enable();
      map.scrollWheelZoom.enable();
      map.doubleClickZoom.enable();
      map.touchZoom.enable();
      if (map.tap) map.tap.enable();
    } else {
      map.dragging.disable();
      map.scrollWheelZoom.disable();
      map.doubleClickZoom.disable();
      map.touchZoom.disable();
      if (map.tap) map.tap.disable();
    }
  }, [isMapActive, leafletLoaded]);

  // Create map
  useEffect(() => {
    if (!leafletLoaded) return;
    if (!mapContainerRef.current) return;
    if (mapRef.current) return;

    const L = window.L;

    const map = L.map(mapContainerRef.current, {
      center: [24.757363, 46.706533],
      zoom: 5,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
      dragging: false,
      doubleClickZoom: false,
      touchZoom: false,
    });

    mapRef.current = map;

    // Labels Pane
    const labelsPane = map.createPane("labelsPane");
    labelsPane.style.zIndex = "650";
    labelsPane.style.pointerEvents = "none";

    // Esri Dark Gray Canvas Base (high-performance, free, no API key watermark)
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        maxNativeZoom: 16,
        attribution: "Esri, HERE, Garmin, © OpenStreetMap contributors",
      }
    ).addTo(map);

    // Esri Dark Gray Reference Labels
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        maxNativeZoom: 16,
        pane: "labelsPane",
      }
    ).addTo(map);

    // Create custom glowing marker
    const pulsingIcon = L.divIcon({
      className: "custom-glowing-marker",
      html: `
        <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 32px; height: 32px;">
          <div class="marker-ping" style="position: absolute; width: 28px; height: 28px; border-radius: 50%; bg-color: rgba(16, 185, 129, 0.25); background-color: rgba(16, 185, 129, 0.25);"></div>
          <div class="marker-pulse" style="position: absolute; width: 16px; height: 16px; border-radius: 50%; background-color: rgba(16, 185, 129, 0.5);"></div>
          <div style="position: relative; width: 10px; height: 10px; border-radius: 50%; background-color: #10b981; border: 2px solid #ffffff; box-shadow: 0 0 12px #10b981;"></div>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    const marker = L.marker([24.7136, 46.6753], { icon: pulsingIcon }).addTo(map);

    // Bind elegant modern popup
    marker.bindPopup(
      `
      <div style="color: #fff; padding: 10px 14px; font-family: system-ui, -apple-system, sans-serif; font-size: 11px; min-width: 160px; line-height: 1.5;">
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
          <div style="width: 6px; height: 6px; border-radius: 50%; background-color: #10b981; box-shadow: 0 0 6px #10b981;"></div>
          <strong style="color: #10b981; font-size: 12px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase;">Ahmed Office</strong>
        </div>
        <p style="margin: 0; color: rgba(255, 255, 255, 0.7); font-weight: 400;">Full-Stack & Geospatial Software Engineer based in Riyadh, Saudi Arabia.</p>
      </div>
      `,
      {
        closeButton: false,
        className: "custom-leaflet-popup",
        offset: [0, -4],
      }
    );

    // Inject custom CSS styling for marker animations and popups
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes custom-ping {
        0% { transform: scale(0.5); opacity: 1; }
        100% { transform: scale(2.4); opacity: 0; }
      }
      @keyframes custom-pulse {
        0%, 100% { transform: scale(0.9); opacity: 0.5; }
        50% { transform: scale(1.3); opacity: 1; }
      }
      .marker-ping {
        animation: custom-ping 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;
      }
      .marker-pulse {
        animation: custom-pulse 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
      }
      .custom-leaflet-popup .leaflet-popup-content-wrapper {
        background: rgba(10, 10, 10, 0.8) !important;
        backdrop-filter: blur(12px) !important;
        -webkit-backdrop-filter: blur(12px) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        border-radius: 14px !important;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5) !important;
        padding: 0 !important;
      }
      .custom-leaflet-popup .leaflet-popup-content {
        margin: 0 !important;
      }
      .custom-leaflet-popup .leaflet-popup-tip {
        background: rgba(10, 10, 10, 0.8) !important;
        backdrop-filter: blur(12px) !important;
        -webkit-backdrop-filter: blur(12px) !important;
        border-left: 1px solid rgba(255, 255, 255, 0.1) !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
        box-shadow: none !important;
      }
      .leaflet-container {
        background: #030303 !important;
        outline: none;
      }
    `;
    document.head.appendChild(style);

    return () => {
      map.remove();
      mapRef.current = null;
      style.remove();
    };
  }, [leafletLoaded]);

  // Load Riyadh boundary from OSM
  useEffect(() => {
    if (!leafletLoaded || !mapRef.current) return;

    const map = mapRef.current;
    const L = window.L;

    const url =
      "https://nominatim.openstreetmap.org/search?format=geojson&polygon_geojson=1&q=Riyadh,Saudi Arabia";

    // Hardcoded high-quality simplified GeoJSON of Riyadh city boundary as an instant fallback
    const riyadhFallbackGeoJSON = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { name: "Riyadh Boundary" },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [46.520, 24.820],
                [46.580, 24.910],
                [46.660, 24.940],
                [46.760, 24.920],
                [46.850, 24.840],
                [46.890, 24.740],
                [46.870, 24.600],
                [46.790, 24.500],
                [46.680, 24.460],
                [46.560, 24.490],
                [46.490, 24.580],
                [46.470, 24.700],
                [46.520, 24.820]
              ]
            ]
          }
        }
      ]
    };

    const renderBoundary = (geojson: any) => {
      if (boundaryLayerRef.current) {
        map.removeLayer(boundaryLayerRef.current);
      }

      const layer = L.geoJSON(geojson, {
        filter: (feature: any) => {
          return (
            feature.geometry?.type === "Polygon" ||
            feature.geometry?.type === "MultiPolygon"
          );
        },
        style: {
          color: "#10b981",
          weight: 2.5,
          opacity: 0.85,
          fillColor: "#10b981",
          fillOpacity: 0.04,
          dashArray: "6 8",
        },
      });

      layer.addTo(map);
      boundaryLayerRef.current = layer;
    };

    fetch(url, {
      headers: {
        Accept: "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then((geojson) => {
        if (!geojson?.features?.length) {
          throw new Error("No features returned from Nominatim");
        }
        renderBoundary(geojson);
      })
      .catch((err) => {
        console.warn("Using high-quality local Riyadh boundary fallback due to fetch limit:", err.message);
        renderBoundary(riyadhFallbackGeoJSON);
      });
  }, [leafletLoaded]);

  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[450px] rounded-3xl overflow-hidden border border-white/10 group/map">
      {!leafletLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-50">
          <div className="text-emerald-400 text-sm">
            Loading Riyadh Map...
          </div>
        </div>
      )}

      <div
        ref={mapContainerRef}
        className="w-full h-full"
      />

      {/* Transparent dark green style overlays */}
      <div className="absolute inset-0 bg-emerald-950/20 mix-blend-color pointer-events-none z-[400]" />
      <div className="absolute inset-0 bg-emerald-900/15 pointer-events-none z-[401]" />

      {/* Click to Activate Overlay */}
      {!isMapActive && leafletLoaded && (
        <div
          onClick={() => setIsMapActive(true)}
          className="absolute inset-0 bg-black/75 backdrop-blur-[2px] flex flex-col items-center justify-center cursor-pointer z-[410] transition-all duration-300 hover:bg-black/65 opacity-0 pointer-events-none group-hover/map:opacity-100 group-hover/map:pointer-events-auto"
        >
          <div className="flex flex-col items-center p-6 text-center max-w-xs transition-transform duration-300 hover:scale-105 select-none">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)] animate-bounce-slow">
              <Map className="w-6 h-6" />
            </div>
            <h4 className="text-white font-medium text-sm tracking-wide mb-1.5">
              Click to Activate Map
            </h4>
            <p className="text-xs text-white/50 leading-relaxed">
              Enables panning, zooming, and exploring the interactive Riyadh workspace
            </p>
          </div>
        </div>
      )}

      {/* Re-lock interaction button */}
      {isMapActive && leafletLoaded && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsMapActive(false);
          }}
          className="absolute top-4 right-4 bg-black/90 hover:bg-black border border-white/10 hover:border-emerald-500/30 hover:text-emerald-400 text-white/70 px-3 py-2 rounded-xl transition-all duration-200 shadow-xl z-[410] flex items-center gap-1.5 text-xs font-medium cursor-pointer"
          title="Lock map scrolling"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Lock Map</span>
        </button>
      )}
    </div>
  );
}