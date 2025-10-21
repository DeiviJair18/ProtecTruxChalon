import { SecurityIcon } from '@/components/auth/SecurityIcon';
import { ThemedText } from '@/components/themed-text';
import { SecurityColors } from '@/constants/security-colors';
import { useAuth } from '@/hooks/auth/AuthContext';
import { FirestoreService } from '@/services/firestore.service';
import { SecurityReportsService } from '@/services/security-reports.service';
import { SecurityReport } from '@/types/firestore';
import { useEffect, useState } from 'react';
import {
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CitizenReportDetails } from './CitizenReportDetails';

interface CitizenMyReportsProps {
  onBack: () => void;
  onNavigateToDetails?: (report: SecurityReport) => void;
}

export function CitizenMyReports({ onBack, onNavigateToDetails }: CitizenMyReportsProps) {
  const { user } = useAuth();
  const [reports, setReports] = useState<SecurityReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'in_progress' | 'resolved' | 'closed'>('all');
  const [officerNames, setOfficerNames] = useState<Record<string, string>>({});
  const [showReportDetails, setShowReportDetails] = useState(false);
  const [selectedReport, setSelectedReport] = useState<SecurityReport | null>(null);

  useEffect(() => {
    loadReports();
  }, []);

  // Cargar nombres de oficiales asignados
  const loadOfficerNames = async (reports: SecurityReport[]) => {
    try {
      const assignedOfficerIds = reports
        .filter(report => report.assignedTo)
        .map(report => report.assignedTo!)
        .filter((id, index, array) => array.indexOf(id) === index); // Eliminar duplicados

      console.log('👮 Cargando nombres de oficiales asignados:', assignedOfficerIds);

      const names: Record<string, string> = {};
      
      for (const officerId of assignedOfficerIds) {
        const officer = await FirestoreService.getUserById(officerId);
        if (officer) {
          names[officerId] = `${officer.name} ${officer.lastName}`;
        } else {
          names[officerId] = 'Oficial no encontrado';
        }
      }

      console.log('✅ Nombres de oficiales cargados:', names);
      setOfficerNames(names);
    } catch (error) {
      console.error('❌ Error cargando nombres de oficiales:', error);
    }
  };

  const loadReports = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const userReports = await SecurityReportsService.getReportsByUser(user.id);
      setReports(userReports);
      
      // Cargar nombres de oficiales asignados
      await loadOfficerNames(userReports);
    } catch (error) {
      console.error('Error loading reports:', error);
      Alert.alert('Error', 'No se pudieron cargar los reportes');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadReports();
    setRefreshing(false);
  };

  const openReportDetails = (report: SecurityReport) => {
    if (onNavigateToDetails) {
      onNavigateToDetails(report);
    } else {
      setSelectedReport(report);
      setShowReportDetails(true);
    }
  };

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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low':
        return SecurityColors.success;
      case 'medium':
        return SecurityColors.warning;
      case 'high':
        return SecurityColors.danger;
      case 'critical':
        return SecurityColors.danger;
      default:
        return SecurityColors.text.secondary;
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'Baja';
      case 'medium':
        return 'Media';
      case 'high':
        return 'Alta';
      case 'critical':
        return 'Crítica';
      default:
        return priority;
    }
  };

  const formatDate = (date: any) => {
    let reportDate: Date;
    
    // Manejar fechas de Firestore (Timestamp o Date)
    if (date && typeof date.toDate === 'function') {
      reportDate = date.toDate();
    } else if (date instanceof Date) {
      reportDate = date;
    } else {
      reportDate = new Date(date);
    }
    
    // Verificar que la fecha sea válida
    if (isNaN(reportDate.getTime())) {
      return 'Fecha no disponible';
    }
    
    return reportDate.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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


  const filteredReports = reports.filter(report => 
    filterStatus === 'all' || report.status === filterStatus
  );

  const statusFilters = [
    { value: 'all', label: 'Todos', count: reports.length },
    { value: 'pending', label: 'Pendientes', count: reports.filter(r => r.status === 'pending').length },
    { value: 'in_progress', label: 'En Proceso', count: reports.filter(r => r.status === 'in_progress').length },
    { value: 'resolved', label: 'Resueltos', count: reports.filter(r => r.status === 'resolved').length },
    { value: 'closed', label: 'Cerrados', count: reports.filter(r => r.status === 'closed').length },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <SecurityIcon name="arrow-back" size={24} color={SecurityColors.text.primary} />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Mis Reportes</ThemedText>
        <View style={{ width: 24 }} /> {/* Placeholder for alignment */}
      </View>

      <ScrollView 
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Filtros */}
        <View style={styles.filtersSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
            {statusFilters.map((filter) => (
              <TouchableOpacity
                key={filter.value}
                style={[
                  styles.filterChip,
                  filterStatus === filter.value && styles.filterChipActive
                ]}
                onPress={() => setFilterStatus(filter.value as any)}
              >
                <ThemedText
                  style={[
                    styles.filterText,
                    filterStatus === filter.value && styles.filterTextActive
                  ]}
                >
                  {filter.label} ({filter.count})
                </ThemedText>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ThemedText style={styles.loadingText}>Cargando reportes...</ThemedText>
          </View>
        ) : filteredReports.length === 0 ? (
          <View style={styles.emptyContainer}>
            <SecurityIcon name="document" size={48} color={SecurityColors.text.secondary} />
            <ThemedText style={styles.emptyTitle}>No hay reportes</ThemedText>
            <ThemedText style={styles.emptyText}>
              {filterStatus === 'all' 
                ? 'Aún no has creado ningún reporte'
                : `No hay reportes con estado "${getStatusText(filterStatus)}"`
              }
            </ThemedText>
          </View>
        ) : (
          <View style={styles.reportsList}>
            {filteredReports.map((report) => (
              <TouchableOpacity 
                key={report.id} 
                style={styles.reportCard}
                onPress={() => openReportDetails(report)}
              >
                <View style={styles.reportHeader}>
                  <ThemedText style={styles.reportTitle} numberOfLines={1}>
                    {report.title}
                  </ThemedText>
                  <ThemedText style={styles.reportDate}>
                    {formatDate(report.createdAt).split(',')[0]}
                  </ThemedText>
                </View>
                
                <View style={styles.reportLocation}>
                  <SecurityIcon name="location" size={16} color={SecurityColors.text.secondary} />
                  <ThemedText style={styles.reportAddress} numberOfLines={1}>
                    {report.location.address || 'Ubicación no especificada'}
                  </ThemedText>
                </View>
                
                <View style={[styles.statusTag, { backgroundColor: getStatusColor(report.status) + '20' }]}>
                  <ThemedText style={[styles.statusText, { color: getStatusColor(report.status) }]}>
                    {getStatusText(report.status)}
                  </ThemedText>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Vista de detalles del reporte - Solo como fallback */}
      {showReportDetails && selectedReport && (
        <CitizenReportDetails 
          report={selectedReport} 
          onBack={() => {
            setShowReportDetails(false);
            setSelectedReport(null);
          }} 
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5', // Fondo gris claro como en la imagen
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
  filtersSection: {
    marginBottom: 20,
  },
  filtersScroll: {
    flexDirection: 'row',
  },
  filterChip: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: SecurityColors.border.light,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  filterChipActive: {
    backgroundColor: SecurityColors.primary,
    borderColor: SecurityColors.primary,
  },
  filterText: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 32,
  },
  loadingText: {
    fontSize: 16,
    color: SecurityColors.text.secondary,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
    textAlign: 'center',
  },
  reportsList: {
    gap: 12,
  },
  reportCard: {
    backgroundColor: '#FFFFFF', // Tarjetas blancas como en la imagen
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Para Android
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: SecurityColors.text.primary,
    flex: 1,
  },
  reportDate: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
    marginLeft: 10,
  },
  reportLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  reportAddress: {
    fontSize: 14,
    color: SecurityColors.text.secondary,
    marginLeft: 6,
    flex: 1,
  },
  statusTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});
