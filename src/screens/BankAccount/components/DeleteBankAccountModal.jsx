
import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StatusBar,
} from "react-native";

import {
  Landmark,
  Check,
  Trash2,
  XCircle,
} from "lucide-react-native";

import { theme } from "../../../theme";

const DeleteBankAccountModal = ({
  visible = false,
  account = null,
  onConfirm,
  onCancel,
  loading = false,
}) => {
  const accountName =
    account?.bankName ||
    account?.bank_name ||
    account?.bank ||
    account?.name ||
    "Bank Account";

  const rawAccountNumber =
    account?.accountNumber ||
    account?.account_number ||
    account?.accountNo ||
    account?.account_no ||
    "";

  const lastFourDigits = String(rawAccountNumber)
    .replace(/\D/g, "")
    .slice(-4);

  const accountEnding = lastFourDigits
    ? `ending in ${lastFourDigits}`
    : "selected";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 16,
          backgroundColor: "rgba(0, 0, 0, 0.52)",
        }}
      >
        {/* OUTSIDE BACKDROP */}
        <Pressable
          onPress={onCancel}
          disabled={loading}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
          accessibilityLabel="Close delete bank account dialog"
        />

        {/* MODAL CARD */}
        <View
          accessibilityRole="alert"
          style={{
            width: "100%",
            maxWidth: 400,
            backgroundColor: "#FFF0F0",
            borderRadius: 24,
            paddingHorizontal: 24,
            paddingTop: 30,
            paddingBottom: 28,
            alignItems: "center",

            shadowColor: "#000000",
            shadowOffset: {
              width: 0,
              height: 8,
            },
            shadowOpacity: 0.16,
            shadowRadius: 20,
            elevation: 12,
          }}
        >
          {/* BANK ICON */}
          <View
            style={{
              width: 76,
              height: 76,
              borderRadius: 19,
              backgroundColor: "#101820",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Landmark
                size={25}
                color={theme.colors.primary500}
                strokeWidth={2.3}
              />

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 3,
                }}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 12,
                    fontFamily: theme.fonts.medium,
                  }}
                >
                  Bank
                </Text>

                <Check
                  size={12}
                  color="#FFFFFF"
                  strokeWidth={2.8}
                />
              </View>
            </View>
          </View>

          {/* TITLE */}
          <Text
            style={{
              marginTop: 23,
              color: "#E50914",
              fontSize: 20,
              lineHeight: 27,
              textAlign: "center",
              fontFamily: theme.fonts.bold,
            }}
          >
            Remove Bank Account?
          </Text>

          {/* DESCRIPTION */}
          <Text
            style={{
              marginTop: 5,
              color: "#111111",
              fontSize: 13,
              lineHeight: 17,
              textAlign: "center",
              fontFamily: theme.fonts.medium,
              paddingHorizontal: 1,
            }}
          >
            Are you sure you want to remove{" "}
            {accountName} {accountEnding}? This action
            cannot be undone.
          </Text>

          {/* ACTION BUTTONS */}
          <View
            style={{
              width: "100%",
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
              marginTop: 23,
            }}
          >
            {/* REMOVE */}
            <TouchableOpacity
              onPress={onConfirm}
              disabled={loading}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Remove bank account"
              style={{
                flex: 1,
                minHeight: 42,
                borderWidth: 1.4,
                borderColor: "#F00012",
                borderRadius: 9,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                paddingHorizontal: 6,
                backgroundColor: loading
                  ? "#FFE0E0"
                  : "transparent",
                opacity: loading ? 0.65 : 1,
              }}
            >
              <Trash2
                size={15}
                color="#E50914"
                strokeWidth={2}
              />

              <Text
                style={{
                  color: "#E50914",
                  fontSize: 14,
                  fontFamily: theme.fonts.bold,
                }}
              >
                {loading ? "Removing..." : "Remove"}
              </Text>
            </TouchableOpacity>

            {/* CANCEL */}
            <TouchableOpacity
              onPress={onCancel}
              disabled={loading}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Cancel removal"
              style={{
                flex: 1,
                minHeight: 42,
                borderWidth: 1.4,
                borderColor: "#111111",
                borderRadius: 9,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                paddingHorizontal: 6,
              }}
            >
              <XCircle
                size={15}
                color="#111111"
                strokeWidth={2}
              />

              <Text
                style={{
                  color: "#111111",
                  fontSize: 14,
                  fontFamily: theme.fonts.bold,
                }}
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteBankAccountModal;
