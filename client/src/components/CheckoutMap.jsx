import { Circle, CircleMarker, MapContainer, TileLayer, useMapEvents } from "react-leaflet";
import {
  FREE_DELIVERY_DISTANCE_KM,
  SAMARKAND_STORE_COORDS
} from "../utils/delivery";

const LocationPicker = ({ selectedPoint, onSelect }) => {
  useMapEvents({
    click(event) {
      onSelect({
        lat: event.latlng.lat,
        lng: event.latlng.lng
      });
    }
  });

  return selectedPoint ? (
    <CircleMarker
      center={[selectedPoint.lat, selectedPoint.lng]}
      radius={9}
      pathOptions={{
        color: "#ffffff",
        weight: 3,
        fillColor: "#d14a28",
        fillOpacity: 1
      }}
    />
  ) : null;
};

const CheckoutMap = ({ selectedPoint, onSelect }) => (
  <div className="checkout-map">
    <MapContainer
      center={[SAMARKAND_STORE_COORDS.lat, SAMARKAND_STORE_COORDS.lng]}
      zoom={13}
      scrollWheelZoom
      className="checkout-map-canvas"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Circle
        center={[SAMARKAND_STORE_COORDS.lat, SAMARKAND_STORE_COORDS.lng]}
        radius={FREE_DELIVERY_DISTANCE_KM * 1000}
        pathOptions={{
          color: "#2f7a3f",
          weight: 2,
          fillColor: "#81c784",
          fillOpacity: 0.18
        }}
      />
      <CircleMarker
        center={[SAMARKAND_STORE_COORDS.lat, SAMARKAND_STORE_COORDS.lng]}
        radius={10}
        pathOptions={{
          color: "#ffffff",
          weight: 3,
          fillColor: "#1f4d2b",
          fillOpacity: 1
        }}
      />
      <LocationPicker selectedPoint={selectedPoint} onSelect={onSelect} />
    </MapContainer>
  </div>
);

export default CheckoutMap;
