
import React, { useState, useCallback } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

import {
  ClipboardList,
  ArrowRight,
  FileText,
} from '../../../../../components/common/HugeiconsCompat.jsx';

import NewCustomBottomSheet from "../../../../../components/common/Modal/NewCustomBottomSheet";
import { theme } from "../../../../../theme";

const RecoveryReportBottomSheet = ({
  visible,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = useState("");
  const [remarks, setRemarks] = useState("");

  const [errors, setErrors] = useState({
    title: false,
    remarks: false,
  });

  // =========================================
  // RESET FORM
  // =========================================

  const resetForm = useCallback(() => {
    setTitle("");
    setRemarks("");

    setErrors({
      title: false,
      remarks: false,
    });
  }, []);

  // =========================================
  // CLOSE
  // =========================================

  const handleClose = useCallback(() => {
    resetForm();
    onClose?.();
  }, [resetForm, onClose]);

  // =========================================
  // VALIDATION
  // =========================================

  const validateForm = () => {
    const newErrors = {
      title: !title.trim(),
      remarks: !remarks.trim(),
    };

    setErrors(newErrors);

    return !newErrors.title && !newErrors.remarks;
  };

  // =========================================
  // SUBMIT
  // =========================================

  const handleSubmit = () => {
    if (!validateForm()) return;

    const payload = {
      title: title.trim(),
      remarks: remarks.trim(),
    };

    onSubmit?.(payload);

    resetForm();
    onClose?.();
  };

  // =========================================
  // INPUT HANDLERS
  // =========================================

  const handleTitleChange = (value) => {
    setTitle(value.slice(0, 100));

    if (value.trim()) {
      setErrors((prev) => ({
        ...prev,
        title: false,
      }));
    }
  };

  const handleRemarksChange = (value) => {
    setRemarks(value.slice(0, 500));

    if (value.trim()) {
      setErrors((prev) => ({
        ...prev,
        remarks: false,
      }));
    }
  };

  // =========================================
  // RENDER
  // =========================================

  return (
    <NewCustomBottomSheet
      visible={visible}
      onClose={handleClose}
      sheetheading="Report"
      heightPercent={0.65}

      // COMMON HEADER
      showHeader={true}
      showDragHandle={false}
      enableDrag
      closeOnBackdrop
      closeOnDragDown
      dragOnlyAtContentBottom

      // COMMON CLOSE BUTTON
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

      // HEADER STYLE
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

      // SHEET STYLE
      sheetStyle={{
        borderTopLeftRadius: 34,
        borderTopRightRadius: 34,
        overflow: "visible",
      }}
      contentStyle={{
        paddingHorizontal: 12,
        paddingTop: 0,
        paddingBottom: 16,
      }}
    >
      <View
        style={{
          paddingHorizontal: 22,
          paddingTop: 25,
          paddingBottom: 25,
        }}
      >
        {/* ================= TITLE ================= */}

        <Text
          style={{
            fontSize: 13,
            color: "#172033",
            fontFamily: theme.fonts.medium,
            marginBottom: 10,
          }}
        >
          Title <Text style={{ color: "#FF571A" }}>*</Text>
        </Text>

        <View
          style={{
            minHeight: 52,
            borderWidth: 1,
            borderColor: errors.title ? "#EF4444" : "#C9D5E6",
            borderRadius: 14,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 14,
            backgroundColor: "#FFFFFF",
          }}
        >
          <FileText
            size={19}
            color={errors.title ? "#EF4444" : "#8EA2C0"}
          />

          <TextInput
            value={title}
            onChangeText={handleTitleChange}
            placeholder="Brief summary of the Title Today"
            placeholderTextColor="#8EA2C0"
            maxLength={100}
            returnKeyType="next"
            style={{
              flex: 1,
              marginLeft: 10,
              paddingVertical: 10,
              fontSize: 12,
              color: "#172033",
              fontFamily: theme.fonts.regular,
            }}
          />

          <Text
            style={{
              fontSize: 11,
              color: "#647A99",
              fontFamily: theme.fonts.medium,
            }}
          >
            {title.length}/100
          </Text>
        </View>

        {/* TITLE ERROR */}

        {errors.title && (
          <Text
            style={{
              marginTop: 5,
              color: "#EF4444",
              fontSize: 11,
              fontFamily: theme.fonts.regular,
            }}
          >
            Please enter a report title.
          </Text>
        )}

        {/* ================= REMARKS ================= */}

        <Text
          style={{
            fontSize: 13,
            color: "#172033",
            fontFamily: theme.fonts.medium,
            marginTop: 20,
            marginBottom: 10,
          }}
        >
          Remarks <Text style={{ color: "#FF571A" }}>*</Text>
        </Text>

        <View
          style={{
            minHeight: 105,
            borderWidth: 1,
            borderColor: errors.remarks ? "#EF4444" : "#C9D5E6",
            borderRadius: 14,
            flexDirection: "row",
            alignItems: "flex-start",
            paddingHorizontal: 14,
            paddingTop: 12,
            backgroundColor: "#FFFFFF",
          }}
        >
          <ClipboardList
            size={19}
            color={errors.remarks ? "#EF4444" : "#8EA2C0"}
          />

          <TextInput
            value={remarks}
            onChangeText={handleRemarksChange}
            multiline
            textAlignVertical="top"
            placeholder="Tell us more about what's happening (e.g. what went wrong, when it happened, expected result)"
            placeholderTextColor="#8EA2C0"
            maxLength={500}
            style={{
              flex: 1,
              marginLeft: 10,
              padding: 0,
              minHeight: 72,
              fontSize: 12,
              lineHeight: 18,
              color: "#172033",
              fontFamily: theme.fonts.regular,
            }}
          />

          <Text
            style={{
              fontSize: 11,
              color: "#647A99",
              fontFamily: theme.fonts.medium,
            }}
          >
            {remarks.length}/500
          </Text>
        </View>

        {/* REMARKS ERROR */}

        {errors.remarks && (
          <Text
            style={{
              marginTop: 5,
              color: "#EF4444",
              fontSize: 11,
              fontFamily: theme.fonts.regular,
            }}
          >
            Please enter report remarks.
          </Text>
        )}

        {/* ================= SUBMIT ================= */}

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

export default RecoveryReportBottomSheet;
