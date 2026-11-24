// src/navigation/AppStack.jsx

import React from "react";

import {
  createNativeStackNavigator,
} from "@react-navigation/native-stack";

// Bottom Tab Navigation
import BottomTabNavigator from "./BottomTabNavigator";
import AadhaarVerificationScreen from "../screens/CompleteKYCScreen/AddharVerification/AadhaarVerificationScreen";
import AadhaarOtpVerificationScreen from "../screens/CompleteKYCScreen/AddharVerification/AadhaarOtpVerificationScreen";
import PanOtpVerificationScreen from "../screens/CompleteKYCScreen/PanVerification/PanOtpVerificationScreen";
import PersonalVerificationScreen from "../screens/CompleteKYCScreen/PersonalDetails/PersonalDetailsVerificationScreen";
import BankVerificationScreen from "../screens/CompleteKYCScreen/BankVerification/BankVerificationScreen";

import PanVerificationScreen from "../screens/CompleteKYCScreen/PanVerification/PanVerificationScreen";
import ProfilePersonalInfoScreen from "../screens/Profile/PersonalInfoScreen/PersonalInfoScreen";
import KycDetailsScreen from "../screens/Profile/KycDetails/KycDetailsScreen";
import CompleteKYCScreen from '../screens/CompleteKYCScreen/CompleteKYCScreen'
import InstantLoanApplyScreen from '../screens/Loan/LoanApply/InstantLoanApply/InstantLoanApplyScreen'
import PropertyLoanApplyScreen from '../../src/screens/Loan/LoanApply/PropertyLoan/PropertyLoanApplyScreen'
import PersonalLoanScreen from '../../src/screens/Loan/LoanApply/PersonalLoan/PersonalLoan'
import ApplyGoldLoan from '../screens/Loan/LoanApply/GoldLoan/ApplyGoldLoan.jsx'
import ApplyCommercialLoan from '../screens/Loan/LoanApply/CommercialLoan/ApplyCommercialLoan.jsx'
import ApplyVehicleLoan from '../screens/Loan/LoanApply/VehicleLoan/ApplyVehicleLoan.jsx'
import ApplyAgricultureLoan from '../screens/Loan/LoanApply/AgricultureLoan/ApplyAgricultureLoan.jsx'
import ApplyRenovationLoan from '../screens/Loan/LoanApply/RenovationLoan/ApplyRenovationLoan.jsx'
import ApplyEducationLoan from '../screens/Loan/LoanApply/EducationLoan/EducationLoan.jsx'

import SingleLoanDetailsScreen from '../screens/GetLoan/SingleLoanDetails/SingleLoanDetailsScreen.jsx'
import NotificationPreferencesScreen from '../screens/Notification/NotificationPreferencesScreen/NotificationPreferencesScreen.jsx'
import GetNotificationScreen from '../screens/Notification/GetNotification/GetNotificationScreen.jsx';
import LoanCategoryScreen from "../screens/Loan/LoanProducts/LoanCategoryScreen.jsx";
import SingleLoanDetailsFeeDetailsScreen from '../screens/GetLoan/SingleLoanDetails/components/SingleLoanDetailsFeeDetailsScreen.jsx';
import SingleLoanDetailsCompleteEMIScreen from '../screens/GetLoan/SingleLoanDetails/components/SingleLoanDetailsCompleteEMIScreen.jsx';
import VisitorInvestigationScreen from '../screens/Visitor/VisitorInvestigation/VisitorInvestigationScreen.jsx';
import VisitorApplicationDetailsScreen from '../screens/Visitor/VisitorApplicationDetails/VisitorApplicationDetailsScreen.jsx';
import VisitorPersonalInfoScreen from '../screens/Visitor/VisitorProfileInfoScreen/VisitorPersonalInfoScreen.jsx';
import VisitorGetNotificationScreen from '../screens/Visitor/Notification/VisitorNotificationScreen.jsx'
import EMICalculator from '../screens/EMICalculator/EMICalculator.jsx'
import Step1ApplyLoanPersonalDetail from '../screens/Loan/LoanApply/Step1ApplyLoanPersonalDetail/Step1ApplyLoanPersonalDetail.jsx'

