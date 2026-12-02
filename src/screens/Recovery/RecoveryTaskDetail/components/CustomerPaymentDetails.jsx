
import React, { memo } from "react";

import {
  View,
  Text,
} from "react-native";

import {
  ClipboardCheck,
  CalendarDays,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

// =====================================================
// CONSTANTS
// =====================================================

const COLORS = {
  primary: "#FF571A",
  text: "#172033",
  secondary: "#64748B",
  border: "#EFF2F5",
  white: "#FFFFFF",
  green: "#059669",
  red: "#F43F5E",
};

const STATUS_STYLE = {
  PAID: {
    color: "#059669",
    background: "#ECFDF5",
    label: "Paid",
  },
  OVERDUE: {
    color: "#FF571A",
    background: "#FFF2EB",
    label: "Overdue",
  },
  PENDING: {
    color: "#64748B",
    background: "#EDF2F7",
    label: "Pending",
  },
};

// =====================================================
// HELPERS
// =====================================================

const formatAmount = (amount) => {
  const value = Number(amount);

  if (!Number.isFinite(value)) {
    return "₹0";
  }

  return `₹${value.toLocaleString("en-IN")}`;
};

const formatDate = (date) => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return String(date);
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// =====================================================
// PAYMENT ROW
// =====================================================

const PaymentRow = ({
  title,
  value,
  color = COLORS.text,
}) => {
  return (
    <View
      style={{
        minHeight: 44,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
      }}
    >
      <Text
        style={{
          fontSize: 13,
          color: COLORS.secondary,
          fontFamily: theme.fonts.regular,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          fontSize: 13,
          color,
          fontFamily: theme.fonts.semiBold,
        }}
      >
        {value}
      </Text>
    </View>
  );
};

// =====================================================
// SECTION CARD
// =====================================================

const SectionCard = ({
  icon: Icon,
  title,
  children,
}) => {
  return (
    <View
      style={{
        marginHorizontal: 16,
        marginBottom: 17,
        padding: 16,
        backgroundColor: COLORS.white,
        borderRadius: 17,
      }}
    >
      {/* SECTION HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingBottom: 14,
          borderBottomWidth: 1,
          borderBottomColor: COLORS.border,
          marginBottom: 4,
        }}
      >
        <View
          style={{
            width: 37,
            height: 37,
            borderRadius: 10,
            backgroundColor: "#FFF0DC",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon
            size={20}
            color={COLORS.primary}
            strokeWidth={1.8}
          />
        </View>

        <Text
          style={{
            marginLeft: 12,
            fontSize: 15,
            color: COLORS.text,
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {title}
        </Text>
      </View>

      {children}
    </View>
  );
};

// =====================================================
// REPAYMENT ITEM
// =====================================================

const RepaymentItem = ({
  item,
  index,
}) => {
  const normalizedStatus = String(
    item?.status || "PENDING"
  ).toUpperCase();

  const status =
    STATUS_STYLE[normalizedStatus] ||
    STATUS_STYLE.PENDING;

  const isOverdue = normalizedStatus === "OVERDUE";

  return (
    <View
      style={{
        minHeight: 53,
        marginTop: 9,
        paddingHorizontal: 11,
        paddingVertical: 8,
        borderRadius: 12,
        backgroundColor: isOverdue
          ? "#FFFAF8"
          : "#F8FAFC",
        borderWidth: isOverdue ? 1 : 0,
        borderColor: COLORS.primary,
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      {/* INSTALLMENT NUMBER */}
      <View
        style={{
          width: 23,
          height: 23,
          borderRadius: 12,
          backgroundColor: "#EDF2F7",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            fontSize: 10,
            color: COLORS.secondary,
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {item?.installmentNumber ?? index + 1}
        </Text>
      </View>

      {/* DATE AND AMOUNT */}
      <View
        style={{
          flex: 1,
          marginLeft: 11,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            color: COLORS.text,
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {formatDate(item?.date)}
        </Text>

        <Text
          style={{
            marginTop: 2,
            fontSize: 10,
            color: "#94A3B8",
            fontFamily: theme.fonts.regular,
          }}
        >
          {formatAmount(item?.amount)}
        </Text>
      </View>

      {/* STATUS */}
      <View
        style={{
          paddingHorizontal: 10,
          paddingVertical: 5,
          borderRadius: 7,
          backgroundColor: status.background,
        }}
      >
        <Text
          style={{
            fontSize: 11,
            color: status.color,
            fontFamily: theme.fonts.medium,
          }}
        >
          {status.label}
        </Text>
      </View>
    </View>
  );
};

// =====================================================
// CUSTOMER PAYMENT DETAILS
// =====================================================

const CustomerPaymentDetails = ({
  overview = {},
  schedule = [],
}) => {
  const repaymentSchedule = Array.isArray(schedule)
    ? schedule
    : [];

  return (
    <View>

      {/* ============================================= */}
      {/* PAYMENT OVERVIEW */}
      {/* ============================================= */}

      <SectionCard
        icon={ClipboardCheck}
        title="Payment Overview"
      >
        <PaymentRow
          title="Total Loan Amount"
          value={formatAmount(overview?.totalLoanAmount)}
        />

        <PaymentRow
          title="Total Repaid"
          value={formatAmount(overview?.totalRepaid)}
        />

        <PaymentRow
          title="Overdue"
          value={formatAmount(overview?.overdueAmount)}
          color={COLORS.red}
        />
      </SectionCard>

      {/* ============================================= */}
      {/* REPAYMENT SCHEDULE */}
      {/* ============================================= */}

      <SectionCard
        icon={CalendarDays}
        title="Repayment Schedule"
      >
        {repaymentSchedule.length === 0 ? (
          <View
            style={{
              paddingVertical: 25,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 13,
                color: COLORS.secondary,
                fontFamily: theme.fonts.regular,
              }}
            >
              No repayment schedule available.
            </Text>
          </View>
        ) : (
          repaymentSchedule.map((item, index) => (
            <RepaymentItem
              key={
                item?._id ||
                item?.id ||
                item?.installmentNumber ||
                index
              }
              item={item}
              index={index}
            />
          ))
        )}
      </SectionCard>

    </View>
  );
};

export default memo(CustomerPaymentDetails);
