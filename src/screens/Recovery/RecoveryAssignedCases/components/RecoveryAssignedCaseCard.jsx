import React, { memo } from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  ChevronRight,
  MapPin,
  Phone,
  Wallet,
  Clock,
  UserRound,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const TYPE_ICONS = {
  VISIT: MapPin,
  CALL: Phone,
  PAYMENT: Wallet,
  FIELD_VISIT: MapPin,
  FOLLOW_UP: Phone,
  PAYMENT_COLLECTION: Wallet,
};

const TYPE_COLORS = {
  VISIT: "#3B82F6",
  CALL: "#F59E0B",
  PAYMENT: "#10B981",
  FIELD_VISIT: "#3B82F6",
  FOLLOW_UP: "#F59E0B",
  PAYMENT_COLLECTION: "#10B981",
};

const RecoveryAssignedCaseCard = ({
  item,
  onPress,
}) => {
  const type = String(item?.type || item?.visitType || "")
    .toUpperCase()
    .replace(/\s+/g, "_");

  const Icon = TYPE_ICONS[type] || UserRound;
  const color = TYPE_COLORS[type] || "#3B82F6";

  const customerName =
    item?.customerName ||
    item?.name ||
    item?.customer?.fullName ||
    "Unknown Customer";

  const loanId = item?.loanId || item?.loan?.loanId || "-";

  const time = item?.time || item?.scheduledTime || item?.visitTime || "";

  const caseType =
    item?.visitType ||
    item?.type ||
    item?.taskType ||
    "Assigned Case";

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress?.(item)}
      style={{
        minHeight: 86,
        paddingHorizontal: 15,
        paddingVertical: 13,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#EEF1F5",
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
      }}
    >
      {/* ICON */}

      <View
        style={{
          width: 54,
          height: 54,
          borderRadius: 27,
          backgroundColor: "#F8FAFC",
          borderWidth: 1,
          borderColor: "#EDF1F5",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={23} color="#52647D" strokeWidth={1.8} />
      </View>

      {/* DETAILS */}

      <View
        style={{
          flex: 1,
          minWidth: 0,
          marginLeft: 13,
          marginRight: 5,
        }}
      >
        <Text
          numberOfLines={1}
          style={{
            fontSize: 14,
            color: "#172033",
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {customerName}
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 5,
          }}
        >
          <View
            style={{
              width: 7,
              height: 7,
              borderRadius: 4,
              backgroundColor: color,
              marginRight: 6,
            }}
          />

          <Text
            numberOfLines={1}
            style={{
              fontSize: 12,
              color: "#64748B",
              fontFamily: theme.fonts.regular,
            }}
          >
            {caseType}
          </Text>
        </View>

        {loanId !== "-" && (
          <Text
            numberOfLines={1}
            style={{
              marginTop: 3,
              fontSize: 10,
              color: "#94A3B8",
              fontFamily: theme.fonts.regular,
            }}
          >
            Loan ID: {loanId}
          </Text>
        )}
      </View>

      {/* TIME */}

      {!!time && (
        <View
          style={{
            paddingHorizontal: 10,
            paddingVertical: 7,
            borderRadius: 9,
            backgroundColor: "#F8FAFC",
            borderWidth: 1,
            borderColor: "#EDF1F5",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Clock size={12} color="#52647D" />

          <Text
            style={{
              marginLeft: 5,
              fontSize: 11,
              color: "#52647D",
              fontFamily: theme.fonts.semiBold,
            }}
          >
            {time}
          </Text>
        </View>
      )}

      <ChevronRight
        size={18}
        color="#94A3B8"
        style={{ marginLeft: 5 }}
      />
    </TouchableOpacity>
  );
};

export default memo(RecoveryAssignedCaseCard);