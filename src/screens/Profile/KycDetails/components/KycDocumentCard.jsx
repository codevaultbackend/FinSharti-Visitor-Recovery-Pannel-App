import React, { memo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  BadgeCheck,
  CircleX,
} from "lucide-react-native";

import { theme } from "../../../../theme";
import ShimmerPlaceholder from "../../../../components/common/Loader/ShimmerPlaceholder";

const KycDocumentCard = ({
  title,
  subtitle,
  icon,
  verified,
  loading,
  onPress,
}) => {
  const Icon = icon;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={loading}
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
        paddingHorizontal: 17,
        paddingVertical: 16,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#FFF9F2",
      }}
    >
      {/* LEFT: DOCUMENT ICON */}
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 9,
          backgroundColor: "#F36B21",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {Icon && (
          <Icon
            size={22}
            color="#FFFFFF"
            strokeWidth={2}
          />
        )}
      </View>

      {/* CENTER: DOCUMENT DETAILS */}
      <View
        style={{
          flex: 1,
          minWidth: 0,
          marginLeft: 13,
          marginRight: 8,
        }}
      >
        <Text
          numberOfLines={1}
          style={{
            color: "#172033",
            fontSize: 16,
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {title}
        </Text>

        {loading ? (
          <ShimmerPlaceholder
            width={110}
            height={12}
            borderRadius={6}
            style={{ marginTop: 6 }}
          />
        ) : (
          <Text
            numberOfLines={1}
            style={{
              color: "#718096",
              fontSize: 12,
              fontFamily: theme.fonts.medium,
            }}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {/* RIGHT: VERIFICATION STATUS */}
      {loading ? (
        <ShimmerPlaceholder
          width={87}
          height={30}
          borderRadius={8}
        />
      ) : (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
            backgroundColor: verified
              ? "#E5F8EF"
              : "#FEF2F2",
            borderWidth: 1,
            borderColor: verified
              ? "#8CE2BB"
              : "#FECACA",
            borderRadius: 8,
            paddingHorizontal: 8,
            paddingVertical: 5,
          }}
        >
          {verified ? (
            <BadgeCheck
              size={14}
              color="#FFFFFF"
              fill="#008F5A"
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
              color: verified ? "#008F5A" : "#DC2626",
              fontSize: 12,
              fontFamily: theme.fonts.semiBold,
            }}
          >
            {verified ? "Verified" : "Not Verified"}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default memo(KycDocumentCard);
