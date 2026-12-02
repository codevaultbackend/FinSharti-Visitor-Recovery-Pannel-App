import React, { memo } from "react";

import {
  View,
  TextInput,
} from "react-native";

import { Search } from '../../../../components/common/HugeiconsCompat.jsx';

const RecoveryCasesSearchBar = ({
  value,
  onChangeText,
  placeholder = "Search by Loan ID, Name......",
}) => {
  return (
    <View
      style={{
        flex: 1,
        height: 52,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E3EAF2",
        borderRadius: 14,
        paddingHorizontal: 14,
      }}
    >
      <Search size={19} color="#64748B" />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#718096"
        returnKeyType="search"
        autoCorrect={false}
        style={{
          flex: 1,
          marginLeft: 9,
          paddingVertical: 0,
          fontSize: 13,
          color: "#172033",
        }}
      />
    </View>
  );
};

export default memo(RecoveryCasesSearchBar);