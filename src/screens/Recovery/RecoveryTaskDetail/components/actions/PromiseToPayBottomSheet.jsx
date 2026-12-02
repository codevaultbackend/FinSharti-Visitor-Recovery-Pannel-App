import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import {
  Handshake,
  ArrowRight,
  CalendarDays,
} from '../../../../../components/common/HugeiconsCompat.jsx';

import NewCustomBottomSheet from "../../../../../components/common/Modal/NewCustomBottomSheet";
import { theme } from "../../../../../theme";

const PromiseToPayBottomSheet = ({
  visible,
  onClose,
  onSubmit,
})  => {
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState("");
  const [remarks, setRemarks] = useState("");

  const handleSubmit = () => {
    if (!date.trim() || !amount.trim()) return;

    onSubmit?.({
      promiseDate: date,
      promisedAmount: Number(amount),
      paymentMode: mode,
      remarks,
    });

    setDate("");
    setAmount("");
    setMode("");
    setRemarks("");
    onClose?.();
  };

  return (
    <NewCustomBottomSheet
      visible={visible}
      onClose={onClose}
      sheetheading="Promise To Pay"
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
      // BUILT-IN CLOSE BUTTON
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
      <View
        style={{
          paddingHorizontal: 10,
          paddingTop: 15,
          paddingBottom: 25,
        }}
      >
        {/* PROMISED DATE */}
        <Text
          style={{
            fontSize: 13,
            color: "#172033",
            fontFamily: theme.fonts.medium,
            marginBottom: 10,
          }}
        >
          Promised Date
        </Text>

        <View
          style={{
            height: 52,
            borderWidth: 1,
            borderColor: "#C8CCD4",
            borderRadius: 14,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 14,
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

          <CalendarDays
            size={19}
            color="#647A99"
          />
        </View>

        {/* PROMISED AMOUNT */}
        <Text
          style={{
            fontSize: 13,
            color: "#172033",
            fontFamily: theme.fonts.medium,
            marginTop: 17,
            marginBottom: 10,
          }}
        >
          Promised Amount
        </Text>

        <View
          style={{
            height: 52,
            borderWidth: 1,
            borderColor: "#C8CCD4",
            borderRadius: 14,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 14,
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

        {/* PAYMENT MODE */}
        <Text
          style={{
            fontSize: 13,
            color: "#172033",
            fontFamily: theme.fonts.medium,
            marginTop: 17,
            marginBottom: 10,
          }}
        >
          Mode of Payment
        </Text>

        <TextInput
          value={mode}
          onChangeText={setMode}
          placeholder="Enter Payment Mode"
          placeholderTextColor="#94A3B8"
          style={{
            height: 52,
            borderWidth: 1,
            borderColor: "#C8CCD4",
            borderRadius: 14,
            paddingHorizontal: 15,
            fontSize: 13,
            color: "#172033",
            fontFamily: theme.fonts.regular,
          }}
        />

        {/* REMARKS */}
        <Text
          style={{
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
            height: 105,
            borderWidth: 1,
            borderColor: "#C8CCD4",
            borderRadius: 18,
            paddingHorizontal: 15,
            paddingTop: 14,
            fontSize: 13,
            color: "#172033",
            fontFamily: theme.fonts.regular,
          }}
        />

        {/* SUBMIT BUTTON */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSubmit}
          style={{
            alignSelf: "flex-end",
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
      </View>
    </NewCustomBottomSheet>
  );
};

export default PromiseToPayBottomSheet;