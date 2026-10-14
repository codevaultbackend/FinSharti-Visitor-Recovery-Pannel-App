import React, { memo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";

import {
  Eye,
  EyeOff,
  Star,
  Trash2,
  Landmark,
  Copy,
} from "lucide-react-native";
import { theme } from "../../../theme";

 

const BANK_COLORS = [
  { background: "#FFF3E9", color: "#F36B21" },
  { background: "#EDF6FF", color: "#1769AA" },
  { background: "#FDEFF0", color: "#D71920" },
];

const BankAccountCard = ({
  account,
  index = 0,
  onSetPrimary,
  onDelete,
}) => {
  const [showAccountNumber, setShowAccountNumber] =
    useState(false);

  const isPrimary = Boolean(account.isPrimary);
  const accountNumber = String(account.accountNumber || "");
  const lastFour = accountNumber.slice(-4);
  const bankColor = BANK_COLORS[index % BANK_COLORS.length];

  const displayedNumber = showAccountNumber
    ? accountNumber
    : `${"• ".repeat(6)}${lastFour}`;

  const handleDelete = () => {
    Alert.alert(
      "Remove Bank Account",
      `Do you want to remove ${account.bankName} from your linked accounts?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => onDelete?.(account.id),
        },
      ]
    );
  };

  return (
    <View
      style={{
        backgroundColor: isPrimary ? "#FFFCF9" : "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: isPrimary ? "#FFD0B9" : "transparent",
      }}
    >
      {/* BANK HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 14,
            backgroundColor: bankColor.background,
            borderWidth: 1,
            borderColor: "#F0F0F0",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Landmark
            size={27}
            color={bankColor.color}
            strokeWidth={2.2}
          />
        </View>

        <View
          style={{
            flex: 1,
            marginLeft: 12,
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              color: "#172033",
              fontSize: 16,
              fontFamily: theme.fonts.bold,
            }}
          >
            {account.bankName}
          </Text>

          <Text
            style={{
              color: "#718096",
              fontSize: 12,
              fontFamily: theme.fonts.semiBold,
              // marginTop: 3,
            }}
          >
            {account.accountType || "Bank Account"}
          </Text>

          {isPrimary && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                alignSelf: "flex-start",
                gap: 5,
                backgroundColor: "#E4F8EF",
                borderWidth: 1,
                borderColor: "#9BE5C4",
                borderRadius: 6,
                paddingHorizontal: 8,
                paddingVertical: 4,
                marginTop: 8,
              }}
            >
              <Star
                size={12}
                color="#00A878"
                fill="#00A878"
              />

              <Text
                style={{
                  fontSize: 11,
                  color: "#00A878",
                  fontFamily: theme.fonts.headingSemiBold,
                }}
              >
                Primary Account
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* ACCOUNT DETAILS */}
      <View
        style={{
          backgroundColor: "#F8FAFCCC",
          borderRadius: 13,
          borderWidth: 1,
          borderColor: "#F1F5F9",
          paddingHorizontal: 15,
          paddingVertical: 15,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            color: "#64748B",
            fontFamily: theme.fonts.regular,
          }}
        >
          Account Number
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 7,
            minHeight: 24,
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              flex: 1,
              color: "#172033",
              fontSize: 14,
              letterSpacing: 0.5,
              fontFamily: theme.fonts.bold,
            }}
          >
            {displayedNumber}
          </Text>

          <TouchableOpacity
            onPress={() =>
              setShowAccountNumber((value) => !value)
            }
            activeOpacity={0.7}
            accessibilityLabel={
              showAccountNumber
                ? "Hide account number"
                : "Show account number"
            }
            style={{
              padding: 4,
              marginLeft: 8,
            }}
          >
            {showAccountNumber ? (
              <EyeOff size={19} color="#64748B" />
            ) : (
              <Eye size={19} color="#64748B" />
            )}
          </TouchableOpacity>
        </View>

        <View
          style={{
            height: 1,
            backgroundColor: "#E8EDF4",
            marginVertical: 13,
          }}
        />

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text
              style={{
                fontSize: 14,
                color: "#64748B",
                fontFamily: theme.fonts.regular,
              }}
            >
              IFSC Code
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 5,
                gap: 5,
              }}
            >
              <Text
                numberOfLines={1}
                style={{
                  color: "#253047",
                  fontSize: 13,
                  fontFamily: theme.fonts.headingSemiBold,
                }}
              >
                {account.ifscCode || "Not available"}
              </Text>

              <TouchableOpacity
                onPress={() =>
                  Alert.alert(
                    "IFSC Code",
                    account.ifscCode || "Not available"
                  )
                }
                activeOpacity={0.7}
                accessibilityLabel="View IFSC code"
              >
                <Copy size={13} color="#64748B" />
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{
              width: 1,
              height: 42,
              backgroundColor: "#E1E7EF",
              marginHorizontal: 13,
            }}
          />

          <View style={{ flex: 1, minWidth: 0 }}>
            <Text
              style={{
                fontSize: 12,
                color: "#718096",
                fontFamily: theme.fonts.regular,
              }}
            >
              Account Type
            </Text>

            <Text
              numberOfLines={1}
              style={{
                color: "#253047",
                fontSize: 13,
                fontFamily: theme.fonts.headingSemiBold,
                marginTop: 5,
              }}
            >
              {account.accountType || "Savings Account"}
            </Text>
          </View>
        </View>
      </View>

      {/* ACTION BUTTONS */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 15,
          minHeight: 32,
        }}
      >
        {!isPrimary ? (
          <TouchableOpacity
            onPress={() => onSetPrimary?.(account.id)}
            activeOpacity={0.75}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              borderWidth: 1,
              borderColor: "#FF865D",
              borderRadius: 7,
              paddingHorizontal: 10,
              paddingVertical: 6,
            }}
          >
            <Star size={14} color="#FF865D" />

            <Text
              style={{
                fontSize: 12,
                color: "#FF7954",
                fontFamily: theme.fonts.headingSemiBold,
              }}
            >
              Choose as Primary
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={{ flex: 1 }} />
        )}

        <TouchableOpacity
          onPress={handleDelete}
          activeOpacity={0.75}
          accessibilityLabel="Remove bank account"
          style={{
            width: 43,
            height: 32,
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 1,
            borderColor: "#FFB5BF",
            borderRadius: 7,
          }}
        >
          <Trash2 size={17} color="#FF5263" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(BankAccountCard);