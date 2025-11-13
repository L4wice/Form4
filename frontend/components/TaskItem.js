// frontend/components/TaskItem.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={styles.row}>
      <TouchableOpacity onPress={onToggle} style={styles.checkbox}>
        <Text>{task.done ? '✅' : '⬜'}</Text>
      </TouchableOpacity>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, task.done && styles.done]}>{task.title}</Text>
        <Text style={styles.meta}>{new Date(task.createdAt).toLocaleString()}</Text>
      </View>
      <TouchableOpacity onPress={onDelete} style={styles.delBtn}>
        <Text style={{ color: '#fff' }}>Del</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: '#eee' },
  checkbox: { marginRight: 10 },
  title: { fontSize: 16 },
  done: { textDecorationLine: 'line-through', color: '#999' },
  meta: { fontSize: 11, color: '#999' },
  delBtn: { backgroundColor: '#ff3b30', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 }
});
