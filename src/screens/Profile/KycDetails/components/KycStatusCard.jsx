
import React, { memo } from "react";
import { View, Text } from "react-native";

import {
  CalendarCheck2,
  UserRoundX,
  BadgeCheck,
  CircleX,
} from "lucide-react-native";

import { theme } from "../../../../theme";
import ShimmerPlaceholder from "../../../../components/common/Loader/ShimmerPlaceholder";

const KycStatusCard = ({
  loading = false,
  status = "PENDING",
  lastUpdated = "",
  profileStatus,
}) => {
  // Normalize API status
  const normalizedStatus = String(status ?? "")
    .trim()
    .toUpperCase();

  const isVerified = normalizedStatus === "VERIFIED";

  const colors = isVerified
    ? {
        background: "#FCEDD6",
        border: "#FFFFFF",
        circleOuter: "#FFB18F",
        circleInner: "#EA580C",
        heading: "#172033",
      }
    : {
        background: "#FFF0F0",
        border: "#DC2626",
        circleOuter: "#FFB1A6",
        circleInner: "#BE2026",
        heading: "#172033",
      };

  const badgeText =
    profileStatus ||
    (isVerified ? "Active Profile" : "KYC Pending");

  return (
    <View
      style={{
        backgroundColor: loading
          ? "#F5F5F5"
          : colors.background,
        borderWidth: 1,
        borderColor: loading
          ? "#F5F5F5"
          : colors.border,
        borderRadius: 18,
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 30,
        marginTop: 16,
        marginBottom: 16,

        // Soft, evenly distributed shadow
        shadowColor: "#A87543",
        shadowOffset: {
          width: 0,
          height: 0,
        },
        shadowOpacity: 0.14,
        shadowRadius: 12,
        elevation: 5,
      }}
    >
      {/* STATUS ICON */}
      {loading ? (
        <ShimmerPlaceholder
          width={92}
          height={92}
          borderRadius={46}
        />
      ) : (
        <View
          style={{
            width: 92,
            height: 92,
            borderRadius: 46,
            backgroundColor: colors.circleOuter,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: colors.circleInner,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 2,
              borderColor: "#FFFFFF",
            }}
          >
            {isVerified ? (
              <CalendarCheck2
                size={36}
                color="#FFFFFF"
                strokeWidth={1.8}
              />
            ) : (
              <UserRoundX
                size={36}
                color="#FFFFFF"
                strokeWidth={1.8}
              />
            )}
          </View>
        </View>
      )}

      {/* KYC STATUS TEXT */}
      {loading ? (
        <ShimmerPlaceholder
          width={190}
          height={18}
          borderRadius={6}
          style={{ marginTop: 18 }}
        />
      ) : (
        <Text
          style={{
            marginTop: 18,
            color: colors.heading,
            fontSize: 16,
            textAlign: "center",
            fontFamily: theme.fonts.bold,
          }}
        >
          KYC Status : {isVerified ? "Verified" : "Not Verified"}
        </Text>
      )}

      {/* PROFILE STATUS BADGE */}
      {loading ? (
        <ShimmerPlaceholder
          width={144}
          height={27}
          borderRadius={20}
          style={{ marginTop: 10 }}
        />
      ) : (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 10,
            paddingHorizontal: 14,
            paddingVertical: 5,
            minWidth: 144,
            borderRadius: 20,

            // Same badge design in both states
            backgroundColor: isVerified
              ? "#FFF1E5"
              : "#FFF0F0",
            borderWidth: 1,
            borderColor: isVerified
              ? "#FFE0BC"
              : "#FECACA",
          }}
        >
          {isVerified ? (
            <BadgeCheck
              size={14}
              color="#FFFFFF"
              fill="#FF5F2E"
              strokeWidth={2}
            />
          ) : (
            <CircleX
              size={14}
              color="#DC2626"
              strokeWidth={2}
            />
          )}

          <Text
            style={{
              marginLeft: 5,
              color: isVerified
                ? "#F05A24"
                : "#DC2626",
              fontSize: 12,
              fontFamily: theme.fonts.medium,
            }}
          >
            {badgeText}
          </Text>
        </View>
      )}
    </View>
  );
};

export default memo(KycStatusCard);
 