import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const BACKGROUND_IMAGE =
  'https://img.magnific.com/free-vector/isometric-time-management-concept-illustrated_52683-55534.jpg?semt=ais_hybrid&w=740&q=80';
const BANNER_IMAGE =
  'https://static.vecteezy.com/system/resources/previews/016/921/110/non_2x/business-task-management-illustration-concept-on-white-background-vector.jpg';

type Task = {
  id: string;
  taskName: string;
  taskDescription: string;
};

export default function AddTaskScreen() {
  const [taskName, setTaskName] = useState('');
  const [taskDescription, setDescription] = useState('');

  const saveTask = async () => {
    if (!taskName.trim() || !taskDescription.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const existingTasks = await AsyncStorage.getItem('tasks');
      const tasksArray: Task[] = existingTasks ? JSON.parse(existingTasks) : [];

      const newTask: Task = {
        id: Date.now().toString(),
        taskName: taskName.trim(),
        taskDescription: taskDescription.trim(),
      };
      tasksArray.push(newTask);

      await AsyncStorage.setItem('tasks', JSON.stringify(tasksArray));

      try {
        const notification = {
          content: {
            title: 'Task Saved Successfully!',
            body: `Don't forget to complete your ${newTask.taskName}.`,
          },
        };
        try {
          await Notifications.scheduleNotificationAsync({
            ...notification,
            trigger: Platform.OS === 'android' ? { channelId: 'default' } : null,
          });
        } catch {
          await Notifications.scheduleNotificationAsync({
            ...notification,
            trigger: null,
          });
        }
      } catch (error) {
        console.warn('Failed to schedule notification', error);
      }

      router.back();
    } catch (error) {
      console.error('Failed to save task', error);
      Alert.alert('Error', 'Failed to save task');
    }
  };

  return (
    <ImageBackground source={{ uri: BACKGROUND_IMAGE }} style={styles.background} resizeMode="cover">
      <View style={styles.container}>
        <Image source={{ uri: BANNER_IMAGE }} style={styles.banner} resizeMode="contain" />

        <Text style={styles.label}>Task Name</Text>
        <TextInput
          style={styles.input}
          value={taskName}
          onChangeText={setTaskName}
          placeholder="In class test"
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.label}>Task Description</Text>
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          value={taskDescription}
          onChangeText={setDescription}
          placeholder="Enter the task description"
          placeholderTextColor="#9CA3AF"
          multiline={true}
          numberOfLines={4}
          textAlignVertical="top"
        />

        <View style={styles.spacer} />

        <TouchableOpacity style={styles.button} onPress={saveTask} activeOpacity={0.85}>
          <Text style={styles.buttonText}>Save Task</Text>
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
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.82)',
  },
  banner: {
    width: '100%',
    height: 170,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 18,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#111',
    marginBottom: 16,
  },
  descriptionInput: {
    minHeight: 110,
  },
  spacer: {
    flex: 1,
  },
  button: {
    backgroundColor: '#128C3A',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
