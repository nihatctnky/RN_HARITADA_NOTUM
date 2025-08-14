import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'


import { MAPROUTES, NOTESROUTES, PROFILEROUTES } from '../../src/utils/routes'
import Map from '../screens/maps'
import Notes from '../screens/Notes'
import NoteAdd from '../screens/Notes/noteAdd'
import Profile from '../screens/Profile'

const RootNavigation: React.FC = () => {
  const Stack = createNativeStackNavigator()

  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen 
      options={{headerShown:false}}
      name={MAPROUTES.MAP} component={Map} />
      <Stack.Screen name={NOTESROUTES.NOTES} component={Notes} />
      <Stack.Screen
     
       name={NOTESROUTES.NOTEADD} component={NoteAdd} />
      <Stack.Screen name={PROFILEROUTES.PROFILE} component={Profile} />
    </Stack.Navigator>
  )
}

export default RootNavigation
