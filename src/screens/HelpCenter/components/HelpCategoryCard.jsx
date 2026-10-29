// src/components/HelpCenter/HelpCategoryCard.jsx

import React from "react";
import { View, Text, Pressable } from "react-native";

import {
  Bell,
  CircleDollarSign,
  CreditCard,
} from "lucide-react-native";
import { theme } from "../../../theme";

const ICONS = {
  bell: Bell,
  investment: CircleDollarSign,
  payment: CreditCard,
};

const HelpCategoryCard = ({
  item,
  selected = false,
  onPress,
}) => {
  const IconComponent = ICONS[item.icon] || Bell;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Filter questions: ${item.title}`}
      style={{
        width: 152,
        minHeight: 116,
        backgroundColor: selected ? "#FFF9F5" : "#FFFFFF",
        borderRadius: 19,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginRight: 8,
        borderWidth: 1,
        borderColor: selected ? "#F47C2C" : "transparent",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          height: 30,
          justifyContent: "center",
          alignItems: "flex-start",
          marginBottom: 10,
        }}
      >
        <IconComponent
          size={22}
          color={item.color}
          strokeWidth={1.8}
        />
      </View>

      <Text
        numberOfLines={1}
        style={{
          fontSize: 12,
          color: "#666666",
          fontFamily: theme.fonts.medium,
          marginBottom: 2,
        }}
      >
        {item.subtitle}
      </Text>

      <Text
        numberOfLines={1}
        style={{
          fontSize: 16,
          lineHeight: 19,
          color: "#111111",
          fontFamily: theme.fonts.semiBold,
        }}
      >
        {item.title}
      </Text>
    </Pressable>
  );
};

export default React.memo(HelpCategoryCard);