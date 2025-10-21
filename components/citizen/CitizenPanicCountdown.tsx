import { SecurityIcon } from '@/components/auth/SecurityIcon';
import { ThemedText } from '@/components/themed-text';
import { SecurityColors } from '@/constants/security-colors';
import { useEffect, useState } from 'react';
import {
    Alert,
    Dimensions,
    Linking,
    PanResponder,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface CitizenPanicCountdownProps {
  onBack: () => void;
  onCallCompleted: () => void;
}

export function CitizenPanicCountdown({ onBack, onCallCompleted }: CitizenPanicCountdownProps) {
  const [countdown, setCountdown] = useState(3);
  const [isActive, setIsActive] = useState(true);
  const [isCalling, setIsCalling] = useState(false);
  const [swipePosition, setSwipePosition] = useState(0);
  
  const SWIPE_THRESHOLD = 100;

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

  const makeEmergencyCall = async () => {
    try {
      const phoneNumber = '920772139';
      const phoneUrl = `tel:${phoneNumber}`;
      
      console.log('🚨 Realizando llamada de emergencia al:', phoneNumber);
      
      const canCall = await Linking.canOpenURL(phoneUrl);
      if (canCall) {
        await Linking.openURL(phoneUrl);
        console.log('✅ Llamada iniciada exitosamente');
        // Simular que la llamada se completó después de un tiempo
        setTimeout(() => {
          onCallCompleted();
        }, 2000);
      } else {
        console.error('❌ No se puede realizar la llamada');
        Alert.alert(
          'Error',
          'No se puede realizar la llamada de emergencia. Por favor, llama manualmente al 920772139',
          [{ text: 'Entendido', onPress: onBack }]
        );
      }
    } catch (error) {
      console.error('❌ Error realizando llamada de emergencia:', error);
      Alert.alert(
        'Error',
        'No se pudo realizar la llamada automática. Por favor, llama manualmente al 920772139',
        [{ text: 'Entendido', onPress: onBack }]
      );
    }
  };

  const cancelCall = () => {
    setIsActive(false);
    setCountdown(3);
    setSwipePosition(0);
    onBack();
  };

  // PanResponder para el deslizamiento
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      setSwipePosition(0);
    },
    onPanResponderMove: (_, gestureState) => {
      const newPosition = Math.max(0, Math.min(gestureState.dx, SWIPE_THRESHOLD));
      setSwipePosition(newPosition);
    },
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dx >= SWIPE_THRESHOLD) {
        cancelCall();
      } else {
        setSwipePosition(0);
      }
    },
  });

  const getCountdownColor = () => {
    if (countdown > 2) return SecurityColors.status.safe;
    if (countdown > 1) return SecurityColors.status.warning;
    return SecurityColors.status.danger;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Close Button */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeButton} onPress={onBack}>
          <SecurityIcon name="close" size={24} color={SecurityColors.text.muted} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Status Text */}
        <ThemedText style={styles.statusText}>
          {isCalling ? 'Llamando...' : 'Llamando en...'}
        </ThemedText>

        {/* Countdown Circle */}
        {isActive && (
          <View style={styles.countdownContainer}>
            <View style={[styles.countdownCircle, { borderColor: getCountdownColor() }]}>
              <ThemedText style={[styles.countdownText, { color: getCountdownColor() }]}>
                {countdown}
              </ThemedText>
            </View>
          </View>
        )}

        {/* Calling Animation */}
        {isCalling && (
          <View style={styles.callingContainer}>
            <View style={styles.callingAnimation}>
              <SecurityIcon name="call" size={50} color={SecurityColors.danger} />
            </View>
            <ThemedText style={styles.callingText}>Conectando...</ThemedText>
          </View>
        )}
      </View>

      {/* Bottom Action Bar */}
      <View style={styles.bottomActionBar}>
        <View style={styles.swipeContainer} {...panResponder.panHandlers}>
          <View style={[styles.swipeButton, { transform: [{ translateX: swipePosition }] }]}>
            <SecurityIcon name="chevron-forward" size={24} color={SecurityColors.background.light} />
          </View>
          <ThemedText style={styles.swipeText}>Deslizar para cancelar</ThemedText>
        </View>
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
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  closeButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  statusText: {
    fontSize: 22,
    color: SecurityColors.text.primary,
    marginBottom: 50,
    textAlign: 'center',
    fontWeight: '500',
  },
  countdownContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  countdownCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: SecurityColors.background.light,
    shadowColor: SecurityColors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  countdownText: {
    fontSize: 72,
    fontWeight: 'bold',
  },
  callingContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  callingAnimation: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: SecurityColors.danger + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: SecurityColors.danger,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  callingText: {
    fontSize: 20,
    color: SecurityColors.danger,
    fontWeight: '600',
  },
  bottomActionBar: {
    backgroundColor: SecurityColors.background.light,
    borderTopWidth: 1,
    borderTopColor: SecurityColors.border.light,
    paddingVertical: 25,
    paddingHorizontal: 25,
  },
  swipeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: SecurityColors.background.light,
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: SecurityColors.border.light,
    shadowColor: SecurityColors.text.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  swipeButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: SecurityColors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    shadowColor: SecurityColors.danger,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  swipeText: {
    fontSize: 18,
    color: SecurityColors.danger,
    fontWeight: '600',
    flex: 1,
  },
});
