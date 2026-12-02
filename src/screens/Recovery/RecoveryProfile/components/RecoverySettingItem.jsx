
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  ChevronRight,
} from '../../../../components/common/HugeiconsCompat.jsx';

import {
  theme,
} from "../../../../theme/index.js";

const RecoverySettingItem = ({
  title,
  icon: Icon,
  onPress,
  isLast = false,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={{
        minHeight: 73,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 12,
        position: "relative",
      }}
    >
      {/* ICON */}

      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 11,
          backgroundColor: "#EF681F",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon
          size={22}
          color="#FFFFFF"
          strokeWidth={1.8}
        />
      </View>

      {/* TITLE */}

      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={{
          flex: 1,
          marginLeft: 16,
          color: "#617493",
          fontSize: 15,
          fontFamily: theme.fonts.medium,
        }}
      >
        {title}
      </Text>

      {/* ARROW */}

      <ChevronRight
        size={21}
        color="#657995"
        strokeWidth={2}
      />

      {/* DIVIDER */}

      {!isLast && (
        <View
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            borderBottomWidth: 1,
            borderBottomColor: "#E5E5E5",
            borderStyle: "dashed",
          }}
        />
      )}
    </TouchableOpacity>
  );
};

export default RecoverySettingItem;


 