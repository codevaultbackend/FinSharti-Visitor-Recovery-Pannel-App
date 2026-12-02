import React, { memo } from "react";

import {
  TouchableOpacity,
  View,
  Text,
} from "react-native";

import { SlidersHorizontal } from '../../../../components/common/HugeiconsCompat.jsx';

const RecoveryCasesFilterButton = ({
  onPress,
  count = 0,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={{
        width: 52,
        height: 52,
        marginLeft: 12,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E3EAF2",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <SlidersHorizontal
        size={21}
        color="#52647D"
        strokeWidth={1.7}
      />

      {count > 0 && (
        <View
          style={{
            position: "absolute",
            top: 4,
            right: 4,
            minWidth: 17,
            height: 17,
            borderRadius: 9,
            backgroundColor: "#FF6828",
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 3,
          }}
        >
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 9,
              fontWeight: "700",
            }}
          >
            {count}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default memo(RecoveryCasesFilterButton);