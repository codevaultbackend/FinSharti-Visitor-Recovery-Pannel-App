
import React, { memo } from "react";
import { View, Text } from "react-native";
import { MapPin, AlertCircle } from '../../../../components/common/HugeiconsCompat.jsx';
import { theme } from "../../../../theme";

const ORANGE = "#FF571A";

const DetailRow = ({ label, value, valueColor = "#172033" }) => (
  <View
    style={{
      minHeight: 51,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderBottomWidth: 1,
      borderBottomColor: "#EFF2F5",
    }}
  >
    <Text
      style={{
        fontSize: 14,
        color: "#64748B",
        fontFamily: theme.fonts.medium,
      }}
    >
      {label}   
    </Text>

    <Text
      style={{
        fontSize: 14,
        color: valueColor,
        fontFamily: theme.fonts.semiBold,
      }}
    >
      {value ?? "-"}
    </Text>
  </View>
);

const CustomerLoanDetails = ({ details = {} }) => {
  const percentage = Math.min(
    100,
    Math.max(0, Number(details.principalRepaidPercentage) || 0)
  );

  return (
    <View
      style={{
        marginHorizontal: 16,
        marginBottom: 20,
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
      }}
    >
      <DetailRow
        label="Loan Amount"
        value={`₹${Number(details.loanAmount || 0).toLocaleString("en-IN")}`}
      />

      <DetailRow
        label="Remaining"
        value={`₹${Number(details.remainingAmount || 0).toLocaleString("en-IN")}`}
      />

      <DetailRow
        label="EMI Amounts"
        value={`₹${Number(details.emiAmount || 0).toLocaleString("en-IN")}`}
      />

      {/* OVERDUE DAYS */}
      <View
        style={{
          minHeight: 55,
          marginTop: 15,
          marginBottom: 16,
          paddingHorizontal: 12,
          borderRadius: 12,
          backgroundColor: "#FFF8F8",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <AlertCircle size={19} color="#FF375F" />
          <Text
            style={{
              marginLeft: 10,
              fontSize: 16,
              color: "#344258",
              fontFamily: theme.fonts.semiBold,
            }}
          >
            Overdue Days
          </Text>
        </View>

        <Text
          style={{
            fontSize: 16,
            color: "#F43F5E",
            fontFamily: theme.fonts.bold,
          }}
        >
          {details.overdueDays || 0} Days
        </Text>
      </View>

      <DetailRow
        label="Next EMI Date"
        value={details.nextEmiDate}
      />

      <DetailRow
        label="Starting Date"
        value={details.startingDate}
      />

      {/* PRINCIPAL REPAYMENT */}
      <View
        style={{
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderBottomColor: "#EFF2F5",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: "#059669",
              fontFamily: theme.fonts.medium,
            }}
          >
            Principal Repaid ({percentage}%)
          </Text>

          <Text
            style={{
              fontSize: 14,
              color: "#059669",
              fontFamily: theme.fonts.semiBold,
            }}
          >
            ₹{Number(details.principalRepaid || 0).toLocaleString("en-IN")} Paid
          </Text>
        </View>

        <View
          style={{
            height: 9,
            marginTop: 10,
            borderRadius: 10,
            backgroundColor: "#EDF2F7",
            overflow: "hidden",
          }}
        >
          <View
            style={{
              width: `${percentage}%`,
              height: "100%",
              borderRadius: 10,
              backgroundColor: "#059669",
            }}
          />
        </View>
      </View>

      {/* SITE ADDRESS */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingTop: 15,
          paddingBottom: 12,
        }}
      >
        <View
          style={{
            width: 45,
            height: 45,
            borderRadius: 12,
            backgroundColor: "#F5F7FA",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MapPin size={21} color="#64748B" />
        </View>

        <View style={{ flex: 1, marginLeft: 13 }}>
          <Text
            style={{
              fontSize: 14,
              color: "#64748B",
              fontFamily: theme.fonts.semiBold,
            }}
          >
            SITE ADDRESS
          </Text>

          <Text
            style={{
              marginTop: 5,
              fontSize: 14,
              lineHeight: 20,
              color: "#172033",
              fontFamily: theme.fonts.semiBold,
            }}
          >
            {details.siteAddress || "sector 89 gurugram haryana "}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default memo(CustomerLoanDetails);
