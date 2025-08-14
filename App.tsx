import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import RootNavigation from './src/components/router/RootNavigation';
import DrawerMenu from './src/components/router/DrawerMenu';
const App:React.FC = () => {
  return (
    <NavigationContainer>
<RootNavigation/>
    </NavigationContainer>
  )
}

export default App