import React from "react";

import {
  View,
  Text,
} from "react-native";

import {
  Headphones,
  Phone,
  Mail,
  MessageCircle,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

import VisitorContactRow from "./VisitorContactRow";

const VisitorContactInformationCard = () => {
  return (
    <View
      style={{
        backgroundColor: theme.colors.white,
        borderRadius: 20,
        padding: theme.spacing.lg,
      }}
    >
      {/* CARD HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: theme.spacing.lg,
        }}
      >
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: "#FFF0DB",
            alignItems: "center",
            justifyContent: "center",
            marginRight: theme.spacing.md,
          }}
        >
          <Headphones
            size={25}
            color="#F45100"
            strokeWidth={1.9}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: theme.typography.b1,
              fontFamily: theme.fonts.semiBold,
              color: "#172033",
            }}
          >
            Contact Information
          </Text>

          <Text
            style={{
              fontSize: theme.typography.b2,
              lineHeight: 20,
              fontFamily: theme.fonts.regular,
              color: theme.colors.gray700,
              marginTop: theme.spacing.xs,
            }}
          >
            Reach out to us through any of these channels.
          </Text>
        </View>
      </View>

      {/* PHONE */}
      <VisitorContactRow
        icon={Phone}
        label="Phone"
        value="+91 123 456 7890"
        subtitle="Mon-Sat, 9 AM - 6 PM"
        type="phone"
        contactValue="+911234567890"
      />

      {/* EMAIL */}
      <VisitorContactRow
        icon={Mail}
        label="Email"
        value="support@financeapp.com"
        type="email"
        contactValue="support@financeapp.com"
      />

      {/* WHATSAPP */}
      <VisitorContactRow
        icon={MessageCircle}
        label="WhatsApp"
        value="+91 987 654 3210"
        type="whatsapp"
        contactValue="919876543210"
        isLast
      />
    </View>
  );
};

export default VisitorContactInformationCard;