import Step2PersonalLoanApply from '../screens/Loan/LoanApply/Step2ApplyLoanApply/PersonalLoan/Step2PersonalLoanApplyMainScreen.jsx'
import Step2GoldLoanApplyMainScreen from '../screens/Loan/LoanApply/Step2ApplyLoanApply/GoldLoan/Step2GoldLoanApplyMainScreen.jsx'
import Step2VechleLoanApplyMainScreen from '../screens/Loan/LoanApply/Step2ApplyLoanApply/VechicleLoan/Step2VechleLoanApplyMainScreen.jsx'
import Step2EducationLoanApplyMainScreen from '../screens/Loan/LoanApply/Step2ApplyLoanApply/EducationLoan/Step2EducationLoanApplyMainScreen.jsx'
import Step2AgricultureLoanApplyMainScreen from '../screens/Loan/LoanApply/Step2ApplyLoanApply/Agriculture/Step2AgricultureLoanApplyMainScreen.jsx'
import LoanApplicationTrackingScreen from '../screens/GetLoan/LoanApplicationTracking/LoanApplicationTrackingScreen.jsx'



import LoanDisbursedDetails from '../screens/GetLoan/LoanApplicationTracking/DissbursadlaonDetail.jsx'
import EMIDetailsScreen from '../screens/GetLoan/LoanApplicationTracking/EMIDetailsScreen.jsx'
import GetBankAccountScreen from '../screens/BankAccount/BankAccountScreen.jsx'
import HelpSupportScreen from '../screens/HelpAndSuport/HelpAndSupport.jsx'
import VisitorHelpAndSupportScreen from '../screens/Visitor/HelpAndSupport/VisitorHelpAndSupportScreen.jsx'
import HelpSupportFaqQuestion from '../screens/HelpCenter/HelpSupportFaqQuestion.jsx'
import RaiseSupportTicketScreen from '../screens/RaiseSupportTicket/RaiseSupportTicketScreen.jsx'
import LoanEligibilityScreen from '../screens/LoanEligibility/LoanEligibilityScreen.jsx'
import CustomerLoanDetailsScreen from '../screens/Visitor/VisitorInvestigation/CustomerLoanDetailsScreen.jsx'
import VisitorTrackApplicationScreen from
  "../screens/Visitor/VisitorInvestigation/VisitorTrackApplicationScreen.jsx";

import VisitorTechnicalSupportScreen from
  "../screens/Visitor/VisitorTechnicalSupport/VisitorTechnicalSupportScreen.jsx";
import RecoveryNotificationScreen from
  "../screens/Recovery/RecoveryNotification/RecoveryNotificationScreen.jsx";

