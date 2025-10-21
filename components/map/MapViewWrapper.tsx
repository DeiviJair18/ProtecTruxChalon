import { Platform } from 'react-native';
import { WebMapPlaceholder } from './WebMapPlaceholder';

// Importación condicional para evitar errores en web
let MapViewComponent: any;

if (Platform.OS !== 'web') {
  // Solo importar en móvil
  const { MapViewComponent: MobileMapView } = require('./MapViewMobile');
  MapViewComponent = MobileMapView;
}

interface MapViewWrapperProps {
  style?: any;
  onLocationChange?: (location: any) => void;
  showUserLocation?: boolean;
  markers?: Array<{
    id: string;
    coordinate: {
      latitude: number;
      longitude: number;
    };
    title?: string;
    description?: string;
    pinColor?: string;
  }>;
  initialRegion?: any;
  onMarkerPress?: (marker: any) => void;
}

export function MapViewWrapper(props: MapViewWrapperProps) {
  // En web, mostrar placeholder
  if (Platform.OS === 'web') {
    return <WebMapPlaceholder style={props.style} />;
  }

  // En móvil, mostrar mapa real
  if (MapViewComponent) {
    return <MapViewComponent {...props} />;
  }

  // Fallback si no se puede cargar el componente
  return <WebMapPlaceholder style={props.style} />;
}

