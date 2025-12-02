import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, ScrollView, TouchableOpacity, TextInput, Image, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import CommonHeader from '../components/CommonHeader';
import NextButton from '../components/NextButton';

const Page8 = ({ onNext }) => {
  const [selectedBtn, setSelectedBtn] = useState(null);
  const [connections, setConnections] = useState([]); 
  const [buttonCoords, setButtonCoords] = useState({});
  const [rowOffsets, setRowOffsets] = useState({});
  const [hour, setHour] = useState('');
  const [minute, setMinute] = useState('');
  const [timeBorderColor, setTimeBorderColor] = useState('transparent'); 

  const correctPairs = ['202-301', '201-302'];

  const handleRowLayout = (rowId, event) => {
    const { x, y } = event.nativeEvent.layout;
    setRowOffsets(prev => ({ ...prev, [rowId]: { x, y } }));
  };

  const handleButtonLayout = (btnId, rowId, event) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    setButtonCoords(prev => ({
      ...prev,
      [btnId]: { 
        x: x + width / 2, 
        yOffset: y + height / 2, 
        rowId 
      }
    }));
  };

  const getCoordinates = (id) => {
    const btn = buttonCoords[id];
    if (!btn) return null;
    const row = rowOffsets[btn.rowId];
    if (!row) return null;
    return { x: row.x + btn.x, y: row.y + btn.yOffset };
  };

  const removeConnectionIfExists = (id) => {
    setConnections(prev => prev.filter(c => !c.includes(id)));
  };

  const checkConnection = (btnId) => {
    if (selectedBtn === btnId) {
      setSelectedBtn(null);
      return;
    }
    if (!selectedBtn) {
      removeConnectionIfExists(btnId);
      setSelectedBtn(btnId);
      return;
    }

    const startRow = buttonCoords[selectedBtn]?.rowId;
    const endRow = buttonCoords[btnId]?.rowId;

    if (startRow === endRow) {
      removeConnectionIfExists(btnId);
      setSelectedBtn(btnId);
      return;
    }

    setConnections(prev => {
      const filtered = prev.filter(c => !c.includes(selectedBtn) && !c.includes(btnId));
      const newPair = [selectedBtn, btnId].sort().join('-');
      return [...filtered, newPair];
    });
    
    setSelectedBtn(null);
  };

  const handleNextPress = () => {
    const isAllCorrect = 
      connections.length === 2 && 
      connections.every(pair => correctPairs.includes(pair));
    
    const title = isAllCorrect ? "정답입니다" : "오답입니다";
    const message = isAllCorrect ? "참 잘했어요!" : "다음에는 더 잘할 수 있어요.";

    if (Platform.OS === 'web') {
      setTimeout(() => {
        const ok = window.confirm(`${title}\n${message}\n\n[확인]을 누르면 다음 페이지로 넘어갑니다.`);
        if (ok) onNext();
      }, 50);
    } else {
      Alert.alert(
        title,
        message,
        [{ text: "확인", onPress: onNext }]
      );
    }
  };

  useEffect(() => {
    if (hour && minute) {
      const timer = setTimeout(() => {
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        const inputHour = parseInt(hour, 10);
        const inputMinute = parseInt(minute, 10);
        
        const isHourCorrect = 
            inputHour === currentHour || 
            inputHour === (currentHour % 12) ||
            (currentHour === 0 && inputHour === 12) ||
            (currentHour === 12 && inputHour === 12);
        const isMinuteCorrect = inputMinute === currentMinute;

        if (isHourCorrect && isMinuteCorrect) {
          setTimeBorderColor('#4CAF50');
        } else {
          setTimeBorderColor('#F44336');
        }
      }, 1500);
      return () => clearTimeout(timer);
    } else {
        setTimeBorderColor('transparent');
    }
  }, [hour, minute]);

  const getButtonStyle = (id) => {
    const isConnected = connections.some(c => c.includes(id));
    if (isConnected) return styles.connectedBtn; 
    if (selectedBtn === id) return styles.selectedBtn;
    return styles.defaultBtn;
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }}>
        <CommonHeader dayText="1일차" description="시간에 알맞게 시계와 시각을 연결해 보세요." />

        <View style={styles.gameAreaWrapper}>
          <View style={styles.gameArea}>
            
            <View style={[StyleSheet.absoluteFill, { zIndex: -1 }]} pointerEvents="none">
              {connections.map(pair => {
                const [id1, id2] = pair.split('-');
                const start = getCoordinates(id1);
                const end = getCoordinates(id2);
                if (!start || !end) return null;

                const dx = end.x - start.x;
                const dy = end.y - start.y;
                const length = Math.sqrt(dx * dx + dy * dy);
                const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                const cx = (start.x + end.x) / 2;
                const cy = (start.y + end.y) / 2;

                return (
                  <View
                    key={pair}
                    style={{
                      position: 'absolute',
                      left: cx - length / 2,
                      top: cy - 2,
                      width: length,
                      height: 4, 
                      backgroundColor: 'black',
                      transform: [{ rotate: `${angle}deg` }],
                    }}
                  />
                );
              })}
            </View>

            <View style={styles.contentRow}>
              <Image source={require('../../assets/8-1.png')} style={styles.clockImage} />
              <Image source={require('../../assets/8-2.png')} style={styles.clockImage} />
            </View>

            <View style={styles.buttonRow} onLayout={(e) => handleRowLayout('row3', e)}>
              <TouchableOpacity 
                style={[styles.circleBtn, getButtonStyle('301')]} 
                onPress={() => checkConnection('301')}
                onLayout={(e) => handleButtonLayout('301', 'row3', e)}
              />
              <TouchableOpacity 
                style={[styles.circleBtn, getButtonStyle('302')]} 
                onPress={() => checkConnection('302')}
                onLayout={(e) => handleButtonLayout('302', 'row3', e)}
              />
            </View>

            <View style={styles.buttonRow} onLayout={(e) => handleRowLayout('row2', e)}>
              <TouchableOpacity 
                style={[styles.circleBtn, getButtonStyle('201')]} 
                onPress={() => checkConnection('201')}
                onLayout={(e) => handleButtonLayout('201', 'row2', e)}
              />
              <TouchableOpacity 
                style={[styles.circleBtn, getButtonStyle('202')]} 
                onPress={() => checkConnection('202')}
                onLayout={(e) => handleButtonLayout('202', 'row2', e)}
              />
            </View>

            <View style={styles.contentRow}>
              <View style={styles.textContainer}><Text style={styles.timeText}>05:00</Text></View>
              <View style={styles.textContainer}><Text style={styles.timeText}>10:00</Text></View>
            </View>
            
          </View>
        </View>

        <View style={[styles.footerContainer, { borderColor: timeBorderColor, borderWidth: timeBorderColor !== 'transparent' ? 2 : 0 }]}>
          <View style={styles.footerTitleBar}>
              <Text style={styles.footerIcon}>▶</Text>
              <Text style={styles.footerTitleText}>현재 시간을 적거나 말해보세요.</Text>
          </View>
          <View style={styles.footerInputArea}>
              <Text style={styles.questionLabel}>현재 시간은?</Text>
              <TextInput style={styles.longInput} value={hour} onChangeText={setHour} keyboardType="number-pad"/>
              <Text style={styles.unitText}>시</Text>
              <TextInput style={styles.longInput} value={minute} onChangeText={setMinute} keyboardType="number-pad"/>
              <Text style={styles.unitText}>분</Text>
          </View>
        </View>

        <NextButton onPress={handleNextPress} />
        <Text style={styles.pageNumber}>- 8 -</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  gameAreaWrapper: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  gameArea: {
    position: 'relative',
  },
  contentRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 25,
    marginHorizontal: 20,
    alignItems: 'center',
  },
  clockImage: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  circleBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: 'white',
    zIndex: 10,
  },
  defaultBtn: {
    borderColor: '#ccc',
  },
  selectedBtn: {
    borderColor: 'black',
    backgroundColor: '#eee',
  },
  connectedBtn: {
    borderColor: 'black',
    backgroundColor: '#333',
  },
  textContainer: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  timeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  footerContainer: {
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 5,
    overflow: 'hidden',
    backgroundColor: '#F0F0F0',
  },
  footerTitleBar: {
    backgroundColor: '#4A6C74',
    paddingVertical: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerIcon: {
    color: 'white',
    fontSize: 14,
    marginRight: 8,
  },
  footerTitleText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerInputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: '#F0F0F0',
  },
  questionLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginRight: 10,
  },
  longInput: {
    borderBottomWidth: 2,
    borderBottomColor: 'black',
    width: 80,
    textAlign: 'center',
    fontSize: 18,
    marginHorizontal: 5,
    paddingBottom: 2,
  },
  unitText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginRight: 10,
    marginLeft: 5,
  },
  pageNumber: {
    textAlign: 'center',
    marginVertical: 20,
    color: '#666',
  },
});

export default Page8;