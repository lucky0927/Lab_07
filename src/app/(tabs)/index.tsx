import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const BACKGROUND_IMAGE =
  'https://img.magnific.com/free-vector/isometric-time-management-concept-illustrated_52683-55534.jpg?semt=ais_hybrid&w=740&q=80';

type Task = {
  id: string;
  taskName: string;
  taskDescription: string;
};

export default function DashboardScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // useFocusEffect runs every time the screen comes into focus.
  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, []),
  );

  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem('tasks');
      if (storedTasks !== null) {
        setTasks(JSON.parse(storedTasks));
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.error('Failed to load tasks', error);
    }
  };

  return (
    <ImageBackground source={{ uri: BACKGROUND_IMAGE }} style={styles.background} resizeMode="cover">
      <View style={styles.container}>
        <Text style={styles.heading}>Your Tasks</Text>

        <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
          {tasks.length === 0 ? (
            <Text style={styles.empty}>No tasks saved yet. Add one!</Text>
          ) : (
            tasks.map((task) => (
              <View key={task.id} style={styles.taskCard}>
                <Text style={styles.moduleText}>{task.taskName}</Text>
                <Text style={styles.taskBody}>{task.taskDescription}</Text>
              </View>
            ))
          )}
        </ScrollView>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/add-task')}
          activeOpacity={0.85}
        >
          <Text style={styles.addButtonText}>+ Add New Task</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.72)',
    paddingTop: 16,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexGrow: 1,
  },
  empty: {
    marginTop: 28,
    textAlign: 'center',
    color: '#9CA3AF',
    fontStyle: 'italic',
    fontSize: 15,
  },
  taskCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  moduleText: {
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 4,
  },
  taskBody: {
    color: '#4B5563',
    fontSize: 14,
    lineHeight: 20,
  },
  addButton: {
    backgroundColor: '#128C3A',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
