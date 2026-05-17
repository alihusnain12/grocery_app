import React from 'react'
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import ScreenWrapper from '../../components/ScreenWrapper'
import CustomText from '../../components/CustomText'
import { Colors } from '../../utils/Colors'
import fonts from '../../utils/fontConstants'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../types/navigation'
import Ionicons from 'react-native-vector-icons/Ionicons'

export default function Biometric() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>()

  return (
    <ScreenWrapper
      backgroundType="split"
      topHeightPercent={18}
      whiteTopRadius={28}
      barStyle="light-content"
      contentPaddingTop={100}
      paddingHorizontal={0}
      
      
    
      headerUnScrollable={() => (
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={Colors.white} />
          </TouchableOpacity>
          <CustomText
            label="Set Your Fingerprint"
            textAlign='center'
            color={Colors.white}
            fontSize={20}
            fontFamily={fonts.bold}
          />
        </View>
      )}
    >
      <View style={styles.body}>

        {/* ── Subtitle ── */}
        <CustomText
          label="Set up fingerprint authentication for quick and secure access to your account."
          fontSize={13}
          fontFamily={fonts.regular}
          color="#888"
          marginBottom={0}
        />

        {/* ── Fingerprint illustration using Mark images stacked ── */}
        <View style={styles.illustrationContainer}>
          {/* Mark2 behind as the larger/background layer */}
          <Image
            source={require('../../assets/images/Mark2.png')}
            style={styles.markBack}
            resizeMode="contain"
          />
          {/* Mark on top as the foreground layer */}
          <Image
            source={require('../../assets/images/Mark.png')}
            style={styles.markFront}
            resizeMode="contain"
          />
        </View>

        {/* ── Buttons ── */}
        <View style={styles.btnRow}>
          <TouchableOpacity
            style={styles.skipBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <CustomText
              label="Skip"
              fontSize={15}
              fontFamily={fonts.semiBold}
              color={Colors.backgroundColor}
              marginBottom={0}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.continueBtn}
            onPress={() => {}}
            activeOpacity={0.85}
          >
            <CustomText
              label="Continue"
              fontSize={15}
              fontFamily={fonts.bold}
              color={Colors.white}
              marginBottom={0}
            />
          </TouchableOpacity>
        </View>

      </View>
    </ScreenWrapper>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  backBtn: {
    width: 28,
    alignItems: 'center',
  },

  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },

  /* ── Stacked illustration ── */
  illustrationContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markBack: {
    width: 280,
    height: 280,
    position: 'absolute',
    opacity: 0.6,           // softer background layer
  },
  markFront: {
    width: 220,
    height: 220,
  },

  /* ── Buttons ── */
  btnRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 8,
  },
  skipBtn: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FBF5E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueBtn: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#D94F00',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── Tab bar ── */
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#D94F00',
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})