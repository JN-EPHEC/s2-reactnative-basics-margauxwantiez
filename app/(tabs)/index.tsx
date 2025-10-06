
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import TodoItem from "../../components/TodoItem";

export default function TodoListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ma todo list</Text>

      {/* Liste statique de tâches */}
      <TodoItem text="Apprendre React native" />
      <TodoItem text="Sortir le chien" />
      <TodoItem text="Faire mes devoirs" />
      <TodoItem text="Envoyer mes devoirs" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
});