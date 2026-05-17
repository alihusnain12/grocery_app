import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Index from './src/navigation/Index'
import { NavigationContainer } from '@react-navigation/native'

export default function App() {
  return (
    <NavigationContainer>
      <Index />
    </NavigationContainer>
  )
}

const styles = StyleSheet.create({})