// components/TodoItem.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function TodoItem({ text }) {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#f0f0f0",
    padding: 16,
    borderRadius: 8,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
});