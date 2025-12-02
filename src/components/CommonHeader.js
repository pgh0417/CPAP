import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';

const CommonHeader = ({ dayText, description }) => {
  return (
	<View style={styles.container}>
	  <View style={styles.topRow}>
		<Text style={styles.dayText}>{dayText}</Text>

		<View style={styles.dateContainer}>
		  <TextInput 
			style={[styles.input, { width: 45 }]} 
			keyboardType="number-pad" 
			maxLength={4}
			placeholderTextColor="#ccc" />
		  <Text style={styles.dateLabel}>년</Text>

		  <TextInput 
			style={[styles.input, { width: 25 }]} 
			keyboardType="number-pad" 
			maxLength={2} />
		  <Text style={styles.dateLabel}>월</Text>

		  <TextInput 
			style={[styles.input, { width: 25 }]} 
			keyboardType="number-pad" 
			maxLength={2} />
		  <Text style={styles.dateLabel}>일</Text>

		  <TextInput 
			style={[styles.input, { width: 25 }]} 
			maxLength={1} />
		  <Text style={styles.dateLabel}>요일</Text>

		  <TextInput 
			style={[styles.input, { width: 25 }]} 
			keyboardType="number-pad" 
			maxLength={2} />
		  <Text style={styles.dateLabel}>시</Text>

		  <TextInput 
			style={[styles.input, { width: 25 }]} 
			keyboardType="number-pad" 
			maxLength={2} />
		  <Text style={styles.dateLabel}>분</Text>
		</View>
	  </View>

	  <View style={styles.banner}>
		<Text style={styles.bannerText}>{description}</Text>
	  </View>
	</View>
  );
};

const styles = StyleSheet.create({
  container: {
	width: '100%',
	marginBottom: 20,
  },
  topRow: {
	flexDirection: 'row',
	justifyContent: 'space-between',
	alignItems: 'center',
	paddingHorizontal: 15,
	paddingVertical: 10,
	borderBottomWidth: 2,
	borderBottomColor: '#2F6D80',
  },
  dayText: {
	fontSize: 24,
	fontWeight: 'bold',
	color: '#2F6D80',
  },
  dateContainer: {
	flexDirection: 'row',
	alignItems: 'center',
	flexWrap: 'wrap', 
	justifyContent: 'flex-end',
	flex: 1,
	marginLeft: 10,
  },
  dateLabel: {
	fontSize: 14,
	color: '#333',
	marginLeft: 2,
	marginRight: 6, 
  },
  input: {
	borderBottomWidth: 1,
	borderBottomColor: '#999',
	textAlign: 'center',
	fontSize: 14,
	paddingVertical: 0, 
	height: 24,
	color: '#000',
  },
  banner: {
	backgroundColor: '#356D80',
	paddingVertical: 10,
	paddingHorizontal: 15,
	marginTop: 10,
	width: '100%',
  },
  bannerText: {
	color: 'white',
	fontSize: 16,
	fontWeight: 'bold',
  },
});

export default CommonHeader;