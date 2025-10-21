import { SecurityButton } from '@/components/auth/SecurityButton';
import { SecurityIcon } from '@/components/auth/SecurityIcon';
import { SecurityInput } from '@/components/auth/SecurityInput';
import { ThemedText } from '@/components/themed-text';
import { SecurityColors } from '@/constants/security-colors';
import { useAuth } from '@/hooks/auth/AuthContext';
import { FirestoreService } from '@/services/firestore.service';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CitizenProfileProps {
  onBack: () => void;
}

export function CitizenProfile({ onBack }: CitizenProfileProps) {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
  });

  const [settings, setSettings] = useState({
    notifications: true,
    locationSharing: true,
    emergencyContacts: true,
    darkMode: false,
  });

  const personalInfoItems = [
    {
      id: 'name',
      label: 'Nombre',
      value: profileData.name,
      icon: 'person',
      editable: true
    },
    {
      id: 'lastName',
      label: 'Apellidos',
      value: profileData.lastName,
      icon: 'person',
      editable: true
    },
    {
      id: 'email',
      label: 'Correo Electrónico',
      value: profileData.email,
      icon: 'mail',
      editable: false
    },
    {
      id: 'phoneNumber',
      label: 'Número de contacto',
      value: profileData.phoneNumber || '+51 987 654 321',
      icon: 'call',
      editable: true
    },
    {
      id: 'address',
      label: 'Dirección',
      value: 'Calle Los Pinos 123, Trujillo',
      icon: 'location',
      editable: true
    },
    {
      id: 'role',
      label: 'Rol',
      value: 'Ciudadano',
      icon: 'shield',
      editable: false
    }
  ];

  const settingsItems = [
    {
      id: 'notifications',
      label: 'Notificaciones',
      description: 'Recibir notificaciones de reportes',
      type: 'switch',
      value: settings.notifications
    },
    {
      id: 'locationSharing',
      label: 'Compartir Ubicación',
      description: 'Permitir acceso a ubicación para reportes',
      type: 'switch',
      value: settings.locationSharing
    },
    {
      id: 'emergencyContacts',
      label: 'Contactos de Emergencia',
      description: 'Guardar contactos de emergencia',
      type: 'switch',
      value: settings.emergencyContacts
    },
    {
      id: 'darkMode',
      label: 'Modo Oscuro',
      description: 'Usar tema oscuro en la aplicación',
      type: 'switch',
      value: settings.darkMode
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSettingChange = (field: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    if (!user) return;

    try {
      setLoading(true);
      
      await FirestoreService.updateUser(user.id, {
        name: profileData.name,
        lastName: profileData.lastName,
        phoneNumber: profileData.phoneNumber,
      });

      Alert.alert('Éxito', 'Perfil actualizado correctamente');
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'No se pudo actualizar el perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que deseas cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Cerrar Sesión', 
          style: 'destructive',
          onPress: logout
        }
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Eliminar Cuenta',
      'Esta acción no se puede deshacer. ¿Estás seguro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Eliminar', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Función no disponible', 'Esta función estará disponible próximamente');
          }
        }
      ]
    );
  };

  const renderPersonalInfoItem = (item: any, index: number) => {
    if (editing && item.editable) {
      return (
        <View style={styles.infoItem}>
          <View style={styles.infoIconContainer}>
            <SecurityIcon name={item.icon} size={24} color={SecurityColors.primary} />
          </View>
          <View style={styles.infoContent}>
            <ThemedText style={styles.infoLabel}>{item.label}</ThemedText>
            <SecurityInput
              label=""
              placeholder={item.label}
              value={item.value}
              onChangeText={(text) => handleInputChange(item.id, text)}
              keyboardType={item.id === 'phoneNumber' ? 'numeric' : item.id === 'email' ? 'email-address' : 'default'}
              iconName={item.icon}
            />
          </View>
        </View>
      );
    }

    return (
      <View style={styles.infoItem}>
        <View style={styles.infoIconContainer}>
          <SecurityIcon name={item.icon} size={24} color={SecurityColors.primary} />
        </View>
        <View style={styles.infoContent}>
          <ThemedText style={styles.infoLabel}>{item.label}</ThemedText>
          <ThemedText style={styles.infoValue}>{item.value}</ThemedText>
        </View>
      </View>
    );
  };

  const renderSettingItem = (item: any) => {
    const getIconName = (id: string) => {
      switch (id) {
        case 'notifications': return 'notifications';
        case 'locationSharing': return 'location';
        case 'emergencyContacts': return 'people';
        case 'darkMode': return 'moon';
        default: return 'settings';
      }
    };

    return (
      <View style={styles.settingItem}>
        <View style={styles.settingIconContainer}>
          <SecurityIcon name={getIconName(item.id)} size={24} color={SecurityColors.primary} />
        </View>
        <View style={styles.settingContent}>
          <ThemedText style={styles.settingLabel}>{item.label}</ThemedText>
          <ThemedText style={styles.settingDescription}>{item.description}</ThemedText>
        </View>
        <Switch
          value={item.value}
          onValueChange={(value) => handleSettingChange(item.id, value)}
          trackColor={{ false: '#E5E7EB', true: SecurityColors.primary }}
          thumbColor={item.value ? '#FFFFFF' : '#F3F4F6'}
          style={styles.switch}
        />
      </View>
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
          <ThemedText style={styles.headerTitle}>Mi Perfil</ThemedText>
        </View>
        <TouchableOpacity 
          style={styles.headerButton}
          onPress={() => setEditing(!editing)}
        >
          <SecurityIcon 
            name={editing ? "close" : "create"} 
            size={24} 
            color={SecurityColors.text.primary} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <SecurityIcon name="person" size={60} color={SecurityColors.primary} />
            </View>
          </View>
          <ThemedText style={styles.profileName}>
            {user?.name} {user?.lastName}
          </ThemedText>
          <ThemedText style={styles.profileEmail}>{user?.email}</ThemedText>
        </View>

        {/* Personal Information Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Información Personal</ThemedText>
          <View style={styles.card}>
            {personalInfoItems.map((item, index) => (
              <View key={item.id}>
                {renderPersonalInfoItem(item, index)}
                {index < personalInfoItems.length - 1 && <View style={styles.cardSeparator} />}
              </View>
            ))}
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Ajustes</ThemedText>
          <View style={styles.card}>
            {settingsItems.map((item, index) => (
              <View key={item.id}>
                {renderSettingItem(item)}
                {index < settingsItems.length - 1 && <View style={styles.cardSeparator} />}
              </View>
            ))}
          </View>
        </View>

        {/* Account Actions Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Cuenta</ThemedText>
          <View style={styles.card}>
            <TouchableOpacity style={styles.accountAction}>
              <View style={styles.accountActionIconContainer}>
                <SecurityIcon name="key" size={24} color={SecurityColors.primary} />
              </View>
              <View style={styles.accountActionContent}>
                <ThemedText style={styles.accountActionLabel}>Cambiar Contraseña</ThemedText>
                <ThemedText style={styles.accountActionDescription}>Actualizar tu contraseña de seguridad</ThemedText>
              </View>
              <SecurityIcon name="chevron-forward" size={20} color={SecurityColors.text.secondary} />
            </TouchableOpacity>
            <View style={styles.cardSeparator} />
            <TouchableOpacity style={styles.accountAction}>
              <View style={styles.accountActionIconContainer}>
                <SecurityIcon name="download" size={24} color={SecurityColors.primary} />
              </View>
              <View style={styles.accountActionContent}>
                <ThemedText style={styles.accountActionLabel}>Exportar Datos</ThemedText>
                <ThemedText style={styles.accountActionDescription}>Descargar tu información personal</ThemedText>
              </View>
              <SecurityIcon name="chevron-forward" size={20} color={SecurityColors.text.secondary} />
            </TouchableOpacity>
            <View style={styles.cardSeparator} />
            <TouchableOpacity style={styles.accountAction} onPress={handleLogout}>
              <View style={styles.accountActionIconContainer}>
                <SecurityIcon name="log-out" size={24} color={SecurityColors.danger} />
              </View>
              <View style={styles.accountActionContent}>
                <ThemedText style={[styles.accountActionLabel, { color: SecurityColors.danger }]}>Cerrar Sesión</ThemedText>
                <ThemedText style={styles.accountActionDescription}>Salir de tu cuenta</ThemedText>
              </View>
            </TouchableOpacity>
            <View style={styles.cardSeparator} />
            <TouchableOpacity style={styles.accountAction} onPress={handleDeleteAccount}>
              <View style={styles.accountActionIconContainer}>
                <SecurityIcon name="trash" size={24} color={SecurityColors.danger} />
              </View>
              <View style={styles.accountActionContent}>
                <ThemedText style={[styles.accountActionLabel, { color: SecurityColors.danger }]}>Eliminar Cuenta</ThemedText>
                <ThemedText style={styles.accountActionDescription}>Eliminar permanentemente tu cuenta</ThemedText>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons */}
        {editing && (
          <View style={styles.actionButtons}>
            <SecurityButton
              title="Guardar Cambios"
              onPress={handleSave}
              loading={loading}
              style={styles.saveButton}
            />
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setEditing(false)}
            >
              <ThemedText style={styles.cancelButtonText}>Cancelar</ThemedText>
            </TouchableOpacity>
          </View>
        )}


        {/* App Info */}
        <View style={styles.appInfo}>
          <ThemedText style={styles.appInfoText}>SecureTrux v1.0.0</ThemedText>
          <ThemedText style={styles.appInfoText}>© 2024 Municipalidad de Trujillo</ThemedText>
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
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    minHeight: 80,
    backgroundColor: SecurityColors.background.light,
    borderBottomWidth: 1,
    borderBottomColor: SecurityColors.border.light,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
  },
  headerButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginBottom: 4,
    textAlign: 'center',
  },
  profileEmail: {
    fontSize: 16,
    color: SecurityColors.text.secondary,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  infoIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.text.primary,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
  },
  cardSeparator: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginLeft: 80,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  settingIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.text.primary,
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
  },
  switch: {
    transform: [{ scaleX: 1.1 }, { scaleY: 1.1 }],
  },
  logoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  logoutIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  logoutLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.text.primary,
    flex: 1,
  },
  accountAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  accountActionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  accountActionContent: {
    flex: 1,
    marginRight: 16,
  },
  accountActionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.text.primary,
    marginBottom: 2,
  },
  accountActionDescription: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
  },
  separator: {
    height: 1,
    backgroundColor: SecurityColors.border.light,
    marginLeft: 16,
  },
  actionButtons: {
    marginBottom: 24,
    gap: 12,
  },
  saveButton: {
    marginBottom: 0,
  },
  cancelButton: {
    alignItems: 'center',
    padding: 16,
  },
  cancelButtonText: {
    fontSize: 16,
    color: SecurityColors.text.secondary,
  },
  appInfo: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 24,
  },
  appInfoText: {
    fontSize: 12,
    color: SecurityColors.text.secondary,
    marginBottom: 4,
  },
});



