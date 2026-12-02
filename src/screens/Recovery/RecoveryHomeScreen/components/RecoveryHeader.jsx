
import React, { memo } from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import LinearGradient from "react-native-linear-gradient";

import { Bell } from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const RecoveryHeader = ({
  recovery,
  name,
  designation = "Field Recovery Officer",
  unreadCount = 0,
  onNotificationPress,
}) => {
  const insets = useSafeAreaInsets();

  const profileImage =
    recovery?.profileImage?.url ||
    "https://i.pravatar.cc/150?img=12";

  const fullName =
    name ||
    recovery?.fullName ||
    recovery?.name ||
    "Parth";

  const employeeDesignation =
    recovery?.designation ||
    designation;

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent={true}
      />

      <LinearGradient
        colors={["#FFFDF9", "#FFF9F1", "#F7F8F7"]}
        locations={[0, 0.55, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{

          paddingTop: insets.top + 10,
          paddingHorizontal: 16,
          paddingBottom: 12,
        
          
        }}
      >
        <View
          style={{
            minHeight: 56,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* PROFILE SECTION */}

          <View
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              marginRight: 12,
            }}
          >
            {/* PROFILE IMAGE */}

            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                overflow: "hidden",
                backgroundColor: "#E8EDEB",
                borderWidth: 1,
                borderColor: "#E9E7DF",
              }}
            >
              <Image
                source={{ uri: profileImage }}
                resizeMode="cover"
                style={{
                  width: "100%",
                  height: "100%",
                }}
              />
            </View>

            {/* NAME AND DESIGNATION */}

            <View
              style={{
                flex: 1,
                marginLeft: 16,
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <Text
                  numberOfLines={1}
                  style={{
                    flexShrink: 1,
                    fontSize: 16,
                    lineHeight: 22,
                    fontFamily: theme.fonts.bold,
                    color: "#151515",
                  }}
                >
                  {fullName}
                </Text>

                <Text
                  style={{
                    fontSize: 16,
                    marginLeft: 2,
                  }}
                >
                  👋
                </Text>
              </View>

              <Text
                numberOfLines={1}
                style={{
                  marginTop: 1,
                  fontSize: 14,
                  lineHeight: 19,
                  fontFamily: theme.fonts.semiBold,
                  color: "#35445A",
                }}
              >
                {employeeDesignation}
              </Text>
            </View>
          </View>

          {/* NOTIFICATION BUTTON */}

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={onNotificationPress}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            hitSlop={{
              top: 8,
              bottom: 8,
              left: 8,
              right: 8,
            }}
            style={{
              width: 42,
              height: 42,
              borderRadius: 13,
              backgroundColor: "#FCEDD6",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
    
               <Bell
              size={23}
              color="#EA580C"
              fill="#EA580C"
              strokeWidth={1.8}
            />

            {unreadCount > 0 && (
              <View
                style={{
                  position: "absolute",
                  top: 7,
                  right: 8,
                  width: 9,
                  height: 9,
                  borderRadius: 5,
                  backgroundColor: "#C91818",
                  borderWidth: 1.5,
                  borderColor: "#FFF0D9",
                }}
              />
            )}
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </>
  );
};

export default memo(RecoveryHeader);
