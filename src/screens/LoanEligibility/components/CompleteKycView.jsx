import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";

import { ShieldCheck, LockKeyhole, Zap, ArrowRight } from "lucide-react-native";
import { theme } from "../../../theme";
import KycIllustration from '../assets/check-loan-eligibility-screen-2.png'
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";

const CompleteKycView = ({ onCompleteKyc }) => {
  const benefits = [
    { label: "Secure", Icon: ShieldCheck },
    { label: "100% Safe", Icon: LockKeyhole },
    { label: "Quick Process", Icon: Zap },
  ];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FAECD5",
      }}
    >
      <View
        style={{
          flex: 1,
          alignItems: "center",
          paddingHorizontal: 24,
          paddingTop: 45,
        }}
      >
        <Image
          source={KycIllustration}
          resizeMode="contain"
          style={{
            width: "100%",
            height: 290,
          }}
        />

        <Text
          style={{
            marginTop: 12,
            fontSize: 24,
            lineHeight: 31,
            textAlign: "center",
            color: "#172033",
            fontFamily: theme.fonts.bold,
          }}
        >
          Complete Your{" "}
          <Text style={{ color: "#F47716" }}>KYC First</Text>
        </Text>

        <Text
          style={{
            marginTop: 8,
            fontSize: 16,
            lineHeight: 24,
            color: "#687995",
            textAlign: "center",
            fontFamily: theme.fonts.medium,
          }}
        >
          Complete your KYC to check your loan eligibility and continue with
          your application.
        </Text>

        <View
          style={{
            width: "100%",
            flexDirection: "row",
            marginTop: 24,
            paddingTop: 10,
            borderTopWidth: 1,
            borderTopColor: "#FFFFFF",
            borderStyle: "dashed",
          }}
        >
          {[
            { label: "Secure", icon: "shield-check" },
            { label: "100% Safe", icon: "lock" },
            { label: "Quick Process", icon: "lightning-bolt" },
          ].map(({ label, icon }, index) => (
            <View
              key={label}
              style={{
                flex: 1,
                alignItems: "center",
                borderStyle: "dashed",
                borderRightWidth: index < 2 ? 1 : 0,
                borderColor: "#FFFFFF",


                paddingVertical: 5,
              }}
            >
              <View
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 31,
                  backgroundColor: "#FFF9F0",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MaterialDesignIcons
                  name={icon}
                  size={22}
                  color="#F05A0A"
                />
              </View>

              <Text
                style={{
                  marginTop: 12,
                  fontSize: 12,
                  color: "#172033",
                  fontFamily: theme.fonts.bold,
                }}
              >
                {label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 16,
          backgroundColor: "#FFF9F0",
        }}
      >
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onCompleteKyc}
          style={{
            minHeight: 56,
            borderRadius: 13,
            backgroundColor: "#FF8950",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 16,
              fontFamily: theme.fonts.semiBold,
            }}
          >
            Complete KYC
          </Text>
          <ArrowRight
            size={21}
            color="#FFFFFF"
            style={{ marginLeft: 10 }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CompleteKycView;