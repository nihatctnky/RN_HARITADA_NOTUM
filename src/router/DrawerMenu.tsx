/*
import { View, Text } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer';

import Notes from '../../screens/Notes';
import Profile from '../../screens/Profile';
import CustomDrawerContent from './CustomDrawerContent';
import Map from '../../screens/maps';

const DrawerMenu:React.FC = () => {
    const Drawer = createDrawerNavigator();
    return (
        <Drawer.Navigator 
            screenOptions={{
                headerShown: false,
                drawerType: "slide"
            }}
            drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
            <Drawer.Screen name="Map" component={Map} />
            <Drawer.Screen name="Notes" component={Notes} />
            <Drawer.Screen name="Profile" component={Profile} />
        </Drawer.Navigator>
    )
}

export default DrawerMenu
*/
