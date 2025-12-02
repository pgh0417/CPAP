import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView, TouchableOpacity, Alert, Image, Platform } from 'react-native';
import CommonHeader from '../components/CommonHeader';
import NextButton from '../components/NextButton';

const Page12 = ({ onNext }) => {
  const [selectedRadio, setSelectedRadio] = useState(null);

  const images = [
    require('../../assets/12-1.png'), 
    require('../../assets/12-2.png'), 
    require('../../assets/12-3.png') 
  ];

  const handleNextPress = () => {
    const isCorrect = selectedRadio === 1;
    const title = isCorrect ? "정답입니다" : "오답입니다";
    const message = isCorrect ? "참 잘했어요! (마지막 페이지입니다)" : "다음에는 더 잘할 수 있어요. (마지막 페이지입니다)";

    if (Platform.OS === 'web') {
      setTimeout(() => {
        window.alert(`${title}\n${message}`);
        onNext();
      }, 100);
    } else {
      Alert.alert(title, message, [{ text: "확인", onPress: onNext }]);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <CommonHeader dayText="1일차" description="앞에서 본 모양을 찾아보세요." />

      <View style={styles.listContainer}>
        {images.map((imgSource, idx) => (
            <View key={idx} style={styles.row}>
                <TouchableOpacity 
                    style={styles.radioContainer} 
                    onPress={() => setSelectedRadio(idx)}
                >
                    <View style={[styles.radioOuter, selectedRadio === idx && styles.radioSelected]}>
                        {selectedRadio === idx && <View style={styles.radioInner} />}
                    </View>
                </TouchableOpacity>
                <View style={styles.imageBox}>
                    <Image source={imgSource} style={styles.contentImage} />
                </View>
            </View>
        ))}
      </View>

      <View style={styles.footerStub}>
          <NextButton onPress={handleNextPress} />
      </View>
      <Text style={styles.pageNumber}>- 12 -</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  listContainer: {
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    justifyContent: 'center',
  },
  radioContainer: {
    marginRight: 20,
    padding: 10,
  },
  radioOuter: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#2F6D80', justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: '#2F6D80',
  },
  radioInner: {
    width: 16,
    height: 16, 
    borderRadius: 8,
    backgroundColor: '#2F6D80',
  },
  imageBox: {
    width: 150,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    overflow: 'hidden'
  },
  contentImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  footerStub: {
    paddingHorizontal: 20,
  },
  pageNumber: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
});

export default Page12;