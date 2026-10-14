import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import { Landmark, Plus } from "lucide-react-native";

import { theme } from "../../../theme";

const NoBankAccounts = ({ onAddBank }) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 16,
        paddingVertical: 24,
      }}
    >
      <View
        style={{
          backgroundColor: "#FFFFFF",
          paddingHorizontal: 24,
          paddingVertical: 32,
          borderRadius: 22,
          alignItems: "center",
          borderWidth: 1,
          borderColor: "#F1E4D7",
        }}
      >
        {/* BANK ICON */}
        <View
          style={{
            width: 76,
            height: 76,
            backgroundColor: "#FFF0E5",
            borderRadius: 22,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Landmark
            size={36}
            color="#F36B21"
            strokeWidth={1.8}
          />
        </View>

        {/* TITLE */}
        <Text
          style={{
            marginTop: 20,
            fontSize: 18,
            color: "#172033",
            textAlign: "center",
            fontFamily: theme.fonts.headingSemiBold,
          }}
        >
          No bank accounts added
        </Text>

        {/* DESCRIPTION */}
        <Text
          style={{
            marginTop: 9,
            fontSize: 13,
            lineHeight: 21,
            textAlign: "center",
            color: "#64748B",
            fontFamily: theme.fonts.regular,
          }}
        >
          You haven't linked any bank account yet. Add your
          bank account to manage your loan transactions easily.
        </Text>

        {/* ADD BANK BUTTON */}
        <TouchableOpacity
          onPress={onAddBank}
          activeOpacity={0.8}
          style={{
            marginTop: 24,
            width: "100%",
            height: 46,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            backgroundColor: "#F36B21",
            borderRadius: 12,
            paddingHorizontal: 16,
          }}
        >
          <Plus
            size={19}
            color="#FFFFFF"
            strokeWidth={2.5}
          />

          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 14,
              fontFamily: theme.fonts.headingSemiBold,
            }}
          >
            Add Bank Account
          </Text>
        </TouchableOpacity>

        {/* FOOTER */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            marginTop: 16,
          }}
        >
          <Landmark size={13} color="#94A3B8" />

          <Text
            style={{
              color: "#94A3B8",
              fontSize: 11,
              fontFamily: theme.fonts.regular,
            }}
          >
            Secure bank account management
          </Text>
        </View>
      </View>
    </View>
  );
};

export default NoBankAccounts;