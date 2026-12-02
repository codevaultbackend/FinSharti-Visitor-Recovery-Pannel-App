
import React from "react";

import {
  View,
  Text,
} from "react-native";

import { Ionicons } from '../../../../components/common/HugeiconsCompat.jsx';

import {
  theme,
} from "../../../../theme";

const VisitorContactDetailsCard = ({ profile }) => {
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
            name="call-outline"
            size={22}
            color="#FF6638"
          />
        </View>

        <View>
          <Text
            style={{
              fontSize: 16,
              fontFamily: theme.fonts.bold,
              color: "#111827",
            }}
          >
            Contact details
          </Text>

          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fonts.medium,
              color: "#64748B",
             
            }}
          >
            How we can reach you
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

      {/* EMAIL ADDRESS */}

      <Text
        style={{
          fontSize: 14,
          fontFamily: theme.fonts.regular,
          color: "#64748B",
        }}
      >
        Email Address
      </Text>

      <Text
        style={{
          fontSize: 15,
          fontFamily: theme.fonts.semiBold,
          color: "#111111",
       
        }}
      >
        {profile?.email || "-"}
      </Text>

      {/* PHONE NUMBER */}

      <Text
        style={{
          fontSize: 14,
          fontFamily: theme.fonts.medium,
          color: "#64748B",
          marginTop: 20,
        }}
      >
        Phone Number
      </Text>

      <Text
        style={{
          fontSize: 16,
          fontFamily: theme.fonts.semiBold,
          color: "#111111",
        
        }}
      >
        {profile?.mobile || "-"}
      </Text>
    </View>
  );
};

export default VisitorContactDetailsCard;
