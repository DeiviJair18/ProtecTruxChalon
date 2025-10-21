import Constants from 'expo-constants';

// Configuración de Google Maps
export const MAP_CONFIG = {
  // Clave API de Google Maps (configurada en app.json)
  API_KEY: Constants.expoConfig?.extra?.googleMapsApiKey || 'AIzaSyCKGedLr2XdpORsrrFQwo66hgyKcLGdctI',
  
  // Región inicial (Trujillo, Perú)
  INITIAL_REGION: {
    latitude: -8.1116,
    longitude: -79.0289,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  },
  
  // Configuración de marcadores por tipo
  MARKER_TYPES: {
    POLICE: {
      color: '#3B82F6', // Azul
      icon: 'police-badge',
    },
    HOSPITAL: {
      color: '#EF4444', // Rojo
      icon: 'medical-bag',
    },
    FIRE_STATION: {
      color: '#F59E0B', // Naranja
      icon: 'fire',
    },
    EMERGENCY: {
      color: '#DC2626', // Rojo oscuro
      icon: 'warning',
    },
    INCIDENT: {
      color: '#8B5CF6', // Púrpura
      icon: 'alert-circle',
    },
  },
  
  // Ubicaciones importantes en Trujillo
  IMPORTANT_LOCATIONS: [
    {
      id: 'police-central',
      name: 'Comisaría Central',
      coordinate: {
        latitude: -8.1116,
        longitude: -79.0289,
      },
      type: 'POLICE',
      description: 'Policía Nacional del Perú - Comisaría Central de Trujillo',
      phone: '105',
    },
    {
      id: 'hospital-regional',
      name: 'Hospital Regional',
      coordinate: {
        latitude: -8.1150,
        longitude: -79.0300,
      },
      type: 'HOSPITAL',
      description: 'Hospital Regional de Trujillo - Emergencias médicas',
      phone: '116',
    },
    {
      id: 'bomberos-central',
      name: 'Cuerpo de Bomberos',
      coordinate: {
        latitude: -8.1080,
        longitude: -79.0250,
      },
      type: 'FIRE_STATION',
      description: 'Cuerpo de Bomberos Voluntarios de Trujillo',
      phone: '116',
    },
    {
      id: 'policia-norte',
      name: 'Comisaría Norte',
      coordinate: {
        latitude: -8.1000,
        longitude: -79.0200,
      },
      type: 'POLICE',
      description: 'Comisaría Norte de Trujillo',
      phone: '105',
    },
    {
      id: 'hospital-esperanza',
      name: 'Hospital La Esperanza',
      coordinate: {
        latitude: -8.1200,
        longitude: -79.0350,
      },
      type: 'HOSPITAL',
      description: 'Hospital La Esperanza - Emergencias',
      phone: '116',
    },
  ],
  
  // Configuración de zoom
  ZOOM_LEVELS: {
    CITY: 0.0922,
    DISTRICT: 0.0461,
    NEIGHBORHOOD: 0.0231,
    STREET: 0.0116,
  },
  
  // Configuración de ubicación
  LOCATION_CONFIG: {
    accuracy: 'high' as const,
    timeout: 10000,
    maximumAge: 60000,
  },
};

// Función para obtener marcadores por tipo
export const getMarkersByType = (type: keyof typeof MAP_CONFIG.MARKER_TYPES) => {
  return MAP_CONFIG.IMPORTANT_LOCATIONS.filter(location => location.type === type);
};

// Función para obtener marcadores cercanos a una ubicación
export const getNearbyMarkers = (
  userLocation: { latitude: number; longitude: number },
  radiusKm: number = 5
) => {
  return MAP_CONFIG.IMPORTANT_LOCATIONS.filter(location => {
    const distance = calculateDistance(userLocation, location.coordinate);
    return distance <= radiusKm;
  });
};

// Función para calcular distancia entre dos puntos
export const calculateDistance = (
  point1: { latitude: number; longitude: number },
  point2: { latitude: number; longitude: number }
): number => {
  const R = 6371; // Radio de la Tierra en km
  const dLat = (point2.latitude - point1.latitude) * Math.PI / 180;
  const dLon = (point2.longitude - point1.longitude) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(point1.latitude * Math.PI / 180) * Math.cos(point2.latitude * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};
