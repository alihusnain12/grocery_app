import Ionicons from "react-native-vector-icons/Ionicons";
import React, { useState } from "react";
import { Image, TextInput, TouchableOpacity, View } from "react-native";

import { Colors } from "../utils/Colors";
import fonts from "../utils/fontConstants";
import CustomText from "./CustomText";

interface CustomInputTypes {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  placeholderTextColor?: string;
  secureTextEntry?: boolean;
  keyboardType?:
    | "default"
    | "email-address"
    | "numeric"
    | "phone-pad"
    | "number-pad"
    | "decimal-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  autoCorrect?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  editable?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  onSubmitEditing?: () => void;
  returnKeyType?: "done" | "go" | "next" | "search" | "send";
  customStyle?: any;
  containerStyle?: any;
  inputContainerStyle?: any;
  marginBottom?: number;
  marginTop?: number;
  marginHorizontal?: number;
  marginVertical?: number;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  height?: number;
  width?: string | number;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  textAlign?: "auto" | "left" | "right" | "center" | "justify";
  textAlignVertical?: "auto" | "top" | "bottom" | "center";
  paddingHorizontal?: number;
  paddingVertical?: number;
  paddingLeft?: number;
  paddingRight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  label?: string;
  labelColor?: string;
  labelFontSize?: number;
  labelFontFamily?: string;
  labelMarginBottom?: number;
  error?: string;
  errorColor?: string;
  errorFontSize?: number;
  leftIcon?: any;
  rightIcon?: any;
  iconWidth?: number;
  iconHeight?: number;
  leftIconPress?: () => void;
  rightIconPress?: () => void;
  showPasswordToggle?: boolean;
  defaultValue?: string;
  selectionColor?: string;
  cursorColor?: string;
  // Eye icon customisation
  eyeIconColor?: string;
  eyeIconSize?: number;
}

const CustomInput = ({
  value,
  onChangeText,
  placeholder,
  placeholderTextColor = "#9E9E9E",
  secureTextEntry,
  keyboardType = "default",
  autoCapitalize = "none",
  autoCorrect = false,
  multiline = false,
  numberOfLines = 1,
  maxLength,
  editable = true,
  onFocus,
  onBlur,
  onSubmitEditing,
  returnKeyType = "done",
  customStyle,
  containerStyle,
  inputContainerStyle,
  marginBottom = 16,
  marginTop,
  marginHorizontal,
  marginVertical,
  backgroundColor = "#F5F5F5",
  borderColor = "transparent",
  borderWidth = 1,
  borderRadius = 10,
  height = 50,
  width = "100%",
  fontSize = 14,
  fontFamily = fonts.regular,
  color = "#333333",
  textAlign = "left",
  textAlignVertical = "center",
  paddingHorizontal = 16,
  paddingVertical,
  paddingLeft,
  paddingRight,
  paddingTop,
  paddingBottom,
  label,
  labelColor = "#1A1A1A",
  labelFontSize = 14,
  labelFontFamily = fonts.semiBold,
  labelMarginBottom = 8,
  error,
  errorColor = "#FF0000",
  errorFontSize = 12,
  leftIcon,
  rightIcon,
  iconWidth = 20,
  iconHeight = 20,
  leftIconPress,
  rightIconPress,
  showPasswordToggle,
  defaultValue,
  selectionColor = Colors.backgroundColor,
  cursorColor = Colors.backgroundColor,
  eyeIconColor = "#C8963E",
  eyeIconSize = 20,
}: CustomInputTypes) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry || false);

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  const hasError = !!error;

  const activeBorderColor = hasError
    ? errorColor
    : isFocused
    ? Colors.backgroundColor   // brand yellow when focused
    : borderColor;

  return (
    <View
      style={[
        {
          width,
          marginBottom,
          marginTop,
          marginHorizontal,
          marginVertical,
        },
        containerStyle,
      ]}
    >
      {/* Label */}
      {label && (
        <CustomText
          label={label}
          color={labelColor}
          fontSize={labelFontSize}
          fontFamily={labelFontFamily}
          marginBottom={labelMarginBottom}
        />
      )}

      {/* Input box */}
      <View
        style={[
          {
            flexDirection: "row",
            alignItems: "center",
            backgroundColor,
            borderColor: activeBorderColor,
            borderWidth,
            borderRadius,
            height: multiline ? undefined : height,
            paddingHorizontal,
            paddingVertical,
            paddingLeft,
            paddingRight,
            paddingTop,
            paddingBottom,
            width: "100%",
          },
          inputContainerStyle,
        ]}
      >
        {/* Left icon */}
        {leftIcon && (
          <TouchableOpacity
            onPress={leftIconPress}
            disabled={!leftIconPress}
            style={{ paddingRight: 10 }}
            activeOpacity={leftIconPress ? 0.6 : 1}
          >
            <Image
              source={leftIcon}
              style={{
                width: iconWidth,
                height: iconHeight,
                resizeMode: "contain",
                tintColor: isFocused ? Colors.backgroundColor : Colors.textColor,
              }}
            />
          </TouchableOpacity>
        )}

        {/* Text input */}
        <TextInput
          value={value}
          defaultValue={defaultValue}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          secureTextEntry={showPasswordToggle ? isSecure : secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          multiline={multiline}
          numberOfLines={numberOfLines}
          maxLength={maxLength}
          editable={editable}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onSubmitEditing={onSubmitEditing}
          returnKeyType={returnKeyType}
          selectionColor={selectionColor}
          cursorColor={cursorColor}
          style={[
            {
              flex: 1,
              fontSize,
              fontFamily,
              color,
              textAlign,
              textAlignVertical,
              paddingHorizontal: 0,
              paddingVertical: 0,
              height: "100%",
            },
            customStyle,
          ]}
        />

        {/* Password toggle eye icon (Ionicons) */}
        {showPasswordToggle && (
          <TouchableOpacity
            onPress={() => setIsSecure(v => !v)}
            style={{ paddingLeft: 10 }}
            activeOpacity={0.6}
          >
            <Ionicons
              name={isSecure ? "eye-off-outline" : "eye-outline"}
              size={eyeIconSize}
              color={eyeIconColor}
            />
          </TouchableOpacity>
        )}

        {/* Right icon (custom image, only when no password toggle) */}
        {rightIcon && !showPasswordToggle && (
          <TouchableOpacity
            onPress={rightIconPress}
            disabled={!rightIconPress}
            style={{ paddingLeft: 10 }}
            activeOpacity={rightIconPress ? 0.6 : 1}
          >
            <Image
              source={rightIcon}
              style={{
                width: iconWidth,
                height: iconHeight,
                resizeMode: "contain",
                tintColor: isFocused ? Colors.backgroundColor : Colors.textColor,
              }}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Error message */}
      {error && (
        <CustomText
          label={error}
          color={errorColor}
          fontSize={errorFontSize}
          fontFamily={fonts.regular}
          marginTop={4}
        />
      )}
    </View>
  );
};

export default CustomInput;