
import React, {
  useCallback,
  useMemo,
  useState,
} from "react";

import {
  View,
  RefreshControl,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import { theme } from "../../../theme";

import {
  useGetVisitorApplicationsQuery,
  useGetVisitorDashboardQuery,
} from "../../../redux/features/visitor/visitorApi.js";

import VisitorHomeScreenHeader from "../VisitorHomeScreen/components/VisitorHomeScreenHeader.jsx";

import LoanSearchBar from "./components/LoanSearchBar.jsx";

import LoanCardSkeleton from "./components/LoanCardSkeleton.jsx";

import LoanNotFound from "./components/LoanNotFound.jsx";

import InlineRetry from "../../../components/common/RetryScreen/InlineRetry.jsx";

import VisitorHomeScreenAndHistoryScreenJobCard from "../VisitorHomeScreen/components/VisitorHomeScreenAndHistoryScreenJobCard.jsx";

// =====================================================
// SCREEN
// =====================================================

const MyApplicationsScreen = () => {
  const navigation = useNavigation();

  // =====================================================
  // SEARCH
  // =====================================================

  const [searchQuery, setSearchQuery] = useState("");

  // =====================================================
  // REFRESH
  // =====================================================

  const [refreshing, setRefreshing] = useState(false);

  // =====================================================
  // APPLICATIONS API
  // =====================================================

  const {
    data: applicationsResponse,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetVisitorApplicationsQuery();

  // =====================================================
  // DASHBOARD API
  // Used only for the common home header
  // =====================================================

  const {
    data: dashboardResponse,
    refetch: refetchDashboard,
  } = useGetVisitorDashboardQuery();

  // =====================================================
  // DASHBOARD HEADER DATA
  // =====================================================

  const dashboard =
    dashboardResponse?.data ||
    dashboardResponse ||
    {};

  const visitor =
    dashboard?.visitor || {};

  const unreadCount =
    dashboard?.notifications?.unread || 0;

  // =====================================================
  // APPLICATION DATA
  // =====================================================

  const applications = useMemo(() => {
    return Array.isArray(applicationsResponse?.data)
      ? applicationsResponse.data
      : [];
  }, [applicationsResponse]);

  // =====================================================
  // SEARCH
  // Backend fields only
  // =====================================================

  const filteredApplications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return applications;
    }

    return applications.filter((item) => {
      const loanId = String(
        item?.loanId || ""
      ).toLowerCase();

      const applicationId = String(
        item?.applicationId || ""
      ).toLowerCase();

      const customerName = String(
        item?.customer?.fullName || ""
      ).toLowerCase();

      const mobile = String(
        item?.customer?.mobile || ""
      ).toLowerCase();

      return (
        loanId.includes(query) ||
        applicationId.includes(query) ||
        customerName.includes(query) ||
        mobile.includes(query)
      );
    });
  }, [applications, searchQuery]);

  // =====================================================
  // REFRESH
  // =====================================================

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await Promise.all([
        refetch(),
        refetchDashboard(),
      ]);
    } catch (err) {
      console.log(
        "Applications refresh error:",
        err
      );
    } finally {
      setRefreshing(false);
    }
  }, [refetch, refetchDashboard]);

  // =====================================================
  // VIEW DETAILS
  // =====================================================


  const handleViewDetails = useCallback(
    (item) => {
      const loanId = item?.loanId;

      if (!loanId) {
        console.log("Loan ID missing:", item);
        return;
      }

      navigation.navigate(
        "visitor-investingation-screen",
        {
          job: item,
        }
      );
    },
    [navigation]
  );

  // =====================================================
  // NOTIFICATIONS
  // =====================================================

  const handleNotificationPress = useCallback(() => {
    navigation.navigate(
      "visitor-get-notification-screen"
    );
  }, [navigation]);

  // =====================================================
  // APPLICATION CARD DATA
  // Backend fields only
  // =====================================================

  const getApplicationCardData = useCallback((item) => {
    console.log("getApplicationCardData item:", item); // Debugging log
    return {
      loanId: item?.loanId,
      applicationId: item?.applicationId,
      customer: item?.customer,
      product: item?.product,
      amount: item?.amount,
      status: item?.status,
      stage: item?.stage,
      loanType: item?.loanType,
      assignedDate: item?.assignedDate,
      address: item?.address,
      verificationStatus: item?.verificationStatus,
      progress: item?.progress,
    };
  }, []);

  // =====================================================
  // HEADER
  // =====================================================

  const renderHeader = () => (
    <VisitorHomeScreenHeader
      visitor={visitor}
      unreadCount={unreadCount}
      onNotificationPress={handleNotificationPress}
    />
  );

  // =====================================================
  // SEARCH HEADER
  // =====================================================

  const renderListHeader = () => (
    <View
      style={{
        marginBottom: 16,
      }}
    >
      <LoanSearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={() => setSearchQuery("")}
        placeholder="Search by Loan ID, Name......."
      />
    </View>
  );

  // =====================================================
  // LOADING
  // =====================================================

  const renderLoading = () => (
    <View>
      <LoanCardSkeleton />
      <LoanCardSkeleton />
      <LoanCardSkeleton />
    </View>
  );

  // =====================================================
  // ERROR
  // =====================================================

  const renderError = () => (
    <InlineRetry
      title="Unable to load applications"
      description={
        error?.data?.message ||
        error?.error ||
        "Something went wrong while loading applications."
      }
      buttonText="Retry"
      loading={isFetching}
      onRetry={refetch}
      containerStyle={{
        marginTop: theme.spacing.xl,
      }}
    />
  );

  // =====================================================
  // EMPTY
  // =====================================================

  const renderEmpty = () => {
    if (isLoading || isError) {
      return null;
    }

    return (
      <LoanNotFound
        searchQuery={searchQuery}
        filter="ALL"
      />
    );
  };

  // =====================================================
  // APPLICATION CARD
  // =====================================================

  const renderItem = useCallback(
    ({ item }) => (
      <VisitorHomeScreenAndHistoryScreenJobCard
        item={item}
        cardData={getApplicationCardData(item)}
        onPress={handleViewDetails}
      />
    ),
    [handleViewDetails, getApplicationCardData]
  );

  // =====================================================
  // SCREEN
  // =====================================================

  return (
    <SafeAreaView
      edges={["left", "right"]}
      style={{
        flex: 1,
        backgroundColor: "#F7F8F8",
      }}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      {/* COMMON VISITOR HEADER */}

      {renderHeader()}

      <KeyboardAvoidingView
        style={{
          flex: 1,
        }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >
        {isLoading ? (
          <View
            style={{
              flex: 1,
              paddingHorizontal: 16,
              paddingTop: 16,
            }}
          >
            {renderListHeader()}
            {renderLoading()}
          </View>
        ) : isError ? (
          <View
            style={{
              flex: 1,
              paddingHorizontal: 16,
              paddingTop: 16,
            }}
          >
            {renderListHeader()}
            {renderError()}
          </View>
        ) : (
          <FlatList
            data={filteredApplications}
            keyExtractor={(item) =>
              String(item.loanId)
            }
            renderItem={renderItem}
            ListHeaderComponent={renderListHeader}
            ListEmptyComponent={renderEmpty}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
                colors={[
                  theme.colors.primary500,
                ]}
                tintColor={
                  theme.colors.primary500
                }
              />
            }
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 16,
              paddingBottom: 30,
              flexGrow: 1,
            }}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default MyApplicationsScreen;
