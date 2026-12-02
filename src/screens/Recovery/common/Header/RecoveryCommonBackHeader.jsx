
import React, { memo } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import LinearGradient from "react-native-linear-gradient";

import {
  ArrowLeft,
  Bell,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const RecoveryCommonBackHeader = ({
  title = "Customers Details",
  onBackPress,
  onNotificationPress,
  showNotification = true,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={["#FFFFFF", "#FEF6EB", "#F6F8F7"]}
      locations={[0, 0.5, 1]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={{
        paddingTop: insets.top,
      }}
    >
      <StatusBar
        backgroundColor="transparent"
        barStyle="dark-content"
        translucent={true}
      />

      <View
        style={{
          height: 62,
          justifyContent: "center",
          paddingHorizontal: 16,
        }}
      >
        {/* BACK BUTTON */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onBackPress}
          style={{
            position: "absolute",
            left: 16,
            top: 9,
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2,
          }}
        >
          <ArrowLeft
            size={23}
            color="#334155"
            strokeWidth={2}
          />
        </TouchableOpacity>

        {/* CENTER TITLE */}
        <Text
          numberOfLines={1}
          style={{
            position: "absolute",
            left: 65,
            right: 65,
            textAlign: "center",
            fontSize: 20,
            color: "#111827",
            fontFamily: theme.fonts.bold,
          }}
        >
          {title}
        </Text>

        {/* NOTIFICATION BUTTON */}
        {showNotification && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onNotificationPress}
            style={{
              position: "absolute",
              right: 16,
              top: 10,
              width: 42,
              height: 42,
              borderRadius: 13,
              backgroundColor: "#FFF0D8",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <Bell
              size={21}
              color="#FF571A"
              fill="#FF571A"
              strokeWidth={2}
            />
          </TouchableOpacity>
        )}
      </View>
    </LinearGradient>
  );
};

export default memo(RecoveryCommonBackHeader);
