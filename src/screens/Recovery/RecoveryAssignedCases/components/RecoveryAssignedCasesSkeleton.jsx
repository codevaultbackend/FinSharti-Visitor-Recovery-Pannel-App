import React, { memo } from "react";

import { View } from "react-native";

const SkeletonBlock = ({ width, height, radius = 8 }) => (
  <View
    style={{
      width,
      height,
      borderRadius: radius,
      backgroundColor: "#E9EEF3",
    }}
  />
);

const RecoveryAssignedCasesSkeleton = () => {
  return (
    <View
      style={{
        minHeight: 86,
        paddingHorizontal: 15,
        paddingVertical: 13,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#EEF1F5",
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
      }}
    >
      <SkeletonBlock width={54} height={54} radius={27} />

      <View style={{ flex: 1, marginLeft: 14 }}>
        <SkeletonBlock width="70%" height={13} />

        <View style={{ marginTop: 9 }}>
          <SkeletonBlock width="45%" height={11} />
        </View>

        <View style={{ marginTop: 7 }}>
          <SkeletonBlock width="35%" height={9} />
        </View>
      </View>

      <SkeletonBlock width={68} height={32} radius={9} />

      <View style={{ marginLeft: 8 }}>
        <SkeletonBlock width={8} height={18} />
      </View>
    </View>
  );
};

export default memo(RecoveryAssignedCasesSkeleton);