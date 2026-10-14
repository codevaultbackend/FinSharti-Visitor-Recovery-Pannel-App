import React, { memo } from "react";
import { View } from "react-native";
import ShimmerPlaceholder from "../../../components/common/Loader/ShimmerPlaceholder";
 

 

const BankAccountSkeleton = () => {
  return (
    <View>
      {[0, 1, 2].map((item) => (
        <View
          key={item}
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: "#F0F0F0",
          }}
        >
          {/* BANK HEADER */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <ShimmerPlaceholder
              width={64}
              height={64}
              borderRadius={14}
            />

            <View
              style={{
                flex: 1,
                marginLeft: 12,
              }}
            >
              <ShimmerPlaceholder
                width="85%"
                height={16}
                borderRadius={6}
              />

              <ShimmerPlaceholder
                width="55%"
                height={12}
                borderRadius={5}
                style={{ marginTop: 9 }}
              />

              {item === 0 && (
                <ShimmerPlaceholder
                  width={130}
                  height={22}
                  borderRadius={6}
                  style={{ marginTop: 7 }}
                />
              )}
            </View>
          </View>

          {/* ACCOUNT DETAILS */}
          <View
            style={{
              backgroundColor: "#F8FAFD",
              borderRadius: 13,
              padding: 15,
              borderWidth: 1,
              borderColor: "#EDF1F6",
            }}
          >
            <ShimmerPlaceholder
              width={115}
              height={12}
              borderRadius={5}
            />

            <ShimmerPlaceholder
              width="75%"
              height={17}
              borderRadius={5}
              style={{ marginTop: 9 }}
            />

            <View
              style={{
                height: 1,
                backgroundColor: "#E8EDF4",
                marginVertical: 13,
              }}
            />

            <View
              style={{
                flexDirection: "row",
                gap: 20,
              }}
            >
              <View style={{ flex: 1 }}>
                <ShimmerPlaceholder
                  width={65}
                  height={11}
                  borderRadius={4}
                />

                <ShimmerPlaceholder
                  width={95}
                  height={14}
                  borderRadius={5}
                  style={{ marginTop: 8 }}
                />
              </View>

              <View style={{ flex: 1 }}>
                <ShimmerPlaceholder
                  width={75}
                  height={11}
                  borderRadius={4}
                />

                <ShimmerPlaceholder
                  width={100}
                  height={14}
                  borderRadius={5}
                  style={{ marginTop: 8 }}
                />
              </View>
            </View>
          </View>

          {/* ACTIONS */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 15,
            }}
          >
            <ShimmerPlaceholder
              width={155}
              height={32}
              borderRadius={7}
            />

            <ShimmerPlaceholder
              width={43}
              height={32}
              borderRadius={7}
            />
          </View>
        </View>
      ))}
    </View>
  );
};

export default memo(BankAccountSkeleton);