import RecoveryTaskDetail from '../screens/Recovery/RecoveryTaskDetail/RecoveryTaskDetail.jsx'

 
const Stack = createNativeStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >

      {/* ========================= */}
      {/* MAIN BOTTOM TABS */}
      {/* ========================= */}

      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
      />

      <Stack.Screen
        name="aadhaar-verification-enter-mobile-number-screen"
        component={AadhaarVerificationScreen

        }
      />
      <Stack.Screen
        name="pan-verification-enter-mobile-number-screen"
        component={PanVerificationScreen

        }
      />
      <Stack.Screen
        name="aadhaar-verification-enter-otp-screen"
        component={AadhaarOtpVerificationScreen

        }
      />

      <Stack.Screen
        name="pan-verification-enter-otp-screen"
        component={PanOtpVerificationScreen

        }
      />
      <Stack.Screen
        name="personal-details-verification-screen"
        component={PersonalVerificationScreen

        }
      />
      <Stack.Screen
        name="bank-verification-screen"
        component={BankVerificationScreen

        }
      />
      <Stack.Screen
        name="get-user-all-link-bank"
        component={GetBankAccountScreen

        }
      />


      {/* ========================= */}
      {/* Profile  SCREENS  Route */}
      {/* ========================= */}
      <Stack.Screen
        name="profile-screen-personal-info-screen"
        component={ProfilePersonalInfoScreen
        }
      />
      <Stack.Screen
        name="help-support-screen"
        component={HelpSupportScreen}
      />
      <Stack.Screen
        name="raise-support-ticket"
        component={
          RaiseSupportTicketScreen
        }
      />

      <Stack.Screen
        name="loan-eligibility-screen"
        component={
          LoanEligibilityScreen
        }
      />


      <Stack.Screen
        name="help-support-faq-question"
        component={HelpSupportFaqQuestion}
      />


      <Stack.Screen
        name="profile-screen-kyc-details"
        component={KycDetailsScreen

        }
      />
      <Stack.Screen
        name="complete-kyc-screen"
        component={CompleteKYCScreen

        }
      />

      <Stack.Screen
        name="apply-instant-loan"
        component={InstantLoanApplyScreen

        }
      />
      <Stack.Screen
        name="apply-property-loan"
        component={PropertyLoanApplyScreen
        }
      />
      <Stack.Screen
        name="apply-personal-loan"
        component={PersonalLoanScreen
        }
      />
      <Stack.Screen
        name="step-2-apply-personal-loan"
        component={Step2PersonalLoanApply
        }
      />

      <Stack.Screen
        name="step-2-apply-gold-loan"
        component={Step2GoldLoanApplyMainScreen}
      />
      <Stack.Screen
        name="step-2-apply-vechicle-loan"
        component={Step2VechleLoanApplyMainScreen}
      />
      <Stack.Screen
        name="step-2-apply-agriculture-loan"
        component={Step2AgricultureLoanApplyMainScreen}
      />
      <Stack.Screen
        name="step-2-apply-education -loan"
        component={Step2EducationLoanApplyMainScreen}
      />

      <Stack.Screen
        name="apply-gold-loan"
        component={ApplyGoldLoan}
      />
      <Stack.Screen
        name="apply-commercial-loan"
        component={ApplyCommercialLoan}
      />
      <Stack.Screen
        name="apply-vechicle-loan"
        component={ApplyVehicleLoan}
      />
      <Stack.Screen
        name="apply-agriculture-loan"
        component={ApplyAgricultureLoan}
      />

      <Stack.Screen
        name="apply-renovation-loan"
        component={ApplyRenovationLoan}
      />
      <Stack.Screen
        name="apply-education-loan"
        component={ApplyEducationLoan}
      />
      <Stack.Screen
        name="get-single-loan-detail"
        component={LoanApplicationTrackingScreen}
      />
      <Stack.Screen
        name="loan-disbursed-get-single-loan-detail"
        component={LoanDisbursedDetails}
      />
      <Stack.Screen
        name="loan-emi-details-get-single-loan-detail"
        component={EMIDetailsScreen}
      />
      <Stack.Screen
        name="notification-preferences-screen"
        component={NotificationPreferencesScreen}
      />

      <Stack.Screen
        name="get-notification-screen"
        component={GetNotificationScreen}
      />
      <Stack.Screen
        name="loan-category-screen"
        component={LoanCategoryScreen}
      />


      <Stack.Screen
        name="single-loan-detail-fee-details-screen"
        component={SingleLoanDetailsFeeDetailsScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="single-loan-detail-complete-emi-screen"
        component={SingleLoanDetailsCompleteEMIScreen}
        options={{
          headerShown: false,
        }}
      />





      {/* Visitory Flow ---------- start  */}

      <Stack.Screen
        name="visitor-investingation-screen"
        component={VisitorInvestigationScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="visitor-application-details-screen"
        component={VisitorApplicationDetailsScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="visitor-personal-info-screen"
        component={VisitorPersonalInfoScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="visitor-get-notification-screen"
        component={VisitorGetNotificationScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="emi-calculator"
        component={EMICalculator}
        options={{
          headerShown: false,
        }}
      />

      {/* Visitory Flow ----------  end */}


      {/* Step One Apply Loan  */}
      <Stack.Screen
        name="step1-apply-loan-personal-detail"
        component={
          Step1ApplyLoanPersonalDetail
        }
      />

      <Stack.Screen
        name="customer-loan-details"
        component={CustomerLoanDetailsScreen}
      />
      <Stack.Screen
        name="visitor-track-application-screen"
        component={VisitorTrackApplicationScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="visitor-help-support-screen"
        component={VisitorHelpAndSupportScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="visitor-technical-support-contact-screen"
        component={VisitorTechnicalSupportScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="recovery-task-detail-screen"
        component={RecoveryTaskDetail}
      />
      <Stack.Screen
        name="recovery-notification-screen"
        component={RecoveryNotificationScreen}
      />
    





      {/* // Recovery  Screen   //  */}

    </Stack.Navigator>
  );
};

export default AppStack;