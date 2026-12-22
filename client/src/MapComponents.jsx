
import React, { useEffect } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow
});

// Tamil Nadu default center
const DEFAULT_CENTER = [11.1271, 78.6569];

// Tamil Nadu map zoom
const DEFAULT_ZOOM = 7;

// Handle map clicks
function MapClickHandler({ onChange }) {
  useMapEvents({
    click(event) {
      onChange({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng
      });
    }
  });

  return null;
}

// Automatically update map center
function MapCenterUpdater({ position, zoom }) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, zoom, {
      animate: true
    });
  }, [map, position, zoom]);

  return null;
}

// Fix map size after rendering
function MapResizeHandler() {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => clearTimeout(timer);
  }, [map]);

  return null;
}

// Validate coordinates
function validCoordinates(latitude, longitude) {
  if (
    latitude === "" ||
    longitude === "" ||
    latitude === null ||
    longitude === null ||
    latitude === undefined ||
    longitude === undefined
  ) {
    return false;
  }

  const lat = Number(latitude);
  const lng = Number(longitude);

  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

// USER LOCATION PICKER
export function LocationPicker({ coordinates, onChange }) {
  const hasCoordinates = validCoordinates(
    coordinates?.latitude,
    coordinates?.longitude
  );

  const latitude = hasCoordinates
    ? Number(coordinates.latitude)
    : null;

  const longitude = hasCoordinates
    ? Number(coordinates.longitude)
    : null;

  const position = hasCoordinates
    ? [latitude, longitude]
    : DEFAULT_CENTER;

  const zoomLevel = hasCoordinates ? 16 : DEFAULT_ZOOM;

  return (
    <div className="eco-map-wrapper">

      <div className="eco-map-heading">
        <strong>📍 Select Waste Location – Tamil Nadu</strong>

        <span>
          Click on the map or drag the marker to select the waste location.
        </span>
      </div>

      <MapContainer
        center={position}
        zoom={zoomLevel}
        scrollWheelZoom={true}
        style={{
          height: "340px",
          width: "100%",
          borderRadius: "16px"
        }}
      >

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onChange={onChange} />

        <MapCenterUpdater
          position={position}
          zoom={zoomLevel}
        />

        <MapResizeHandler />

        {hasCoordinates && (
          <Marker
            position={position}
            draggable={true}
            eventHandlers={{
              dragend(event) {
                const point = event.target.getLatLng();

                onChange({
                  latitude: point.lat,
                  longitude: point.lng
                });
              }
            }}
          >
            <Popup>
              Selected waste location
            </Popup>
          </Marker>
        )}

      </MapContainer>

      <p className="eco-map-help">
        {hasCoordinates
          ? "Selected: " + latitude.toFixed(6) + ", " + longitude.toFixed(6)
          : "Choose a location on the Tamil Nadu map to place the marker."}
      </p>

    </div>
  );
}

// ADMIN REPORTS MAP
export function ReportsMap({ reports = [] }) {

  const mappedReports = reports.filter((report) => {
    return validCoordinates(
      report.coordinates?.latitude,
      report.coordinates?.longitude
    );
  });

  const firstReport = mappedReports[0];

  const center = firstReport
    ? [
        Number(firstReport.coordinates.latitude),
        Number(firstReport.coordinates.longitude)
      ]
    : DEFAULT_CENTER;

  return (
    <div className="eco-map-wrapper">

      <div className="eco-map-heading">
        <strong>🌿 Tamil Nadu Community Reports Map</strong>

        <span>
          {mappedReports.length} reports with GPS locations
        </span>
      </div>

      {mappedReports.length === 0 ? (

        <div className="empty">
          No reports with GPS coordinates are available yet.
        </div>

      ) : (

        <MapContainer
          center={center}
          zoom={12}
          scrollWheelZoom={true}
          style={{
            height: "450px",
            width: "100%",
            borderRadius: "16px"
          }}
        >

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapResizeHandler />

          {mappedReports.map((report) => (

            <Marker
              key={report._id}
              position={[
                Number(report.coordinates.latitude),
                Number(report.coordinates.longitude)
              ]}
            >

              <Popup>

                <div className="map-popup">

                  <strong>
                    {report.location || "Waste Report"}
                  </strong>

                  <p>
                    {report.description}
                  </p>

                  <p>
                    <b>Status:</b> {report.status}
                  </p>

                  {report.photo && (
                    <img
                      src={
                        report.photo.startsWith("http")
                          ? report.photo
                          : "http://localhost:5000" + report.photo
                      }
                      alt="Waste report"
                      style={{
                        width: "150px",
                        maxHeight: "110px",
                        objectFit: "cover",
                        borderRadius: "8px"
                      }}
                    />
                  )}

                </div>

              </Popup>

            </Marker>

          ))}

        </MapContainer>

      )}

      <p className="eco-map-help">
        Select a marker to view its report details.
      </p>

    </div>
  );
}
