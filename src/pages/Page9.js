import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, ScrollView, TouchableOpacity, Image, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import CommonHeader from '../components/CommonHeader';
import QuestionFooter from '../components/QuestionFooter';
import NextButton from '../components/NextButton';

const Page9 = ({ onNext }) => {
  const [selectedGrid, setSelectedGrid] = useState([]);
  const [subAnswer1, setSubAnswer1] = useState('');
  const [subAnswer2, setSubAnswer2] = useState('');
  
  const [border1, setBorder1] = useState('#F0F0F0');
  const [border2, setBorder2] = useState('#F0F0F0');

  const gridLayout = [
    [2, 3, 2],
    [4, 3, 2],
    [2, 5, 3]
  ];

  const getImage = (type) => {
    switch (type) {
      case 2: return require('../../assets/9-2.png');
      case 3: return require('../../assets/9-3.png');
      case 4: return require('../../assets/9-4.png');
      case 5: return require('../../assets/9-5.png');
      default: return null;
    }
  };

  const toggleGrid = (row, col) => {
    const key = `${row},${col}`;
    if (selectedGrid.includes(key)) {
      setSelectedGrid(selectedGrid.filter(k => k !== key));
    } else {
      setSelectedGrid([...selectedGrid, key]);
    }
  };

  const handleNextPress = () => {
    const correctKeys = [];
    gridLayout.forEach((row, rIdx) => {
      row.forEach((val, cIdx) => {
        if (val === 2) correctKeys.push(`${rIdx},${cIdx}`);
      });
    });

    const allCorrectSelected = correctKeys.every(k => selectedGrid.includes(k));
    const noWrongSelected = selectedGrid.every(k => correctKeys.includes(k));
    const isCorrect = allCorrectSelected && noWrongSelected;
    
    const title = isCorrect ? "정답입니다" : "오답입니다";
    const message = isCorrect ? "참 잘했어요!" : "다음에는 더 잘할 수 있어요.";

    if (Platform.OS === 'web') {
      setTimeout(() => {
        window.alert(`${title}\n${message}`);
        onNext();
      }, 100);
    } else {
      Alert.alert(title, message, [{ text: "확인", onPress: onNext }]);
    }
  };

  const handleSub1Change = (text) => {
    const numericValue = text.replace(/[^0-9]/g, '');
    setSubAnswer1(numericValue);
  };

  useEffect(() => {
    if (subAnswer1 === '') {
      setBorder1('#F0F0F0');
    } else if (subAnswer1 === '4') {
      setBorder1('#4CAF50'); 
    } else {
      setBorder1('#F44336'); 
    }
  }, [subAnswer1]);

  useEffect(() => {
    const text = subAnswer2.trim();
    if (text === '') {
      setBorder2('#F0F0F0');
      return;
    }
    const items = text.split(',').map(item => item.trim()).filter(item => item !== '');
    if (items.length === 0) {
      setBorder2('#F0F0F0');
      return;
    }
    const validShapes = ['원', '동그라미', '세모', '삼각형', '십자'];
    const isAllCorrect = items.every(item => validShapes.includes(item));

    if (isAllCorrect) {
      setBorder2('#4CAF50');
    } else {
      setBorder2('#F44336');
    }
  }, [subAnswer2]);

  const getCellStyle = (row, col, type) => {
    const key = `${row},${col}`;
    if (selectedGrid.includes(key)) {
      return styles.selectedCell;
    }
    return styles.defaultCell;
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
        <CommonHeader dayText="1일차" description="예시와 같은 도형을 모두 찾아주세요." />
        <View style={styles.exampleContainer}>
          <Image source={require('../../assets/9-1.png')} style={styles.exampleImage} />
          <Text style={styles.exampleText}>예시: 마름모</Text>
        </View>
        <View style={styles.gridContainer}>
          {gridLayout.map((rowArr, rIdx) => (
            <View key={rIdx} style={styles.gridRow}>
              {rowArr.map((type, cIdx) => (
                <TouchableOpacity 
                  key={cIdx} 
                  style={[styles.gridCell, getCellStyle(rIdx, cIdx, type)]}
                  onPress={() => toggleGrid(rIdx, cIdx)}
                >
                  <Image source={getImage(type)} style={styles.gridImage} />
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
        <View style={styles.footerArea}>
          <QuestionFooter number="1" question="마름모는 모두 몇 개인가요?" value={subAnswer1} onChangeText={handleSub1Change} borderColor={border1} keyboardType="number-pad" />
          <QuestionFooter number="2" question="마름모 이외 도형들은 무엇이 있는지 말해보세요." value={subAnswer2} onChangeText={setSubAnswer2} placeholder="쉼표(,)로 구분하여 입력" borderColor={border2} />
          <NextButton onPress={handleNextPress} />
        </View>
        <Text style={styles.pageNumber}>- 9 -</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  exampleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  exampleImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 5,
  },
  exampleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  gridContainer: {
    padding: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  gridRow: {
    flexDirection: 'row',
  },
  gridCell: {
    width: 90,
    height: 90,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    borderRadius: 8,
  },
  gridImage: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  defaultCell: {
    borderColor: '#e0e0e0',
    backgroundColor: 'white',
  },
  selectedCell: {
    borderColor: '#2F6D80',
    backgroundColor: '#E0F7FA',
    borderWidth: 3,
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

export default Page9;
