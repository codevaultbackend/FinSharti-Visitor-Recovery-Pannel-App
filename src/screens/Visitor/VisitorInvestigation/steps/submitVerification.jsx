
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  ClipboardList,
  Check,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

// =====================================================
// COLORS
// =====================================================

const COLORS = {
  orange: "#FF641F",
  orangeLight: "#FCE9E1",
  text: "#171C25",
  secondary: "#626873",
  border: "#8E9196",
  white: "#FFFFFF",
};

// =====================================================
// DECLARATION CHECKBOX
// =====================================================

const DeclarationCheckbox = ({
  checked,
  onPress,
  title,
  description,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: theme.spacing.lg,
      }}
    >
      {/* CHECKBOX */}

      <View
        style={{
          width: 21,
          height: 21,
          borderRadius: 5,
          borderWidth: 1,
          borderColor: checked
            ? COLORS.orange
            : COLORS.border,
          backgroundColor: checked
            ? COLORS.orange
            : COLORS.white,
          alignItems: "center",
          justifyContent: "center",
          marginTop: 1,
        }}
      >
        {checked && (
          <Check
            size={14}
            color={COLORS.white}
            strokeWidth={3}
          />
        )}
      </View>

      {/* TEXT */}

      <View
        style={{
          flex: 1,
          marginLeft: 16,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            lineHeight: 19,
            color: COLORS.text,
            fontFamily: theme.fonts.medium,
          }}
        >
          {title}
        </Text>

        <Text
          style={{
            marginTop: 2,
            fontSize: 11,
            lineHeight: 17,
            color: COLORS.secondary,
            fontFamily: theme.fonts.regular,
          }}
        >
          {description}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// =====================================================
// SUBMIT VERIFICATION
// =====================================================

const SubmitVerification = ({
  job,
  data = {},
  onChange,
}) => {

  // ===================================================
  // DECLARATION DATA
  // ===================================================

  const declaration =
    data?.declaration || {};

  const informationCorrect =
    declaration?.informationCorrect === true;

  const photosGenuine =
    declaration?.photosGenuine === true;

  const investigationCompleted =
    declaration?.investigationCompleted === true;

  // ===================================================
  // UPDATE DECLARATION
  // ===================================================

  const updateDeclaration = (field) => {

    const updatedData = {
      ...declaration,
      [field]: !declaration?.[field],
    };

    onChange?.(updatedData);
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <View
      style={{
        width: "100%",
      }}
    >

      {/* ============================================= */}
      {/* DECLARATION CARD */}
      {/* ============================================= */}

      <View
        style={{
          width: "100%",
          backgroundColor: COLORS.white,
          borderRadius: 18,
          padding: 16,
          ...theme.shadows.card,
        }}
      >

        {/* CARD HEADER */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 10,
          }}
        >

          {/* ICON */}

          <View
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              backgroundColor: COLORS.orangeLight,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 13,
            }}
          >
            <ClipboardList
              size={21}
              color={COLORS.orange}
              strokeWidth={1.8}
            />
          </View>

          {/* TITLE */}

          <Text
            style={{
              flex: 1,
              fontSize: 16,
              color: COLORS.text,
              fontFamily: theme.fonts.semiBold,
            }}
          >
            Declaration of Accuracy
          </Text>

        </View>

        {/* DESCRIPTION */}

        <Text
          style={{
            fontSize: 11,
            lineHeight: 21,
            color: COLORS.secondary,
            fontFamily: theme.fonts.regular,
            marginBottom: 12,
          }}
        >
          By submitting this verification, you acknowledge that all investigation steps have been finalized. Please confirm the following statements to proceed with the final submission.
        </Text>

        {/* =========================================== */}
        {/* CHECKBOX 1 */}
        {/* =========================================== */}

        <DeclarationCheckbox
          checked={informationCorrect}
          onPress={() =>
            updateDeclaration("informationCorrect")
          }
          title="Information is correct"
          description="I certify that all textual data entered in the flow matches the official records provided."
        />

        {/* =========================================== */}
        {/* CHECKBOX 2 */}
        {/* =========================================== */}

        <DeclarationCheckbox
          checked={photosGenuine}
          onPress={() =>
            updateDeclaration("photosGenuine")
          }
          title="Photos are genuine"
          description="The photographic evidence uploaded was captured in real-time and has not been digitally altered."
        />

        {/* =========================================== */}
        {/* CHECKBOX 3 */}
        {/* =========================================== */}

        <DeclarationCheckbox
          checked={investigationCompleted}
          onPress={() =>
            updateDeclaration("investigationCompleted")
          }
          title="Investigation completed"
          description="I have reviewed all 6 steps and confirm that no further edits are required at this stage."
        />

      </View>

    </View>
  );
};

export default SubmitVerification;
