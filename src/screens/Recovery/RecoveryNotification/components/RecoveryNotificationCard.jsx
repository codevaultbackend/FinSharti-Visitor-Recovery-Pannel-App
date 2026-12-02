
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  ClipboardList,
  Clock3,
  FileWarning,
  Megaphone,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const getNotificationConfig = (notification) => {
  const type = notification?.type || "";

  if (type === "LOAN" || type === "KYC") {
    return {
      icon: ClipboardList,
      iconColor: theme.colors.info,
      iconBackground: "#DCE8FF",
      borderColor: theme.colors.info,
      label: "ASSIGNMENT",
    };
  }

  if (
    type === "EMI_REMINDER" ||
    type === "PROMISE_REMINDER" ||
    type === "FOLLOWUP_REMINDER"
  ) {
    return {
      icon: Clock3,
      iconColor: "#A16207",
      iconBackground: "#FFE2B5",
      borderColor: "#FFDDA8",
      label: "REMINDER",
    };
  }

  if (type === "LEGAL_NOTICE") {
    return {
      icon: FileWarning,
      iconColor: theme.colors.error,
      iconBackground: "#FFD8D8",
      borderColor: theme.colors.error,
      label: "LEGAL",
    };
  }

  return {
    icon: Megaphone,
    iconColor: theme.colors.primary500,
    iconBackground: theme.colors.primary100,
    borderColor: theme.colors.primary300,
    label: "NOTIFICATION",
  };
};

const getFormattedTime = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  const diffMinutes = Math.max(
    0,
    Math.floor((now.getTime() - date.getTime()) / 60000)
  );

  if (diffMinutes < 1) return "Just now";

  if (diffMinutes < 60) {
    return `${diffMinutes} min ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);

  if (diffHours < 24) {
    return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  }

  if (diffHours < 48) return "Yesterday";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
};

const RecoveryNotificationCard = ({
  notification,
  onPress,
}) => {
  const config = getNotificationConfig(notification);
  const Icon = config.icon;
  const isUnread = notification?.read === false;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress?.(notification)}
      style={{
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: theme.colors.white,
        borderRadius: 16,
        borderLeftWidth: isUnread ? 4 : 0,
        borderLeftColor: config.borderColor,
        padding: 16,
        marginBottom: 10,
        elevation: 1,
        shadowColor: "#000000",
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.04,
        shadowRadius: 3,
      }}
    >
      {/* ICON */}
      <View
        style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: config.iconBackground,
          alignItems: "center",
          justifyContent: "center",
          marginRight: 14,
        }}
      >
        <Icon
          size={22}
          color={config.iconColor}
          strokeWidth={1.9}
        />
      </View>

      {/* CONTENT */}
      <View style={{ flex: 1 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "flex-start",
          }}
        >
          <Text
            style={{
              flex: 1,
              fontSize: theme.typography.b2,
              lineHeight: 22,
              fontFamily: theme.fonts.semiBold,
              color: theme.colors.black,
              paddingRight: 8,
            }}
          >
            {notification?.title || "Notification"}
          </Text>

          <Text
            style={{
              fontSize: theme.typography.caption,
              lineHeight: 17,
              fontFamily: theme.fonts.regular,
              color: theme.colors.gray500,
              textAlign: "right",
            }}
          >
            {getFormattedTime(notification?.createdAt)}
          </Text>
        </View>

        {!!notification?.message && (
          <Text
            style={{
              marginTop: 5,
              fontSize: theme.typography.b3,
              lineHeight: 19,
              fontFamily: theme.fonts.regular,
              color: theme.colors.gray700,
            }}
          >
            {notification.message}
          </Text>
        )}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 10,
            gap: 8,
          }}
        >
          {isUnread && (
            <View
              style={{
                backgroundColor: theme.colors.info,
                paddingHorizontal: 11,
                paddingVertical: 4,
                borderRadius: 20,
              }}
            >
              <Text
                style={{
                  fontSize: theme.typography.caption,
                  fontFamily: theme.fonts.semiBold,
                  color: theme.colors.white,
                }}
              >
                NEW
              </Text>
            </View>
          )}

          <View
            style={{
              backgroundColor: "#E5E7EB",
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 20,
            }}
          >
            <Text
              style={{
                fontSize: theme.typography.caption,
                fontFamily: theme.fonts.semiBold,
                color: theme.colors.gray700,
              }}
            >
              {config.label}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default RecoveryNotificationCard;

 