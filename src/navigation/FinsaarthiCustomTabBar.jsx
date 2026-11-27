import React, {
  useMemo,
  useCallback,
  useRef,
} from "react";

import {
  Image,
  Pressable,
  Text,
  View,
} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import {useSafeAreaInsets} from "react-native-safe-area-context";

import {theme} from "../theme";
import FloatingLoanApplicationCarousel from "./FloatingLoanApplicationCarousel.jsx";

import {useBottomTabHeight} from "./BottomTabHeightContext.jsx";

// =====================================================
// PNG TAB ICONS
// =====================================================

const ICON_BY_ROUTE = {
  Home: require("../navigation/assets/hometab.png"),
  History: require("../navigation/assets/historytab.png"),
  Cases: require("../navigation/assets/historcasestab.png"),
  Profile: require("../navigation/assets/profiletab.png"),
};

// =====================================================
// GET TAB ICON
// =====================================================

const getIconSource = (routeName, isRecovery = false) => {
  // Recovery History tab uses Cases icon
  if (isRecovery && routeName === "History") {
    return ICON_BY_ROUTE.Cases;
  }

  if (ICON_BY_ROUTE[routeName]) {
    return ICON_BY_ROUTE[routeName];
  }

  const normalized = String(routeName || "").toLowerCase();

  if (normalized.includes("home")) {
    return ICON_BY_ROUTE.Home;
  }

  if (normalized.includes("history")) {
    return isRecovery
      ? ICON_BY_ROUTE.Cases
      : ICON_BY_ROUTE.History;
  }

  if (normalized.includes("profile")) {
    return ICON_BY_ROUTE.Profile;
  }

  return ICON_BY_ROUTE.Home;
};

// =====================================================
// CUSTOM TAB BAR
// =====================================================

