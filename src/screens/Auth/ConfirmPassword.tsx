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

export default function confirmPassword() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const passwordsMatch =
    confirmPassword.length > 0 && newPassword === confirmPassword

  const passwordStrength = (pass: string): { label: string; color: string; bars: number } => {
    if (pass.length === 0) return { label: '', color: 'transparent', bars: 0 }
    if (pass.length < 6)   return { label: 'Weak',   color: '#E53935', bars: 1 }
    if (pass.length < 10)  return { label: 'Fair',   color: '#FB8C00', bars: 2 }
    if (/[A-Z]/.test(pass) && /[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass))
                           return { label: 'Strong',  color: '#43A047', bars: 3 }
    return                        { label: 'Good',   color: '#7CB342', bars: 2 }
  }

  const strength = passwordStrength(newPassword)

  const handleSubmit = () => {
    if (!passwordsMatch) return
    // call your API here
    navigation.goBack()
  }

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
            label="Reset Password"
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
          <Ionicons name="key" size={38} color={Colors.backgroundColor} />
        </View>

        {/* ── Heading ── */}
        <CustomText
          label="Create new password"
          fontSize={22}
          fontFamily={fonts.bold}
          color="#1A1A1A"
          marginBottom={10}
        />

        <CustomText
          label="Your new password must be different from your previous password and at least 8 characters long."
          fontSize={13}
          fontFamily={fonts.regular}
          color="#888"
          marginBottom={32}
        />

        {/* ── New password ── */}
        <CustomInput
          label="New Password"
          labelFontFamily={fonts.semiBold}
          labelFontSize={14}
          labelColor="#1A1A1A"
          labelMarginBottom={8}
          placeholder="Enter new password"
          placeholderTextColor="#BFAF8E"
          secureTextEntry
          showPasswordToggle
          value={newPassword}
          onChangeText={setNewPassword}
          backgroundColor="#FBF5E0"
          borderWidth={0}
          borderRadius={10}
          paddingHorizontal={16}
          height={52}
          fontSize={14}
          color="#333"
          selectionColor={Colors.backgroundColor}
          cursorColor={Colors.backgroundColor}
          marginBottom={8}
        />

        {/* ── Password strength indicator ── */}
        {newPassword.length > 0 && (
          <View style={styles.strengthWrapper}>
            <View style={styles.barsRow}>
              {[1, 2, 3].map(i => (
                <View
                  key={i}
                  style={[
                    styles.bar,
                    { backgroundColor: i <= strength.bars ? strength.color : '#E0E0E0' },
                  ]}
                />
              ))}
            </View>
            <CustomText
              label={strength.label}
              fontSize={12}
              fontFamily={fonts.semiBold}
              color={strength.color}
              marginBottom={0}
            />
          </View>
        )}

        {/* ── Requirements checklist ── */}
        <View style={styles.requirementsBox}>
          <Requirement met={newPassword.length >= 8}  text="At least 8 characters" />
          <Requirement met={/[A-Z]/.test(newPassword)} text="One uppercase letter" />
          <Requirement met={/[0-9]/.test(newPassword)} text="One number" />
          <Requirement met={/[^A-Za-z0-9]/.test(newPassword)} text="One special character" />
        </View>

        {/* ── Confirm password ── */}
        <CustomInput
          label="Confirm Password"
          labelFontFamily={fonts.semiBold}
          labelFontSize={14}
          labelColor="#1A1A1A"
          labelMarginBottom={8}
          placeholder="Re-enter your password"
          placeholderTextColor="#BFAF8E"
          secureTextEntry
          showPasswordToggle
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          backgroundColor="#FBF5E0"
          borderWidth={confirmPassword.length > 0 ? 1.5 : 0}
          borderColor={passwordsMatch ? '#43A047' : confirmPassword.length > 0 ? '#E53935' : 'transparent'}
          borderRadius={10}
          paddingHorizontal={16}
          height={52}
          fontSize={14}
          color="#333"
          selectionColor={Colors.backgroundColor}
          cursorColor={Colors.backgroundColor}
          marginBottom={8}
          error={
            confirmPassword.length > 0 && !passwordsMatch
              ? 'Passwords do not match'
              : undefined
          }
        />

        {/* Match success message */}
        {passwordsMatch && (
          <View style={styles.matchRow}>
            <Ionicons name="checkmark-circle" size={16} color="#43A047" />
            <CustomText
              label="Passwords match!"
              fontSize={12}
              fontFamily={fonts.semiBold}
              color="#43A047"
              marginBottom={0}
            />
          </View>
        )}

        <View style={{ height: 28 }} />

        {/* ── Submit button ── */}
        <CustomButton
          title="Reset Password"
          onPress={handleSubmit}
        />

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

/* ── Small reusable requirement row ── */
function Requirement({ met, text }: { met: boolean; text: string }) {
  return (
    <View style={styles.reqRow}>
      <Ionicons
        name={met ? 'checkmark-circle' : 'ellipse-outline'}
        size={16}
        color={met ? '#43A047' : '#BDBDBD'}
      />
      <CustomText
        label={text}
        fontSize={12}
        fontFamily={fonts.regular}
        color={met ? '#43A047' : '#999'}
        marginBottom={0}
      />
    </View>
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

  /* Strength bar */
  strengthWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  barsRow: {
    flexDirection: 'row',
    gap: 6,
    flex: 1,
  },
  bar: {
    flex: 1,
    height: 5,
    borderRadius: 4,
  },

  /* Requirements */
  requirementsBox: {
    backgroundColor: '#F9F9F9',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 8,
    marginBottom: 20,
  },
  reqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  /* Match row */
  matchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },

  /* Back to login */
  backToLogin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 20,
  },
})