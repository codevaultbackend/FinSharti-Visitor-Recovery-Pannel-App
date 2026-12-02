import React, { memo, useMemo } from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  MapPin,
  House,
  CalendarClock,
  ContactRound,
  ArrowRight,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

// =====================================================
// CARD DESIGN CONFIG
// =====================================================

const CARD_COLORS = {
  background: "#FFFFFF",
  text: "#111827",
  secondaryText: "#344258",
  label: "#8A9DB8",
  divider: "#EDF1F5",

  avatarBackground: "#F5F7F9",
  avatarText: "#111827",
  online: "#10B981",

  iconBackground: "#F6F8FA",
  iconBorder: "#EAF0F5",
  iconColor: "#52647D",

  buttonBackground: "#FFFCF9",
  buttonBorder: "#FFD0AF",
  buttonText: "#FF571A",
};

// =====================================================
// ONLY THREE STATUSES
// =====================================================

const STATUS_CONFIG = {
  ASSIGNED: {
    label: "ASSIGNED",
    background: "#F0F3FF",
    border: "#D9E0FF",
    text: "#5145FF",
  },

  IN_PROGRESS: {
    label: "IN-PROGRESS",
    background: "#FFF3D0",
    border: "#FF9B00",
    text: "#A85A00",
  },

  SUBMITTED: {
    label: "SUBMITTED",
    background: "#F0F3FF",
    border: "#D9E0FF",
    text: "#5145FF",
  },
};

// =====================================================
// REUSABLE DETAIL ITEM
// =====================================================

const DetailItem = memo(({
  icon: Icon,
  label,
  value,
}) => {
  return (
    <View
      style={{
        width: "50%",
        flexDirection: "row",
        alignItems: "center",
        paddingRight: 5,
        minWidth: 0,
      }}
    >
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          backgroundColor: CARD_COLORS.iconBackground,
          borderWidth: 1,
          borderColor: CARD_COLORS.iconBorder,
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon
          size={17}
          color={CARD_COLORS.iconColor}
          strokeWidth={1.7}
        />
      </View>

      <View
        style={{
          flex: 1,
          minWidth: 0,
          marginLeft: 10,
        }}
      >
        <Text
          numberOfLines={1}
          style={{
            fontSize: 10,
            lineHeight: 14,
            color: CARD_COLORS.label,
            fontFamily: theme.fonts.medium,
            letterSpacing: 0.5,
          }}
        >
          {label}
        </Text>

        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={{
            marginTop: 2,
            fontSize: 13,
            lineHeight: 19,
            color: CARD_COLORS.secondaryText,
            fontFamily: theme.fonts.medium,
          }}
        >
          {value || "-"}
        </Text>
      </View>
    </View>
  );
});

// =====================================================
// COMMON JOB CARD
// =====================================================

