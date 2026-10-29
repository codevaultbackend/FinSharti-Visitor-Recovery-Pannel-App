import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ArrowRight } from "lucide-react-native";
import { theme } from "../../../theme";

const EligibilityButton = ({ title, onPress }) => (
  <View
    style={{
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 16,
      backgroundColor: "#FFFAF4",
    }}
  >
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={{
        height: 56,
        borderRadius: 14,
        backgroundColor: "#FF874A",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 16,
          fontFamily: theme.fonts.bold,
        }}
      >
        {title}
      </Text>

      <ArrowRight
        size={22}
        color="#FFFFFF"
        style={{ marginLeft: 10 }}
      />
    </TouchableOpacity>
  </View>
);

export default EligibilityButton;