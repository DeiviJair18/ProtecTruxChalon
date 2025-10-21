import { ThemedText } from '@/components/themed-text';
import { MAP_CONFIG } from '@/constants/map-config';
import { SecurityColors } from '@/constants/security-colors';
import { StyleSheet, View } from 'react-native';

interface WebMapPlaceholderProps {
  style?: any;
}

export function WebMapPlaceholder({ style }: WebMapPlaceholderProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.placeholder}>
        <ThemedText style={styles.title}>🗺️ Mapa de Trujillo</ThemedText>
        <ThemedText style={styles.subtitle}>
          Servicios de Emergencia
        </ThemedText>
        
        <View style={styles.servicesList}>
          {MAP_CONFIG.IMPORTANT_LOCATIONS.map((location, index) => (
            <View key={location.id} style={styles.serviceItem}>
              <View style={[styles.serviceIcon, { backgroundColor: MAP_CONFIG.MARKER_TYPES[location.type].color + '20' }]}>
                <ThemedText style={styles.serviceEmoji}>
                  {location.type === 'POLICE' ? '🚔' : 
                   location.type === 'HOSPITAL' ? '🏥' : 
                   location.type === 'FIRE_STATION' ? '🚒' : '📍'}
                </ThemedText>
              </View>
              <View style={styles.serviceInfo}>
                <ThemedText style={styles.serviceName}>{location.name}</ThemedText>
                <ThemedText style={styles.serviceDescription}>{location.description}</ThemedText>
                <ThemedText style={styles.servicePhone}>📞 {location.phone}</ThemedText>
              </View>
            </View>
          ))}
        </View>
        
        <View style={styles.note}>
          <ThemedText style={styles.noteText}>
            📱 El mapa interactivo está disponible en dispositivos móviles
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  placeholder: {
    flex: 1,
    backgroundColor: SecurityColors.background.light,
    borderRadius: 12,
    margin: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: SecurityColors.text.secondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  servicesList: {
    flex: 1,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: SecurityColors.background.card,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: SecurityColors.primary,
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  serviceEmoji: {
    fontSize: 20,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.text.primary,
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 12,
    color: SecurityColors.text.secondary,
    marginBottom: 2,
  },
  servicePhone: {
    fontSize: 12,
    color: SecurityColors.primary,
    fontWeight: '500',
  },
  note: {
    marginTop: 20,
    padding: 12,
    backgroundColor: SecurityColors.info + '10',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: SecurityColors.info,
  },
  noteText: {
    fontSize: 12,
    color: SecurityColors.text.secondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

