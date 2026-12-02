
import React, { memo } from "react";
import { TouchableOpacity, Text } from "react-native";
import { Zap, Plus } from '../../../../../components/common/HugeiconsCompat.jsx';
import { theme } from "../../../../../theme";
 

const RecoveryActionButton = ({ onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={{
        position: "absolute",
        right: 18,
        bottom: 20,
        height: 52,
        paddingHorizontal: 18,
        borderRadius: 15,
        backgroundColor: "#FF6828",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        elevation: 6,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        zIndex: 20,
      }}
    >
      <Zap size={17} color="#FFFFFF" />

      <Text
        style={{
          marginLeft: 8,
          fontSize: 14,
          color: "#FFFFFF",
          fontFamily: theme.fonts.semiBold,
        }}
      >
        Actions
      </Text>

      <Plus
        size={17}
        color="#FFFFFF"
        style={{ marginLeft: 5 }}
      />
    </TouchableOpacity>
  );
};

export default memo(RecoveryActionButton);
