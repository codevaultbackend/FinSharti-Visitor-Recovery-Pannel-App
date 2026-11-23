
import React, { memo } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { theme } from "../../../../theme";

const TABS = ["Details", "Payment", "History"];

const CustomerDetailTabs = ({ activeTab, onChange }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: "#E7EDF2",
        borderRadius: 30,
        padding: 7,
        marginHorizontal: 16,
        marginTop: 16,
        marginBottom: 15,
      }}
    >
      {TABS.map((tab) => {
        const active = activeTab === tab;

        return (
          <TouchableOpacity
            key={tab}
            activeOpacity={0.8}
            onPress={() => onChange(tab)}
            style={{
              flex: 1,
              height: 37,
              borderRadius: 24,
              backgroundColor: active ? "#FFFFFF" : "transparent",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                fontSize: 14,
                color: active ? "#FF571A" : "#64748B",
                fontFamily: active
                  ? theme.fonts.semiBold
                  : theme.fonts.medium,
              }}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default memo(CustomerDetailTabs);
