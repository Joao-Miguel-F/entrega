import React from 'react';
import { SectionList, StyleSheet, Text, View } from 'react-native';
import { Habit } from '../types/Habit';
import HabitItem from './HabitItem';

interface HabitListProps {
  habits: Habit[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

// Q3a — substituir FlatList por SectionList agrupando por completedToday
export default function HabitList({ habits, onToggle, onDelete }: HabitListProps) {
  if (habits.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Nenhum hábito cadastrado ainda.</Text>
      </View>
    );
  }

  const completed = habits.filter(h => h.completedToday);
  const pending   = habits.filter(h => !h.completedToday);

  const sections = [
    { title: 'Concluídos hoje', data: completed },
    { title: 'Pendentes',       data: pending   },
  ];

  return (
    <SectionList
      sections={sections}
      keyExtractor={item => item.id}
      // Q3b — renderSectionHeader estilizado
      renderSectionHeader={({ section: { title } }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>{title}</Text>
        </View>
      )}
      // Q3c — seção vazia
      renderItem={({ item }) => (
        <HabitItem habit={item} onToggle={onToggle} onDelete={onDelete} />
      )}
      renderSectionFooter={({ section }) =>
        section.data.length === 0 ? (
          <Text style={styles.emptySection}>Nenhum hábito nesta categoria.</Text>
        ) : null
      }
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: 8,
  },
  // Q3b
  sectionHeader: {
    backgroundColor: '#EEEEEE',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sectionHeaderText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#424242',
  },
  // Q3c
  emptySection: {
    textAlign: 'center',
    color: '#9E9E9E',
    fontSize: 13,
    marginVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#9E9E9E',
  },
});
