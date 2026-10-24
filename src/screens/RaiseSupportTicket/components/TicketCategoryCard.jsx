import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import {
  CreditCard,
  WalletCards,
  ClipboardList,
  MessageSquareMore,
  Circle,
  CircleDot,
} from "lucide-react-native";
import { theme } from "../../../theme";

const ICONS = {
  card: CreditCard,
  transaction: WalletCards,
  accounts: ClipboardList,
  others: MessageSquareMore,
};

const TicketCategoryCard = ({ item, selected, onPress }) => {
  const Icon = ICONS[item.id] || MessageSquareMore;

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{
        width: "48.8%",
        minHeight: 132,
        padding: 12,
        borderRadius: 17,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: selected ? theme.colors.primary500 : "#FFFFFF",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 11,
            backgroundColor: "#FFF4EC",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={19} color={theme.colors.primary500} strokeWidth={1.8} />
        </View>

        {selected ? (
          <CircleDot size={19} color={theme.colors.primary500} strokeWidth={2.5} />
        ) : (
          <Circle size={19} color="#718096" strokeWidth={1.4} />
        )}
      </View>

      <Text
        style={{
          color: "#111827",
          fontSize: 15,
          fontFamily: theme.fonts.bold,
          marginBottom: 3,
        }}
      >
        {item.title}
      </Text>

      <Text
        style={{
          color: "#64748B",
          fontSize: 12,
          lineHeight: 15,
          fontFamily: theme.fonts.medium,
        }}
      >
        {item.description}
      </Text>
    </TouchableOpacity>
  );
};

export default TicketCategoryCard;
