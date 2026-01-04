import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import { RootNavigator } from '@/navigation';
import { theme } from '@/constants/theme';

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        {/* RootNavigator - Stack контейнер з BottomTabNavigator всередині */}
        <RootNavigator />
      </NavigationContainer>
    </PaperProvider>
  );
}
