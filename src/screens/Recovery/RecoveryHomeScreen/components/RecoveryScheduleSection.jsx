
import React, { memo } from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { theme } from "../../../../theme";
import RecoveryScheduleCard from "./RecoveryScheduleCard";

const RecoveryScheduleSection = ({
  schedule = [],
  onSeeAll,
  onItemPress,
}) => {
  if (!schedule.length) return null;

  return (
    <View style={{ marginBottom: 26 }}>
      {/* HEADER */}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 13,
        }}
      >
        <Text
          style={{
            fontSize: 17,
            lineHeight: 23,
            color: "#111827",
            fontFamily: theme.fonts.bold,
          }}
        >
          Today’s Schedule
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onSeeAll}
          hitSlop={{
            top: 8,
            bottom: 8,
            left: 8,
            right: 8,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: "#FF571A",
              fontFamily: theme.fonts.semiBold,
            }}
          >
            See All
          </Text>
        </TouchableOpacity>
      </View>

      {/* CARD */}

      {/* {schedule.map((item, index) => (
        <RecoveryScheduleCard
          key={String(item?.id || item?._id || index)}
          item={item}
          onPress={onItemPress}
        />
      ))} */}
    </View>
  );
};

export default memo(RecoveryScheduleSection);
