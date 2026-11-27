import React, { memo, useEffect } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";

import { theme } from "../../../../theme";

// ==========================================
// ENABLE ANDROID LAYOUT ANIMATION
// ==========================================

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// ==========================================
// TAB COLORS
// ==========================================

const TAB_COLORS = {
  container: "#FFFFFF",

  activeBackground: "#F6F8F7",
  activeText: "#171717",

  inactiveBackground: "transparent",
  inactiveText: "#344258",
};

// ==========================================
// TAB DESIGN
// ==========================================

const VisitorHomeScreenJobTabs = ({
  activeTab,
  onChange,
}) => {
  const tabs = [
    {
      key: "today",
      title: "Current Jobs",
    },
    {
      key: "upcoming",
      title: "Upcoming Tasks",
    },
  ];

  // ==========================================
  // SMOOTH ACTIVE TAB TRANSITION
  // ==========================================

  useEffect(() => {
    LayoutAnimation.configureNext({
      duration: 180,
      update: {
        type: LayoutAnimation.Types.easeInEaseOut,
      },
    });
  }, [activeTab]);

  return (
    <View
      style={{
        marginHorizontal: 12,
        marginTop: 8,
        marginBottom: 10,
        padding: 5,
        height: 57,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: TAB_COLORS.container,
        borderRadius: 28,
        overflow: "hidden",
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;

        return (
          <TouchableOpacity
            key={tab.key}
            activeOpacity={0.85}
            onPress={() => {
              if (activeTab !== tab.key) {
                onChange(tab.key);
              }
            }}
            accessibilityRole="tab"
            accessibilityState={{
              selected: isActive,
            }}
            style={{
              flex: 1,
              minWidth: 0,
              height: 40,
              borderRadius: 22,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: isActive
                ? TAB_COLORS.activeBackground
                : TAB_COLORS.inactiveBackground,
            }}
          >
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.9}
              style={{
                fontSize: 16,
                lineHeight: 20,
                fontFamily: isActive
                  ? theme.fonts.semiBold
                  : theme.fonts.medium,
                color: isActive
                  ? TAB_COLORS.activeText
                  : TAB_COLORS.inactiveText,
                textAlign: "center",
              }}
            >
              {tab.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default memo(VisitorHomeScreenJobTabs);