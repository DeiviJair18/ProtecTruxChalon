import { SecurityIcon } from '@/components/auth/SecurityIcon';
import { ThemedText } from '@/components/themed-text';
import { SecurityColors } from '@/constants/security-colors';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CitizenCallCompletedProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function CitizenCallCompleted({ onBack, onNavigate }: CitizenCallCompletedProps) {
  const handleReturnToMap = () => {
    onBack();
  };

  const handleViewReports = () => {
    onNavigate('my-reports');
  };

  const handleReportIncident = () => {
    onNavigate('reports');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.successIcon}>
            <SecurityIcon name="checkmark" size={48} color={SecurityColors.background.light} />
          </View>
        </View>

        {/* Title */}
        <ThemedText style={styles.title}>Llamada finalizada</ThemedText>

        {/* Description */}
        <ThemedText style={styles.description}>
          Gracias por usar ProtecTrux. Tu seguridad es nuestra prioridad.
        </ThemedText>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleReturnToMap}>
            <ThemedText style={styles.primaryButtonText}>Volver al Mapa</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleViewReports}>
            <ThemedText style={styles.secondaryButtonText}>Ver Mis Reportes</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleReportIncident}>
            <ThemedText style={styles.secondaryButtonText}>Reportar un incidente</ThemedText>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem}>
          <SecurityIcon name="map" size={24} color={SecurityColors.primary} />
          <ThemedText style={[styles.navLabel, { color: SecurityColors.primary }]}>Mapa</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={handleReportIncident}>
          <SecurityIcon name="add-circle" size={24} color={SecurityColors.text.secondary} />
          <ThemedText style={styles.navLabel}>Reportar</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={handleViewReports}>
          <SecurityIcon name="list" size={24} color={SecurityColors.text.secondary} />
          <ThemedText style={styles.navLabel}>Mis Reportes</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => onNavigate('profile')}>
          <SecurityIcon name="person" size={24} color={SecurityColors.text.secondary} />
          <ThemedText style={styles.navLabel}>Perfil</ThemedText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SecurityColors.background.light,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    marginBottom: 30,
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: SecurityColors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: SecurityColors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: SecurityColors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  actionsContainer: {
    width: '100%',
    gap: 16,
  },
  primaryButton: {
    backgroundColor: SecurityColors.danger,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.background.light,
  },
  secondaryButton: {
    backgroundColor: SecurityColors.danger + '15',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: SecurityColors.danger + '30',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.danger,
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: SecurityColors.background.light,
    borderTopWidth: 1,
    borderTopColor: SecurityColors.border.light,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navLabel: {
    fontSize: 12,
    color: SecurityColors.text.secondary,
    marginTop: 4,
  },
});

