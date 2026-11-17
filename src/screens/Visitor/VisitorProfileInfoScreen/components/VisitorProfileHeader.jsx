import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import Ionicons from "@react-native-vector-icons/ionicons";

import {
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import {
  theme,
} from "../../../../theme";

const VisitorProfileHeader = ({
  profile,
  onBack,
  onCameraPress,
}) => {

  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        alignItems: "center",
        // paddingTop: insets.top,
        
      }}
    >

      {/* HEADER */}

      <View
        style={{
          width: "100%",
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 22,
          paddingHorizontal: 16,
        }}
      >
        {/* BACK BUTTON */}

        <TouchableOpacity
          onPress={onBack}
          style={{
            width: 50,
            height: 50,
            borderRadius: 30,
            backgroundColor: "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons
            name="arrow-back"
            size={25}
            color="#111827"
          />
        </TouchableOpacity>

        {/* CENTER TITLE */}

        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
            
          }}
        >
          <Text
            style={{
              fontSize: 21,
              fontFamily: theme.fonts.semiBold,
              color: "#111827",
              textAlign: "center",
            }}
          >
            Personal Information
          </Text>

          <Text
            style={{
              fontSize: 14,
              fontFamily: theme.fonts.regular,
              color: "#667085",
              marginTop: 3,
              textAlign: "center",
            }}
          >
            Your Profile Details
          </Text>
        </View>
      </View>

      {/* PROFILE IMAGE */}

      <View
        style={{
           
          alignItems: "center",
        }}
      >

        <View
          style={{
            width: 96,
            height: 96,
            borderRadius: 50,
            borderWidth: 4,
            borderColor: "#FFB49A",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FFFFFF",
          }}
        >

          <View
            style={{
              width: 84,
              height: 84,
              borderRadius: 45,
              backgroundColor: "#172338",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >

            <View
              style={{
                width: 29,
                height: 29,
                borderRadius: 20,
                backgroundColor: "#35445B",
                marginBottom: 5,
              }}
            />

            <View
              style={{
                width: 56,
                height: 32,
                borderTopLeftRadius: 30,
                borderTopRightRadius: 30,
                backgroundColor: "#35445B",
              }}
            />

          </View>

        </View>

        {/* CAMERA BUTTON */}

        <TouchableOpacity
          onPress={onCameraPress}
          style={{
            position: "absolute",
            right: -1,
            bottom: -3,
            width: 28,
            height: 28,
            borderRadius: 15,
            backgroundColor: "#FF6B35",
            borderWidth: 2,
            borderColor: "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons
            name="camera"
            size={15}
            color="#FFFFFF"
          />
        </TouchableOpacity>

      </View>

      {/* PROFILE DETAILS */}

      <Text
        style={{
          marginTop: 20,
          fontSize: 16,
          fontFamily: theme.fonts.bold,
          color: "#172033",
        }}
      >
        {profile?.fullName || "Your Name"}
      </Text>

      <Text
        style={{
          fontSize: 12,
          fontFamily: theme.fonts.semiBold,
          color: "#667085",
          marginTop: 3,
        }}
      >
        {profile?.designation || "Field Verification Officer"}
      </Text>

      <Text
        style={{
          fontSize: 12,
          fontFamily: theme.fonts.semiBold,
          color: "#667085",
          marginTop: 3,
        }}
      >
        Employee ID: {profile?.employeeId || "-"}
      </Text>

    </View>
  );
};

export default VisitorProfileHeader;