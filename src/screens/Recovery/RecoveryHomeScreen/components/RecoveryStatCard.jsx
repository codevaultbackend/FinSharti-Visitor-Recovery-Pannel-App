
import React, { memo } from "react";
import { View, Text } from "react-native";

import {
  PersonStanding,
  FileWarning,
  ClipboardList,
  ContactRound,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";
import ShimmerPlaceholder from "../../../../components/common/Loader/ShimmerPlaceholder";

const ICONS = {
  today: PersonStanding,
  overdue: FileWarning,
  pending: ContactRound,
  assigned: ClipboardList,
};

const RecoveryStatCard = ({
  type,
  value,
  title,
  loading = false,
}) => {
  const Icon = ICONS[type] || ClipboardList;

  return (
    <View
      style={{
        width: "48.5%",
        minHeight: 156,
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
        padding: 16,
        marginBottom: 0,
        borderWidth: 0.4,
        borderColor: "#F0F0F0",
        ...theme.shadows.card,
      }}
    >
      {/* ICON */}
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 13,
          backgroundColor: "#FFF0DC",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 9,
        }}
      >
        <Icon
          size={23}
          color="#FF571A"
          strokeWidth={1.7}
        />
      </View>

      {/* DYNAMIC VALUE */}
      {loading ? (
        <ShimmerPlaceholder
          width={58}
          height={24}
          borderRadius={6}
        />
      ) : (
        <Text
          style={{
            fontSize: 22,
            lineHeight: 28,
            color: "#172033",
            fontFamily: theme.fonts.bold,
          }}
        >
          {value ?? 0}
        </Text>
      )}

      {/* TITLE */}
      <Text
        numberOfLines={2}
        style={{
          marginTop: 4,
          fontSize: 15,
          lineHeight: 21,
          color: "#344258",
          fontFamily: theme.fonts.semiBold,
        }}
      >
        {title}
      </Text>
    </View>
  );
};

export default memo(RecoveryStatCard);
