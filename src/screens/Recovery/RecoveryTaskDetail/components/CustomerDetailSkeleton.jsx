
import React, { memo } from "react";
import { View } from "react-native";
import ShimmerPlaceholder from "../../../../components/common/Loader/ShimmerPlaceholder";

const CustomerDetailSkeleton = () => {
  return (
    <View style={{ flex: 1 }}>
      {/* PROFILE SKELETON */}
      <View
        style={{
          marginHorizontal: 16,
          marginTop: 12,
          padding: 20,
          backgroundColor: "#FFFFFF",
          borderRadius: 17,
          alignItems: "center",
        }}
      >
        <ShimmerPlaceholder width={94} height={94} borderRadius={47} />
        <ShimmerPlaceholder
          width={150}
          height={17}
          borderRadius={6}
          style={{ marginTop: 15 }}
        />
        <ShimmerPlaceholder
          width={105}
          height={13}
          borderRadius={5}
          style={{ marginTop: 8 }}
        />
        <ShimmerPlaceholder
          width={155}
          height={25}
          borderRadius={15}
          style={{ marginTop: 10 }}
        />

        <View
          style={{
            flexDirection: "row",
            width: "100%",
            justifyContent: "space-between",
            marginTop: 22,
          }}
        >
          {[1, 2, 3, 4].map((item) => (
            <ShimmerPlaceholder
              key={item}
              width="23%"
              height={85}
              borderRadius={13}
            />
          ))}
        </View>
      </View>

      {/* TABS SKELETON */}
      <ShimmerPlaceholder
        width="92%"
        height={51}
        borderRadius={28}
        style={{ marginHorizontal: 16, marginTop: 16 }}
      />

      {/* DETAIL CARD SKELETON */}
      <View
        style={{
          marginHorizontal: 16,
          marginTop: 15,
          padding: 17,
          backgroundColor: "#FFFFFF",
          borderRadius: 17,
        }}
      >
        {[1, 2, 3, 4, 5, 6, 7].map((item) => (
          <View
            key={item}
            style={{
              height: 51,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottomWidth: 1,
              borderBottomColor: "#F1F3F5",
            }}
          >
            <ShimmerPlaceholder width="35%" height={13} borderRadius={5} />
            <ShimmerPlaceholder width="25%" height={13} borderRadius={5} />
          </View>
        ))}
      </View>
    </View>
  );
};

export default memo(CustomerDetailSkeleton);
