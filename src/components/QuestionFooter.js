import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

const QuestionFooter = ({ number, question, value, onChangeText, borderColor = '#F0F0F0', placeholder }) => {
  return (
    <View style={[styles.container, { borderColor: borderColor, borderWidth: borderColor !== '#F0F0F0' ? 2 : 0 }]}>
      <View style={styles.questionRow}>
        <View style={styles.numberBox}>
          <Text style={styles.numberText}>{number}</Text>
        </View>
        <Text style={styles.questionText}>{question}</Text>
      </View>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder} />
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F0F0F0',
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
    questionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    numberBox: {
        backgroundColor: '#2F6D80',
        width: 25,
        height: 25,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
        marginRight: 10,
    },
    numberText: {
        color: 'white',
        fontWeight: 'bold',
    },
    questionText: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#999',
        paddingVertical: 5,
        fontSize: 16,
        color: '#000',
    },
});

export default QuestionFooter;