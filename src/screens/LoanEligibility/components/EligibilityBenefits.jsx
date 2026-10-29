import React from "react";
import { View, Text } from "react-native";
import {
  ShieldCheck,
  LockKeyhole,
  Zap,
} from "lucide-react-native";
import { theme } from "../../../theme";

const ITEMS = [
  { label: "Secure", Icon: ShieldCheck },
  { label: "100% Safe", Icon: LockKeyhole },
  { label: "Quick Process", Icon: Zap },
];

const EligibilityBenefits = ({ success = false }) => (
  <View
    style={{
      flexDirection: "row",
      width: "100%",
      marginTop: success ? 42 : 28,
      paddingTop: success ? 0 : 24,
      borderTopWidth: success ? 0 : 1,
      borderTopColor: "#F2DCC0",
    }}
  >
    {ITEMS.map(({ label, Icon }, index) => (
      <View
        key={label}
        style={{
          flex: 1,
          alignItems: "center",
          borderRightWidth: index < 2 ? 1 : 0,
          borderRightColor: success ? "#F0F2F1" : "#F2DCC0",
        }}
      >
        <View
          style={{
            width: 62,
            height: 62,
            borderRadius: 31,
            backgroundColor: success ? "#F7F9F8" : "#FFFAF3",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={24} color="#E96A13" />
        </View>

        <Text
          style={{
            marginTop: 10,
            fontSize: 13,
            fontFamily: theme.fonts.bold,
            color: "#111827",
            textAlign: "center",
          }}
        >
          {label}
        </Text>
      </View>
    ))}
  </View>
);

export default EligibilityBenefits;