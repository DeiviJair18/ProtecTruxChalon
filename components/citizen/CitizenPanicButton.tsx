import { SecurityIcon } from '@/components/auth/SecurityIcon';
import { ThemedText } from '@/components/themed-text';
import { SecurityColors } from '@/constants/security-colors';
import { useEffect, useState } from 'react';
import { Alert, Linking, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CitizenPanicButtonProps {
  onBack: () => void;
}

export function CitizenPanicButton({ onBack }: CitizenPanicButtonProps) {
  const [countdown, setCountdown] = useState(3);
  const [isActive, setIsActive] = useState(false);
  const [isCalling, setIsCalling] = useState(false);
  const [selectedEmergencyType, setSelectedEmergencyType] = useState<string>('');
  const [additionalMessage, setAdditionalMessage] = useState<string>('');

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            setIsCalling(true);
            makeEmergencyCall();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, countdown]);

  const startPanicSequence = () => {
    if (!selectedEmergencyType) {
      Alert.alert(
        'Tipo de Emergencia Requerido',
        'Por favor selecciona el tipo de emergencia antes de continuar.',
        [{ text: 'Entendido' }]
      );
      return;
    }
    setIsActive(true);
    setCountdown(3);
  };

  const cancelPanic = () => {
    setIsActive(false);
    setCountdown(3);
    setIsCalling(false);
  };

  const makeEmergencyCall = async () => {
    try {
      const phoneNumber = '920772139';
      const phoneUrl = `tel:${phoneNumber}`;
      
      console.log('🚨 Realizando llamada de emergencia al:', phoneNumber);
      
      const canCall = await Linking.canOpenURL(phoneUrl);
      if (canCall) {
        await Linking.openURL(phoneUrl);
        console.log('✅ Llamada iniciada exitosamente');
      } else {
        console.error('❌ No se puede realizar la llamada');
        Alert.alert(
          'Error',
          'No se puede realizar la llamada de emergencia. Por favor, llama manualmente al 920772139',
          [{ text: 'Entendido' }]
        );
      }
    } catch (error) {
      console.error('❌ Error realizando llamada de emergencia:', error);
      Alert.alert(
        'Error',
        'No se pudo realizar la llamada automática. Por favor, llama manualmente al 920772139',
        [{ text: 'Entendido' }]
      );
    }
  };

  const getCountdownColor = () => {
    if (countdown > 3) return SecurityColors.status.safe;
    if (countdown > 1) return SecurityColors.status.warning;
    return SecurityColors.status.danger;
  };

  const getStatusText = () => {
    if (isCalling) return 'Llamando...';
    if (isActive) return 'Cancelar en';
    return 'Iniciar Secuencia de Pánico';
  };

  const emergencyTypes = [
    { id: 'theft', label: 'Robo', icon: 'person' },
    { id: 'assault', label: 'Asalto', icon: 'medical' },
    { id: 'medical', label: 'Médica', icon: 'medical-bag' },
    { id: 'other', label: 'Otro', icon: 'ellipsis-horizontal' }
  ];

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

      <View style={styles.content}>
        {/* Warning Icon */}
        <View style={styles.warningContainer}>
          <View style={styles.warningIcon}>
            <SecurityIcon name="warning" size={60} color={SecurityColors.status.danger} />
          </View>
        </View>

        {/* Main Question */}
        <ThemedText style={styles.mainQuestion}>¿Estás seguro?</ThemedText>
        
        <ThemedText style={styles.instructionText}>
          Selecciona el tipo de emergencia para una respuesta más rápida y precisa.
        </ThemedText>

        {/* Emergency Type Selection */}
        <View style={styles.emergencyTypesContainer}>
          {emergencyTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.emergencyTypeButton,
                selectedEmergencyType === type.id && styles.emergencyTypeButtonSelected
              ]}
              onPress={() => setSelectedEmergencyType(type.id)}
            >
              <SecurityIcon 
                name={type.icon as any} 
                size={24} 
                color={selectedEmergencyType === type.id ? SecurityColors.primary : SecurityColors.text.secondary} 
              />
              <ThemedText style={[
                styles.emergencyTypeText,
                selectedEmergencyType === type.id && styles.emergencyTypeTextSelected
              ]}>
                {type.label}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Additional Message Input */}
        <View style={styles.messageContainer}>
          <TextInput
            style={styles.messageInput}
            placeholder="Mensaje adicional (opcional)"
            placeholderTextColor={SecurityColors.text.muted}
            value={additionalMessage}
            onChangeText={setAdditionalMessage}
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Countdown Display */}
        {isActive && (
          <View style={styles.countdownContainer}>
            <View style={[styles.countdownCircle, { borderColor: getCountdownColor() }]}>
              <ThemedText style={[styles.countdownText, { color: getCountdownColor() }]}>
                {countdown}
              </ThemedText>
            </View>
            <ThemedText style={styles.countdownLabel}>segundos</ThemedText>
          </View>
        )}

        {/* Call Status */}
        {isCalling && (
          <View style={styles.callingContainer}>
            <View style={styles.callingAnimation}>
              <SecurityIcon name="call" size={40} color={SecurityColors.status.danger} />
            </View>
            <ThemedText style={styles.callingText}>
              Llamando al 920772139...
            </ThemedText>
          </View>
        )}

        {/* Confirm Button */}
        {!isCalling && (
          <TouchableOpacity
            style={[
              styles.confirmButton,
              isActive ? styles.cancelButton : styles.panicButton
            ]}
            onPress={isActive ? cancelPanic : startPanicSequence}
          >
            <SecurityIcon 
              name={isActive ? "close" : "warning"} 
              size={24} 
              color={SecurityColors.background.light} 
            />
            <ThemedText style={styles.confirmButtonText}>
              {isActive ? 'Cancelar Alerta' : 'Confirmar Envío de Alerta'}
            </ThemedText>
          </TouchableOpacity>
        )}

        {isCalling && (
          <TouchableOpacity
            style={[styles.confirmButton, styles.endCallButton]}
            onPress={cancelPanic}
          >
            <SecurityIcon name="close" size={24} color={SecurityColors.background.light} />
            <ThemedText style={styles.confirmButtonText}>
              Finalizar Llamada
            </ThemedText>
          </TouchableOpacity>
        )}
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
    paddingTop: 20,
    paddingBottom: 16,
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
    padding: 20,
  },
  warningContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  warningIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: SecurityColors.status.danger + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainQuestion: {
    fontSize: 28,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    textAlign: 'center',
    marginBottom: 16,
  },
  instructionText: {
    fontSize: 16,
    color: SecurityColors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  emergencyTypesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
    gap: 12,
  },
  emergencyTypeButton: {
    width: '48%',
    backgroundColor: SecurityColors.background.light,
    borderWidth: 1,
    borderColor: SecurityColors.border.light,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  emergencyTypeButtonSelected: {
    borderColor: SecurityColors.primary,
    backgroundColor: SecurityColors.primary + '10',
  },
  emergencyTypeText: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.text.secondary,
  },
  emergencyTypeTextSelected: {
    color: SecurityColors.primary,
  },
  messageContainer: {
    marginBottom: 30,
  },
  messageInput: {
    backgroundColor: SecurityColors.background.light,
    borderWidth: 1,
    borderColor: SecurityColors.border.light,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: SecurityColors.text.primary,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  countdownContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  countdownCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  countdownText: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  countdownLabel: {
    fontSize: 16,
    color: SecurityColors.text.secondary,
  },
  callingContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  callingAnimation: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: SecurityColors.status.danger + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  callingText: {
    fontSize: 18,
    color: SecurityColors.status.danger,
    fontWeight: '600',
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 12,
    marginBottom: 20,
  },
  panicButton: {
    backgroundColor: SecurityColors.status.danger,
  },
  cancelButton: {
    backgroundColor: SecurityColors.status.warning,
  },
  endCallButton: {
    backgroundColor: SecurityColors.text.secondary,
  },
  confirmButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: SecurityColors.background.light,
  },
});
