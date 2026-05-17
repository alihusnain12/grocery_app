import React, { useRef, useState, useEffect } from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native'
import ScreenWrapper from '../../components/ScreenWrapper'
import CustomText from '../../components/CustomText'
import CustomButton from '../../components/CustomButton'
import { Colors } from '../../utils/Colors'
import fonts from '../../utils/fontConstants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../types/navigation'
import Ionicons from 'react-native-vector-icons/Ionicons'

const OTP_LENGTH = 4
const RESEND_COUNTDOWN = 30

export default function Otp() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>()
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''))
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const [countdown, setCountdown] = useState(RESEND_COUNTDOWN)
  const [canResend, setCanResend] = useState(false)
  const inputRefs = useRef<(TextInput | null)[]>([])

  const isComplete = otp.every(d => d !== '')

  /* ── Countdown timer ── */
  useEffect(() => {
    if (countdown === 0) { setCanResend(true); return }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  const handleResend = () => {
    if (!canResend) return
    setOtp(Array(OTP_LENGTH).fill(''))
    setCountdown(RESEND_COUNTDOWN)
    setCanResend(false)
    inputRefs.current[0]?.focus()
  }

  /* ── Input handlers ── */
  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, '').slice(-1)
    const updated = [...otp]
    updated[index] = digit
    setOtp(updated)
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerify = () => {
    const code = otp.join('')
    console.log('OTP submitted:', code)
    // navigate or call API
  }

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
            <Ionicons name="chevron-back" size={24} color={Colors.white} />
          </TouchableOpacity>
          <CustomText
            label="Verification"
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
          <Ionicons name="mail-unread" size={38} color={Colors.backgroundColor} />
        </View>

        {/* ── Heading ── */}
        <CustomText
          label="Enter OTP Code"
          fontSize={22}
          fontFamily={fonts.bold}
          color="#1A1A1A"
          marginBottom={10}
        />
        <CustomText
          label="We've sent a 4-digit verification code to your email address. Please enter it below to continue."
          fontSize={13}
          fontFamily={fonts.regular}
          color="#888"
          marginBottom={8}
        />

        {/* Email hint */}
        <View style={styles.emailRow}>
          <Ionicons name="mail-outline" size={15} color={Colors.backgroundColor} />
          <CustomText
            label="example@example.com"
            fontSize={13}
            fontFamily={fonts.semiBold}
            color={Colors.backgroundColor}
            marginBottom={0}
          />
        </View>

        {/* ── OTP boxes ── */}
        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => { inputRefs.current[index] = ref }}
              style={[
                styles.otpBox,
                focusedIndex === index && styles.otpBoxFocused,
                digit !== '' && styles.otpBoxFilled,
              ]}
              value={digit}
              onChangeText={text => handleChange(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() => setFocusedIndex(null)}
              keyboardType="number-pad"
              maxLength={1}
              selectionColor={Colors.backgroundColor}
              cursorColor={Colors.backgroundColor}
              textAlign="center"
            />
          ))}
        </View>

        {/* ── Resend ── */}
        <View style={styles.resendRow}>
          <CustomText
            label="Didn't receive the code? "
            fontSize={13}
            fontFamily={fonts.regular}
            color="#888"
            marginBottom={0}
          />
          {canResend ? (
            <TouchableOpacity onPress={handleResend}>
              <CustomText
                label="Resend"
                fontSize={13}
                fontFamily={fonts.bold}
                color={Colors.backgroundColor}
                marginBottom={0}
              />
            </TouchableOpacity>
          ) : (
            <CustomText
              label={`Resend in ${countdown}s`}
              fontSize={13}
              fontFamily={fonts.semiBold}
              color="#BDBDBD"
              marginBottom={0}
            />
          )}
        </View>

        <View style={{ height: 32 }} />

        {/* ── Verify button ── */}
        <CustomButton
          title="Verify & Continue"
          onPress={handleVerify}
          disabled={!isComplete}
        />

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

  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 36,
  },

  /* ── OTP boxes ── */
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 28,
  },
  otpBox: {
    flex: 1,
    height: 62,
    borderRadius: 12,
    backgroundColor: '#FBF5E0',
    fontSize: 24,
    fontFamily: fonts.bold,
    color: '#1A1A1A',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  otpBoxFocused: {
    borderColor: Colors.backgroundColor,
    backgroundColor: '#FFF8EC',
  },
  otpBoxFilled: {
    borderColor: Colors.backgroundColor,
    backgroundColor: '#FFF8EC',
  },

  /* ── Resend ── */
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── Info note ── */
  noteBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#FBF5E0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 24,
  },
})