
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { ArrowLeft } from '../../../../components/common/HugeiconsCompat.jsx';

import { useNavigation } from "@react-navigation/native";

import { theme } from "../../../../theme";

const VisitorTechnicalSupportHeader = () => {
  const navigation = useNavigation();

  return (
    <View
      style={{
        height: 64,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: theme.spacing.xxl,
        backgroundColor: "#F6F8F7",
      }}
    >
      {/* BACK BUTTON */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => navigation.goBack()}
        style={{
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: theme.colors.white,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ArrowLeft
          size={25}
          color="#171717"
          strokeWidth={2.2}
        />
      </TouchableOpacity>

      {/* TITLE */}
      <Text
        style={{
          flex: 1,
          fontSize: 21,
          fontFamily: theme.fonts.semiBold,
          color: "#111111",
          textAlign: "center",
         
          marginLeft: 20,
      
        }}
      >
        Technical Support
      </Text>

      {/* RIGHT SPACER */}
      <View
        style={{
          width: 52,
          height: 52,
        }}
      />
    </View>
  );
};

export default VisitorTechnicalSupportHeader;
