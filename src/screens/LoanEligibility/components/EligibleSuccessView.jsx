import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";

import { ArrowRight } from "lucide-react-native";
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";

import { theme } from "../../../theme";
import EligibleSuccessImage from "../assets/check-loan-eligibility-screen-3.png";

const EligibleSuccessView = ({ onContinue }) => {
  const benefits = [
    { label: "Secure", icon: "shield-check" },
    { label: "100% Safe", icon: "lock" },
    { label: "Quick Process", icon: "lightning-bolt" },
  ];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FCFEFD",
      }}
    >
      {/* MAIN CONTENT */}
      <View
        style={{
          flex: 1,
          alignItems: "center",
          paddingHorizontal: 24,
          paddingTop: 50,
        }}
      >
        {/* ELIGIBILITY SUCCESS IMAGE */}
        <Image
          source={EligibleSuccessImage}
          resizeMode="contain"
          style={{
            width: "100%",
            height: 280,
          }}
        />

        {/* TITLE */}
        <Text
          style={{
            marginTop: 16,
            fontSize: 24,
            lineHeight: 31,
            color: "#172033",
            textAlign: "center",
            fontFamily: theme.fonts.bold,
          }}
        >
          You are{" "}
          <Text style={{ color: "#F47716" }}>
            Eligible!
          </Text>
        </Text>

        {/* DESCRIPTION */}
        <Text
          style={{
            marginTop: 8,
            fontSize: 16,
            lineHeight: 24,
            color: "#566276",
            textAlign: "center",
            fontFamily: theme.fonts.medium,
          }}
        >
          Great! You meet the basic eligibility criteria. You can now continue
          with your loan application.
        </Text>

        {/* BENEFITS */}
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            marginTop: 48,
          }}
        >
          {benefits.map(({ label, icon }) => (
            <View
              key={label}
              style={{
                flex: 1,
                alignItems: "center",
              }}
            >
              {/* ICON CIRCLE */}
              <View
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 31,
                  backgroundColor: "#F7F8F7",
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

              {/* BENEFIT LABEL */}
              <Text
                style={{
                  marginTop: 12,
                  fontSize: 14,
                  color: "#172033",
                  fontFamily: theme.fonts.bold,
                  textAlign: "center",
                }}
              >
                {label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* BOTTOM CTA */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 16,
          backgroundColor: "#FFFFFF",
        }}
      >
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onContinue}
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
            Continue Application
          </Text>

          <ArrowRight
            size={21}
            color="#FFFFFF"
            style={{
              marginLeft: 10,
            }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EligibleSuccessView;
