
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  Plus,
  Minus,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const VisitorFAQItem = ({
  item,
  expanded,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={{
        backgroundColor: theme.colors.white,
        borderRadius: 15,
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.lg,
        marginBottom: theme.spacing.sm,
      }}
    >
      {/* QUESTION */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            flex: 1,
            fontSize: theme.typography.b2,
            lineHeight: 22,
            fontFamily: theme.fonts.bold,
            color: theme.colors.gray900,
            marginRight: theme.spacing.md,
          }}
        >
          {item.question}
        </Text>

        {expanded ? (
          <Minus
            size={21}
            color={theme.colors.gray900}
            strokeWidth={2.5}
          />
        ) : (
          <Plus
            size={21}
            color={theme.colors.gray900}
            strokeWidth={2.5}
          />
        )}
      </View>

      {/* ANSWER */}
      {expanded && (
        <Text
          style={{
            fontSize: theme.typography.b2,
            lineHeight: 21,
            fontFamily: theme.fonts.regular,
            color: theme.colors.gray700,
            marginTop: theme.spacing.md,
            paddingRight: theme.spacing.md,
          }}
        >
          {item.answer}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default VisitorFAQItem;
