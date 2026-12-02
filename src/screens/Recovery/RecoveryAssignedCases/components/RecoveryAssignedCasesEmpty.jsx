import React, { memo } from "react";

import {
  View,
  Text,
} from "react-native";

import {
  SearchX,
  ClipboardList,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const RecoveryAssignedCasesEmpty = ({
  searching = false,
}) => {
  const Icon = searching ? SearchX : ClipboardList;

  return (
    <View
      style={{
        flex: 1,
        minHeight: 260,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 30,
      }}
    >
      <View
        style={{
          width: 70,
          height: 70,
          borderRadius: 35,
          backgroundColor: "#FFF0E8",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={29} color="#FF6828" strokeWidth={1.7} />
      </View>

      <Text
        style={{
          marginTop: 16,
          fontSize: 16,
          color: "#172033",
          fontFamily: theme.fonts.semiBold,
          textAlign: "center",
        }}
      >
        {searching ? "No matching cases found" : "No assigned cases"}
      </Text>

      <Text
        style={{
          marginTop: 7,
          fontSize: 13,
          lineHeight: 20,
          color: "#718096",
          fontFamily: theme.fonts.regular,
          textAlign: "center",
        }}
      >
        {searching
          ? "Try changing your search or filters to find a case."
          : "You currently don't have any assigned cases."}
      </Text>
    </View>
  );
};

export default memo(RecoveryAssignedCasesEmpty);