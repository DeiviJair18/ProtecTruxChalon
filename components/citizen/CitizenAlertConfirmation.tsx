import { SecurityIcon } from '@/components/auth/SecurityIcon';
import { ThemedText } from '@/components/themed-text';
import { SecurityColors } from '@/constants/security-colors';
import { useState } from 'react';
import {
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface CitizenAlertConfirmationProps {
  onBack: () => void;
  onConfirmAlert: (emergencyType: string, message?: string) => void;
}

export function CitizenAlertConfirmation({ onBack, onConfirmAlert }: CitizenAlertConfirmationProps) {
  const [selectedEmergencyType, setSelectedEmergencyType] = useState<string | null>(null);
  const [additionalMessage, setAdditionalMessage] = useState<string>('');

  const emergencyTypes = [
    {
      id: 'theft',
      title: 'Robo',
      icon: 'person',
      color: SecurityColors.primary
    },
    {
      id: 'assault',
      title: 'Asalto',
      icon: 'medical',
      color: SecurityColors.primary
    },
    {
      id: 'medical',
      title: 'Médica',
      icon: 'medical-bag',
      color: SecurityColors.primary
    },
    {
      id: 'other',
      title: 'Otro',
      icon: 'ellipsis-horizontal',
      color: SecurityColors.primary
    }
  ];

  const handleEmergencyTypeSelect = (typeId: string) => {
    setSelectedEmergencyType(typeId);
  };

  const handleConfirmAlert = () => {
    if (!selectedEmergencyType) {
      Alert.alert(
        'Tipo de Emergencia Requerido',
        'Por favor selecciona el tipo de emergencia antes de continuar.',
        [{ text: 'Entendido' }]
      );
      return;
    }

    Alert.alert(
      'Confirmar Envío de Alerta',
      '¿Estás seguro de que deseas enviar esta alerta de emergencia?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Enviar Alerta',
          style: 'destructive',
          onPress: () => {
            onConfirmAlert(selectedEmergencyType, additionalMessage);
            Alert.alert(
              'Alerta Enviada',
              'Tu alerta de emergencia ha sido enviada a las autoridades correspondientes.',
              [{ text: 'Entendido', onPress: onBack }]
            );
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeButton} onPress={onBack}>
          <SecurityIcon name="close" size={24} color={SecurityColors.text.primary} />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Confirmar Alerta</ThemedText>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Warning Icon and Question */}
        <View style={styles.warningSection}>
          <View style={styles.warningIconContainer}>
            <SecurityIcon name="warning" size={48} color={SecurityColors.danger} />
          </View>
          <ThemedText style={styles.warningTitle}>¿Estás seguro?</ThemedText>
          <ThemedText style={styles.warningSubtitle}>
            Selecciona el tipo de emergencia para una respuesta más rápida y precisa.
          </ThemedText>
        </View>

        {/* Emergency Type Selection Grid */}
        <View style={styles.emergencyTypesSection}>
          <View style={styles.emergencyTypesGrid}>
            {emergencyTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.emergencyTypeButton,
                  selectedEmergencyType === type.id && styles.emergencyTypeButtonSelected
                ]}
                onPress={() => handleEmergencyTypeSelect(type.id)}
              >
                <View style={styles.emergencyTypeIconContainer}>
                  <SecurityIcon name={type.icon} size={24} color={type.color} />
                </View>
                <ThemedText style={[
                  styles.emergencyTypeText,
                  selectedEmergencyType === type.id && styles.emergencyTypeTextSelected
                ]}>
                  {type.title}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Additional Message Input */}
        <View style={styles.messageSection}>
          <TextInput
            style={styles.messageInput}
            placeholder="Mensaje adicional (opcional)"
            placeholderTextColor={SecurityColors.text.secondary}
            value={additionalMessage}
            onChangeText={setAdditionalMessage}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Confirm Button */}
        <TouchableOpacity
          style={[
            styles.confirmButton,
            !selectedEmergencyType && styles.confirmButtonDisabled
          ]}
          onPress={handleConfirmAlert}
          disabled={!selectedEmergencyType}
        >
          <ThemedText style={styles.confirmButtonText}>Confirmar Envío de Alerta</ThemedText>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem}>
          <SecurityIcon name="map" size={24} color={SecurityColors.text.secondary} />
          <ThemedText style={styles.navLabel}>Mapa</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <SecurityIcon name="add-circle" size={24} color={SecurityColors.primary} />
          <ThemedText style={[styles.navLabel, { color: SecurityColors.primary }]}>Reportar</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <SecurityIcon name="list" size={24} color={SecurityColors.text.secondary} />
          <ThemedText style={styles.navLabel}>Mis Reportes</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    minHeight: 80,
    backgroundColor: SecurityColors.background.light,
    borderBottomWidth: 1,
    borderBottomColor: SecurityColors.border.light,
  },
  closeButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  warningSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  warningIconContainer: {
    marginBottom: 16,
  },
  warningTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  warningSubtitle: {
    fontSize: 16,
    color: SecurityColors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  emergencyTypesSection: {
    marginBottom: 24,
  },
  emergencyTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  emergencyTypeButton: {
    width: (width - 48) / 2,
    aspectRatio: 1.2,
    backgroundColor: SecurityColors.background.light,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: SecurityColors.border.light,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  emergencyTypeButtonSelected: {
    backgroundColor: SecurityColors.primary + '10',
    borderColor: SecurityColors.primary,
  },
  emergencyTypeIconContainer: {
    marginBottom: 8,
  },
  emergencyTypeText: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.text.primary,
    textAlign: 'center',
  },
  emergencyTypeTextSelected: {
    color: SecurityColors.primary,
  },
  messageSection: {
    marginBottom: 24,
  },
  messageInput: {
    backgroundColor: SecurityColors.background.light,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: SecurityColors.border.light,
    padding: 16,
    fontSize: 16,
    color: SecurityColors.text.primary,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  confirmButton: {
    backgroundColor: SecurityColors.danger,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  confirmButtonDisabled: {
    backgroundColor: SecurityColors.text.secondary,
  },
  confirmButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.background.light,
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
