import React from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { theme } from "../../../theme";

const TicketSubmitButton = ({ onPress, loading = false }) => {
  return (
    <View
      style={{
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 12,
        backgroundColor: "#FFFFFF",
      }}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        disabled={loading}
        style={{ borderRadius: 14, overflow: "hidden" }}
      >
        <LinearGradient
          colors={["#FF8B43", "#FF7136"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            height: 55,
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
          }}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 14,
                fontFamily: theme.fonts.headingSemiBold,
              }}
            >
              Submit Ticket
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default TicketSubmitButton;
