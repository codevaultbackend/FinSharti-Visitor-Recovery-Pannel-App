
import React from "react";

import {
  View,
  Text,
} from "react-native";

import { Ionicons } from '../../../../components/common/HugeiconsCompat.jsx';

import {
  theme,
} from "../../../../theme";

// =====================================================
// DATE FORMAT
// =====================================================

const formatDateOfBirth = (date) => {
  if (!date) {
    return "-";
  }

  const dateString = String(date);

  const match = dateString.match(
    /^(\d{4})-(\d{2})-(\d{2})/
  );

  if (match) {
    const [, year, month, day] = match;

    const dob = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    );

    return dob.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  return dateString;
};

// =====================================================
// BASIC INFORMATION CARD
// =====================================================

const VisitorBasicInformationCard = ({
  profile,
}) => {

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
            name="person-outline"
            size={23}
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
            Basic Information
          </Text>

          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fonts.regular,
              color: "#64748B",
            
            }}
          >
            Your personal details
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

      {/* FULL NAME */}

      <Text
        style={{
          fontSize: 14,
          fontFamily: theme.fonts.medium,
          color: "#64748B",
        }}
      >
        Full Name
      </Text>

      <Text
        style={{
          fontSize: 16,
          fontFamily:
            theme.fonts.semiBold   ,
          color: "#111111",
           
        }}
      >
        {profile?.fullName || "-"}
      </Text>

      {/* DIVIDER */}

      <View
        style={{
          height: 1,
          backgroundColor: "#F5F5F5",
          marginVertical: 17,
        }}
      />

      {/* DOB AND GENDER */}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >

        {/* DATE OF BIRTH */}

        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
          }}
        >

          <View
            style={{
              width: 40,
              height: 40,
              backgroundColor: "#F7F8FA",
              borderRadius: 10,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 12,
            }}
          >
            <Ionicons
              name="calendar-outline"
              size={19}
              color="#667085"
            />
          </View>

          <View
            style={{
              flex: 1,
            }}
          >

            <Text
              style={{
                fontSize: 12,
                fontFamily: theme.fonts.regular,
                color: "#64748B",
              }}
            >
              Date of Birth
            </Text>

            <Text
              style={{
                fontSize: 15,
                fontFamily:
                  theme.fonts.semiBold ,
                color: "#111111",
             
              }}
            >
              {formatDateOfBirth(
                profile?.dateOfBirth
              )}
            </Text>

          </View>

        </View>

        {/* VERTICAL DIVIDER */}

        <View
          style={{
            width: 1,
            height: 43,
            backgroundColor: "#E5E7EB",
            marginHorizontal: 12,
          }}
        />

        {/* GENDER */}

        <View
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
          }}
        >

          <View
            style={{
              width: 40,
              height: 40,
              backgroundColor: "#F7F8FA",
              borderRadius: 10,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 12,
            }}
          >
            <Ionicons
              name="male-female-outline"
              size={19}
              color="#667085"
            />
          </View>

          <View
            style={{
              flex: 1,
            }}
          >

            <Text
              style={{
                fontSize: 12,
                fontFamily: theme.fonts.regular,
                color: "#64748B",
              }}
            >
              Gender
            </Text>

            <Text
              style={{
                fontSize: 15,
                fontFamily:
                  theme.fonts.semiBold  ,
                color: "#111111",
              
              }}
            >
              {profile?.gender || "-"}
            </Text>

          </View>

        </View>

      </View>

    </View>
  );
};

export default VisitorBasicInformationCard;
