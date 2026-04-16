import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Frequency, Habit } from '../types/Habit';

interface HabitItemProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

// Q2a — cores para cada frequência
const frequencyColors: Record<Frequency, { bg: string; text: string; label: string }> = {
  'diário':  { bg: '#C8E6C9', text: '#2E7D32', label: 'Diário'  },
  'semanal': { bg: '#BBDEFB', text: '#1565C0', label: 'Semanal' },
  'mensal':  { bg: '#FFE0B2', text: '#E65100', label: 'Mensal'  },
};

export default function HabitItem({ habit, onToggle, onDelete }: HabitItemProps) {
  const freqStyle = frequencyColors[habit.frequency];

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.checkButton}
        onPress={() => onToggle(habit.id)}
      >
        <Text style={styles.checkIcon}>{habit.completedToday ? '✅' : '⬜'}</Text>
      </TouchableOpacity>

      <View style={styles.info}>
        <Text
          style={[
            styles.name,
            habit.completedToday && styles.nameCompleted,
          ]}
        >
          {habit.name}
        </Text>

        {habit.description ? (
          <Text style={styles.description}>{habit.description}</Text>
        ) : null}

        {/* Q2a — etiqueta de frequência com cor correspondente */}
        <View style={[styles.frequencyBadge, { backgroundColor: freqStyle.bg }]}>
          <Text style={[styles.frequencyText, { color: freqStyle.text }]}>
            {freqStyle.label}
          </Text>
        </View>

        <Text style={styles.streak}>🔥 {habit.streak} dia(s) seguidos</Text>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(habit.id)}>
        <Text style={styles.deleteText}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  checkButton: {
    marginRight: 12,
  },
  checkIcon: {
    fontSize: 24,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
  },
  nameCompleted: {
    textDecorationLine: 'line-through',
    color: '#9E9E9E',
  },
  description: {
    fontSize: 13,
    color: '#757575',
    marginTop: 2,
  },
  frequencyBadge: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  frequencyText: {
    fontSize: 11,
    fontWeight: '600',
  },
  streak: {
    fontSize: 12,
    color: '#FF7043',
    marginTop: 4,
  },
  deleteButton: {
    paddingLeft: 8,
  },
  deleteText: {
    fontSize: 20,
  },
});
