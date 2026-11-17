
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

const SaveChangesButton = ({
  onPress,
  loading = false,
}) => {
  return (
    <View style={{
      paddingHorizontal: 34,
      paddingTop: 12,
      paddingBottom: 18,
      backgroundColor: "#FFFFFF",
    }}>
      <TouchableOpacity
        onPress={onPress}
        disabled={loading}
        activeOpacity={0.85}
        style={{
          height: 54,
          borderRadius: 12,
          backgroundColor: "#FF793F",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
        }}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#FFFFFF",
          }}>
            Save Changes
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default SaveChangesButton;
