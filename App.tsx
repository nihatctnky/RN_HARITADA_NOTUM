import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import RootNavigation from './src/router/RootNavigation';


const App:React.FC = () => {
  return (
    <NavigationContainer>
<RootNavigation/>
    </NavigationContainer>
  )
}

export default App