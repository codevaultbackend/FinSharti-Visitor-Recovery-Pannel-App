
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { ArrowLeft } from '../../../../components/common/HugeiconsCompat.jsx';
import { useNavigation } from "@react-navigation/native";

import { theme } from "../../../../theme";

const VisitorHelpSupportHeader = ({
  title = "Help & Support",
}) => {
  const navigation = useNavigation();

  return (
    <View
      style={{
        height: 64,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: theme.spacing.xxl,
      }}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => navigation.goBack()}
        style={{
          position: "absolute",
          left: theme.spacing.xxl,
          width: 45,
          height: 45,
          borderRadius: 26,
          backgroundColor: theme.colors.white,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ArrowLeft
          size={25}
          color="#171717"
          strokeWidth={2.2}
        />
      </TouchableOpacity>

      <Text
        style={{
          fontSize: 21,
          fontFamily: theme.fonts.semiBold,
          color: "#111111",
          textAlign: "center",
        }}
      >
        {title}
      </Text>
    </View>
  );
};

export default VisitorHelpSupportHeader;
