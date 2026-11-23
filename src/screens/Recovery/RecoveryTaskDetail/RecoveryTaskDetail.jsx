
import React, {
  useCallback,
  useMemo,
  useState,
} from "react";

import {
  View,
  StatusBar,
  ScrollView,
  RefreshControl,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";

import {
  useGetRecoveryTaskDetailQuery,
} from "../../../redux/features/recovery/recoveryApi";

import CustomerProfileCard from "./components/CustomerProfileCard";
import CustomerDetailTabs from "./components/CustomerDetailTabs";
import CustomerLoanDetails from "./components/CustomerLoanDetails";
import CustomerPaymentDetails from "./components/CustomerPaymentDetails";
import CustomerPaymentHistory from "./components/CustomerPaymentHistory";
import CustomerDetailSkeleton from "./components/CustomerDetailSkeleton";
import CustomerDetailRetry from "./components/CustomerDetailRetry";

import RecoveryCommonBackHeader from "../common/Header/RecoveryCommonBackHeader";

// ACTION COMPONENTS
import RecoveryActionButton from "./components/actions/RecoveryActionButton";
import RecoveryActionMenu from "./components/actions/RecoveryActionMenu";
import PaymentsCollectionBottomSheet from "./components/actions/PaymentsCollectionBottomSheet";
import PromiseToPayBottomSheet from "./components/actions/PromiseToPayBottomSheet";
import RecoveryReportBottomSheet from "./components/actions/RecoveryReportBottomSheet";

const BACKGROUND_COLOR = "#F6F8F7";

// Temporary ID for testing
const DEMO_TASK_ID = "TASK001";

const RecoveryTaskDetail = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // =====================================================
  // STATE
  // =====================================================

  const [activeTab, setActiveTab] = useState("Details");

  const [actionMenuVisible, setActionMenuVisible] =
    useState(false);

  const [collectionVisible, setCollectionVisible] =
    useState(false);

  const [promiseVisible, setPromiseVisible] =
    useState(false);

  const [reportVisible, setReportVisible] =
    useState(false);

  // =====================================================
  // TASK ID
  // =====================================================

  const taskId =
    route.params?.taskId ||
    route.params?.id ||
    DEMO_TASK_ID;

  // =====================================================
  // RECOVERY TASK DETAIL API
  // =====================================================

  const {
    data: response,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetRecoveryTaskDetailQuery({ taskId });

  // =====================================================
  // API RESPONSE
  // =====================================================

  const detail = response?.data || {};

  const customer = detail?.customer || {};
  const loanDetails = detail?.loanDetails || {};
  const paymentOverview = detail?.paymentOverview || {};

  const repaymentSchedule = useMemo(() => {
    return Array.isArray(detail?.repaymentSchedule)
      ? detail.repaymentSchedule
      : [];
  }, [detail?.repaymentSchedule]);

  const history = useMemo(() => {
    return Array.isArray(detail?.history)
      ? detail.history
      : [];
  }, [detail?.history]);

  // =====================================================
  // DATA VALIDATION
  // =====================================================

  const hasCustomerData =
    !!customer?.fullName ||
    !!customer?.customerId;

  const showError =
    isError || (!isLoading && !hasCustomerData);

  // =====================================================
  // REFRESH
  // =====================================================

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  // =====================================================
  // NAVIGATION
  // =====================================================

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleNotification = useCallback(() => {
    navigation.navigate("recovery-notification-screen");
  }, [navigation]);

  // =====================================================
  // ACTION BUTTON
  // =====================================================

  const handleOpenActions = useCallback(() => {
    setActionMenuVisible(true);
  }, []);

  const handleCloseActionMenu = useCallback(() => {
    setActionMenuVisible(false);
  }, []);

  // =====================================================
  // ACTION SELECTION
  // =====================================================

  const handleSelectAction = useCallback((action) => {
    setActionMenuVisible(false);

    // Open selected sheet after menu closes
    setTimeout(() => {
      switch (action) {
        case "collection":
          setCollectionVisible(true);
          break;

        case "promise":
          setPromiseVisible(true);
          break;

        case "report":
          setReportVisible(true);
          break;

        default:
          break;
      }
    }, 250);
  }, []);

  // =====================================================
  // TEMPORARY SUBMIT HANDLERS
  // =====================================================

  const handleCollectionSubmit = useCallback((payload) => {
    console.log("PAYMENT COLLECTION REPORT:", {
      taskId,
      customer,
      ...payload,
    });
  }, [taskId, customer]);

  const handlePromiseSubmit = useCallback((payload) => {
    console.log("PROMISE TO PAY REPORT:", {
      taskId,
      customer,
      ...payload,
    });
  }, [taskId, customer]);

  const handleReportSubmit = useCallback((payload) => {
    console.log("RECOVERY REPORT:", {
      taskId,
      customer,
      ...payload,
    });
  }, [taskId, customer]);

  // =====================================================
  // TAB CONTENT
  // =====================================================

  const renderTabContent = () => {
    switch (activeTab) {
      case "Payment":
        return (
          <CustomerPaymentDetails
            overview={paymentOverview}
            schedule={repaymentSchedule}
          />
        );

      case "History":
        return (
          <CustomerPaymentHistory
            history={history}
          />
        );

      case "Details":
      default:
        return (
          <CustomerLoanDetails
            details={loanDetails}
          />
        );
    }
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: BACKGROUND_COLOR,
      }}
      edges={["left", "right"]}
    >
      <StatusBar
        backgroundColor={BACKGROUND_COLOR}
        barStyle="dark-content"
        translucent={false}
      />

      <View style={{ flex: 1 }}>

        {/* ============================================= */}
        {/* HEADER */}
        {/* ============================================= */}

        <RecoveryCommonBackHeader
          title="Customers Details"
          onBackPress={handleBack}
          onNotificationPress={handleNotification}
        />

        {/* ============================================= */}
        {/* LOADING */}
        {/* ============================================= */}

        {isLoading ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 25,
            }}
          >
            <CustomerDetailSkeleton />
          </ScrollView>
        ) : showError ? (

          /* ============================================= */
          /* ERROR */
          /* ============================================= */

          <View
            style={{
              flex: 1,
              justifyContent: "center",
            }}
          >
            <CustomerDetailRetry
              onRetry={handleRefresh}
              loading={isFetching}
            />
          </View>

        ) : (

          /* ============================================= */
          /* CUSTOMER DETAILS */
          /* ============================================= */

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingBottom: 110,
            }}
            refreshControl={
              <RefreshControl
                refreshing={isFetching && !isLoading}
                onRefresh={handleRefresh}
                colors={["#FF571A"]}
                tintColor="#FF571A"
              />
            }
          >

            {/* CUSTOMER PROFILE */}
            <CustomerProfileCard
              customer={customer}
            />

            {/* DETAIL TABS */}
            <CustomerDetailTabs
              activeTab={activeTab}
              onChange={setActiveTab}
            />

            {/* TAB CONTENT */}
            {renderTabContent()}

          </ScrollView>
        )}

        {/* ============================================= */}
        {/* FLOATING ACTION BUTTON */}
        {/* ============================================= */}

        {!isLoading && !showError && (
          <RecoveryActionButton
            onPress={handleOpenActions}
          />
        )}

        {/* ============================================= */}
        {/* ACTION MENU BOTTOM SHEET */}
        {/* ============================================= */}

        <RecoveryActionMenu
          visible={actionMenuVisible}
          onClose={handleCloseActionMenu}
          onSelect={handleSelectAction}
        />

        {/* ============================================= */}
        {/* PAYMENT COLLECTION */}
        {/* ============================================= */}

        <PaymentsCollectionBottomSheet
          visible={collectionVisible}
          onClose={() => setCollectionVisible(false)}
          onSubmit={handleCollectionSubmit}
        />

        {/* ============================================= */}
        {/* PROMISE TO PAY */}
        {/* ============================================= */}

        <PromiseToPayBottomSheet
          visible={promiseVisible}
          onClose={() => setPromiseVisible(false)}
          onSubmit={handlePromiseSubmit}
        />

        {/* ============================================= */}
        {/* REPORT */}
        {/* ============================================= */}

        <RecoveryReportBottomSheet
          visible={reportVisible}
          onClose={() => setReportVisible(false)}
          onSubmit={handleReportSubmit}
        />

      </View>
    </SafeAreaView>
  );
};

export default RecoveryTaskDetail;
