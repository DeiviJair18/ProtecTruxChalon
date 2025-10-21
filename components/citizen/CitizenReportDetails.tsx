import { SecurityIcon } from '@/components/auth/SecurityIcon';
import { ImageGallery } from '@/components/common/ImageGallery';
import { ThemedText } from '@/components/themed-text';
import { SecurityColors } from '@/constants/security-colors';
import { FirestoreService } from '@/services/firestore.service';
import { SecurityReport } from '@/types/firestore';
import { useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface User {
  name?: string;
  lastName?: string;
  [key: string]: any;
}

interface CitizenReportDetailsProps {
  report: SecurityReport;
  onBack: () => void;
}

export function CitizenReportDetails({ report, onBack }: CitizenReportDetailsProps) {
  const [assignedOfficerName, setAssignedOfficerName] = useState<string>('');
  const [loadingOfficer, setLoadingOfficer] = useState(false);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return SecurityColors.warning;
      case 'in_progress':
        return SecurityColors.info;
      case 'resolved':
        return SecurityColors.success;
      case 'closed':
        return SecurityColors.text.secondary;
      default:
        return SecurityColors.text.secondary;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pendiente';
      case 'in_progress':
        return 'En Proceso';
      case 'resolved':
        return 'Resuelto';
      case 'closed':
        return 'Cerrado';
      default:
        return status;
    }
  };

  const getCategoryText = (category: string) => {
    switch (category) {
      case 'theft':
        return 'Robo';
      case 'violence':
        return 'Violencia';
      case 'accident':
        return 'Accidente';
      case 'suspicious':
        return 'Actividad Sospechosa';
      case 'other':
        return 'Otro';
      default:
        return category;
    }
  };

  const formatDate = (date: any) => {
    let reportDate: Date;
    
    if (date && typeof date.toDate === 'function') {
      reportDate = date.toDate();
    } else if (date instanceof Date) {
      reportDate = date;
    } else {
      reportDate = new Date(date);
    }
    
    if (isNaN(reportDate.getTime())) {
      return 'Fecha no disponible';
    }
    
    return reportDate.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Generar historial de actualizaciones basado en el estado
  const generateUpdateHistory = () => {
    const history = [];
    
    // Estado actual
    history.push({
      icon: 'checkmark',
      color: getStatusColor(report.status),
      text: getStatusText(report.status),
      date: formatDate(report.updatedAt || report.createdAt)
    });

    // Si está resuelto, agregar "Investigación en curso"
    if (report.status === 'resolved') {
      history.push({
        icon: 'search',
        color: SecurityColors.info,
        text: 'Investigación en curso',
        date: formatDate(report.createdAt)
      });
    }

    // Reporte recibido (siempre al final)
    history.push({
      icon: 'mail',
      color: SecurityColors.info,
      text: 'Reporte recibido',
      date: formatDate(report.createdAt)
    });

    return history;
  };

  const updateHistory = generateUpdateHistory();

  // Obtener el nombre del oficial asignado
  useEffect(() => {
    const fetchOfficerName = async () => {
      if (report.assignedTo) {
        setLoadingOfficer(true);
        try {
          console.log('🔍 Obteniendo nombre del oficial:', report.assignedTo);
          
          // Buscar en la colección de usuarios
          const user = await FirestoreService.getDocumentById<User>('users', report.assignedTo);
          
          if (user && user.name && user.lastName) {
            const fullName = `${user.name} ${user.lastName}`;
            console.log('✅ Nombre del oficial encontrado:', fullName);
            setAssignedOfficerName(fullName);
          } else if (user && user.name) {
            console.log('✅ Nombre del oficial encontrado (solo nombre):', user.name);
            setAssignedOfficerName(user.name);
          } else {
            console.log('⚠️ No se encontró información del oficial, usando nombre genérico');
            setAssignedOfficerName('Oficial de Seguridad');
          }
        } catch (error) {
          console.error('❌ Error obteniendo nombre del oficial:', error);
          setAssignedOfficerName('Oficial de Seguridad');
        } finally {
          setLoadingOfficer(false);
        }
      }
    };

    fetchOfficerName();
  }, [report.assignedTo]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <SecurityIcon name="arrow-back" size={24} color={SecurityColors.text.primary} />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Detalles del Reporte</ThemedText>
        <View style={{ width: 24 }} /> {/* Placeholder for alignment */}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Información del Incidente */}
        <View style={styles.incidentInfoCard}>
          <ThemedText style={styles.incidentInfoTitle}>Información del Incidente</ThemedText>
          
          <View style={styles.infoItem}>
            <View style={styles.infoIconContainer}>
              <SecurityIcon name="shield-checkmark" size={20} color="#FFFFFF" />
            </View>
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Tipo de Incidente</ThemedText>
              <ThemedText style={styles.infoValue}>{getCategoryText(report.category)}</ThemedText>
            </View>
          </View>

          <View style={styles.infoItem}>
            <View style={styles.infoIconContainer}>
              <SecurityIcon name="document-text" size={20} color="#FFFFFF" />
            </View>
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Descripción</ThemedText>
              <ThemedText style={styles.infoValue}>{report.description}</ThemedText>
            </View>
          </View>

          <View style={styles.infoItem}>
            <View style={styles.infoIconContainer}>
              <SecurityIcon name="location" size={20} color="#FFFFFF" />
            </View>
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Ubicación</ThemedText>
              <ThemedText style={styles.infoValue}>
                {report.location.address || 'Ubicación no especificada'}
              </ThemedText>
            </View>
          </View>

           <View style={styles.infoItem}>
             <View style={styles.infoIconContainer}>
               <SecurityIcon name="calendar" size={20} color="#FFFFFF" />
             </View>
             <View style={styles.infoContent}>
               <ThemedText style={styles.infoLabel}>Fecha y Hora</ThemedText>
               <ThemedText style={styles.infoValue}>{formatDate(report.createdAt)}</ThemedText>
             </View>
           </View>

           {/* Información del encargado */}
           {report.assignedTo && (
             <View style={styles.infoItem}>
               <View style={styles.infoIconContainer}>
                 <SecurityIcon name="person" size={20} color="#FFFFFF" />
               </View>
               <View style={styles.infoContent}>
                 <ThemedText style={styles.infoLabel}>Encargado del Caso</ThemedText>
                 <ThemedText style={styles.infoValue}>
                   {loadingOfficer ? 'Cargando...' : assignedOfficerName || 'Oficial asignado'}
                 </ThemedText>
                 <ThemedText style={styles.infoSubValue}>
                   Oficial asignado al caso
                 </ThemedText>
               </View>
             </View>
           )}
        </View>

        {/* Historial de Actualizaciones */}
        <View style={styles.updateHistoryCard}>
          <ThemedText style={styles.updateHistoryTitle}>Historial de Actualizaciones</ThemedText>
          
          <View style={styles.timeline}>
            {updateHistory.map((item, index) => (
              <View key={index} style={styles.timelineItem}>
                <View style={[styles.timelineIcon, { backgroundColor: item.color }]}>
                  <SecurityIcon name={item.icon as any} size={16} color="#FFFFFF" />
                </View>
                <View style={styles.timelineContent}>
                  <ThemedText style={styles.timelineText}>{item.text}</ThemedText>
                  <ThemedText style={styles.timelineDate}>{item.date}</ThemedText>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Imágenes del reporte */}
        {report.images && report.images.length > 0 && (
          <View style={styles.imagesSection}>
            <ThemedText style={styles.imagesTitle}>Imágenes ({report.images.length})</ThemedText>
            <ImageGallery 
              images={report.images} 
              maxPreview={5}
              showCount={true}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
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
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  incidentInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  incidentInfoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  infoIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: SecurityColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.text.primary,
    lineHeight: 22,
  },
  infoSubValue: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
    marginTop: 2,
  },
  updateHistoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  updateHistoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginBottom: 16,
  },
  timeline: {
    gap: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  timelineIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 4,
  },
  timelineText: {
    fontSize: 16,
    fontWeight: '600',
    color: SecurityColors.text.primary,
    marginBottom: 4,
  },
  timelineDate: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
  },
  imagesSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imagesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginBottom: 16,
  },
});
