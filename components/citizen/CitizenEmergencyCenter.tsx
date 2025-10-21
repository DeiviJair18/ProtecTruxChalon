import { SecurityIcon } from '@/components/auth/SecurityIcon';
import { ThemedText } from '@/components/themed-text';
import { SecurityColors } from '@/constants/security-colors';
import { useState } from 'react';
import {
    Alert,
    Dimensions,
    Linking,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface CitizenEmergencyCenterProps {
  onBack: () => void;
  onNavigate?: (screen: string) => void;
}

export function CitizenEmergencyCenter({ onBack, onNavigate }: CitizenEmergencyCenterProps) {
  const [emergencyType, setEmergencyType] = useState<string | null>(null);

  const emergencyContacts = [
    {
      id: 'police',
      name: 'Policía Nacional',
      number: '920772139',
      description: 'Emergencias de seguridad y delitos',
      color: SecurityColors.danger,
      icon: 'shield',
      isEmergency: true
    },
    {
      id: 'serenazgo',
      name: 'Serenazgo',
      number: '044-485000',
      description: 'Seguridad ciudadana municipal',
      color: SecurityColors.primary,
      icon: 'car',
      isEmergency: false
    },
    {
      id: 'firefighters',
      name: 'Bomberos',
      number: '116',
      description: 'Emergencias de incendios y rescates',
      color: SecurityColors.warning,
      icon: 'flame',
      isEmergency: true
    },
    {
      id: 'medical',
      name: 'Emergencias Médicas',
      number: '117',
      description: 'Ambulancias y emergencias médicas',
      color: SecurityColors.success,
      icon: 'medical',
      isEmergency: true
    }
  ];

  const quickActions = [
    {
      id: 'panic',
      title: 'Botón de Pánico',
      description: 'Activar alerta de emergencia inmediata',
      color: SecurityColors.danger,
      icon: 'warning',
      action: () => handlePanicButton()
    },
    {
      id: 'location',
      title: 'Enviar Ubicación',
      description: 'Compartir mi ubicación con emergencias',
      color: SecurityColors.info,
      icon: 'location',
      action: () => handleSendLocation()
    },
    {
      id: 'report',
      title: 'Reporte de Emergencia',
      description: 'Crear reporte de emergencia urgente',
      color: SecurityColors.warning,
      icon: 'add-circle',
      action: () => handleEmergencyReport()
    }
  ];

  const emergencyTypes = [
    {
      id: 'theft',
      title: 'Robo en Progreso',
      description: 'Alguien está siendo robado',
      color: SecurityColors.danger,
      icon: 'shield'
    },
    {
      id: 'violence',
      title: 'Violencia',
      description: 'Acto de violencia en curso',
      color: SecurityColors.danger,
      icon: 'warning'
    },
    {
      id: 'accident',
      title: 'Accidente',
      description: 'Accidente de tránsito o personal',
      color: SecurityColors.warning,
      icon: 'car'
    },
    {
      id: 'fire',
      title: 'Incendio',
      description: 'Fuego o emergencia de incendio',
      color: SecurityColors.warning,
      icon: 'flame'
    },
    {
      id: 'medical',
      title: 'Emergencia Médica',
      description: 'Persona herida o enferma',
      color: SecurityColors.success,
      icon: 'medical'
    },
    {
      id: 'other',
      title: 'Otra Emergencia',
      description: 'Otro tipo de emergencia',
      color: SecurityColors.text.secondary,
      icon: 'help'
    }
  ];

  const handleCall = (contact: any) => {
    Alert.alert(
      `Llamar a ${contact.name}`,
      `¿Deseas llamar al ${contact.number}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Llamar', 
          onPress: () => {
            Linking.openURL(`tel:${contact.number}`);
          }
        }
      ]
    );
  };

  const handlePanicButton = () => {
    if (onNavigate) {
      onNavigate('panic-countdown');
    } else {
      Alert.alert(
        'Botón de Pánico',
        '¿Estás en peligro inmediato? Esta acción llamará automáticamente a emergencias.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { 
            text: 'LLAMAR EMERGENCIAS', 
            style: 'destructive',
            onPress: () => {
              // Aquí se implementaría la lógica de alerta de pánico
              Alert.alert('Llamada de Emergencia', 'Se realizará una llamada automática a emergencias.');
            }
          }
        ]
      );
    }
  };

  const handleSendLocation = () => {
    Alert.alert(
      'Enviar Ubicación',
      'Se enviará tu ubicación actual a los servicios de emergencia.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Enviar', 
          onPress: () => {
            // Aquí se implementaría la lógica de envío de ubicación
            Alert.alert('Ubicación Enviada', 'Tu ubicación ha sido compartida con los servicios de emergencia.');
          }
        }
      ]
    );
  };

  const handleEmergencyReport = () => {
    Alert.alert(
      'Reporte de Emergencia',
      'Se abrirá el formulario para crear un reporte de emergencia urgente.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Crear Reporte', 
          onPress: () => {
            // Aquí se navegaría al formulario de reporte de emergencia
            console.log('Navegar a formulario de emergencia');
          }
        }
      ]
    );
  };

  const handleEmergencyType = (type: any) => {
    setEmergencyType(type.id);
    Alert.alert(
      `Emergencia: ${type.title}`,
      `Has seleccionado "${type.title}". ¿Qué deseas hacer?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Llamar Policía (920772139)', 
          onPress: () => handleCall(emergencyContacts[0])
        },
        { 
          text: 'Llamar Bomberos (116)', 
          onPress: () => handleCall(emergencyContacts[2])
        },
        { 
          text: 'Llamar Médicos (117)', 
          onPress: () => handleCall(emergencyContacts[3])
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <SecurityIcon name="arrow-back" size={24} color={SecurityColors.text.primary} />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Centro de Emergencias</ThemedText>
        </View>
        <TouchableOpacity style={styles.headerButton}>
          <SecurityIcon name="settings" size={24} color={SecurityColors.text.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroIconContainer}>
            <View style={styles.heroIcon}>
              <SecurityIcon name="shield-checkmark" size={48} color={SecurityColors.background.light} />
            </View>
          </View>
          <ThemedText style={styles.heroTitle}>Centro de Emergencias</ThemedText>
          <ThemedText style={styles.heroSubtitle}>
            Acceso rápido a servicios de emergencia y seguridad
          </ThemedText>
        </View>

        {/* Emergency Alert */}
        <View style={styles.emergencyAlert}>
          <View style={styles.emergencyAlertHeader}>
            <SecurityIcon name="warning" size={24} color={SecurityColors.danger} />
            <ThemedText style={styles.emergencyAlertTitle}>¿EMERGENCIA?</ThemedText>
          </View>
          <ThemedText style={styles.emergencyAlertText}>
            Si estás en peligro inmediato, usa el botón de pánico o llama directamente a los números de emergencia.
          </ThemedText>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Acciones Rápidas</ThemedText>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.quickActionCard, { borderColor: action.color + '30' }]}
                onPress={action.action}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.color + '15' }]}>
                  <SecurityIcon name={action.icon as any} size={28} color={action.color} />
                </View>
                <View style={styles.quickActionContent}>
                  <ThemedText style={styles.quickActionTitle}>{action.title}</ThemedText>
                  <ThemedText style={styles.quickActionDescription}>{action.description}</ThemedText>
                </View>
                <View style={styles.quickActionArrow}>
                  <SecurityIcon name="chevron-forward" size={20} color={SecurityColors.text.muted} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Emergency Types */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Tipo de Emergencia</ThemedText>
          <View style={styles.emergencyTypesGrid}>
            {emergencyTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.emergencyTypeCard,
                  { borderColor: type.color + '30' },
                  emergencyType === type.id && styles.emergencyTypeCardSelected
                ]}
                onPress={() => handleEmergencyType(type)}
              >
                <View style={[styles.emergencyTypeIcon, { backgroundColor: type.color + '15' }]}>
                  <SecurityIcon name={type.icon as any} size={24} color={type.color} />
                </View>
                <View style={styles.emergencyTypeContent}>
                  <ThemedText style={styles.emergencyTypeTitle}>{type.title}</ThemedText>
                  <ThemedText style={styles.emergencyTypeDescription}>{type.description}</ThemedText>
                </View>
                {emergencyType === type.id && (
                  <View style={styles.selectedIndicator}>
                    <SecurityIcon name="checkmark-circle" size={20} color={type.color} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Emergency Contacts */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Contactos de Emergencia</ThemedText>
          <View style={styles.contactsList}>
            {emergencyContacts.map((contact) => (
              <TouchableOpacity
                key={contact.id}
                style={[styles.contactCard, { borderColor: contact.color + '30' }]}
                onPress={() => handleCall(contact)}
              >
                <View style={styles.contactHeader}>
                  <View style={[styles.contactIcon, { backgroundColor: contact.color + '15' }]}>
                    <SecurityIcon name={contact.icon as any} size={28} color={contact.color} />
                  </View>
                  <View style={styles.contactInfo}>
                    <View style={styles.contactNameRow}>
                      <ThemedText style={styles.contactName}>{contact.name}</ThemedText>
                      {contact.isEmergency && (
                        <View style={styles.emergencyBadge}>
                          <ThemedText style={styles.emergencyBadgeText}>URGENTE</ThemedText>
                        </View>
                      )}
                    </View>
                    <ThemedText style={styles.contactNumber}>{contact.number}</ThemedText>
                    <ThemedText style={styles.contactDescription}>{contact.description}</ThemedText>
                  </View>
                  <View style={styles.contactActions}>
                    <View style={[styles.callButton, { backgroundColor: contact.color + '15' }]}>
                      <SecurityIcon name="call" size={20} color={contact.color} />
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Safety Tips */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Consejos de Seguridad</ThemedText>
          <View style={styles.tipsList}>
            <View style={styles.tipCard}>
              <View style={[styles.tipIcon, { backgroundColor: SecurityColors.primary + '15' }]}>
                <SecurityIcon name="shield" size={20} color={SecurityColors.primary} />
              </View>
              <ThemedText style={styles.tipText}>
                Mantén la calma y evalúa la situación antes de actuar
              </ThemedText>
            </View>
            <View style={styles.tipCard}>
              <View style={[styles.tipIcon, { backgroundColor: SecurityColors.info + '15' }]}>
                <SecurityIcon name="location" size={20} color={SecurityColors.info} />
              </View>
              <ThemedText style={styles.tipText}>
                Proporciona tu ubicación exacta a los servicios de emergencia
              </ThemedText>
            </View>
            <View style={styles.tipCard}>
              <View style={[styles.tipIcon, { backgroundColor: SecurityColors.warning + '15' }]}>
                <SecurityIcon name="time" size={20} color={SecurityColors.warning} />
              </View>
              <ThemedText style={styles.tipText}>
                Actúa rápidamente pero de manera segura
              </ThemedText>
            </View>
            <View style={styles.tipCard}>
              <View style={[styles.tipIcon, { backgroundColor: SecurityColors.success + '15' }]}>
                <SecurityIcon name="people" size={20} color={SecurityColors.success} />
              </View>
              <ThemedText style={styles.tipText}>
                Busca ayuda de otras personas si es seguro hacerlo
              </ThemedText>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SecurityColors.background.light,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    minHeight: 90,
    backgroundColor: SecurityColors.background.card,
    borderBottomWidth: 1,
    borderBottomColor: SecurityColors.border.light,
    shadowColor: SecurityColors.text.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 10,
    marginRight: 12,
    borderRadius: 8,
    backgroundColor: SecurityColors.background.light,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
  },
  headerButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: SecurityColors.background.light,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
  },
  heroIconContainer: {
    marginBottom: 16,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: SecurityColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: SecurityColors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: SecurityColors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  emergencyAlert: {
    backgroundColor: SecurityColors.danger + '08',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: SecurityColors.danger + '20',
    shadowColor: SecurityColors.danger,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  emergencyAlertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emergencyAlertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.danger,
    marginLeft: 12,
  },
  emergencyAlertText: {
    fontSize: 15,
    color: SecurityColors.text.secondary,
    lineHeight: 22,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginBottom: 20,
  },
  quickActionsGrid: {
    gap: 16,
  },
  quickActionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: SecurityColors.background.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    shadowColor: SecurityColors.text.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  quickActionContent: {
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginBottom: 6,
  },
  quickActionDescription: {
    fontSize: 15,
    color: SecurityColors.text.secondary,
    lineHeight: 20,
  },
  quickActionArrow: {
    padding: 8,
  },
  emergencyTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  emergencyTypeCard: {
    flex: 1,
    minWidth: (width - 56) / 2,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: SecurityColors.background.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    shadowColor: SecurityColors.text.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  emergencyTypeCardSelected: {
    backgroundColor: SecurityColors.primary + '08',
    borderColor: SecurityColors.primary,
    shadowColor: SecurityColors.primary,
    shadowOpacity: 0.15,
  },
  emergencyTypeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  emergencyTypeContent: {
    flex: 1,
  },
  emergencyTypeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginBottom: 4,
  },
  emergencyTypeDescription: {
    fontSize: 13,
    color: SecurityColors.text.secondary,
    lineHeight: 18,
  },
  selectedIndicator: {
    marginLeft: 8,
  },
  contactsList: {
    gap: 16,
  },
  contactCard: {
    backgroundColor: SecurityColors.background.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    shadowColor: SecurityColors.text.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  contactName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    flex: 1,
  },
  contactNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: SecurityColors.primary,
    marginBottom: 6,
  },
  contactDescription: {
    fontSize: 15,
    color: SecurityColors.text.secondary,
    lineHeight: 20,
  },
  contactActions: {
    alignItems: 'center',
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyBadge: {
    backgroundColor: SecurityColors.danger,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginLeft: 8,
  },
  emergencyBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: SecurityColors.background.light,
  },
  tipsList: {
    gap: 16,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: SecurityColors.background.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: SecurityColors.border.light,
    shadowColor: SecurityColors.text.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  tipText: {
    flex: 1,
    fontSize: 15,
    color: SecurityColors.text.secondary,
    lineHeight: 22,
  },
});







