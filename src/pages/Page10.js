import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView, KeyboardAvoidingView, Platform, Image, Alert } from 'react-native';
import CommonHeader from '../components/CommonHeader';
import QuestionFooter from '../components/QuestionFooter';
import NextButton from '../components/NextButton';

const Page10 = ({ onNext }) => {
  const [ans1, setAns1] = useState('');
  const [ans2, setAns2] = useState('');
  
  const border1 = '#F0F0F0';
  const border2 = '#F0F0F0';

  const handleNextPress = () => {
    const a1 = ans1.replace(/\s/g, ''); 
    const isCorrect1 = a1.includes('치약') && a1.includes('칫솔');
    const a2 = ans2.replace(/\s/g, '');
    const isCorrect2 = a2.includes('젓가락') && a2.includes('숟가락') && (a2.includes('컵') || a2.includes('물컵'));

    const isAllCorrect = isCorrect1 && isCorrect2;
    const title = isAllCorrect ? "정답입니다" : "오답입니다";
    const message = isAllCorrect ? "참 잘했어요!" : "다음에는 더 잘할 수 있어요.";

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
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
        <CommonHeader dayText="1일차" description="아래 그림을 보고 질문에 답해 보세요."/>

        <View style={styles.imageStack}>
          <View style={styles.row}>
              <Image source={require('../../assets/10-1.png')} style={styles.imgBox} />
              <Image source={require('../../assets/10-2.png')} style={styles.imgBox} />
              <Image source={require('../../assets/10-3.png')} style={styles.imgBox} />
          </View>
          <View style={styles.row}>
              <Image source={require('../../assets/10-4.png')} style={styles.imgBox} />
              <Image source={require('../../assets/10-5.png')} style={styles.imgBox} />
          </View>
          <View style={styles.row}>
              <Image source={require('../../assets/10-6.png')} style={styles.imgBox} />
              <Image source={require('../../assets/10-7.png')} style={styles.imgBox} />
              <Image source={require('../../assets/10-8.png')} style={styles.imgBox} />
          </View>
        </View>

        <View style={styles.footerArea}>
          <QuestionFooter number="1" question="위 그림에서 양치를 할 때 필요한 물건을 골라 말해보세요." value={ans1} onChangeText={setAns1} borderColor={border1} />
          <QuestionFooter number="2" question="위 그림에서 식사를 할 때 필요한 물건을 골라 말해보세요." value={ans2} onChangeText={setAns2} borderColor={border2} />
          <NextButton onPress={handleNextPress} />
        </View>
        <Text style={styles.pageNumber}>- 10 -</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  imageStack: {
    padding: 20,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  imgBox: {
    width: 90,
    height: 90,
    margin: 5,
    resizeMode: 'contain',
  },
  footerArea: {
    paddingHorizontal: 20,
  },
  pageNumber: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
});

export default Page10;