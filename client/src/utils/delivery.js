export const SAMARKAND_STORE_COORDS = {
  lat: 39.691175,
  lng: 66.988071
};

export const FREE_DELIVERY_DISTANCE_KM = 3;
export const PAID_DELIVERY_FEE_UZS = 10000;

const EARTH_RADIUS_KM = 6371;

const toRadians = (value) => (value * Math.PI) / 180;

export const calculateDistanceKm = (from, to) => {
  if (!from || !to) {
    return 0;
  }

  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_KM * c;
};

export const calculateDelivery = (destination) => {
  const distanceKm = calculateDistanceKm(SAMARKAND_STORE_COORDS, destination);
  const deliveryFee = distanceKm <= FREE_DELIVERY_DISTANCE_KM ? 0 : PAID_DELIVERY_FEE_UZS;

  return {
    distanceKm,
    deliveryFee,
    isFree: deliveryFee === 0
  };
};
