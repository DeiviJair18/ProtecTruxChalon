import { ThemedText } from '@/components/themed-text';
import { MAP_CONFIG } from '@/constants/map-config';
import { SecurityColors } from '@/constants/security-colors';
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';

interface MapViewMobileProps {
  style?: any;
  onLocationChange?: (location: Location.LocationObject) => void;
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
  initialRegion?: Region;
  onMarkerPress?: (marker: any) => void;
}

export function MapViewComponent({
  style,
  onLocationChange,
  showUserLocation = true,
  markers = [],
  initialRegion,
  onMarkerPress,
}: MapViewMobileProps) {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [region, setRegion] = useState<Region>(
    initialRegion || MAP_CONFIG.INITIAL_REGION
  );
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    getLocationAsync();
  }, []);

  const getLocationAsync = async () => {
    try {
      // Solicitar permisos de ubicación
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permisos de ubicación denegados');
        Alert.alert(
          'Permisos requeridos',
          'Esta aplicación necesita acceso a la ubicación para funcionar correctamente.',
          [{ text: 'OK' }]
        );
        return;
      }

      // Obtener ubicación actual
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
        timeout: MAP_CONFIG.LOCATION_CONFIG.timeout,
        maximumAge: MAP_CONFIG.LOCATION_CONFIG.maximumAge,
      });

      setLocation(currentLocation);
      
      // Actualizar región del mapa
      const newRegion = {
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        latitudeDelta: MAP_CONFIG.ZOOM_LEVELS.CITY,
        longitudeDelta: MAP_CONFIG.ZOOM_LEVELS.CITY,
      };
      setRegion(newRegion);

      // Llamar callback si existe
      if (onLocationChange) {
        onLocationChange(currentLocation);
      }
    } catch (error) {
      console.error('Error obteniendo ubicación:', error);
      setErrorMsg('Error obteniendo ubicación');
    }
  };

  const centerOnUserLocation = () => {
    if (location && mapRef.current) {
      const newRegion = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: MAP_CONFIG.ZOOM_LEVELS.CITY,
        longitudeDelta: MAP_CONFIG.ZOOM_LEVELS.CITY,
      };
      mapRef.current.animateToRegion(newRegion, 1000);
    }
  };

  const zoomIn = () => {
    if (mapRef.current) {
      mapRef.current.animateToRegion({
        ...region,
        latitudeDelta: region.latitudeDelta * 0.5,
        longitudeDelta: region.longitudeDelta * 0.5,
      }, 500);
    }
  };

  const zoomOut = () => {
    if (mapRef.current) {
      mapRef.current.animateToRegion({
        ...region,
        latitudeDelta: region.latitudeDelta * 2,
        longitudeDelta: region.longitudeDelta * 2,
      }, 500);
    }
  };

  if (errorMsg) {
    return (
      <View style={[styles.container, style]}>
        <View style={styles.errorContainer}>
          <ThemedText style={styles.errorText}>{errorMsg}</ThemedText>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={region}
        region={region}
        showsUserLocation={showUserLocation}
        showsMyLocationButton={false}
        showsCompass={true}
        showsScale={true}
        mapType="standard"
        onRegionChangeComplete={setRegion}
        googleMapsApiKey={MAP_CONFIG.API_KEY}
      >
        {/* Marcadores personalizados */}
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={marker.coordinate}
            title={marker.title}
            description={marker.description}
            pinColor={marker.pinColor || SecurityColors.primary}
            onPress={() => onMarkerPress && onMarkerPress(marker)}
          />
        ))}
      </MapView>

      {/* Controles del mapa */}
      <View style={styles.mapControls}>
        <View style={styles.zoomControls}>
          <View style={styles.zoomButton} onTouchEnd={zoomIn}>
            <ThemedText style={styles.zoomText}>+</ThemedText>
          </View>
          <View style={styles.zoomSeparator} />
          <View style={styles.zoomButton} onTouchEnd={zoomOut}>
            <ThemedText style={styles.zoomText}>-</ThemedText>
          </View>
        </View>
        <View style={styles.locationButton} onTouchEnd={centerOnUserLocation}>
          <ThemedText style={styles.locationText}>📍</ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: SecurityColors.background.secondary,
  },
  errorText: {
    color: SecurityColors.text.error,
    textAlign: 'center',
    padding: 20,
  },
  mapControls: {
    position: 'absolute',
    right: 16,
    top: 16,
    flexDirection: 'column',
    gap: 8,
  },
  zoomControls: {
    backgroundColor: SecurityColors.background.primary,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  zoomButton: {
    backgroundColor: SecurityColors.background.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 48,
  },
  zoomText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
  },
  zoomSeparator: {
    height: 1,
    backgroundColor: SecurityColors.border.primary,
  },
  locationButton: {
    backgroundColor: SecurityColors.background.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  locationText: {
    fontSize: 16,
  },
});

