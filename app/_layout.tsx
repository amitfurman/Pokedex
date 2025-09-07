import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../store/store';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SplashScreen } from '../components/SplashScreen';
import { useEffect, useState } from 'react';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });
  
  const [splashVisible, setSplashVisible] = useState(true);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    if (loaded) {
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, 2000 - elapsedTime);
      
      setTimeout(() => {
        setSplashVisible(false);
      }, remainingTime);
    }
  }, [loaded, startTime]);

  if (!loaded || splashVisible) {
    return <SplashScreen />;
  }

  return (
    <SafeAreaProvider>    
      <Provider store={store}>
        <PersistGate 
          loading={<SplashScreen />} 
          persistor={persistor}
        >
          <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="detail" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar style="dark" />
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
}
