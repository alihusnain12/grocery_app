import React, { useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  TouchableOpacity,
} from "react-native";

import CustomText from "./CustomText";

import { Colors } from "../utils/Colors";
import fonts from "../utils/fontConstants";

interface CustomButtonTypes {
  onPress?: () => void;
  title: string;
  disabled?: boolean;
  loading?: boolean;
  customStyle?: any;
  customText?: any;
  marginBottom?: number;
  marginTop?: number;
  backgroundColor?: string;
  color?: string;
  width?: string | number;
  height?: number;
  borderRadius?: number;
  justifyContent?:
    | "center"
    | "flex-start"
    | "flex-end"
    | "space-between"
    | "space-around"
    | "space-evenly";
  alignItems?: "center" | "flex-start" | "flex-end" | "stretch" | "baseline";
  flexDirection?: "row" | "column" | "row-reverse" | "column-reverse";
  alignSelf?: "auto" | "center" | "flex-start" | "flex-end" | "stretch";
  fontSize?: number;
  indicatorColor?: string;
  marginRight?: number;
  borderWidth?: number;
  borderColor?: string;
  fontFamily?: string;
  loadingSize?: "small" | "large";
  mainStyle?: any;
  icon?: any;
  icnWidth?: number;
  icnHeight?: number;
  marginHorizontal?: number;
  textAlign?: "auto" | "left" | "right" | "center" | "justify";
  // Additional variants
  variant?: "filled" | "outlined" | "ghost";
  leftIcon?: any;
  rightIcon?: any;
  icnLeftWidth?: number;
  icnLeftHeight?: number;
  icnRightWidth?: number;
  icnRightHeight?: number;
  paddingHorizontal?: number;
  opacity?: number;
}

const CustomButton = ({
  onPress,
  title,
  disabled,
  loading,
  customStyle,
  customText,
  marginBottom,
  marginTop,
  backgroundColor,
  color,
  width = "70%",
  height = 52,
  borderRadius = 30,
  justifyContent = "center",
  alignItems = "center",
  flexDirection = "row",
  alignSelf = "center",
  fontSize,
  indicatorColor,
  marginRight,
  borderWidth,
  borderColor,
  fontFamily,
  loadingSize,
  mainStyle,
  icon,
  icnWidth,
  icnHeight,
  marginHorizontal,
  textAlign,
  variant = "filled",
  leftIcon,
  rightIcon,
  icnLeftWidth,
  icnLeftHeight,
  icnRightWidth,
  icnRightHeight,
  paddingHorizontal,
  opacity,
}: CustomButtonTypes) => {
  const [animation] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(animation, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(animation, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  // Resolve background color based on variant and disabled state
  const resolvedBackgroundColor = () => {
    if (disabled) return Colors.textColor;
    if (variant === "outlined" || variant === "ghost") return "transparent";
    return backgroundColor || Colors.orangecolor;
  };

  // Resolve border based on variant
  const resolvedBorderWidth = () => {
    if (variant === "outlined") return borderWidth ?? 1.5;
    return borderWidth ?? 0;
  };

  const resolvedBorderColor = () => {
    if (disabled) return Colors.textColor;
    if (variant === "outlined") return borderColor || backgroundColor || Colors.lightOrange;
    return borderColor;
  };

  // Resolve text color based on variant
  const resolvedTextColor = () => {
    if (color) return color;
    if (variant === "outlined") return backgroundColor || Colors.lightOrange;
    if (variant === "ghost") return backgroundColor || Colors.lightOrange;
    return Colors.white;
  };

  return (
    <Animated.View
      style={[
        mainStyle,
        {
          transform: [{ scale: animation }],
          width,
          alignSelf,
          opacity: disabled ? 0.6 : opacity ?? 1,
        },
      ]}
    >
      <TouchableOpacity
        disabled={loading || disabled}
        activeOpacity={0.7}
        style={[
          {
            backgroundColor: resolvedBackgroundColor(),
            marginTop,
            marginBottom,
            width: "100%",
            height,
            borderRadius,
            flexDirection,
            alignItems,
            justifyContent,
            marginRight,
            marginHorizontal,
            paddingHorizontal: paddingHorizontal ?? 16,
            borderWidth: resolvedBorderWidth(),
            borderColor: resolvedBorderColor(),
          },
          customStyle,
        ]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        {/* Loading Indicator */}
        {loading && (
          <ActivityIndicator
            size={loadingSize || "small"}
            color={indicatorColor || Colors.white}
          />
        )}

        {/* Left Icon */}
        {!loading && leftIcon && (
          <Image
            source={leftIcon}
            style={{
              width: icnLeftWidth || 20,
              height: icnLeftHeight || 20,
              resizeMode: "contain",
              marginRight: 8,
            }}
          />
        )}

        {/* Center / Legacy Icon */}
        {!loading && icon && (
          <Image
            source={icon}
            style={{
              width: icnWidth || 20,
              height: icnHeight || 20,
              resizeMode: "contain",
              marginRight: 5,
            }}
          />
        )}

        {/* Title */}
        {!loading && (
          <CustomText
            textStyle={[{ textAlign }, customText]}
            label={title}
            color={resolvedTextColor()}
            fontFamily={fontFamily || fonts.medium}
            fontSize={fontSize || 15}
            textTransform={"capitalize"}
            lineHeight={22}
            marginTop={-2}
          />
        )}

        {/* Right Icon */}
        {!loading && rightIcon && (
          <Image
            source={rightIcon}
            style={{
              width: icnRightWidth || 20,
              height: icnRightHeight || 20,
              resizeMode: "contain",
              marginLeft: 8,
            }}
          />
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

export default CustomButton;