import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  Image,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import HabitList from './src/components/HabitList';
import StatsScreen from './src/components/StatsScreen';
import { Habit } from './src/types/Habit';
import { fetchHabits, toggleHabit, deleteHabit, createHabit } from './src/utils/handle-api';
// Q1c — importar estilos globais
import { globalStyles } from './src/styles/global';

// Q4a — tipo de filtro
type Filter = 'all' | 'completed' | 'pending';

// Q4c — tipo de frequência para o formulário
type FreqOption = 'diário' | 'semanal' | 'mensal';

export default function App() {
  const [habits, setHabits]           = useState<Habit[]>([]);
  const [loading, setLoading]         = useState<boolean>(true);
  const [logoError, setLogoError]     = useState<boolean>(false);

  // Q4a — estado de filtro
  const [filter, setFilter]           = useState<Filter>('all');

  // Q5b — estado do modal de estatísticas
  const [showStats, setShowStats]     = useState<boolean>(false);

  // Modal de criação de hábito
  const [showCreate, setShowCreate]   = useState<boolean>(false);
  const [newName, setNewName]         = useState<string>('');
  const [newDesc, setNewDesc]         = useState<string>('');
  // Q4c — frequência selecionada no formulário
  const [newFreq, setNewFreq]         = useState<FreqOption>('diário');

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    setLoading(true);
    const data = await fetchHabits();
    setHabits(data);
    setLoading(false);
  };

  const handleToggle = async (id: string) => {
    const updated = await toggleHabit(id);
    setHabits(prev =>
      prev.map(h => (h.id === id ? { ...h, completedToday: updated.completedToday } : h))
    );
  };

  const handleDelete = async (id: string) => {
    await deleteHabit(id);
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const handleCreate = async () => {
    if (!newName.trim()) return;
    const created = await createHabit({
      name: newName.trim(),
      description: newDesc.trim() || undefined,
      frequency: newFreq,   // Q4c — inclui frequência selecionada
    });
    setHabits(prev => [...prev, created]);
    setNewName('');
    setNewDesc('');
    setNewFreq('diário');
    setShowCreate(false);
  };

  // Q4a — lógica de filtragem
  const filteredHabits = habits.filter(h => {
    if (filter === 'completed') return h.completedToday;
    if (filter === 'pending')   return !h.completedToday;
    return true;
  });

  // Q4b — helper visual dos botões de filtro
  const filterButtons: { key: Filter; label: string }[] = [
    { key: 'all',       label: 'Todos'      },
    { key: 'completed', label: 'Concluídos' },
    { key: 'pending',   label: 'Pendentes'  },
  ];

  // Q4c — opções de frequência no formulário
  const freqOptions: { key: FreqOption; label: string }[] = [
    { key: 'diário',   label: 'Diário'  },
    { key: 'semanal',  label: 'Semanal' },
    { key: 'mensal',   label: 'Mensal'  },
  ];

  return (
    // Q1a — SafeAreaView com paddingTop para status bar em Android
    <SafeAreaView
      style={[
        styles.container,
        { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
      ]}
    >
      <View style={styles.header}>
        {/* Q2b — exibir Image ou Text com renderização condicional */}
        {!logoError ? (
          <Image
            source={require('./assets/habit-tracker-banner.png')}
            style={styles.logo}
            resizeMode="contain"
            onError={() => setLogoError(true)}
          />
        ) : (
          <Text style={styles.title}>Rastreador de Hábitos</Text>
        )}
        <Text style={styles.subtitle}>{habits.length} hábito(s) cadastrado(s)</Text>
      </View>

      {/* Q4b — botões de filtro */}
      <View style={styles.filterRow}>
        {filterButtons.map(btn => (
          <TouchableOpacity
            key={btn.key}
            style={[
              styles.filterButton,
              filter === btn.key ? styles.filterButtonActive : styles.filterButtonInactive,
            ]}
            onPress={() => setFilter(btn.key)}
          >
            <Text
              style={[
                styles.filterButtonText,
                filter === btn.key
                  ? styles.filterButtonTextActive
                  : styles.filterButtonTextInactive,
              ]}
            >
              {btn.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Q2c — ActivityIndicator enquanto loading for true */}
      {loading ? (
        <ActivityIndicator size="large" color={globalStyles.primaryColor} style={styles.loader} />
      ) : (
        <HabitList
          habits={filteredHabits}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}

      {/* Botão de adicionar hábito */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.addButton} onPress={() => setShowCreate(true)}>
          <Text style={styles.addButtonText}>+ Novo Hábito</Text>
        </TouchableOpacity>

        {/* Q5b — botão "Ver Estatísticas" */}
        <Button title="Ver Estatísticas" color={globalStyles.primaryColor} onPress={() => setShowStats(true)} />
      </View>

      {/* Q5b — Modal do StatsScreen */}
      <Modal
        visible={showStats}
        animationType="slide"
        onRequestClose={() => setShowStats(false)}
      >
        <StatsScreen habits={habits} onClose={() => setShowStats(false)} />
      </Modal>

      {/* Modal de criação de hábito */}
      <Modal
        visible={showCreate}
        animationType="slide"
        transparent
        onRequestClose={() => setShowCreate(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Novo Hábito</Text>

            <TextInput
              style={styles.input}
              placeholder="Nome do hábito"
              value={newName}
              onChangeText={setNewName}
            />
            <TextInput
              style={styles.input}
              placeholder="Descrição (opcional)"
              value={newDesc}
              onChangeText={setNewDesc}
            />

            {/* Q4c — seletor de frequência */}
            <Text style={styles.freqLabel}>Frequência</Text>
            <View style={styles.freqRow}>
              {freqOptions.map(opt => (
                <TouchableOpacity
                  key={opt.key}
                  style={[
                    styles.freqButton,
                    newFreq === opt.key && styles.freqButtonActive,
                  ]}
                  onPress={() => setNewFreq(opt.key)}
                >
                  <Text
                    style={[
                      styles.freqButtonText,
                      newFreq === opt.key && styles.freqButtonTextActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowCreate(false)}>
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleCreate}>
                <Text style={styles.saveText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Q1c — uso de globalStyles.backgroundColor
  container: {
    flex: 1,
    backgroundColor: globalStyles.backgroundColor,
  },
  // Q1c — uso de globalStyles.primaryColor no header
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: globalStyles.primaryColor,
  },
  logo: {
    width: '100%',
    height: 56,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#C5CAE9',
    marginTop: 2,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Q4b — filtros
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  filterButton: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#5C6BC0',
  },
  filterButtonInactive: {
    borderWidth: 1,
    borderColor: '#5C6BC0',
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
  },
  filterButtonTextInactive: {
    color: '#5C6BC0',
  },
  bottomActions: {
    padding: 16,
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  addButton: {
    backgroundColor: '#5C6BC0',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: globalStyles.bodyFontSize,
  },
  // Modal de criação
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    paddingBottom: 40,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 12,
  },
  // Q4c — frequência no formulário
  freqLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#424242',
    marginBottom: 8,
  },
  freqRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  freqButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#5C6BC0',
  },
  freqButtonActive: {
    backgroundColor: '#5C6BC0',
  },
  freqButtonText: {
    color: '#5C6BC0',
    fontWeight: '600',
    fontSize: 13,
  },
  freqButtonTextActive: {
    color: '#FFFFFF',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#9E9E9E',
  },
  cancelText: {
    color: '#757575',
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#5C6BC0',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
