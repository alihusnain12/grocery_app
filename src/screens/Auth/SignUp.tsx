import React, { useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import ScreenWrapper from '../../components/ScreenWrapper'
import CustomInput from '../../components/CustomInput'
import CustomText from '../../components/CustomText'
import { Colors } from '../../utils/Colors'
import fonts from '../../utils/fontConstants'
import CustomButton from '../../components/CustomButton'
import { NavigationAction, NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../types/navigation'

export default function SignUp() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <ScreenWrapper
      backgroundType="split"
      topHeightPercent={20}
      whiteTopRadius={28}
      contentPaddingTop={100}
      barStyle="light-content"
      scrollEnabled
      headerUnScrollable={() => (
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <CustomText
              label="‹"
              color={Colors.orangecolor}
              fontSize={30}
              fontFamily={fonts.bold}
            />
          </TouchableOpacity>

          <CustomText
            label="New Account"
            color={Colors.white}
            fontSize={22}
            fontFamily={fonts.bold}
          />

          {/* Right spacer to keep title centred */}
          <View style={styles.backBtn} />
        </View>
      )}
    >
      <View style={styles.body}>
        <CustomInput label='Full name'
                  backgroundColor="#FBF5E0"
                  placeholder='Enter your name'
        />

        {/* Email / Mobile input */}
        <CustomInput
          label="Email"
          labelFontFamily={fonts.semiBold}
          labelFontSize={14}
          labelColor="#1A1A1A"
          labelMarginBottom={8}
          placeholder="example@example.com"
          placeholderTextColor="#BFAF8E"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          backgroundColor="#FBF5E0"
          borderWidth={0}
          borderRadius={10}
          paddingHorizontal={16}
          paddingBottom={0}
          height={50}
          fontSize={14}
          color="#333"
          selectionColor={Colors.backgroundColor}
          cursorColor={Colors.backgroundColor}
          marginBottom={16}
        />
        <CustomInput label='Mobile Number'
                  backgroundColor="#FBF5E0"
                  placeholder='Enter your number'
        />
        {/* Password input */}
        <CustomInput
          label="Password"
          labelFontFamily={fonts.semiBold}
          labelFontSize={14}
          labelColor="#1A1A1A"
          labelMarginBottom={8}
          placeholder="••••••••••••"
          placeholderTextColor="#BFAF8E"
          secureTextEntry
          showPasswordToggle
          value={password}
          onChangeText={setPassword}
          backgroundColor="#FBF5E0"
          borderWidth={0}
          borderRadius={10}
          paddingHorizontal={16}
          paddingBottom={0}
          height={50}
          fontSize={14}
          color="#333"
          selectionColor={Colors.backgroundColor}
          cursorColor={Colors.backgroundColor}
          marginBottom={4}
        />

        {/* signup button */}
        <View style={{marginTop:20}}>
        <CustomButton title="Sign up" onPress={() => navigation.navigate("Otp")} />
          </View>
          <CustomText
          label='or sign up with'
          marginTop={20}
          textAlign='center'
          />
          <View style={styles.icons}>
            <Image source={require("../../assets/images/Google.png")} style={styles.image}/>
            <Image source={require("../../assets/images/Fingerprint.png")} style={styles.image}/>
          </View>
          <TouchableOpacity style={styles.footer} onPress={()=>navigation.navigate("Login")}> 
            <Text style={{color:Colors.textColor,fontSize:14,fontFamily:fonts.medium}}>Already have an account?</Text>
            <Text style={{fontSize:14,
              fontFamily:fonts.semiBold,
              color:Colors.orangecolor
            }}> Log in</Text>
          </TouchableOpacity>
      </View>
    </ScreenWrapper>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backBtn: {
    width: 36,
    alignItems: 'center',
  },
  body: {
    paddingTop: 28,
    paddingBottom: 32,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 32,
    marginTop: 4,
  },
  loginBtn: {
    backgroundColor: '#D94F00',
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  icons:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    gap:20,
    marginTop:20
  },
  image:{
    width:40,
    height:40
  },
  footer:{
    flexDirection:"row",
    alignSelf:"center",
    marginTop:30
  }
})