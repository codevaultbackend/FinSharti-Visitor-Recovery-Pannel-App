import React, { memo } from "react";

import {
  View,
  Text,
} from "react-native";

import {
  PersonStanding,
  ClipboardCheck,
  ContactRound,
  ClipboardList,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

import ShimmerPlaceholder from "../../../../components/common/Loader/ShimmerPlaceholder";

const StatCard = ({
  icon: Icon,
  title,
  value,
  loading = false,
}) => {
  return (
    <View
      style={{
        
        width: "48.5%",
        minHeight: 156,
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
        padding: 16,
        marginBottom: 8,
        borderWidth: 0.4,
        borderColor: "#F0F0F0",
        ...theme.shadows.card,
      }}
    >
      {/* ICON CONTAINER */}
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

      {/* VALUE */}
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
          fontSize: 16,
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

const VisitorHomeScreenStats = ({
  summary,
  loading = false,
}) => {
  const stats = [
    {
      key: "visits",
      title: "Total Visit",
      value: summary?.totalAssigned ?? 0,
      icon: PersonStanding,
    },
    {
      key: "completed",
      title: "Total Completed",
      value: summary?.submitted ?? 0,
      icon: ClipboardCheck,
    },
    {
      key: "rejected",
      title: "Total Rejected",
      value: summary?.totalRejected ?? summary?.rejected ?? 0,
      icon: ContactRound,
    },
    {
      key: "assigned",
      title: "Total Assigned Case",
      value: summary?.assigned ?? 0,
      icon: ClipboardList,
    },
  ];

  return (
    <View
      style={{
        paddingHorizontal: 16,
        paddingTop: 4,
        
      }}
    >
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
           
        }}
      >
        {stats.map((item ,index) => (
          <StatCard
            key={item.key}
            icon={item.icon}
            title={item.title}
            value={item.value}
            loading={loading}
          />
        ))}
      </View>
    </View>
  );
};

export default memo(VisitorHomeScreenStats);