import React from "react";
import { Text, TextInput, View } from "react-native";
import { ClipboardList } from "lucide-react-native";
import { theme } from "../../../theme";

const TicketDescriptionInput = ({ value, onChangeText, error }) => {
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
        Description <Text style={{ color: theme.colors.error }}>*</Text>
      </Text>

      <View
        style={{
          minHeight: 86,
          flexDirection: "row",
          alignItems: "flex-start",
          paddingHorizontal: 14,
          paddingTop: 12,
          paddingBottom: 8,
          backgroundColor: "#FFFFFF",
          borderRadius: 13,
          borderWidth: error ? 1 : 0,
          borderColor: error ? theme.colors.error : "transparent",
        }}
      >
        <ClipboardList
          size={20}
          color="#94A3B8"
          strokeWidth={1.7}
          style={{ marginTop: 2 }}
        />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <TextInput
            value={value}
            onChangeText={(text) => onChangeText(text.slice(0, 500))}
            placeholder="Tell us more about what's happening (e.g. what went wrong, when it happened, expected result)"
            placeholderTextColor="#64748B"
            maxLength={500}
            multiline
            textAlignVertical="top"
            style={{
              minHeight: 55,
              padding: 0,
              color: "#111827",
              fontSize: 12,
              lineHeight: 17,
              fontFamily: theme.fonts.regular,
            }}
          />
          <Text
            style={{
              alignSelf: "flex-end",
              color: "#64748B",
              fontSize: 11,
              marginTop: 2,
              fontFamily: theme.fonts.semiBold,
            }}
          >
            {value.length} / 500
          </Text>
        </View>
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

export default TicketDescriptionInput;
