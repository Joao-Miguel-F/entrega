import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Habit } from '../types/Habit';

interface StatsScreenProps {
  habits: Habit[];
  onClose: () => void;
}

// Q5a — componente de estatísticas
export default function StatsScreen({ habits, onClose }: StatsScreenProps) {
  const total        = habits.length;
  const completedQty = habits.filter(h => h.completedToday).length;
  const maxStreak    = habits.reduce((acc, h) => Math.max(acc, h.streak), 0);

  const daily   = habits.filter(h => h.frequency === 'diário').length;
  const weekly  = habits.filter(h => h.frequency === 'semanal').length;
  const monthly = habits.filter(h => h.frequency === 'mensal').length;

  return (
    // Q5a — ScrollView envolvendo todo o conteúdo
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* Logo do app */}
      <Image
        source={require('../../assets/habit-tracker-banner.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Minhas Estatísticas</Text>

      {/* Q5a — métricas simuladas */}
      <View style={styles.metricsSection}>
        <Text style={styles.sectionTitle}>Resumo</Text>

        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Total de hábitos</Text>
          <Text style={styles.metricValue}>{total}</Text>
        </View>
        <View style={styles.separator} />

        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Concluídos hoje</Text>
          <Text style={[styles.metricValue, { color: '#2E7D32' }]}>{completedQty}</Text>
        </View>
        <View style={styles.separator} />

        <View style={styles.metricRow}>
          <Text style={styles.metricLabel}>Maior sequência atual (dias)</Text>
          <Text style={[styles.metricValue, { color: '#FF7043' }]}>{maxStreak}</Text>
        </View>
      </View>

      {/* Q5a — lista de categorias de frequência */}
      <View style={styles.metricsSection}>
        <Text style={styles.sectionTitle}>Por Frequência</Text>

        <View style={styles.metricRow}>
          <View style={[styles.badge, { backgroundColor: '#C8E6C9' }]}>
            <Text style={[styles.badgeText, { color: '#2E7D32' }]}>Diário</Text>
          </View>
          <Text style={styles.metricValue}>{daily} hábito(s)</Text>
        </View>
        <View style={styles.separator} />

        <View style={styles.metricRow}>
          <View style={[styles.badge, { backgroundColor: '#BBDEFB' }]}>
            <Text style={[styles.badgeText, { color: '#1565C0' }]}>Semanal</Text>
          </View>
          <Text style={styles.metricValue}>{weekly} hábito(s)</Text>
        </View>
        <View style={styles.separator} />

        <View style={styles.metricRow}>
          <View style={[styles.badge, { backgroundColor: '#FFE0B2' }]}>
            <Text style={[styles.badgeText, { color: '#E65100' }]}>Mensal</Text>
          </View>
          <Text style={styles.metricValue}>{monthly} hábito(s)</Text>
        </View>
      </View>

      {/* Q5c — botão Fechar */}
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Text style={styles.closeText}>Fechar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Q5d — StyleSheet próprio
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  logo: {
    width: '100%',
    height: 100,
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#5C6BC0',
    textAlign: 'center',
    marginBottom: 24,
  },
  metricsSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#424242',
    marginBottom: 12,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  metricLabel: {
    fontSize: 14,
    color: '#616161',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F0',
  },
  badge: {
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  closeButton: {
    backgroundColor: '#5C6BC0',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  closeText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
