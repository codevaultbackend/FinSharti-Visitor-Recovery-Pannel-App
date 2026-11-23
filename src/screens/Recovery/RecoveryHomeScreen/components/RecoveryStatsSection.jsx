
import React, { memo } from "react";
import { View } from "react-native";

import RecoveryStatCard from "./RecoveryStatCard";

const RecoveryStatsSection = ({
  stats = {},
  loading = false,
}) => {
  return (
    <View
      style={{
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: 16,
        marginBottom: 20,
      }}
    >
      <RecoveryStatCard
        type="today"
        value={stats.todayVisits}
        title="Today Visit"
        loading={loading}
      />

      <RecoveryStatCard
        type="overdue"
        value={stats.totalOverdueCases}
        title="Total Overdue Cases"
        loading={loading}
      />

      <RecoveryStatCard
        type="pending"
        value={stats.pendingPTP}
        title="Pending PTP"
        loading={loading}
      />

      <RecoveryStatCard
        type="assigned"
        value={stats.totalAssignedCases}
        title="Total Assigned Case"
        loading={loading}
      />
    </View>
  );
};

export default memo(RecoveryStatsSection);
