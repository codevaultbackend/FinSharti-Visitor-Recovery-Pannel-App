
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import {
  theme,
} from "../../../../theme";

const RecoveryNotificationTabFilter = ({
  activeFilter,
  onSelectFilter,
}) => {

  const filters = [
    {
      id: "ALL",
      label: "All",
    },
    {
      id: "ASSIGNMENT",
      label: "Assignment",
    },
    {
      id: "REMINDER",
      label: "Reminder",
    },
    {
      id: "STATUS",
      label: "Status",
    },
  ];

  return (
    <View
      style={{
        backgroundColor: "#F5F7F7",
   
      }}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom:8,
          gap: 10,
        }}
      >
        {filters.map((filter) => {

          const isActive =
            activeFilter === filter.id;

          return (
            <TouchableOpacity
              key={filter.id}
              activeOpacity={0.8}
              onPress={() =>
                onSelectFilter(filter.id)
              }
              style={{
                height: 48,
                minWidth: filter.id === "ALL" ? 67 : undefined,
                paddingHorizontal: 20,
                borderRadius: 30,

                backgroundColor: isActive
                  ? theme.colors.primary500
                  : theme.colors.white,

                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 15,
                  lineHeight: 20,
                  fontFamily: theme.fonts.medium,
                  color: isActive
                    ? theme.colors.white
                    : theme.colors.gray700,
                }}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default RecoveryNotificationTabFilter;


 