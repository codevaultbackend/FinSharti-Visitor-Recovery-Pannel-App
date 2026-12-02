
import React, { useCallback } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  Play,
} from '../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../theme";

import NewFlowCommonHeader from
  "../../../components/common/BackButton/NewFlowCommonHeader";

// =====================================================
// TRACKING STEPS
// =====================================================

const TRACKING_STEPS = [
  {
    title: "Assigned",
    description:
      "Application received and assigned to review team.",
    status: "completed",
    time: "TODAY, 11:42 AM",
  },
  {
    title: "Verification Started",
    description:
      "Verification in progress. Reviewing your details.",
    status: "active",
  },
  {
    title: "Verification In-progress",
    description:
      "Final approval by the sanctions committee.",
    status: "pending",
  },
  {
    title: "Submitted",
    description:
      "Loan amount disbursed to the dealer account.",
    status: "pending",
    estimate: "ESTIMATED: 2-3 DAYS",
  },
];

// =====================================================
// SCREEN
// =====================================================

const VisitorTrackApplicationScreen = ({
  navigation,
  route,
}) => {

  // ===================================================
  // ROUTE DATA
  // ===================================================

const loanId = route?.params?.loanId;

const job = route?.params?.job || {};


 

  const progress =
    Number(route?.params?.progress) || 40;

  const resumeStep =
    Number(route?.params?.resumeStep) ||
    Number(route?.params?.step) ||
    1;

  // ===================================================
  // BACK
  // ===================================================

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  // ===================================================
  // NOTIFICATION
  // ===================================================

  const handleNotification = useCallback(() => {
    navigation.navigate(
      "visitor-get-notification-screen"
    );
  }, [navigation]);

  // ===================================================
  // RESUME INVESTIGATION
  // ===================================================

  // ===================================================
// RESUME INVESTIGATION
// LAND ON STEP 2 - CUSTOMER VERIFICATION
// ===================================================

 // Resume directly on Customer Verification (Step 2)
const handleResume = useCallback(() => {
  if (!loanId) {
    console.log("Loan ID missing:", route?.params);
    return;
  }

  navigation.navigate("visitor-investingation-screen", {
    loanId: loanId,
    job: job,
    step: 2,
  });
}, [navigation, loanId, job, route?.params]);

  // ===================================================
  // HEADER
  // ===================================================

  const renderHeader = () => (
    <NewFlowCommonHeader
      title="Track Application"
      subtitle="Real-time status updates"
      onBack={handleBack}
      onNotificationPress={handleNotification}
    />
  );

  // ===================================================
  // SCREEN
  // ===================================================

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FCEBD3",
      }}
      edges={["left", "right", "bottom"]}
    >

      <StatusBar
        backgroundColor="#FFF9F1"
        barStyle="dark-content"
      />

      {/* HEADER */}

      {renderHeader()}

      {/* CONTENT */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 24,
        }}
      >

        {/* =========================================
            OVERALL PROGRESS
        ========================================= */}

        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "#FFD0B9",
            padding: 23,
            marginBottom: 16,
          }}
        >

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
            }}
          >

            <Text
              style={{
                fontSize: 11,
                letterSpacing: 1,
                color: "#667085",
                fontFamily: theme.fonts.semiBold,
              }}
            >
              OVERALL PROGRESS
            </Text>

            <Text
              style={{
                fontSize: 16,
                color: "#009B70",
                fontFamily: theme.fonts.bold,
              }}
            >
              {progress}%
            </Text>

          </View>

          <View
            style={{
              height: 12,
              borderRadius: 10,
              backgroundColor: "#E2E8F0",
              overflow: "hidden",
            }}
          >

            <View
              style={{
                width: `${Math.min(
                  Math.max(progress, 0),
                  100
                )}%`,
                height: "100%",
                borderRadius: 10,
                backgroundColor: "#009B70",
              }}
            />

          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 14,
            }}
          >

            <Text
              style={{
                fontSize: 11,
                color: "#98A2B3",
                fontFamily: theme.fonts.medium,
              }}
            >
              Submitted
            </Text>

            <Text
              style={{
                fontSize: 11,
                color: "#98A2B3",
                fontFamily: theme.fonts.medium,
              }}
            >
              Disbursed
            </Text>

          </View>

        </View>

        {/* =========================================
            STATUS TIMELINE
        ========================================= */}

        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 18,
            borderWidth: 1,
            borderColor: "#FFD0B9",
            paddingHorizontal: 23,
            paddingTop: 25,
            paddingBottom: 28,
          }}
        >

          <Text
            style={{
              fontSize: 11,
              letterSpacing: 1,
              color: "#8A9BB5",
              fontFamily: theme.fonts.semiBold,
              marginBottom: 30,
            }}
          >
            STATUS TIMELINE
          </Text>

          {TRACKING_STEPS.map((item, index) => {

            const completed =
              item.status === "completed";

            const active =
              item.status === "active";

            const isLast =
              index === TRACKING_STEPS.length - 1;

            return (

              <View
                key={item.title}
                style={{
                  flexDirection: "row",
                  minHeight: isLast ? 35 : 103,
                }}
              >

                {/* TIMELINE LINE + DOT */}

                <View
                  style={{
                    width: 42,
                    alignItems: "center",
                  }}
                >

                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor: completed
                        ? "#FF9B45"
                        : "#FCEBD3",
                      borderWidth: active ? 2 : 0,
                      borderColor: "#FFB76B",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 2,
                    }}
                  >

                    {completed && (
                      <View
                        style={{
                          width: 15,
                          height: 15,
                          borderRadius: 8,
                          backgroundColor: "#FFFFFF",
                        }}
                      />
                    )}

                    {active && (
                      <View
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: 6,
                          backgroundColor: "#FF9B45",
                        }}
                      />
                    )}

                  </View>

                  {!isLast && (
                    <View
                      style={{
                        position: "absolute",
                        top: 27,
                        width: 1.5,
                        height: 105,
                        backgroundColor: "#FFE0BB",
                      }}
                    />
                  )}

                </View>

                {/* STEP DETAILS */}

                <View
                  style={{
                    flex: 1,
                    paddingLeft: 7,
                    paddingBottom: 22,
                  }}
                >

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                    }}
                  >

                    <Text
                      style={{
                        fontSize: 14,
                        color: completed
                          ? "#111111"
                          : "#64748B",
                        fontFamily: theme.fonts.medium,
                      }}
                    >
                      {item.title}
                    </Text>

                    {!!item.time && (
                      <Text
                        style={{
                          fontSize: 10,
                          color: "#00A76F",
                          fontFamily: theme.fonts.semiBold,
                        }}
                      >
                        {item.time}
                      </Text>
                    )}

                    {!!item.estimate && (
                      <Text
                        style={{
                          fontSize: 9,
                          color: "#475569",
                          fontFamily: theme.fonts.semiBold,
                        }}
                      >
                        {item.estimate}
                      </Text>
                    )}

                  </View>

                  <Text
                    style={{
                      marginTop: 10,
                      fontSize: 12,
                      lineHeight: 21,
                      color: active
                        ? "#94A3B8"
                        : "#52647D",
                      fontFamily: theme.fonts.regular,
                    }}
                  >
                    {item.description}
                  </Text>

                </View>

              </View>
            );
          })}

        </View>

      </ScrollView>

      {/* =========================================
          BOTTOM BUTTON
      ========================================= */}

      <View
        style={{
          backgroundColor: "#FFFFFF",
          paddingHorizontal: 24,
          paddingTop: 16,
          paddingBottom: 14,
        }}
      >

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleResume}
          style={{
            height: 56,
            borderRadius: 13,
            backgroundColor: "#FF762B",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
          }}
        >

          <Play
            size={17}
            color="#FFFFFF"
          />

          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 15,
              fontFamily: theme.fonts.semiBold,
              marginLeft: 9,
            }}
          >
            Resume Investigation
          </Text>

        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
};

export default VisitorTrackApplicationScreen;
