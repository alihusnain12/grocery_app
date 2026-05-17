import React, { useState } from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import ScreenWrapper from '../../components/ScreenWrapper'
import CustomInput from '../../components/CustomInput'
import CustomText from '../../components/CustomText'
import { Colors } from '../../utils/Colors'
import fonts from '../../utils/fontConstants'
import CustomButton from '../../components/CustomButton'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../types/navigation'
import Ionicons from 'react-native-vector-icons/Ionicons'

export default function ForgetPassword() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>()
  const [email, setEmail] = useState('')

  return (
    <ScreenWrapper
      backgroundType="split"
      topHeightPercent={20}
      whiteTopRadius={28}
      barStyle="light-content"
      contentPaddingTop={100}
      scrollEnabled
      headerUnScrollable={() => (
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={Colors.white} />
          </TouchableOpacity>

          <CustomText
            label="Forget Password"
            color={Colors.white}
            fontSize={18}
            fontFamily={fonts.bold}
          />

          <View style={styles.backBtn} />
        </View>
      )}
    >
      <View style={styles.body}>

        {/* ── Icon badge ── */}
        <View style={styles.iconBadge}>
          <Ionicons name="lock-closed" size={38} color={Colors.backgroundColor} />
        </View>

        {/* ── Heading ── */}
        <CustomText
          label="Forgot your password?"
          fontSize={22}
          fontFamily={fonts.bold}
          color="#1A1A1A"
          marginBottom={10}
        />

        {/* ── Subtitle ── */}
        <CustomText
          label="No worries! Enter the email address linked to your account and we'll send you a link to reset your password."
          fontSize={13}
          fontFamily={fonts.regular}
          color="#888"
          marginBottom={32}
        />

        {/* ── Email input ── */}
        <CustomInput
          label="Email Address"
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
          height={52}
          fontSize={14}
          color="#333"
          selectionColor={Colors.backgroundColor}
          cursorColor={Colors.backgroundColor}
          marginBottom={28}
        />

        {/* ── Submit button ── */}
        <CustomButton title="Send Reset Link" onPress={() => navigation.navigate("ConfirmPassword")} />

        {/* ── Divider ── */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <CustomText
            label="or"
            fontSize={12}
            fontFamily={fonts.regular}
            color="#BBB"
            marginBottom={0}
          />
          <View style={styles.dividerLine} />
        </View>

        {/* ── Back to login ── */}
        <TouchableOpacity style={styles.backToLogin} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back-outline" size={16} color={Colors.backgroundColor} />
          <CustomText
            label="Back to Log In"
            fontSize={14}
            fontFamily={fonts.semiBold}
            color={Colors.backgroundColor}
            marginBottom={0}
          />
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
    paddingTop: 36,
    paddingBottom: 40,
  },

  /* Lock icon badge */
  iconBadge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FBF5E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    alignSelf: 'flex-start',
  },

  /* Divider */
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 24,
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EBEBEB',
  },

  /* Back to login link */
  backToLogin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 24,
  },

  /* Info note */
  noteBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#FBF5E0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
})