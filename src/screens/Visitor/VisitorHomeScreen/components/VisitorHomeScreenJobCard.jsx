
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
  Phone,
  ArrowRight,
} from "lucide-react-native";

import { theme } from "../../../../theme";

// ==========================================
// CARD COLORS
// ==========================================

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

// ==========================================
// ONLY THREE BACKEND STATUSES
// ==========================================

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

const EMPTY_STATUS = {
  label: "-",
  background: "#F5F6F7",
  border: "#E5E7EB",
  text: "#64748B",
};

// ==========================================
// REUSABLE DETAIL ITEM
// ==========================================

const   DetailItem = memo(({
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
            fontSize: 12,
            lineHeight: 14,
            color: CARD_COLORS.label,
            fontFamily: theme.fonts.semiBold,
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
            fontSize: 15,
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

// ==========================================
// VISITOR JOB CARD
// ==========================================

const VisitorHomeScreenJobCard = ({
  item,
  onPress,
  onViewMore,
  dateLabel,
}) => {

   console.log(item ,"item")
  // ========================================
  // ONLY BACKEND OBJECTS
  // ========================================

  const customer = item?.customer;
  const product = item?.product;

  // ========================================
  // CUSTOMER NAME
  // ========================================

  const customerName =
    customer?.name || "-";

  // ========================================
  // INITIALS
  // ========================================

  const initials = useMemo(() => {
    const parts = customerName
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (parts.length > 1) {
      return (
        `${parts[0][0]}${parts[parts.length - 1][0]}`
      ).toUpperCase();
    }

    return (
      parts[0]?.slice(0, 2) || "-"
    ).toUpperCase();

  }, [customerName]);

  // ========================================
  // STATUS
  // ========================================

  const rawStatus = String(
    item?.verificationStatus || ""
  )
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");

  const status =
    STATUS_CONFIG[rawStatus] || EMPTY_STATUS;

  const isSubmitted =
    rawStatus === "SUBMITTED";

  // ========================================
  // DATE
  // ========================================

  const formatDate = (value) => {
    if (!value) return "-";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "-";
    }

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Only actual API fields
  const displayDate = '-';

  const displayDateLabel =
   "APPLIED DATE"

  // ========================================
  // CITY
  // ========================================

  // City is not present in the shared API response.
  const city = "-";

  // ========================================
  // PRODUCT
  // ========================================

  const productName =
    product?.name || "-";

  // ========================================
  // CONTACT
  // ========================================

  const contact =
    customer?.mobile || "-";

  // ========================================
  // APPLICATION ID
  // ========================================

  const applicationId =
    item?.applicationId || "-";

  // ========================================
  // VIEW MORE
  // ========================================

  const handlePress = () => {
    if (onViewMore) {
      onViewMore(item);
      return;
    }

    onPress?.(item);
  };

  // ========================================
  // RENDER
  // ========================================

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

        {/* AVATAR */}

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

          {/* GREEN INDICATOR */}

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

        {/* CUSTOMER INFORMATION */}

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
{/* CITY */}
<DetailItem
  icon={MapPin}
  label="CITY"
  value={city}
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
    {/* APPLIED DATE */}
<DetailItem
  icon={CalendarClock}
  label={displayDateLabel}
  value={formatDate(displayDate)}
/>

     {/* CONTACT */}
<DetailItem
  icon={Phone}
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
          style={{
            marginLeft: 9,
          }}
        />
      </TouchableOpacity>

    </View>
  );
};

export default memo(VisitorHomeScreenJobCard);
