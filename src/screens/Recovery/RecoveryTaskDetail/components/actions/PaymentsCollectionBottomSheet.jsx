
import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import {
  Wallet,
  ArrowRight,
  CalendarDays,
} from '../../../../../components/common/HugeiconsCompat.jsx';

import NewCustomBottomSheet from "../../../../../components/common/Modal/NewCustomBottomSheet";
import { theme } from "../../../../../theme";

const PAYMENT_MODES = [
  "Cash",
  "UPI",
  "Bank Transfer",
  "NEFT",
];

const PaymentsCollectionBottomSheet = ({
  visible,
  onClose,
  onSubmit,
}) => {
  const [date, setDate] = useState("");
  const [mode, setMode] = useState("Cash");
  const [amount, setAmount] = useState("");
  const [remarks, setRemarks] = useState("");

  // =============================================
  // SUBMIT
  // =============================================

  const handleSubmit = () => {
    if (!date.trim() || !amount.trim()) return;

    const payload = {
      receivedDate: date,
      paymentMode: mode,
      amount: Number(amount),
      remarks: remarks.trim(),
    };

    onSubmit?.(payload);

    setDate("");
    setMode("Cash");
    setAmount("");
    setRemarks("");

    onClose?.();
  };

  return (
    <NewCustomBottomSheet
      visible={visible}
      onClose={onClose}
      sheetheading="Payments Collection"
      showHeader={true}
      heightPercent={0.85}
      sheetBg={theme.colors.white}
      enableDrag
      showDragHandle={false}
      closeOnBackdrop
      closeOnDragDown
      dragOnlyAtContentBottom={true}

      // =========================================
      // SHEET STYLE
      // =========================================

      sheetStyle={{
        borderTopLeftRadius: 34,
        borderTopRightRadius: 34,
        overflow: "visible",
      }}

      // =========================================
      // HEADER STYLE
      // =========================================

      headerStyle={{
        height: 60,
        paddingTop: 10,
        paddingBottom: 4,
      }}

      headingContainerStyle={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
      }}

      headingStyle={{
        fontSize: 18,
        lineHeight: 24,
        fontFamily: theme.fonts.bold,
        color: "#0F172A",
        textAlign: "center",
      }}

      // =========================================
      // CENTER CLOSE BUTTON
      // Same as VisitorLoanHistoryFilter
      // =========================================

      closeButtonStyle={{
        position: "absolute",
        top: -58,
        left: "50%",
        marginLeft: -22,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: theme.colors.black || "#000000",
        borderWidth: 1,
        borderColor: theme.colors.white,
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
        elevation: 10,
      }}

      closeIconColor={theme.colors.white}
      closeIconSize={20}

      // =========================================
      // CONTENT STYLE
      // =========================================

      contentStyle={{
        paddingHorizontal: 12,
        paddingTop: 0,
        paddingBottom: 16,
      }}
    >
      {/* HEADER DIVIDER */}
      <View
        style={{
          height: 1,
          backgroundColor: theme.colors.gray200,
          marginHorizontal: 12,
          marginBottom: 12,
        }}
      />

      {/* ======================================= */}
      {/* PAYMENT ICON + TITLE */}
      {/* ======================================= */}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginHorizontal: 12,
          marginBottom: 20,
        }}
      >
        <View
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            backgroundColor: "#FFF1E8",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Wallet size={17} color="#FF6828" />
        </View>

        <Text
          style={{
            marginLeft: 9,
            fontSize: 15,
            color: "#172033",
            fontFamily: theme.fonts.bold,
          }}
        >
          Payments Collection
        </Text>
      </View>

      {/* ======================================= */}
      {/* PAYMENT DATE */}
      {/* ======================================= */}

      <Text
        style={{
          marginHorizontal: 12,
          fontSize: 13,
          color: "#172033",
          fontFamily: theme.fonts.medium,
          marginBottom: 10,
        }}
      >
        Payment Received Date
      </Text>

      <View
        style={{
          marginHorizontal: 12,
          height: 52,
          borderWidth: 1,
          borderColor: "#C8CCD4",
          borderRadius: 14,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 14,
          backgroundColor: theme.colors.white,
        }}
      >
        <TextInput
          value={date}
          onChangeText={setDate}
          placeholder="dd/mm/yyyy"
          placeholderTextColor="#94A3B8"
          style={{
            flex: 1,
            fontSize: 13,
            color: "#172033",
            fontFamily: theme.fonts.regular,
            paddingVertical: 0,
          }}
        />

        <CalendarDays size={19} color="#647A99" />
      </View>

      {/* ======================================= */}
      {/* PAYMENT MODE */}
      {/* ======================================= */}

      <Text
        style={{
          marginHorizontal: 12,
          fontSize: 13,
          color: "#172033",
          fontFamily: theme.fonts.medium,
          marginTop: 17,
          marginBottom: 10,
        }}
      >
        Mode of Payment
      </Text>

      <View
        style={{
          marginHorizontal: 12,
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        {PAYMENT_MODES.map((item) => {
          const selected = mode === item;

          return (
            <TouchableOpacity
              key={item}
              activeOpacity={0.8}
              onPress={() => setMode(item)}
              style={{
                width: "48%",
                height: 50,
                borderWidth: selected ? 2 : 1,
                borderColor: selected
                  ? "#FF6828"
                  : "#DFE5EF",
                backgroundColor: selected
                  ? "#FFF0DC"
                  : "#FFFFFF",
                borderRadius: 13,
                alignItems: "center",
                justifyContent: "center",
                elevation: selected ? 0 : 1,
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  color: selected
                    ? "#F4510B"
                    : "#8FA2BE",
                  fontFamily: selected
                    ? theme.fonts.semiBold
                    : theme.fonts.medium,
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ======================================= */}
      {/* AMOUNT */}
      {/* ======================================= */}

      <Text
        style={{
          marginHorizontal: 12,
          fontSize: 13,
          color: "#172033",
          fontFamily: theme.fonts.medium,
          marginTop: 17,
          marginBottom: 10,
        }}
      >
        Collected Amount
      </Text>

      <View
        style={{
          marginHorizontal: 12,
          height: 52,
          borderWidth: 1,
          borderColor: "#C8CCD4",
          borderRadius: 14,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 14,
          backgroundColor: "#FFFFFF",
        }}
      >
        <Text
          style={{
            color: "#FF6828",
            fontSize: 14,
            fontFamily: theme.fonts.medium,
          }}
        >
          ₹
        </Text>

        <TextInput
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          placeholder="Enter Amount"
          placeholderTextColor="#94A3B8"
          style={{
            flex: 1,
            marginLeft: 8,
            paddingVertical: 0,
            fontSize: 13,
            color: "#172033",
            fontFamily: theme.fonts.regular,
          }}
        />
      </View>

      {/* ======================================= */}
      {/* REMARKS */}
      {/* ======================================= */}

      <Text
        style={{
          marginHorizontal: 12,
          fontSize: 13,
          color: "#172033",
          fontFamily: theme.fonts.medium,
          marginTop: 17,
          marginBottom: 10,
        }}
      >
        Remarks (Optional)
      </Text>

      <TextInput
        value={remarks}
        onChangeText={setRemarks}
        multiline
        textAlignVertical="top"
        placeholder="Add any Remarks"
        placeholderTextColor="#94A3B8"
        style={{
          marginHorizontal: 12,
          height: 105,
          borderWidth: 1,
          borderColor: "#C8CCD4",
          borderRadius: 18,
          paddingHorizontal: 15,
          paddingTop: 14,
          fontSize: 13,
          color: "#172033",
          fontFamily: theme.fonts.regular,
          backgroundColor: "#FFFFFF",
        }}
      />

      {/* ======================================= */}
      {/* SUBMIT */}
      {/* ======================================= */}

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={handleSubmit}
        style={{
          alignSelf: "flex-end",
          marginHorizontal: 12,
          marginTop: 24,
          height: 48,
          paddingHorizontal: 17,
          borderRadius: 10,
          backgroundColor: "#FF6828",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 14,
            fontFamily: theme.fonts.semiBold,
          }}
        >
          Submit Your Report
        </Text>

        <ArrowRight
          size={17}
          color="#FFFFFF"
          style={{ marginLeft: 8 }}
        />
      </TouchableOpacity>
    </NewCustomBottomSheet>
  );
};

export default PaymentsCollectionBottomSheet;
