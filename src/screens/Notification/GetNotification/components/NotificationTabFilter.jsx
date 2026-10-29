
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { theme } from "../../../../theme";

const NotificationTabFilter = ({
  activeTab,
  onSelectTab,
  unreadCount = 0,
}) => {
  const isAll = activeTab === "all";
  const isUnread = activeTab === "unread";

  return (
    <View
      style={{
        marginTop: -28,
        marginHorizontal: 34,
        height: 52,
        backgroundColor: "#FFFFFF",
        borderRadius: 26,
        borderWidth: 1,
        borderColor: "#F0F0F0",
        paddingHorizontal: 5,
        paddingVertical: 4,
        zIndex: 20,
        marginBottom: 5,
      }}
    >
      <View
        style={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {/* ALL TAB */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onSelectTab("all")}
          style={{
            flex: 1,
            height: "100%",
            borderRadius: 22,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: isAll
              ? "#995C0C"
              : "transparent",
          }}
        >
          <Text
            style={{
              fontSize: 12,
              lineHeight: 16,
              fontFamily: theme.fonts.medium,
              color: isAll ? "#FFFFFF" : "#8991A2",
            }}
          >
            All
          </Text>
        </TouchableOpacity>

        {/* UNREAD TAB */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onSelectTab("unread")}
          style={{
            flex: 1,
            height: "100%",
            borderRadius: 22,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: isUnread
              ? "#995C0C"
              : "transparent",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                lineHeight: 16,
                fontFamily: theme.fonts.medium,
                color: isUnread ? "#FFFFFF" : "#8991A2",
              }}
            >
              Unread
            </Text>

            {unreadCount > 0 && (
              <View
                style={{
                  minWidth: 18,
                  height: 18,
                  paddingHorizontal: 4,
                  borderRadius: 9,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#FCECD7",
                }}
              >
                <Text
                  style={{
                    fontSize: 10,
                    lineHeight: 13,
                    fontFamily: theme.fonts.bold,
                    color: "#995C0C",
                    textAlign: "center",
                  }}
                >
                  {unreadCount}
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NotificationTabFilter;
