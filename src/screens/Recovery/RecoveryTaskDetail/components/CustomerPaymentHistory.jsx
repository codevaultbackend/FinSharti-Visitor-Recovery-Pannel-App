
import React, { memo } from "react";
import { View, Text } from "react-native";
import {
  Wallet,
  Handshake,
  MapPin,
  Bell,
  ClipboardList,
} from '../../../../components/common/HugeiconsCompat.jsx';
import { theme } from "../../../../theme";

const HISTORY_ICONS = {
  PAYMENT: Wallet,
  PROMISE: Handshake,
  VISIT: MapPin,
  REMINDER: Bell,
  ASSIGNED: ClipboardList,
};

const CustomerPaymentHistory = ({ history = [] }) => {
  return (
    <View
      style={{
        marginHorizontal: 16,
        marginBottom: 20,
        paddingHorizontal: 16,
        paddingVertical: 20,
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
      }}
    >
      {history.length === 0 ? (
        <Text
          style={{
            paddingVertical: 25,
            textAlign: "center",
            color: "#64748B",
            fontSize: 13,
          }}
        >
          No customer history available.
        </Text>
      ) : (
        history.map((item, index) => {
          const Icon = HISTORY_ICONS[item.type] || ClipboardList;
          const isLast = index === history.length - 1;

          return (
            <View
              key={item.id || index}
              style={{
                flexDirection: "row",
                minHeight: 98,
              }}
            >
              {/* TIMELINE */}
              <View
                style={{
                  width: 55,
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: "#FBEBD5",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 1,
                  }}
                >


                  <View style={{backgroundColor:'white', padding:5 ,borderRadius:100}}> 
                  <Icon size={21} color="#FF571A" />
                  
                   </View>
                </View>

                {!isLast && (
                  <View
                    style={{
                      position: "absolute",
                      top: 48,
                      bottom: 0,
                      width: 2,
                      backgroundColor: "#FBEBD5",
                    }}
                  />
                )}
              </View>

              {/* HISTORY CONTENT */}
              <View
                style={{
                  flex: 1,
                  marginLeft: 12,
                  paddingTop: 5,
                  paddingBottom: 20,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      flex: 1,
                      fontSize: 13,
                      color: "#172033",
                      fontFamily: theme.fonts.semiBold,
                    }}
                  >
                    {item.title}
                  </Text>

                  <Text
                    style={{
                      fontSize: 11,
                      color: "#94A3B8",
                    }}
                  >
                    {item.time}
                  </Text>
                </View>

                <Text
                  style={{
                    marginTop: 6,
                    fontSize: 11,
                    lineHeight: 17,
                    color: "#94A3B8",
                    fontFamily: theme.fonts.regular,
                  }}
                >
                  {item.description}
                </Text>

                <Text
                  style={{
                    marginTop: 3,
                    fontSize: 11,
                    color: "#A5B4C7",
                  }}
                >
                  {item.date}
                </Text>
              </View>
            </View>
          );
        })
      )}
    </View>
  );
};

export default memo(CustomerPaymentHistory);
