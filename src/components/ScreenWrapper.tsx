import { useIsFocused } from "@react-navigation/native";
import React from "react";
import {
  Dimensions,
  ImageStyle,
  Platform,
  RefreshControlProps,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import { Colors } from "../utils/Colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const FocusAwareStatusBar = (props: any) => {
  const isFocused = useIsFocused();
  return isFocused ? <StatusBar {...props} /> : null;
};

interface ScreenWrapperProps {
  children: React.ReactNode;
  statusBarColor?: string;
  translucent?: boolean;
  scrollEnabled?: boolean;
  backgroundImage?: any;
  backgroundColor?: string;
  headerUnScrollable?: () => React.ReactNode;
  footerUnScrollable?: () => React.ReactNode;
  barStyle?: "default" | "light-content" | "dark-content";
  refreshControl?: React.ReactElement<RefreshControlProps> | undefined;
  paddingBottom?: number;
  nestedScrollEnabled?: boolean;
  paddingHorizontal?: number;
  paddingLeft?: number;
  paddingRight?: number;
  contentContainerStyle?: any;
  backgroundType?: "split" | "full-yellow" | "full-white" | "plain";
  topColor?: string;
  bottomColor?: string;
  topHeightPercent?: number;
  whiteTopRadius?: number;
  contentPaddingTop?: number;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  translucent = false,
  scrollEnabled = false,
  backgroundImage,
  headerUnScrollable,
  footerUnScrollable,
  barStyle = "dark-content",
  refreshControl,
  paddingBottom,
  nestedScrollEnabled,
  paddingHorizontal = 16,
  paddingLeft,
  paddingRight,
  contentContainerStyle,
  backgroundType = "split",
  topColor = Colors.backgroundColor,
  bottomColor = Colors.white,
  topHeightPercent = 18,
  whiteTopRadius = 28,
  contentPaddingTop = 0,
}) => {
  const insets = useSafeAreaInsets();

  const horizontalPadding =
    paddingLeft || paddingRight
      ? { paddingLeft, paddingRight }
      : { paddingHorizontal };

  const topInset = insets.top;
  const bottomInset = paddingBottom ?? insets.bottom;

  const ContentWrapper = scrollEnabled ? KeyboardAwareScrollView : View;

  const resolvedTopColor =
    backgroundType === "full-yellow"
      ? topColor
      : backgroundType === "full-white"
      ? bottomColor
      : backgroundType === "plain"
      ? Colors.white
      : topColor;

  const resolvedBottomColor =
    backgroundType === "full-yellow"
      ? topColor
      : backgroundType === "full-white"
      ? bottomColor
      : backgroundType === "plain"
      ? Colors.white
      : bottomColor;

  const topBlockHeight = (height * topHeightPercent) / 100;

  const applyRadius =
    backgroundType === "split" && resolvedTopColor !== resolvedBottomColor;

  return (
    <View style={styles.root}>
      <FocusAwareStatusBar
        barStyle={barStyle}
        translucent={translucent}
        backgroundColor={resolvedTopColor}
      />

      {/* ── Background layer ── */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View
          style={{
            height: topBlockHeight + topInset,
            backgroundColor: resolvedTopColor,
          }}
        />
        <View style={{ flex: 1, backgroundColor: resolvedBottomColor }} />
      </View>

      {/* ── Content layer ── */}
      {/*
        KEY FIX: The outer wrapper is painted with topColor (yellow).
        The ContentWrapper below it is painted with bottomColor (white) and
        has rounded top corners. Because the outer wrapper is yellow, the
        curved corner cutouts reveal yellow — not a gray default background.
      */}
      <View
        style={[
          styles.container,
          { paddingTop: topInset, backgroundColor: resolvedTopColor },
        ]}
      >
        {headerUnScrollable?.()}

        {contentPaddingTop > 0 && <View style={{ height: contentPaddingTop }} />}

        <ContentWrapper
          {...(scrollEnabled
            ? {
                enableOnAndroid: true,
                nestedScrollEnabled,
                refreshControl,
                keyboardShouldPersistTaps: "handled",
                showsVerticalScrollIndicator: false,
                extraScrollHeight: 150,
                contentInsetAdjustmentBehavior:
                  Platform.OS === "ios" ? "automatic" : undefined,
                contentContainerStyle: {
                  paddingBottom: bottomInset,
                  ...contentContainerStyle,
                },
              }
            : {})}
          style={[
            styles.container,
            horizontalPadding,
            {
              backgroundColor: resolvedBottomColor,
              flex: 1,
              ...(applyRadius
                ? {
                    borderTopLeftRadius: whiteTopRadius,
                    borderTopRightRadius: whiteTopRadius,
                    overflow: "hidden",
                  }
                : {}),
            },
          ]}
        >
          {children}
        </ContentWrapper>

        {footerUnScrollable?.()}
      </View>
    </View>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  backIcon: {
    width: 41,
    height: 41,
    margin: 16,
    tintColor: Colors.white,
  } as ImageStyle,
});