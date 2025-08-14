

import {
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RootStackParamList } from '../../navigation/types';
import React, { useEffect, useState } from 'react';
import MapView, { Callout, Marker } from 'react-native-maps';
import {
  AddCircle,
  ArrowCircleRight2,
  ArrowForwardSquare,
  HambergerMenu,
  I3Dcube,
  Location,
  LocationAdd,
  SecurityUser,
  Send2,
  Stickynote,
} from 'iconsax-react-native';
import {
  NavigationContainer,
  DrawerActions,
  useNavigation,
} from '@react-navigation/native';
import { MapTypes, screenHeight, screenWidht } from '../../utils/constants';
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import { NOTESROUTES } from '../../utils/routes';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const Map: React.FC = () => {
  const [markers, setMarkers] = useState([]);

  const [adress, setAdress] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [myPosition, setPosition] = useState(null);
  const [mapType, setMapType] = useState(MapTypes.HYBRID);

  const addMarker = (values) => {
    const newItem = {
      title: 'Konum',
      description: 'Seçili Konum',
      coordinate: values,
    };
    setSelectedLocation(newItem);
    getAddressFromCoors(values.latitude, values.longitude);
  };
  


  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const changeMapType = () => {
    switch (mapType) {
      case MapTypes.HYBRID:
        setMapType(MapTypes.HYBRID_FLYOVER);
        break;
      case MapTypes.HYBRID_FLYOVER:
        setMapType(MapTypes.MUTEDSTANDARD);
        break;
      case MapTypes.MUTEDSTANDARD:
        setMapType(MapTypes.NONE);
        break;
      case MapTypes.NONE:
        setMapType(MapTypes.SATELLITE);
        break;
      case MapTypes.SATELLITE:
        setMapType(MapTypes.SATELLITE_FLYOVER);
        break;
      case MapTypes.SATELLITE_FLYOVER:
        setMapType(MapTypes.STANDARD);
        break;
      case MapTypes.STANDARD:
        setMapType(MapTypes.TERRAIN);
        break;
      case MapTypes.TERRAIN:
        setMapType(MapTypes.HYBRID);
        break;

      default:
        setMapType(MapTypes.SATELLITE);
        break;
    }
  };

  const getPermissionLocation = async () => {
    try {
      if (Platform.OS === 'ios') {
        const granted = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        if (granted === RESULTS.GRANTED) {
          Geolocation.getCurrentPosition(
            position => {
              console.log('Konumum (iOS):', position);
              setPosition({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                latitudeDelta: 0.1,
                longitudeDelta: 0.1,
              });
            },
            error => {
              console.log('Hata (iOS):', error);
            },
            {
              enableHighAccuracy: true,
              timeout: 15000,
            },
          );
        }
      } else {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          Geolocation.getCurrentPosition(
            position => {
              console.log('Konumum (Android):', position);
              setPosition({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              });
            },
            error => {
              console.log('Hata (Android):', error);
            },
            {
              enableHighAccuracy: true,
              timeout: 15000,
            },
          );
        }
      }
    } catch (error) {
      console.log('Genel Hata:', error);
    }
  };

  const getAddressFromCoors = async (lat: number, lng: number) => {
    const apiKey = 'AIzaSyB-atsJbspFl_OYebeTuU8zWOR8RNsj1og';
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}&language=tr`,
      );

      // JSON verisini bekleyin
      const data = await response.json();
      console.log('Gelen veri', data);

      // Geçerli bir sonuç varsa
      if (data.results && data.results.length > 0) {
        const formattedAddress = data.results[0].formatted_address;
        setAdress(formattedAddress)
        console.log('Google API durumu:', data.status);
        console.log('Adres', formattedAddress);
        return formattedAddress;
      } else {
        console.log('Adres bulunamadı.');
        return null;
      }
    } catch (error) {
      console.error('Adres alınırken hata', error);
      return null;
    }
  };
  

  useEffect(() => {
    getPermissionLocation();
  }, []);

  

  return (
    <View style={styles.container}>
      {myPosition && (
        <MapView
          mapType={mapType}
          onPress={values => addMarker(values.nativeEvent.coordinate)}
          style={styles.map}
          initialRegion={myPosition}
        >
          {selectedLocation && (
            <Marker
              coordinate={selectedLocation.coordinate}
             
            >
              <View style={{ padding: 5, borderRadius: 5 }}>
                <LocationAdd size={35} variant="Bold" color="#37db7a" />
              </View>
              <Callout tooltip onPress={() => navigation.navigate(NOTESROUTES.NOTEADD,{adres:adress})}>

              <View
                style={{
                  minWidth: screenWidht * 0.5,
                  minHeight: screenHeight * 0.2,
                  backgroundColor: 'white',
                  borderRadius: 8,
                  padding: 10,
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                >
                  <View>
                    <Text style={{ fontSize: 18, fontWeight: '700' }}>
                      {selectedLocation.title}
                    </Text>
                  </View>
                  <View>
                    <AddCircle size={25} variant="Bold" color="black" />
                  </View>
                </View>
                <Text>{adress}</Text>
              </View>
            </Callout>
            </Marker>
          )}
          <Marker coordinate={myPosition} title="Konumum" description="Konumum">
            <View style={{ padding: 5, borderRadius: 5 }}>
              <SecurityUser size={35} variant="Bold" color="blue" />
            </View>
          </Marker>
          {markers.map((marker, index) => (
            <Marker
              key={index}
              title={marker?.title}
              description={marker?.description}
              coordinate={marker?.coordinate}
            >
              <View style={{ padding: 5, borderRadius: 5 }}>
                <Stickynote size={30} variant="Bold" color="red" />
              </View>

              <Callout tooltip>
                <View
                  style={{
                    minWidth: screenWidht * 0.5,
                    minHeight: screenHeight * 0.2,
                    backgroundColor: 'white',
                    borderRadius: 8,
                    padding: 10,
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}
                  >
                    <View>
                      <Text style={{ fontSize: 18, fontWeight: '700' }}>
                        {marker.title}
                      </Text>
                    </View>
                    <View>
                      <ArrowCircleRight2
                        size={25}
                        variant="Bold"
                        color="black"
                      />
                    </View>
                  </View>
                  <Text>{marker.description}</Text>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>
      )}
      <View
        style={{
          backgroundColor: 'white',
          position: 'absolute',
          right: 30,
          bottom: 35,
          padding: 5,
          borderRadius: 12,
        }}
      >
        <Text>{mapType}</Text>
      </View>
      
      {/*
<TouchableOpacity
  onPress={() => {
    navigation.dispatch(DrawerActions.toggleDrawer());
  }}
  activeOpacity={0.8}
  style={styles.button}
>
  <HambergerMenu size="32" color="black" />
</TouchableOpacity>
*/}

      <View style={styles.rightButtonContainer}>
        <TouchableOpacity
          onPress={() => changeMapType()}
          activeOpacity={0.8}
          style={styles.rightButton}
        >
          <I3Dcube size="28" color="black" variant="Bold" />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} style={styles.rightButton}>
          <Send2 size="28" color="black" variant="Bold" />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} style={styles.rightButton}>
          <ArrowForwardSquare size="28" color="black" variant="Bold" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Map;

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    flex: 1,
  },
  button: {
    width: 50,
    height: 50,
    backgroundColor: 'white',
    position: 'absolute',
    zIndex: 9999,
    justifyContent: 'center',
    alignItems: 'center',
    top: 50,
    left: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
  },
  rightButtonContainer: {
    backgroundColor: 'white',
    position: 'absolute',
    zIndex: 9999,

    top: 50,
    right: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
  },
  rightButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
    height: 50,
  },
});
