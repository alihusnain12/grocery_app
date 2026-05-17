import { Image, StyleSheet, View } from 'react-native'
import React, { useEffect } from 'react'
import { Colors } from '../../utils/Colors'
import { useNavigation, NavigationProp } from '@react-navigation/native'
// Import the parameter list from your new types file
import { RootStackParamList } from "../../types/navigation"

export default function SplashScreen() {
  // Pass the imported type parameter to the hook
  const navigation = useNavigation<NavigationProp<RootStackParamList>>()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("Auth")
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation])

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/images/splashIcon.png")} style={styles.image}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.backgroundColor
  },
  image:{
    width: "100%",
    resizeMode: "center"
  }
})