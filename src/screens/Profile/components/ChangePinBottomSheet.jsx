
import React, { memo, useEffect, useRef, useState } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  Keyboard,
  Alert,
} from "react-native";

import { Eye, EyeOff, ShieldCheck } from "lucide-react-native";

import NewCustomBottomSheet from "../../../components/common/Modal/NewCustomBottomSheet";
import CommonButton from "../../../components/common/Button/CommonButton";
import { theme } from "../../../theme";

const PIN_LENGTH = 6;

const COLORS = {
  background: "#F5F5F5",
  card: "#FFFFFF",
  text: "#172033",
  secondary: "#647895",
  border: "#DCE3ED",
  inputBackground: "#F9FAFD",
  orange: "#FF7A3D",
  error: "#DC2626",
  green: "#16A34A",
};

const PinInputSection = memo(
  ({
    title,
    subtitle,
    value,
    onChangeText,
    secure,
    onToggleSecure,
    inputRef,
    error,
    onSubmitEditing,
    onFocus,
    focused,
  }) => {
    const handleChange = (text) => {
      onChangeText(text.replace(/[^0-9]/g, "").slice(0, PIN_LENGTH));
    };

    const focusInput = () => {
      inputRef.current?.focus();
    };

    return (
      <View
        style={{
          width: "100%",
          backgroundColor: COLORS.card,
          borderRadius: 17,
          paddingHorizontal:16,
        
          paddingVertical: 13,
          marginBottom: 16,
          borderWidth: 1,
          borderColor:     "#FFFFFF",
        }}
      >
        {/* Title and visibility toggle */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flex: 1, paddingRight: 10 }}>
            <Text
              style={{
                fontSize: 14,
                lineHeight: 20,
                color: COLORS.text,
                fontFamily: theme.fonts.semiBold,
              }}
            >
              {title}
            </Text>

            <Text
              style={{
                marginTop: 1,
                fontSize: 12,
                lineHeight: 17,
                color: COLORS.secondary,
                fontFamily: theme.fonts.regular,
              }}
            >
              {subtitle}
            </Text>
          </View>

          <Pressable
            onPress={onToggleSecure}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={secure ? "Show PIN" : "Hide PIN"}
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: "#F7F9FC",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {secure ? (
              <EyeOff size={17} color="#94A3B8" />
            ) : (
              <Eye size={17} color="#94A3B8" />
            )}
          </Pressable>
        </View>

        {/* Six PIN digit boxes */}
        <Pressable
          onPress={focusInput}
          accessibilityRole="button"
          accessibilityLabel={`Enter ${title}`}
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 10,
            gap: 8,
          }}
        >
          {Array.from({ length: PIN_LENGTH }, (_, index) => {
            const digit = value[index];
            const isActive = focused && index === value.length;
            const isFilled = Boolean(digit);

            return (
              <View
                key={index}
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: 53,
                  borderRadius: 13,
                  borderWidth: 1,
                  borderColor: error
                    ? COLORS.error
                    : isActive
                      ? COLORS.orange
                      : COLORS.border,
                  backgroundColor: COLORS.inputBackground,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: secure && isFilled ? 20 : 16,
                    lineHeight: 23,
                    color: isFilled ? COLORS.text : "#94A3B8",
                    fontFamily: theme.fonts.semiBold,
                  }}
                >
                  {isFilled
                    ? secure
                      ? "●"
                      : digit
                    : "●"}
                </Text>
              </View>
            );
          })}
        </Pressable>

        {/* Hidden input handles the actual keyboard input */}
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={handleChange}
          keyboardType="number-pad"
          maxLength={PIN_LENGTH}
          secureTextEntry={false}
          caretHidden
          contextMenuHidden
          autoCorrect={false}
          onFocus={onFocus}
          onBlur={() => onFocus(false)}
          onSubmitEditing={onSubmitEditing}
          returnKeyType="next"
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            opacity: 0,
            left: 0,
            bottom: 0,
          }}
        />

        {!!error && (
          <Text
            style={{
              marginTop: 7,
              fontSize: 11,
              lineHeight: 15,
              color: COLORS.error,
              fontFamily: theme.fonts.regular,
            }}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

const ChangePinBottomSheet = ({
  visible = false,
  onClose,
  onSubmitPin,
  loading = false,
}) => {
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const [showCurrentPin, setShowCurrentPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState("");
  const [validationEnabled, setValidationEnabled] = useState(false);

  const currentPinRef = useRef(null);
  const newPinRef = useRef(null);
  const confirmPinRef = useRef(null);

  const resetForm = () => {
    setCurrentPin("");
    setNewPin("");
    setConfirmPin("");

    setShowCurrentPin(false);
    setShowNewPin(false);
    setShowConfirmPin(false);

    setErrors({});
    setFocusedField("");
    setValidationEnabled(false);
  };

  useEffect(() => {
    if (visible) {
      resetForm();
    }
  }, [visible]);

  const handleClose = () => {
    Keyboard.dismiss();
    resetForm();
    onClose?.();
  };

  const getValidationErrors = (current, next, confirm) => {
    const nextErrors = {};

    if (!/^\d{6}$/.test(current)) {
      nextErrors.currentPin = "Enter your current 6-digit PIN.";
    }

    if (!/^\d{6}$/.test(next)) {
      nextErrors.newPin = "Enter a valid 6-digit PIN.";
    } else if (next === current) {
      nextErrors.newPin = "Your new PIN must be different from your current PIN.";
    } else if (/^(\d)\1{5}$/.test(next)) {
      nextErrors.newPin = "Choose a less predictable PIN; avoid repeated digits.";
    } else if (["012345", "123456", "234567", "345678", "456789", "987654", "876543", "765432", "654321", "543210"].includes(next)) {
      nextErrors.newPin = "Avoid an easy sequential PIN.";
    }

    if (!/^\d{6}$/.test(confirm)) {
      nextErrors.confirmPin = "Enter the 6-digit PIN again to confirm.";
    } else if (next !== confirm) {
      nextErrors.confirmPin = "The PINs do not match.";
    }

    return nextErrors;
  };

  const validateForm = () => {
    setValidationEnabled(true);
    const nextErrors = getValidationErrors(currentPin, newPin, confirmPin);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const updatePinField = (field, value) => {
    const nextValues = {
      currentPin: field === "currentPin" ? value : currentPin,
      newPin: field === "newPin" ? value : newPin,
      confirmPin: field === "confirmPin" ? value : confirmPin,
    };

    if (field === "currentPin") setCurrentPin(value);
    if (field === "newPin") setNewPin(value);
    if (field === "confirmPin") setConfirmPin(value);

    if (validationEnabled) {
      setErrors(getValidationErrors(
        nextValues.currentPin,
        nextValues.newPin,
        nextValues.confirmPin
      ));
    } else if (field === "newPin" || field === "confirmPin") {
      // Keep confirmation feedback in sync after the user starts editing.
      setErrors((prev) => ({ ...prev, [field]: "", confirmPin: "" }));
    } else {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async () => {
    if (loading) return;

    Keyboard.dismiss();

    if (!validateForm()) return;

    if (typeof onSubmitPin !== "function") {
      Alert.alert(
        "Unable to update PIN",
        "The PIN update handler is not configured."
      );
      return;
    }

    try {
      const result = await onSubmitPin({
        currentPin,
        newPin,
        confirmPin,
      });

      // The parent can return false when its API request fails.
      if (result === false) return;

      resetForm();
      onClose?.();
    } catch (error) {
      Alert.alert(
        "Update failed",
        "Unable to update your PIN. Please try again."
      );
    }
  };

  return (
    <NewCustomBottomSheet
      visible={visible}
      onClose={handleClose}
      sheetheading="Change PIN"
      showHeader
      heightPercent={0.66}
      sheetBg="#F5F5F5"
      enableDrag
      dragOnlyAtContentBottom={true}
      showDragHandle={false}
      closeOnBackdrop
      closeOnDragDown
      sheetStyle={{
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        overflow: "visible",
      }}
      //    headerStyle={{
      //        height: HEADER_HEIGHT,
      //        minHeight: HEADER_HEIGHT,
      //        paddingTop: 18,
      //        paddingBottom: 5,
      //        justifyContent: "center",
      //        overflow: "visible",
      //    }}
      headingContainerStyle={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
      }}
      headingStyle={{
        fontSize: 16,
        lineHeight: 22,
        fontFamily: theme.fonts.semiBold,
        color: "#080808",
        textAlign: "center",
      }}
      closeButtonStyle={{
        position: "absolute",
        top: -60,
        left: "50%",
        marginLeft: -22,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#000000",
        borderWidth: 1,
        borderColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
        elevation: 10,
      }}
      closeIconColor="#FFFFFF"
      closeIconSize={20}
      contentStyle={{
        paddingHorizontal: 0,
        paddingTop: 0,
        paddingBottom: 0,
        flexGrow: 0,
      }}
    >
      {/* CLOSE BUTTON */}


      {/* FORM */}
      <View
        style={{
          paddingHorizontal: 10,
          paddingTop: 16,
          paddingBottom: 12,
          borderWidth:1,
        }}
      >



        <View

        >
          <Text
            style={{
              fontSize: 21,
              lineHeight: 28,
              color: COLORS.text,
              fontFamily: theme.fonts.bold,
            }}
          >
            Change Pin
          </Text>

          <Text
            style={{
              marginTop: 1,
              marginBottom: 18,
              fontSize: 14,
              lineHeight: 20,
              color: COLORS.secondary,
              fontFamily: theme.fonts.regular,
            }}
          >
            Update your login PIN securely
          </Text>

          <PinInputSection
            title="Current PIN"
            subtitle="Enter your current PIN"
            value={currentPin}
            onChangeText={(value) => updatePinField("currentPin", value)}
            secure={!showCurrentPin}
            onToggleSecure={() =>
              setShowCurrentPin((prev) => !prev)
            }
            inputRef={currentPinRef}
            error={errors.currentPin}
            focused={focusedField === "currentPin"}
            onFocus={(focused) =>
              setFocusedField(focused ? "currentPin" : "")
            }
            onSubmitEditing={() => newPinRef.current?.focus()}
          />

          <PinInputSection
            title="New PIN"
            subtitle="Create a new 6-digit PIN"
            value={newPin}
            onChangeText={(value) => updatePinField("newPin", value)}
            secure={!showNewPin}
            onToggleSecure={() =>
              setShowNewPin((prev) => !prev)
            }
            inputRef={newPinRef}
            error={errors.newPin}
            focused={focusedField === "newPin"}
            onFocus={(focused) =>
              setFocusedField(focused ? "newPin" : "")
            }
            onSubmitEditing={() => confirmPinRef.current?.focus()}
          />

          <PinInputSection
            title="Confirm PIN"
            subtitle="Re-enter the new PIN to confirm"
            value={confirmPin}
            onChangeText={(value) => updatePinField("confirmPin", value)}
            secure={!showConfirmPin}
            onToggleSecure={() =>
              setShowConfirmPin((prev) => !prev)
            }
            inputRef={confirmPinRef}
            error={errors.confirmPin}
            focused={focusedField === "confirmPin"}
            onFocus={(focused) =>
              setFocusedField(focused ? "confirmPin" : "")
            }
            onSubmitEditing={handleSubmit}
          />

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 0,
              marginBottom: 8,
            }}
          >
            <ShieldCheck size={15} color={COLORS.green} />

            <Text
              style={{
                marginLeft: 6,
                fontSize: 12,
                color: COLORS.secondary,
                fontFamily: theme.fonts.regular,
              }}
            >
              Your PIN is protected and kept secure.
            </Text>
          </View>
        </View>


        <View
          style={{
            paddingTop: 10,
            paddingBottom: 4,
            backgroundColor: COLORS.background,
          }}
        >
          <CommonButton
            title="Update PIN"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            containerStyle={{
              width: "100%",
              height: 54,
              minHeight: 54,
              borderRadius: 14,
              backgroundColor: COLORS.orange,
            }}
            textStyle={{
              fontSize: 15,
              color: "#FFFFFF",
              fontFamily: theme.fonts.semiBold,
            }}
          />
        </View>

      </View>

      {/* SAVE BUTTON */}

    </NewCustomBottomSheet>
  );
};

export default memo(ChangePinBottomSheet);












