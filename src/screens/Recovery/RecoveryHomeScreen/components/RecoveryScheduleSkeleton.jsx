
import React, { memo } from "react";
import { View } from "react-native";

import ShimmerPlaceholder from "../../../../components/common/Loader/ShimmerPlaceholder";

const RecoveryScheduleSkeleton = () => {
  return (
    <View
      style={{
        minHeight: 86,
        paddingHorizontal: 15,
        paddingVertical: 13,
        borderRadius: 13,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#EEF1F5",
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
      }}
    >
      <ShimmerPlaceholder
        width={54}
        height={54}
        borderRadius={27}
      />

      <View
        style={{
          flex: 1,
          marginLeft: 14,
        }}
      >
        <ShimmerPlaceholder
          width={125}
          height={15}
          borderRadius={5}
        />

        <ShimmerPlaceholder
          width={105}
          height={12}
          borderRadius={5}
          style={{ marginTop: 9 }}
        />
      </View>

      <ShimmerPlaceholder
        width={82}
        height={32}
        borderRadius={9}
      />

      <ShimmerPlaceholder
        width={10}
        height={16}
        borderRadius={4}
        style={{ marginLeft: 12 }}
      />
    </View>
  );
};

export default memo(RecoveryScheduleSkeleton);
