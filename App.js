import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

export default function App() {
  const [bgColor, setBgColor] = useState('');

  const colors = [
    {name : 'GREEN', value: 'green'},
    { name: 'BLUE', value: 'blue' },
    { name: 'BROWN', value: 'brown' },
    { name: 'YELLOW', value: 'yellow' },
    { name: 'RED', value: 'red' },
    { name: 'BLACK', value: 'black' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      
      <ScrollView style={{ width: '100%' }} contentContainerStyle={styles.buttonList}>
        {colors.map((colorItem) => (
          <TouchableOpacity
            key={colorItem.name}
            style={[styles.button, { backgroundColor: colorItem.value }]}
            onPress={() => setBgColor(colorItem.value)}
          >
            <Text style={styles.buttonText}>{colorItem.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 250,
  },
  buttonList: {
    alignItems: 'center',
    width: '100%',
  },
  button: {
    width: '80%',
    padding: 15,
    marginVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  buttonText: {
    color: 'white', 
    fontSize: 18,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
});