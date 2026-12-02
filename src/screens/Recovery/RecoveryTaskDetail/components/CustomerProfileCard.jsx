
import React, { memo, useCallback } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";

import {
  Phone,
  MessageCircle,
  Mail,
  MoreHorizontal,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const CustomerProfileCard = ({ customer = {} }) => {
  const mobile = String(customer?.mobile || "").replace(/\s+/g, "");
  const email = customer?.email || "";

  const openLink = useCallback(async (url) => {
    if (!url || url.endsWith(":")) {
      Alert.alert(
        "Unavailable",
        "Customer contact details are not available."
      );
      return;
    }

    try {
      const supported = await Linking.canOpenURL(url);

      if (!supported) {
        Alert.alert(
          "Unavailable",
          "This action is not supported on your device."
        );
        return;
      }

      await Linking.openURL(url);
    } catch {
      Alert.alert("Error", "Unable to open this application.");
    }
  }, []);

  const handleCall = () => openLink(`tel:${mobile}`);

  const handleSMS = () => openLink(`sms:${mobile}`);

  const handleWhatsApp = () => {
    const whatsappNumber = mobile.replace(/\D/g, "");

    if (!whatsappNumber) {
      Alert.alert("Unavailable", "Customer mobile number is missing.");
      return;
    }

    const formattedNumber = whatsappNumber.startsWith("91")
      ? whatsappNumber
      : `91${whatsappNumber}`;

    openLink(`https://wa.me/${formattedNumber}`);
  };

  const handleEmail = () => openLink(`mailto:${email}`);

  const actions = [
    {
      id: "call",
      title: "Calling",
      color: "#10B981",
      background: "#EAFBF4",
      onPress: handleCall,
    },
    {
      id: "sms",
      title: "Send SMS",
      color: "#3B82F6",
      background: "#EEF5FF",
      onPress: handleSMS,
    },
    {
      id: "whatsapp",
      title: "WhatsApp",
      color: "#00C853",
      background: "#EDFBF2",
      onPress: handleWhatsApp,
    },
    {
      id: "email",
      title: "Email",
      color: "#A855F7",
      background: "#F7F0FF",
      onPress: handleEmail,
    },
  ];

  const renderActionIcon = (action) => {
    switch (action.id) {
      case "call":
        return (
          <Phone
            size={22}
            color={action.color}
            fill={action.color}
            strokeWidth={1.5}
          />
        );

      case "sms":
        return (
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MessageCircle
              size={25}
              color={action.color}
              fill={action.color}
              strokeWidth={1.5}
            />

            <MoreHorizontal
              size={15}
              color="#FFFFFF"
              strokeWidth={3}
              style={{
                position: "absolute",
              }}
            />
          </View>
        );

      case "whatsapp":
        return (
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MessageCircle
              size={24}
              color={action.color}
              strokeWidth={2}
            />

            <Phone
              size={11}
              color={action.color}
              fill={action.color}
              strokeWidth={1.5}
              style={{
                position: "absolute",
                transform: [{ rotate: "-12deg" }],
              }}
            />
          </View>
        );

      case "email":
        return (
          <Mail
            size={24}
            color="#A855F7"
            fill="#A855F7"
            strokeWidth={1.5}
          />
        );

      default:
        return null;
    }
  };

  return (
    <View
      style={{
        marginHorizontal: 16,
        marginTop: 12,
        paddingHorizontal: 17,
        paddingTop: 24,
        paddingBottom: 16,
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
        alignItems: "center",
      }}
    >
      {/* PROFILE AVATAR */}
      <View
        style={{
          width: 96,
          height: 96,
          borderRadius: 48,
          borderWidth: 3,
          borderColor: "#FFB49B",
          padding: 3,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFFFFF",
        }}
      >
        <View
          style={{
            flex: 1,
            width: "100%",
            borderRadius: 45,
            backgroundColor: "#172033",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* AVATAR HEAD */}
          <View
            style={{
              position: "absolute",
              top: 15,
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: "#344256",
            }}
          />

          {/* AVATAR BODY */}
          <View
            style={{
              position: "absolute",
              bottom: 10,
              width: 56,
              height: 22,
              borderTopLeftRadius: 30,
              borderTopRightRadius: 30,
              backgroundColor: "#344256",
            }}
          />
        </View>
      </View>

      {/* CUSTOMER NAME */}
      <Text
        numberOfLines={1}
        style={{
          marginTop: 12,
          fontSize: 16,
          color: "#172033",
          fontFamily: theme.fonts.bold,
        }}
      >
        {customer?.fullName || "Parth Sarthi Singh"}
      </Text>

      {/* CUSTOMER ID */}
      <Text
        style={{
          marginTop: 4,
          fontSize: 13,
          color: "#64748B",
          fontFamily: theme.fonts.semiBold,
        }}
      >
        {customer?.customerId || "LN202601234"}
      </Text>

      {/* STATUS AND LOAN TYPE */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          marginTop: 9,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 12,
            paddingVertical: 5,
            borderRadius: 20,
            backgroundColor: "#FFF0F1",
            borderWidth: 1,
            borderColor: "#FFD5D9",
          }}
        >
          <View
            style={{
              width: 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: "#E11D48",
              marginRight: 6,
            }}
          />

          <Text
            style={{
              fontSize: 11,
              color: "#F43F5E",
              fontFamily: theme.fonts.medium,
            }}
          >
            {customer?.status || "Overdue"}
          </Text>
        </View>

        <View
          style={{
            paddingHorizontal: 12,
            paddingVertical: 5,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: "#E8EDF3",
            backgroundColor: "#FFFFFF",
          }}
        >
          <Text
            style={{
              fontSize: 12,
              color: "#64748B",
              fontFamily: theme.fonts.medium,
            }}
          >
            {customer?.loanType || "Personal Loan"}
          </Text>
        </View>
      </View>

      {/* ACTION BUTTONS */}
      <View
        style={{
          flexDirection: "row",
          width: "100%",
          marginTop: 24,
          gap: 8,
        }}
      >
        {actions.map((action) => (
          <TouchableOpacity
            key={action.id}
            activeOpacity={0.75}
            onPress={action.onPress}
            style={{
              flex: 1,
              minHeight: 91,
              borderRadius: 15,
              borderWidth: 1,
              borderColor: "#EDF1F5",
              backgroundColor: "#FCFDFE",
              alignItems: "center",
              justifyContent: "center",
              paddingHorizontal: 3,
              paddingVertical: 9,
            }}
          >
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 13,
                backgroundColor: action.background,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {renderActionIcon(action)}
            </View>

            <Text
              numberOfLines={1}
              style={{
                marginTop: 6,
                fontSize: 11,
                color: "#172033",
                fontFamily: theme.fonts.semiBold,
              }}
            >
              {action.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default memo(CustomerProfileCard);
