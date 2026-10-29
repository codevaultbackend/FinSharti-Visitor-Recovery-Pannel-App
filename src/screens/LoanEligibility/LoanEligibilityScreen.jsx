import React, { useEffect, useRef, useState } from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import useKYCVerificationDoneAndNotDone from "../../hooks/useKYCVerificationDoneAndNotDone";

import CheckingEligibility from "./components/CheckingEligibility";
import CompleteKycView from "./components/CompleteKycView";
import EligibleSuccessView from "./components/EligibleSuccessView";

const LoanEligibilityScreen = () => {
  const navigation = useNavigation();

  const {
    verification,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useKYCVerificationDoneAndNotDone();

  const [screen, setScreen] = useState("checking");
  const hasChecked = useRef(false);

  const isKycVerified =
    verification?.isVerification === true &&
    verification?.kycStatus === "VERIFIED";

  useEffect(() => {
    if (
      screen !== "checking" ||
      isLoading ||
      isFetching ||
      isError ||
      hasChecked.current
    ) {
      return;
    }

       const timer = setTimeout(() => {
      hasChecked.current = true;
    setScreen(isKycVerified ? "success" : "kyc");
      // setScreen(isKycVerified ? "kyc" : "kyc");
    }, 1500)

    return () => clearTimeout(timer);
  }, [screen, isLoading, isFetching, isError, isKycVerified]);

  const handleRetry = async () => {
    hasChecked.current = false;
    setScreen("checking");

    try {
      await refetch();
    } catch (error) {
      console.log("Eligibility retry error:", error);
    }
  };

  const backgroundColor =
    screen === "success" ? "#FCFEFD" : "#FAECD5";

  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={{
        flex: 1,
        backgroundColor,
      }}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor={backgroundColor}
      />

      {screen === "checking" && (
        <CheckingEligibility
          isError={isError}
          onRetry={handleRetry}
        />
      )}

      {screen === "kyc" && (
        <CompleteKycView
          onCompleteKyc={() =>
            navigation.navigate("complete-kyc-screen")
          }
        />  
      )}

      {screen === "success" && (
         <EligibleSuccessView
    onContinue={() => {
      navigation.navigate("MainTabs", {
        screen: "Loan",
      });
    }}
  />
      )}
    </SafeAreaView>
  );
};

export default LoanEligibilityScreen;