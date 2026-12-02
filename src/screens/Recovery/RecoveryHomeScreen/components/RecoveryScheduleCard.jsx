
import React, { memo } from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  MapPin,
  Phone,
  Wallet,
  ChevronRight,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

const ICONS = {
  VISIT: MapPin,
  CALL: Phone,
  PAYMENT: Wallet,
};

const COLORS = {
  VISIT: "#3B82F6",
  CALL: "#F59E0B",
  PAYMENT: "#10B981",
};

const RecoveryScheduleCard = ({
  item,
  onPress,
}) => {
  const Icon = ICONS[item?.type] || MapPin;
  const dotColor = COLORS[item?.type] || "#3B82F6";

 
  return (


    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress?.(item)}
      style={{
        minHeight: 86,
        paddingHorizontal: 15,
        paddingVertical: 13,
        borderRadius: 13,
        backgroundColor: theme.colors.white,
        borderWidth: 1,
        borderColor: "#EEF1F5",
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        borderWidth:1
       
      }}
    >
      <View
        style={{
          width: 54,
          height: 54,
          borderRadius: 27,
          backgroundColor: "#F8FAFC",
          borderWidth: 1,
          borderColor: "#EDF1F5",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon
          size={24}
          color="#52647D"
          strokeWidth={1.8}
        />
      </View>

      <View
        style={{
          flex: 1,
          minWidth: 0,
          marginLeft: 14,
          marginRight: 8,
        }}
      >
        <Text
          numberOfLines={1}
          style={{
            fontSize: 14,
            color: "#172033",
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {item?.customerName || "-"}
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 5,
          }}
        >
          <View
            style={{
              width: 7,
              height: 7,
              borderRadius: 4,
              backgroundColor: dotColor,
              marginRight: 6,
            }}
          />

          <Text
            numberOfLines={1}
            style={{
              fontSize: 12,
              color: "#64748B",
              fontFamily: theme.fonts.regular,
            }}
          >
            {item?.visitType || "-"}
          </Text>
        </View>
      </View>

      <View
        style={{
        
          paddingHorizontal: 11,
          paddingVertical: 4,
          borderRadius: 9,
          backgroundColor: "#F8FAFC",
          borderWidth: 1,
          borderColor: "#EDF1F5",
       
        }}
      >
        <Text
          style={{
            fontSize: 12,
            color: "#52647D",
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {item?.time || "-"}
        </Text>
      </View>

      <ChevronRight
        size={19}
        color="#94A3B8"
        style={{ marginLeft: 7 }}
      />
    </TouchableOpacity>
  );
};

export default memo(RecoveryScheduleCard);
