import React, { memo } from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { RefreshCw } from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const RecoveryAssignedCasesRetry = ({
  onRetry,
  loading = false,
}) => {
  return (
    <View
      style={{
        paddingHorizontal: 25,
        paddingVertical: 35,
        alignItems: "center",
      }}
    >
      <Text
        style={{
          fontSize: 15,
          color: "#172033",
          fontFamily: theme.fonts.semiBold,
        }}
      >
        Unable to load cases
      </Text>

      <Text
        style={{
          marginTop: 6,
          fontSize: 12,
          lineHeight: 18,
          color: "#718096",
          fontFamily: theme.fonts.regular,
          textAlign: "center",
        }}
      >
        Please check your connection and try again.
      </Text>

      <TouchableOpacity
        onPress={onRetry}
        disabled={loading}
        activeOpacity={0.8}
        style={{
          marginTop: 16,
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#FFF0E8",
          borderRadius: 12,
          paddingHorizontal: 18,
          paddingVertical: 11,
          opacity: loading ? 0.65 : 1,
        }}
      >
        <RefreshCw size={15} color="#FF571A" />

        <Text
          style={{
            marginLeft: 7,
            color: "#FF571A",
            fontFamily: theme.fonts.semiBold,
            fontSize: 13,
          }}
        >
          {loading ? "Retrying..." : "Retry"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default memo(RecoveryAssignedCasesRetry);