export default function FinsaarthiCustomTabBar({
  state,
  navigation,
  loanApplications = [],
  onLoanApplicationPress,
  isHomeScreen = false,
  isVisitor = false,
  isRecovery = false,
}) {
  const insets = useSafeAreaInsets();

  const routes = state?.routes ?? [];

  const {setHeight} = useBottomTabHeight();

  const lastHeightRef = useRef(0);

  // ===================================================
  // TAB WIDTH
  // ===================================================

  const tabWidth = useMemo(() => {
    const count = Math.max(routes.length, 1);
    return `${100 / count}%`;
  }, [routes.length]);

  // ===================================================
  // TAB BAR HEIGHT
  // ===================================================

  const handleTabBarLayout = useCallback(
    event => {
      const measuredHeight = Math.ceil(
        event.nativeEvent.layout.height,
      );

      if (
        measuredHeight > 0 &&
        measuredHeight !== lastHeightRef.current
      ) {
        lastHeightRef.current = measuredHeight;
        setHeight(measuredHeight);
      }
    },
    [setHeight],
  );

  // ===================================================
  // TAB PRESS
  // ===================================================

  const handleTabPress = route => {
    const index = routes.findIndex(
      item => item.key === route.key,
    );

    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!event.defaultPrevented && state.index !== index) {
      navigation.navigate(route.name);
    }
  };

  // ===================================================
  // UI
  // ===================================================

  return (
    <View
      pointerEvents="box-none"
      onLayout={handleTabBarLayout}
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
      }}
    >
      {/* =========================================
          FLOATING CAROUSEL
          CUSTOMER HOME ONLY
      ========================================= */}

      {isHomeScreen && !isVisitor && !isRecovery && (
        <FloatingLoanApplicationCarousel
          items={loanApplications}
          onContinue={onLoanApplicationPress}
        />
      )}

      {/* =========================================
          WHITE BOTTOM AREA
      ========================================= */}

      <View
        style={{
          width: "100%",
          backgroundColor: theme.colors.white,
          paddingTop: 10,
          paddingHorizontal: 16,
          paddingBottom: Math.max(insets.bottom, 8),
          alignItems: "center",
        }}
      >
        {/* =========================================
            FLOATING TAB - BOTH 75%
        ========================================= */}

        <LinearGradient
          colors={[
            "#101010cf",
            "#171717c9",
            "#1f1f1fcd",
            "#242424c5",
          ]}
          locations={[0, 0.35, 0.70, 1]}
          start={{x: 0.5, y: 0}}
          end={{x: 0.5, y: 1}}
          style={{
            width: "75%",
            alignSelf: "center",
            height: 80,
            borderRadius: 24,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 6,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* =====================================
              NOISE TEXTURE
          ===================================== */}

          <Image
            source={require("./assets/bottom-tab-noise.png")}
            resizeMode="cover"
            pointerEvents="none"
            style={{
              zIndex: -1,
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: "160%",
              height: "100%",
              borderRadius: 24,
            }}
          />

          {/* =====================================
              SECOND FIGMA GRADIENT
          ===================================== */}

          <LinearGradient
            pointerEvents="none"
            colors={[
              "rgba(208,208,208,0.20)",
              "rgba(208,208,208,0.10)",
              "rgba(255,255,255,0)",
            ]}
            locations={[0, 0.45, 1]}
            start={{x: 1, y: 1}}
            end={{x: 0, y: 0}}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              bottom: 0,
              borderRadius: 24,
            }}
          />

          {/* =====================================
              SUBTLE TOP INSET HIGHLIGHT
          ===================================== */}

          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 1,
              backgroundColor: "rgba(255,255,255,0.60)",
            }}
          />

          {/* =====================================
              SECOND INSET HIGHLIGHT
          ===================================== */}

          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              top: 1,
              left: 0,
              right: 0,
              height: 1,
              backgroundColor: "rgba(255,255,255,0.30)",
            }}
          />

          {/* =====================================
              TABS
          ===================================== */}

          {routes.map((route, index) => {
            const isFocused = state.index === index;

            const iconSource = getIconSource(
              route.name,
              isRecovery,
            );

            // Recovery: History tab label = Cases
            const tabLabel =
              isRecovery && route.name === "History"
                ? "Cases"
                : route.name;

            return (
              <Pressable
                key={route.key}
                onPress={() => handleTabPress(route)}
                accessibilityRole="tab"
                accessibilityState={{
                  selected: isFocused,
                }}
                style={{
                  width: tabWidth,
                  height: 68,
                  borderRadius: 20,
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  paddingTop: 3,
                  paddingBottom: 3,
                }}
              >
                {/* =================================
                    SELECTED TAB ORANGE GLOW
                ================================= */}

                {isFocused && (
                  <LinearGradient
                    pointerEvents="none"
                    colors={[
                      "rgba(255,128,8,0.30)",
                      "rgba(255,128,8,0.16)",
                      "rgba(255,128,8,0)",
                    ]}
                    locations={[0, 0.48, 1]}
                    start={{x: 0.5, y: 0}}
                    end={{x: 0.5, y: 1}}
                    style={{
                      position: "absolute",
                      left: 4,
                      right: 4,
                      top: 4,
                      bottom: 2,
                      borderRadius: 20,
                    }}
                  />
                )}

                {/* =================================
                    PNG ICON
                ================================= */}

                <Image
                  source={iconSource}
                  resizeMode="contain"
                  style={{
                    width: 24,
                    height: 24,
                    tintColor: isFocused
                      ? theme.colors.white
                      : "#7D8794",
                  }}
                />

                {/* =================================
                    LABEL
                ================================= */}

                <Text
                  numberOfLines={1}
                  allowFontScaling={false}
                  style={{
                    marginTop: 5,
                    fontSize: theme.typography.nav,
                    lineHeight: 16,
                    textAlign: "center",
                    color: isFocused
                      ? theme.colors.white
                      : "#7D8794",
                    fontFamily: isFocused
                      ? theme.fonts.semiBold
                      : theme.fonts.medium,
                  }}
                >
                  {tabLabel}
                </Text>
              </Pressable>
            );
          })}
        </LinearGradient>
      </View>
    </View>
  );
}