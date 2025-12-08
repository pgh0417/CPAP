import React, { useState, useCallback, useEffect, useRef } from 'react';
import { SafeAreaView, View, StyleSheet, Alert, Platform, StatusBar, AppState } from 'react-native';
import { usePageTimeout } from './hooks/usePageTimeout';
import Page8 from './pages/Page8';
import Page9 from './pages/Page9';
import Page10 from './pages/Page10';
import Page11 from './pages/Page11';
import Page12 from './pages/Page12';

const AppMain = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const appState = useRef(AppState.currentState);

  const pages = [Page8, Page9, Page10, Page11, Page12];
  const CurrentPage = pages[pageIndex];

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        setPageIndex(0);
        setTimerKey(prev => prev + 1);
        console.log("App has come to the foreground! Resetting to Page 8.");
      }

      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const handleNextPage = () => {
    if (pageIndex < pages.length - 1) {
      setPageIndex(prev => prev + 1);
      setTimerKey(prev => prev + 1);
    } else {
    }
  };

  const handleCorrect = useCallback(() => {
    setTimerKey(prev => prev + 1);
  }, []);

  usePageTimeout(handleNextPage, 30000, timerKey);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View style={styles.container}>
        {CurrentPage ? (
          <CurrentPage onNext={handleNextPage} onCorrect={handleCorrect} />
        ) : null}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
  },
});

export default AppMain;
