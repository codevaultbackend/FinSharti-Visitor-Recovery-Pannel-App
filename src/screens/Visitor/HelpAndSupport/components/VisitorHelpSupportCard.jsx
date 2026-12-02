
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  ChevronRight,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const VisitorHelpSupportCard = ({
  title,
  description,
  icon: Icon,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={{
        flex: 1,
        minHeight: 248,
        backgroundColor: theme.colors.white,
        borderRadius: 18,
        padding: 16,
        justifyContent: "space-between",
      }}
    >
      <View>
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            backgroundColor: "#FFF0DB",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 14,
          }}
        >
          <Icon
            size={30}
            color="#F45100"
            strokeWidth={1.8}
          />
        </View>

        <Text
          style={{
            fontSize: 16,
            fontFamily: theme.fonts.bold,
            color: "#171717",
            marginBottom: 6,
          }}
        >
          {title}
        </Text>

        <Text
          style={{
            fontSize: 14,
            lineHeight: 20,
            fontFamily: theme.fonts.medium,
            color: "#64748B",
          }}
        >
          {description}
        </Text>
      </View>

      <View
        style={{
          alignSelf: "flex-end",
          width: 40,
          height: 40,
          borderRadius: 30,
          backgroundColor: "#FFF0DB",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ChevronRight
          size={23}
          color="#F45100"
          strokeWidth={2}
        />
      </View>
    </TouchableOpacity>
  );
};

export default VisitorHelpSupportCard;
