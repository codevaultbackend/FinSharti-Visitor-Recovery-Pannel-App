
import React from "react";
import { Text, View } from "react-native";

import { theme } from "../../../theme";
import TicketCategoryCard from "./TicketCategoryCard";
import { TICKET_CATEGORIES } from "../data/ticketCategories";

const TicketCategorySection = ({
  selectedCategory,
  onSelectCategory,
  error,
}) => {
  // Two cards per row
  const categoryRows = [];

  for (let i = 0; i < TICKET_CATEGORIES.length; i += 2) {
    categoryRows.push(TICKET_CATEGORIES.slice(i, i + 2));
  }

  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          fontSize: 16,
          color: "#111827",
          fontFamily: theme.fonts.bold,
          marginBottom: 14,
        }}
      >
        Select Category
      </Text>

      <View style={{ gap: 8 }}>
        {categoryRows.map((row, rowIndex) => (
          <View
            key={`category-row-${rowIndex}`}
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "stretch",
              gap: 12,
            }}
          >
            {row.map((item) => (
              <TicketCategoryCard
                key={item.id}
                item={item}
                selected={selectedCategory === item.id}
                onPress={() => onSelectCategory(item.id)}
              />
            ))}

            {/* Keep grid alignment if the last row has one card */}
            {row.length === 1 && <View style={{ width: "48.5%" }} />}
          </View>
        ))}
      </View>

      {!!error && (
        <Text
          style={{
            color: theme.colors.error || "#DC2626",
            fontSize: 12,
            marginTop: 6,
            fontFamily: theme.fonts.regular,
          }}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

export default TicketCategorySection;
