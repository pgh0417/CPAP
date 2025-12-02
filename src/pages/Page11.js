import React from 'react';
import { View, StyleSheet, Text, ScrollView, Image } from 'react-native';
import CommonHeader from '../components/CommonHeader';
import NextButton from '../components/NextButton';

const Page11 = ({ onNext }) => {
  return (
    <ScrollView style={styles.container}>
      <CommonHeader dayText="1일차" description="다음 모양을 잘 기억하세요." />
      
      <View style={styles.centerContent}>
        <Image 
          source={require('../../assets/11-1.png')} 
          style={styles.bigImage} 
        />
      </View>

      <View style={styles.footerArea}>
        <NextButton onPress={onNext} disabled={false} />
      </View>
      
      <Text style={styles.pageNumber}>- 11 -</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  centerContent: {
    flex: 1, height: 400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bigImage: {
    width: 300,
    height: 300,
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

export default Page11;