const VisitorHomeScreenCurrentJobCard = ({
  item,
  onPress,
  dateLabel,
  onViewMore,
}) => {
  const customer = item?.customer || {};
  const product = item?.product || {};

  const customerName =
    customer?.name ||
    customer?.fullName ||
    item?.customerName ||
    "Customer";

  const initials = useMemo(() => {
    const parts = customerName.trim().split(/\s+/).filter(Boolean);

    if (parts.length > 1) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }

    return (parts[0]?.slice(0, 2) || "CU").toUpperCase();
  }, [customerName]);

  // -----------------------------------------------------
  // STATUS NORMALIZATION
  // -----------------------------------------------------

  const rawStatus = String(
    item?.status ||
    item?.verificationStatus ||
    "ASSIGNED"
  )
    .trim()
    .toUpperCase()
    .replace(/^VISITOR_/, "")
    .replace(/[\s-]+/g, "_");

  // Any other status is displayed as ASSIGNED.
  // The UI intentionally supports only three statuses.
  const normalizedStatus = STATUS_CONFIG[rawStatus]
    ? rawStatus
    : "ASSIGNED";

  const status = STATUS_CONFIG[normalizedStatus];

  // -----------------------------------------------------
  // DATE
  // -----------------------------------------------------

  const isSubmitted = normalizedStatus === "SUBMITTED";

  const formatDate = (value) => {
    if (!value) return "-";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const displayDate =
    isSubmitted
      ? item?.submittedAt ||
        item?.submissionDate ||
        item?.updatedAt ||
        item?.dueDate
      : item?.dueDate ||
        item?.assignedAt ||
        item?.assignedDate ||
        item?.date;

  const displayDateLabel =
    dateLabel ||
    (isSubmitted ? "SUBMISSION DATE" : "DUE DATE");

  // -----------------------------------------------------
  // DETAILS
  // -----------------------------------------------------

  const locationValue =
    item?.location?.city ||
    item?.city ||
    (typeof item?.location === "string" ? item.location : null) ||
    customer?.address?.city ||
    customer?.city ||
    (typeof customer?.address === "string" ? customer.address : null) ||
    item?.address?.city ||
    (typeof item?.address === "string" ? item.address : null) ||
    "-";

  const productName =
    product?.name ||
    product?.displayName ||
    item?.productName ||
    "Personal Loan";

  const contact =
    customer?.mobile ||
    customer?.phone ||
    customer?.contact ||
    item?.contact ||
    item?.mobile ||
    "-";

  const applicationId =
    item?.applicationId ||
    item?.loanId ||
    item?.verificationId ||
    item?.jobId ||
    item?._id ||
    item?.id ||
    "-";

  const handlePress = () => {
    if (onViewMore) {
      onViewMore(item);
      return;
    }

    onPress?.(item);
  };

  return (
    <View
      style={{
        marginHorizontal: 16,
        marginBottom: 16,
        padding: 16,
        backgroundColor: CARD_COLORS.background,
        borderRadius: 18,
        borderWidth: 0.5,
        borderColor: "#F0F2F4",
        ...theme.shadows?.card,
      }}
    >
      {/* CUSTOMER HEADER */}
      <View
        style={{
          minHeight: 76,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {/* AVATAR + ONLINE INDICATOR */}
        <View
          style={{
            width: 58,
            height: 58,
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <View
            style={{
              width: 58,
              height: 58,
              borderRadius: 29,
              backgroundColor: CARD_COLORS.avatarBackground,
              borderWidth: 1,
              borderColor: "#EEF1F3",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                fontSize: 20,
                lineHeight: 26,
                color: CARD_COLORS.avatarText,
                fontFamily: theme.fonts.medium,
              }}
            >
              {initials}
            </Text>
          </View>

          <View
            style={{
              position: "absolute",
              right: 0,
              bottom: 1,
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: CARD_COLORS.online,
              borderWidth: 2,
              borderColor: "#FFFFFF",
            }}
          />
        </View>

        {/* CUSTOMER NAME + ID */}
        <View
          style={{
            flex: 1,
            minWidth: 0,
            marginLeft: 12,
            marginRight: 8,
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              fontSize: 16,
              lineHeight: 22,
              color: CARD_COLORS.text,
              fontFamily: theme.fonts.bold,
            }}
          >
            {customerName}
          </Text>

          <Text
            numberOfLines={1}
            style={{
              marginTop: 2,
              fontSize: 12,
              lineHeight: 18,
              color: CARD_COLORS.label,
              fontFamily: theme.fonts.medium,
            }}
          >
            ID: {applicationId}
          </Text>
        </View>

        {/* STATUS BADGE */}
        <View
          style={{
            maxWidth: 110,
            paddingHorizontal: 11,
            paddingVertical: 5,
            borderRadius: 20,
            backgroundColor: status.background,
            borderWidth: 1,
            borderColor: status.border,
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              fontSize: 9,
              lineHeight: 12,
              letterSpacing: 0.4,
              color: status.text,
              fontFamily: theme.fonts.bold,
            }}
          >
            {status.label}
          </Text>
        </View>
      </View>

      {/* DIVIDER */}
      <View
        style={{
          height: 1,
          backgroundColor: CARD_COLORS.divider,
          marginTop: 16,
          marginBottom: 16,
        }}
      />

      {/* DETAILS ROW 1 */}
      <View
        style={{
          flexDirection: "row",
          marginBottom: 14,
        }}
      >
        <DetailItem
          icon={MapPin}
          label="CITY"
          value={locationValue}
        />

        <DetailItem
          icon={House}
          label="PRODUCT"
          value={productName}
        />
      </View>

      {/* DETAILS ROW 2 */}
      <View
        style={{
          flexDirection: "row",
        }}
      >
        <DetailItem
          icon={CalendarClock}
          label={displayDateLabel}
          value={formatDate(displayDate)}
        />

        <DetailItem
          icon={ContactRound}
          label="CONTACT"
          value={contact}
        />
      </View>

      {/* VIEW MORE */}
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={handlePress}
        accessibilityRole="button"
        accessibilityLabel={`View details for ${customerName}`}
        style={{
          minHeight: 60,
          marginTop: 18,
          borderRadius: 15,
          borderWidth: 1,
          borderColor: CARD_COLORS.buttonBorder,
          backgroundColor: CARD_COLORS.buttonBackground,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            fontSize: 15,
            lineHeight: 21,
            color: CARD_COLORS.buttonText,
            fontFamily: theme.fonts.medium,
          }}
        >
          View More
        </Text>

        <ArrowRight
          size={18}
          color={CARD_COLORS.buttonText}
          style={{ marginLeft: 9 }}
        />
      </TouchableOpacity>
    </View>
  );
};

export default memo(VisitorHomeScreenCurrentJobCard);
