import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export default function TravelMap({ destinations, selectedId, onSelect, showRoutes }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const routeLayerRef = useRef(null);
  const markerRefs = useRef({});

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [14.5, 106.5],
      zoom: 5,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // OpenStreetMap miễn phí, không cần API Key
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    routeLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    const routeLayer = routeLayerRef.current;
    if (!map || !markersLayer || !routeLayer) return;

    markersLayer.clearLayers();
    routeLayer.clearLayers();
    markerRefs.current = {};

    if (destinations.length === 0) return;

    const coords = [];

    destinations.forEach((place, index) => {
      coords.push([place.lat, place.lng]);

      const isSelected = place.id === selectedId;
      const size = isSelected ? 36 : 28;

      const icon = L.divIcon({
        className: '',
        html: `<div class="custom-pin" style="width:${size}px;height:${size}px;background:${place.badgeColor};">
                 <span style="color:white;font-weight:700;font-size:${isSelected ? '13px' : '11px'};">${index + 1}</span>
               </div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2],
      });

      const highlightsHtml = place.highlights
        .map((item) => `<li style="margin-bottom:4px;color:#cbd5e1;font-size:12px;">• ${item}</li>`)
        .join('');

      const popupHtml = `
        <div style="min-width:220px;max-width:270px;padding:4px 2px;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
            <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:600;background:${place.badgeColor}33;color:${place.badgeColor};border:1px solid ${place.badgeColor}66;">
              ${place.regionLabel}
            </span>
            <span style="font-size:11px;color:#94a3b8;">${place.country}</span>
          </div>
          <h3 style="margin:2px 0 4px;font-size:15px;font-weight:700;color:#ffffff;">${place.name}</h3>
          <div style="font-size:11px;color:#38bdf8;margin-bottom:8px;font-weight:500;">${place.category}</div>
          <ul style="list-style:none;padding:0;margin:0;">
            ${highlightsHtml}
          </ul>
        </div>
      `;

      const marker = L.marker([place.lat, place.lng], { icon })
        .bindPopup(popupHtml)
        .on('click', () => {
          onSelect(place.id);
        });

      marker.addTo(markersLayer);
      markerRefs.current[place.id] = marker;
    });

    if (showRoutes && coords.length > 1) {
      L.polyline(coords, {
        color: '#0284c7',
        weight: 3,
        opacity: 0.8,
        dashArray: '6, 8',
      }).addTo(routeLayer);
    }

    if (!selectedId) {
      const bounds = L.latLngBounds(coords);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 7 });
    }
  }, [destinations, selectedId, showRoutes, onSelect]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedId) return;

    const target = destinations.find((d) => d.id === selectedId);
    if (target) {
      map.flyTo([target.lat, target.lng], 8, { duration: 1.1 });
      const marker = markerRefs.current[selectedId];
      if (marker) {
        setTimeout(() => marker.openPopup(), 350);
      }
    }
  }, [selectedId, destinations]);

  return <div ref={mapContainerRef} className="w-full h-full z-0" />;
}
