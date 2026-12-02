import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from "react-native";

import {
  Camera,
  Settings,
  ShieldAlert,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const CameraPermissionView = ({
  permissionStatus = "not-determined",
  loading = false,
  onAllow,
  onOpenSettings,
}) => {
  const colors = theme.colors;
  const orange = colors.primary500;

  const isBlocked =
    permissionStatus === "never_ask_again" ||
    permissionStatus === "restricted" ||
    (Platform.OS === "ios" && permissionStatus === "denied");

  const title = isBlocked
    ? "Camera Permission Blocked"
    : permissionStatus === "denied"
      ? "Camera Access Denied"
      : "Camera Permission Required";

  const description = isBlocked
    ? "Camera access is blocked. Please open your app settings and enable camera permission to capture your live photo."
    : permissionStatus === "denied"
      ? "Camera permission was denied. Please allow camera access to continue."
      : "We need camera access to capture your live photo. Please allow permission to continue.";

  const buttonText = isBlocked
    ? "Open Settings"
    : "Allow Camera";

  const handlePress = isBlocked
    ? onOpenSettings
    : onAllow;

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 22,
        backgroundColor: "#101B2D",
      }}
    >
      <View
        style={{
          width: 58,
          height: 58,
          borderRadius: 29,
          backgroundColor: "rgba(249,115,22,0.15)",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 14,
        }}
      >
        {isBlocked ? (
          <ShieldAlert size={28} color={orange} />
        ) : (
          <Camera size={28} color={orange} />
        )}
      </View>

      <Text
        style={{
          color: colors.white,
          fontSize: 16,
          fontFamily: theme.fonts.semiBold,
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          color: "#B8C2D1",
          fontSize: 12,
          lineHeight: 19,
          fontFamily: theme.fonts.regular,
          textAlign: "center",
          marginBottom: 20,
        }}
      >
        {description}
      </Text>

      <TouchableOpacity
        activeOpacity={0.8}
        disabled={loading}
        onPress={handlePress}
        style={{
          minWidth: 175,
          height: 44,
          paddingHorizontal: 20,
          borderRadius: theme.radius.md,
          backgroundColor: orange,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={colors.white}
          />
        ) : (
          <>
            {isBlocked ? (
              <Settings size={17} color={colors.white} />
            ) : (
              <Camera size={17} color={colors.white} />
            )}

            <Text
              style={{
                color: colors.white,
                fontSize: 13,
                fontFamily: theme.fonts.semiBold,
                marginLeft: 8,
              }}
            >
              {buttonText}
            </Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default CameraPermissionView;