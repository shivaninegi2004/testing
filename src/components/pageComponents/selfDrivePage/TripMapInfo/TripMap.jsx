"use client";
import React, { useRef, useEffect } from "react";
import { MapContainer, TileLayer, Polyline, CircleMarker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useSelector } from "react-redux";
import { useParams } from "next/navigation";

// Function to generate a perfect arc
const generatePerfectArc = (
  start,
  end,
  heightFactor = 0.2,
  numPoints = 100
) => {
  const points = [];
  const midLat = (start[0] + end[0]) / 2;
  const midLng = (start[1] + end[1]) / 2;

  // Height adjustment for arc (offset perpendicular to the line)
  const dx = end[1] - start[1];
  const dy = end[0] - start[0];
  const perpendicularSlope = [-dy, dx]; // Perpendicular vector
  const magnitude = Math.sqrt(
    perpendicularSlope[0] ** 2 + perpendicularSlope[1] ** 2
  );
  const unitPerpendicular = [
    perpendicularSlope[0] / magnitude,
    perpendicularSlope[1] / magnitude,
  ];
  const controlPoint = [
    midLat + unitPerpendicular[0] * heightFactor * magnitude,
    midLng + unitPerpendicular[1] * heightFactor * magnitude,
  ];

  // Generate points along the quadratic Bezier curve
  for (let t = 0; t <= 1; t += 1 / numPoints) {
    const x =
      (1 - t) * (1 - t) * start[1] +
      2 * (1 - t) * t * controlPoint[1] +
      t * t * end[1];
    const y =
      (1 - t) * (1 - t) * start[0] +
      2 * (1 - t) * t * controlPoint[0] +
      t * t * end[0];
    points.push([y, x]);
  }

  return points;
};

const TripMap = (props) => {
  const params = useParams();
  const searchQuery = JSON.parse(decodeURIComponent(params.searchQuery));
  const mapRef = useRef();

  const source = [
    parseFloat(searchQuery?.source?.sourceLat),
    parseFloat(searchQuery?.source?.sourceLng),
    // parseFloat(props?.source?.lat),
    // parseFloat(props?.source?.lng),
  ];

  const destination = [
    parseFloat(searchQuery?.destination?.destinationLat),
    parseFloat(searchQuery?.destination?.destinationLng),
    // parseFloat(props?.destination?.lat),
    // parseFloat(props?.destination?.lng),
  ];

  const midpoint = [
    (source[0] + destination[0]) / 2,
    (source[1] + destination[1]) / 2,
  ];

  const curvePoints = generatePerfectArc(source, destination, 0.1, 100); // Adjust heightFactor (0.1) for smoother arc

  useEffect(() => {
    if (mapRef.current && source && destination) {
      const map = mapRef.current;
      map.fitBounds([source, destination], { padding: [50, 50] });
    }
  }, [source, destination]);

  function checkNaNInCoordinates(coordinates) {
    if (isNaN(coordinates[0]) || isNaN(coordinates[1])) {
      return false;
    } else {
      return true;
    }
  }
  return (
    <div>
      <div className="center">
        {checkNaNInCoordinates(source) &&
          checkNaNInCoordinates(destination) &&
          source.length > 0 &&
          destination.length && (
            <div className="map-container">
              <MapContainer
                ref={mapRef}
                center={midpoint}
                zoom={6}
                style={{ height: "260px", width: "100%" }}
                attributionControl={false}
              >
                <TileLayer
                  url={`https://tile.jawg.io/jawg-light/{z}/{x}/{y}{r}.png?access-token=${process.env.NEXT_PUBLIC_MAP}`}
                  attribution='&copy; <a href="https://jawg.io" title="Tiles Courtesy of Jawg Maps">&copy; <b>Jawg</b>Maps</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  minZoom={0}
                  maxZoom={22}
                />
                <Polyline
                  positions={curvePoints}
                  pathOptions={{
                    color: "#7878FF",
                    weight: 3,
                    dashArray: "10, 10",
                  }}
                />
                <CircleMarker
                  center={source}
                  radius={6}
                  pathOptions={{
                    color: "#7878FF",
                    fillColor: "#7878FF",
                    fillOpacity: 1,
                  }}
                />
                <CircleMarker
                  center={destination}
                  radius={6}
                  pathOptions={{
                    color: "#7878FF",
                    fillColor: "#7878FF",
                    fillOpacity: 1,
                  }}
                />
              </MapContainer>
            </div>
          )}
      </div>
    </div>
  );
};

export default TripMap;
