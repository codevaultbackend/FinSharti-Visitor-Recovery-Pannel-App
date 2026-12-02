
import React from "react";

import {
  View,
  Text,
} from "react-native";

import { Ionicons } from '../../../../components/common/HugeiconsCompat.jsx';

import {
  theme,
} from "../../../../theme";

const VisitorCurrentAddressCard = ({ profile }) => {

  const address = [
    profile?.street,
    profile?.city,
    profile?.state,
    profile?.country,
    profile?.pincode,
  ]
    .filter((item) => item && item.trim())
    .join(", ");

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#FFD0BE",
        borderRadius: 18,
        padding: 16,
        marginBottom: 16,
      }}
    >
      {/* HEADER */}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 45,
            height: 45,
            borderRadius: 12,
            backgroundColor: "#FFF5EC",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 13,
          }}
        >
          <Ionicons
            name="location-outline"
            size={23}
            color="#FF6638"
          />
        </View>

        <View>
          <Text
            style={{
              fontSize: 16,
              fontFamily: theme.fonts.semiBold,
              color: "#111827",
            }}
          >
            Current Address
          </Text>

          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fonts.regular,
              color: "#94A3B8",
              marginTop: 3,
            }}
          >
            Your current address
          </Text>
        </View>
      </View>

      {/* DIVIDER */}

      <View
        style={{
          height: 1,
          backgroundColor: "#F1F2F4",
          marginVertical: 16,
        }}
      />

      {/* ADDRESS */}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: "#F5F6F7",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 12,
          }}
        >
          <Ionicons
            name="home-outline"
            size={20}
            color="#475467"
          />
        </View>

        <Text
          style={{
            flex: 1,
            fontSize: 14,
            lineHeight: 22,
            fontFamily: theme.fonts.regular,
            color: "#64748B",
          }}
        >
          {address || "-"}
        </Text>
      </View>
    </View>
  );
};

export default VisitorCurrentAddressCard;
