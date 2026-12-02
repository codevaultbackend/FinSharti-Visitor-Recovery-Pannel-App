import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Camera, ShieldCheck } from '../../../../components/common/HugeiconsCompat.jsx';
import { theme } from "../../../../theme/index";

const VisitorCameraPermissionModal = ({
  visible,
  onEnable,
  onOpenSettings,
  loading = false,
}) => {
  const colors = theme.colors;
  const orange = colors.primary500;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => {}}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.6)",
          justifyContent: "center",
          alignItems: "center",
          padding: 24,
        }}
      >
        <View
          style={{
            width: "100%",
            maxWidth: 380,
            backgroundColor: colors.white,
            borderRadius: 24,
            padding: 22,
            alignItems: "center",
          }}
        >
          {/* ICON */}

          <View
            style={{
              width: 68,
              height: 68,
              borderRadius: 34,
              backgroundColor: colors.primary50,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 18,
            }}
          >
            <Camera size={32} color={orange} />
          </View>

          {/* TITLE */}

          <Text
            style={{
              fontFamily: theme.fonts.extraBold,
              fontSize: 19,
              color: colors.text,
              textAlign: "center",
            }}
          >
            Camera Permission Required
          </Text>

          <Text
            style={{
              fontFamily: theme.fonts.regular,
              fontSize: 13,
              color: colors.gray600,
              textAlign: "center",
              lineHeight: 21,
              marginTop: 10,
              marginBottom: 20,
            }}
          >
            Camera access is required to capture your live photo for visitor
            verification. Please enable camera permission to continue.
          </Text>

          {/* INFORMATION */}

          <View
            style={{
              width: "100%",
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: colors.primary50,
              borderRadius: 14,
              padding: 13,
              marginBottom: 22,
            }}
          >
            <ShieldCheck size={22} color={orange} />

            <Text
              style={{
                flex: 1,
                marginLeft: 10,
                color: colors.text,
                fontFamily: theme.fonts.medium,
                fontSize: 12,
                lineHeight: 18,
              }}
            >
              Your camera is used only for live visitor verification.
            </Text>
          </View>

          {/* ENABLE CAMERA */}

          <TouchableOpacity
            onPress={onEnable}
            disabled={loading}
            activeOpacity={0.8}
            style={{
              width: "100%",
              height: 50,
              borderRadius: 14,
              backgroundColor: orange,
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "row",
            }}
          >
            {loading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text
                style={{
                  color: colors.white,
                  fontFamily: theme.fonts.bold,
                  fontSize: 14,
                }}
              >
                Enable Camera
              </Text>
            )}
          </TouchableOpacity>

          {/* OPEN SETTINGS */}

          <TouchableOpacity
            onPress={onOpenSettings}
            disabled={loading}
            activeOpacity={0.7}
            style={{
              width: "100%",
              height: 46,
              alignItems: "center",
              justifyContent: "center",
              marginTop: 8,
            }}
          >
            <Text
              style={{
                color: orange,
                fontFamily: theme.fonts.semiBold,
                fontSize: 13,
              }}
            >
              Open App Settings
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default VisitorCameraPermissionModal;