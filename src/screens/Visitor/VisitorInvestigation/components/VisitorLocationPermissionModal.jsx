import React from "react";
import {
  ActivityIndicator,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MapPin, ShieldCheck, Settings, RefreshCw } from '../../../../components/common/HugeiconsCompat.jsx';
import { theme } from "../../../../theme";

const VisitorLocationPermissionModal = ({
  visible,
  onEnable,
  onOpenSettings,
  isPermanentlyDenied = false,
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
          backgroundColor: "rgba(5, 12, 25, 0.68)",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
        }}
      >
        <View
          style={{
            width: "100%",
            maxWidth: 420,
            backgroundColor: colors.white,
            borderRadius: 24,
            padding: 24,
            alignItems: "center",
            ...theme.shadows.card,
          }}
        >
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              backgroundColor: colors.primary50 || "#FFF1E8",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 18,
            }}
          >
            {isPermanentlyDenied ? (
              <Settings size={32} color={orange} />
            ) : (
              <MapPin size={34} color={orange} strokeWidth={2} />
            )}
          </View>

          <Text
            style={{
              color: colors.navy900 || "#14243A",
              fontFamily: theme.fonts.bold || theme.fonts.extraBold,
              fontSize: 20,
              textAlign: "center",
              marginBottom: 10,
            }}
          >
            {isPermanentlyDenied
              ? "Location Permission Blocked"
              : "Location Permission Required"}
          </Text>

          <Text
            style={{
              color: colors.gray600 || "#687386",
              fontFamily: theme.fonts.regular,
              fontSize: 14,
              lineHeight: 21,
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            {isPermanentlyDenied
              ? "Location permission is currently blocked. Open App Settings, select FinSaarthi, and enable Location access to continue."
              : "Location permission was denied. Tap Retry to see the device permission popup again and allow location access."}
          </Text>

          <View
            style={{
              width: "100%",
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#F5F8FC",
              borderRadius: 14,
              padding: 12,
              marginBottom: 22,
            }}
          >
            <ShieldCheck size={21} color={orange} />
            <Text
              style={{
                flex: 1,
                marginLeft: 10,
                color: colors.gray700 || "#4B5565",
                fontFamily: theme.fonts.medium,
                fontSize: 12,
                lineHeight: 18,
              }}
            >
              Your location is used for customer verification and investigation records.
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            disabled={loading}
            onPress={isPermanentlyDenied ? onOpenSettings : onEnable}
            style={{
              width: "100%",
              minHeight: 50,
              borderRadius: 14,
              backgroundColor: orange,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <>
                {isPermanentlyDenied ? (
                  <Settings size={18} color={colors.white} />
                ) : (
                  <RefreshCw size={18} color={colors.white} />
                )}
                <Text
                  style={{
                    color: colors.white,
                    fontFamily: theme.fonts.semiBold,
                    fontSize: 15,
                    marginLeft: 8,
                  }}
                >
                  {isPermanentlyDenied ? "Open App Settings" : "Retry Permission"}
                </Text>
              </>
            )}
          </TouchableOpacity>

          {isPermanentlyDenied ? (
            <Text
              style={{
                marginTop: 12,
                color: colors.gray600 || "#687386",
                fontFamily: theme.fonts.regular,
                fontSize: 12,
                textAlign: "center",
                lineHeight: 18,
              }}
            >
              After enabling permission, return to this screen. FinSaarthi will check access again automatically.
            </Text>
          ) : null}
        </View>
      </View>
    </Modal>
  );
};

export default VisitorLocationPermissionModal;
