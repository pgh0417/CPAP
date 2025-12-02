import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const NextButton = ({ onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.button, styles.active]}
      onPress={onPress}
    >
      <Text style={styles.text}>다음 페이지</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  active: {
    backgroundColor: '#2F6D80',
  },
  text: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default NextButton;