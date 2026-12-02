
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

import {
  Wallet,
  Handshake,
  ClipboardList,
  ChevronRight,
} from '../../../../../components/common/HugeiconsCompat.jsx';

 
import NewCustomBottomSheet from "../../../../../components/common/Modal/NewCustomBottomSheet";
import { theme } from "../../../../../theme";
 

const ACTIONS = [
  {
    key: "collection",
    title: "Payments Collection",
    subtitle: "Record collected customer payment",
    icon: Wallet,
  },
  {
    key: "promise",
    title: "Promise To Pay",
    subtitle: "Record customer's payment commitment",
    icon: Handshake,
  },
  {
    key: "report",
    title: "Report",
    subtitle: "Create a customer visit report",
    icon: ClipboardList,
  },
];

const RecoveryActionMenu = ({
  visible,
  onClose,
  onSelect,
}) => {
  return (
    <NewCustomBottomSheet
      visible={visible}
      onClose={onClose}
      sheetheading="Recovery Actions"
      heightPercent={0.48}
      showHeader={false}
      showDragHandle={false}
      enableDrag
      closeOnBackdrop
      closeOnDragDown
      dragOnlyAtContentBottom
    >
      <View
        style={{
          paddingHorizontal: 22,
          paddingTop: 24,
          paddingBottom: 25,
        }}
      >
        {/* HEADER */}
        <Text
          style={{
            fontSize: 18,
            color: "#172033",
            fontFamily: theme.fonts.bold,
            marginBottom: 6,
          }}
        >
          Recovery Actions
        </Text>

        <Text
          style={{
            fontSize: 12,
            color: "#8A98AA",
            fontFamily: theme.fonts.regular,
            marginBottom: 18,
          }}
        >
          Select an action to continue
        </Text>

        {/* ACTIONS */}
        {ACTIONS.map((item, index) => {
          const Icon = item.icon;

          return (
            <TouchableOpacity
              key={item.key}
              activeOpacity={0.8}
              onPress={() => onSelect(item.key)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 14,
                borderBottomWidth:
                  index !== ACTIONS.length - 1 ? 1 : 0,
                borderBottomColor: "#F1F3F6",
              }}
            >
              {/* ICON */}
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 13,
                  backgroundColor: "#FFF1E8",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={20} color="#FF6828" />
              </View>

              {/* CONTENT */}
              <View
                style={{
                  flex: 1,
                  marginLeft: 13,
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: "#172033",
                    fontFamily: theme.fonts.semiBold,
                  }}
                >
                  {item.title}
                </Text>

                <Text
                  style={{
                    marginTop: 4,
                    fontSize: 11,
                    color: "#94A3B8",
                    fontFamily: theme.fonts.regular,
                  }}
                >
                  {item.subtitle}
                </Text>
              </View>

              <ChevronRight size={19} color="#A0AEC0" />
            </TouchableOpacity>
          );
        })}
      </View>
    </NewCustomBottomSheet>
  );
};

export default RecoveryActionMenu;
