
import React from "react";

import { View } from "react-native";

import { theme } from "../../../../theme";

const SkeletonLine = ({
  width,
  height = 13,
}) => (
  <View
    style={{
      width,
      height,
      borderRadius: 6,
      backgroundColor: "#E8EBEF",
    }}
  />
);

const SkeletonCard = () => (
  <View
    style={{
      flexDirection: "row",
      alignItems: "flex-start",
      backgroundColor: theme.colors.white,
      borderRadius: 16,
      padding: 16,
      marginBottom: 10,
      minHeight: 125,
    }}
  >
    <View
      style={{
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#E8EBEF",
        marginRight: 14,
      }}
    />

    <View style={{ flex: 1 }}>
      <SkeletonLine width="65%" height={16} />

      <View style={{ height: 12 }} />

      <SkeletonLine width="95%" />

      <View style={{ height: 7 }} />

      <SkeletonLine width="75%" />

      <View
        style={{
          flexDirection: "row",
          gap: 8,
          marginTop: 13,
        }}
      >
        <View
          style={{
            width: 48,
            height: 21,
            borderRadius: 20,
            backgroundColor: "#E8EBEF",
          }}
        />

        <View
          style={{
            width: 88,
            height: 21,
            borderRadius: 20,
            backgroundColor: "#E8EBEF",
          }}
        />
      </View>
    </View>
  </View>
);

const RecoveryNotificationSkeleton = () => {
  return (
    <View style={{ paddingTop: 16 }}>
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </View>
  );
};

export default RecoveryNotificationSkeleton;

 
 
