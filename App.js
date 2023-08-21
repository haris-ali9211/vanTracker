import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";



export default function App() {

  const tokyoRegion = {
    latitude: 35.6762,
    longitude: 139.6503,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  const [region, setRegion] = useState({
    latitude: 51.5079145,
    longitude: -0.0899163,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  return (

    // <View style={styles.container}>
    //   <MapView
    //     style={styles.map}
    //     initialRegion={tokyoRegion} //your region data goes here.
    //     onRegionChangeComplete={(region) => setRegion(region)}
    //     // customMapStyle={mapStyle}
    //   >
    //     {/*Make sure the Marker component is a child of MapView. Otherwise it won't render*/}
    //     <Marker coordinate={tokyoRegion} />
    //     <Marker coordinate={region}
    //     />
    //   </MapView>
    //   <Text style={styles.text}>Current latitude: {region.latitude}</Text>
    //   <Text style={styles.text}>Current longitude: {region.longitude}</Text>
    // </View>
    <View><Text>haris ali</Text></View>
  );
}
//create our styling code:
const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    flex: 2, //the container will fill the whole screen.
    justifyContent: "flex-end",
    alignItems: "center",
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
