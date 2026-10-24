import React from "react";
import { Text, TextInput, View } from "react-native";
import { Files } from "lucide-react-native";
import { theme } from "../../../theme";

const TicketSubjectInput = ({ value, onChangeText, error }) => {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text
        style={{
          color: "#111111",
          fontSize: 16,
          fontFamily: theme.fonts.bold,
          marginBottom: 8,
        }}
      >
        Subject <Text style={{ color: theme.colors.error }}>*</Text>
      </Text>

      <View
        style={{
          minHeight: 48,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 14,
          backgroundColor: "#FFFFFF",
          borderRadius: 13,
          borderWidth: error ? 1 : 0,
          borderColor: error ? theme.colors.error : "transparent",
        }}
      >
        <Files size={20} color="#94A3B8" strokeWidth={1.7} />
        <TextInput
          value={value}
          onChangeText={(text) => onChangeText(text.slice(0, 100))}
          placeholder="Brief summary of the issue"
          placeholderTextColor="#64748B"
          maxLength={100}
          returnKeyType="next"
          style={{
            flex: 1,
            paddingVertical: 12,
            paddingHorizontal: 12,
            color: "#111827",
            fontSize: 12,
            fontFamily: theme.fonts.medium,
          }}
        />
        <Text
          style={{
            color: "#64748B",
            fontSize: 11,
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {value.length} / 100
        </Text>
      </View>

      {!!error && (
        <Text
          style={{
            color: theme.colors.error,
            fontSize: 12,
            marginTop: 5,
            fontFamily: theme.fonts.regular,
          }}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

export default TicketSubjectInput;
