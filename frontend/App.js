// frontend/App.js
import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import TaskItem from './components/TaskItem';

// === CONFIG: mude esta URL conforme seu ambiente ===
// - Se for emulador no mesmo PC use: http://localhost:5000
// - Se for celular físico use: http://SEU_IP_LOCAL:5000   (ex: http://192.168.0.50:5000)
const BASE_URL = 'http://localhost:5000';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/tasks`);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível carregar tarefas. Verifique backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    try {
      const res = await fetch(`${BASE_URL}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim() })
      });
      const newTask = await res.json();
      setTasks(prev => [newTask, ...prev]);
      setTitle('');
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível adicionar');
    }
  };

  const toggleDone = async (id, current) => {
    try {
      const res = await fetch(`${BASE_URL}/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ done: !current })
      });
      const updated = await res.json();
      setTasks(prev => prev.map(t => (t._id === id ? updated : t)));
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível atualizar');
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`${BASE_URL}/api/tasks/${id}`, { method: 'DELETE' });
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível remover');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTasks();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>To-Do List</Text>

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Nova tarefa..."
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          onSubmitEditing={addTask}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={{ color: '#fff' }}>Add</Text>
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator size="large" style={{ marginTop: 20 }} /> : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={() => toggleDone(item._id, item.done)}
              onDelete={() => deleteTask(item._id)}
            />
          )}
          refreshing={refreshing}
          onRefresh={onRefresh}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f7f7f7' },
  header: { fontSize: 28, fontWeight: '700', marginBottom: 12 },
  inputRow: { flexDirection: 'row', marginBottom: 12 },
  input: { flex: 1, backgroundColor: '#fff', padding: 12, borderRadius: 8, marginRight: 8, borderWidth: 1, borderColor: '#ddd' },
  addBtn: { backgroundColor: '#1e90ff', paddingHorizontal: 14, justifyContent: 'center', borderRadius: 8 }
});
