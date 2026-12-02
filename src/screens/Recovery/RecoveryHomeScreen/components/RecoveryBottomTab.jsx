
import React, { memo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import {
  House,
  History,
  CircleUserRound,
} from '../../../../components/common/HugeiconsCompat.jsx';

const TABS = [
  { key: "home", label: "Home", icon: House },
  { key: "cases", label: "Cases", icon: History },
  { key: "profile", label: "Profile", icon: CircleUserRound },
];

const RecoveryBottomTab = ({
  activeTab = "home",
  onTabPress,
}) => {
  return (
    <View
      style={{
        height: 80,
        marginHorizontal: 65,
        marginTop: 10,
        marginBottom: 8,
        paddingHorizontal: 10,
        borderRadius: 23,
        backgroundColor: "#171717",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
      }}
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.key;

        return (
          <TouchableOpacity
            key={tab.key}
            activeOpacity={0.75}
            onPress={() => onTabPress?.(tab.key)}
            style={{
              flex: 1,
              height: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon
              size={23}
              color={active ? "#FFE5CF" : "#84909F"}
              strokeWidth={active ? 2.4 : 1.8}
            />

            <Text
              style={{
                marginTop: 5,
                fontSize: 12,
                color: active ? "#FFE5CF" : "#84909F",
                fontFamily: active ? "Inter-SemiBold" : "Inter-Regular",
              }}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default memo(RecoveryBottomTab);
