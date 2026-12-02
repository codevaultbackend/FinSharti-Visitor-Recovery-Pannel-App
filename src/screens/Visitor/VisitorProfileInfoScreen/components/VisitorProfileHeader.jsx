import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from '../../../../components/common/HugeiconsCompat.jsx';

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
 
        
      }}
    >

  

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