import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";

import { ChevronRight } from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const VisitorContactRow = ({
  icon: Icon,
  label,
  value,
  subtitle,
  type,
  contactValue,
  isLast = false,
}) => {
  const handlePress = async () => {
    let url = "";

    switch (type) {
      case "phone":
        url = `tel:${contactValue}`;
        break;

      case "email":
        url = `mailto:${contactValue}`;
        break;

      case "whatsapp":
        url = `https://wa.me/${contactValue}`;
        break;

      default:
        return;
    }

    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          "Unable to open",
          "This action is not supported on your device."
        );
      }
    } catch (error) {
      console.log("Contact action error:", error);

      Alert.alert(
        "Error",
        "Unable to open contact option."
      );
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={handlePress}
      style={{
        minHeight: 80,
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: "#EDF0F3",
        paddingVertical: theme.spacing.md,
      }}
    >
      {/* ICON */}
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: "#FFF4EB",
          alignItems: "center",
          justifyContent: "center",
          marginRight: theme.spacing.md,
        }}
      >
        <Icon
          size={21}
          color="#F45100"
          strokeWidth={1.9}
        />
      </View>

      {/* DETAILS */}
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: theme.typography.b3,
            fontFamily: theme.fonts.regular,
            color: "#94A3B8",
            marginBottom: theme.spacing.xs,
          }}
        >
          {label}
        </Text>

        <Text
          style={{
            fontSize: theme.typography.b2,
            fontFamily: theme.fonts.semiBold,
            color: "#172033",
          }}
        >
          {value}
        </Text>

        {!!subtitle && (
          <Text
            style={{
              fontSize: theme.typography.caption,
              fontFamily: theme.fonts.regular,
              color: "#94A3B8",
              marginTop: theme.spacing.xs,
            }}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {/* ARROW */}
      <ChevronRight
        size={21}
        color="#94A3B8"
        strokeWidth={2}
      />
    </TouchableOpacity>
  );
};

export default VisitorContactRow;