
import React, {
  useCallback,
  useMemo,
  useState,
} from "react";

import {
  View,
  Text,
  RefreshControl,
  FlatList,
} from "react-native";

import {
  useNavigation,
} from "@react-navigation/native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import { theme } from "../../../theme";

import {
  useGetVisitorDashboardQuery,
} from "../../../redux/features/visitor/visitorApi";

import VisitorHomeScreenHeader from "./components/VisitorHomeScreenHeader";

import VisitorHomeScreenStats from "./components/VisitorHomeScreenStats";

import JobTabs from "./components/VisitorHomeScreenJobTabs";

import VisitorHomeScreenAndHistoryScreenJobCard from "./components/VisitorHomeScreenAndHistoryScreenJobCard";

import VisitorHomeScreenSkeleton from "./components/VisitorHomeScreenSkeleton";

import DashboardEmpty from "./components/VisitorHomeScreenEmpty";

import DashboardRetry from "./components/VisitorHomeScreenRetry";

import { useBottomTabHeight } from "../../../navigation/BottomTabHeightContext";

// ==========================================
// DASHBOARD SCREEN
// ==========================================

const VisitorDashboardScreen = () => {

  const { height: bottomTabHeight } =
    useBottomTabHeight();

  const navigation = useNavigation();

  // ========================================
  // ACTIVE TAB
  // ========================================

  const [
    activeTab,
    setActiveTab,
  ] = useState("today");

  // ========================================
  // DASHBOARD API
  // ========================================

  const {
    data: dashboardResponse,
    isLoading: isLoadingDashboard,
    isFetching: isFetchingDashboard,
    isError: dashboardError,
    refetch: refetchDashboard,
  } = useGetVisitorDashboardQuery();

  // ========================================
  // LOADING
  // ========================================

  const loading =
    isLoadingDashboard ||
    isFetchingDashboard;

  // ========================================
  // REFRESHING
  // ========================================

  const [
    refreshing,
    setRefreshing,
  ] = useState(false);

  const handleRefresh = useCallback(
    async () => {

      setRefreshing(true);

      try {
        await refetchDashboard();
      } finally {
        setRefreshing(false);
      }

    },
    [refetchDashboard]
  );

  // ========================================
  // DASHBOARD RESPONSE
  // ========================================

  const dashboard =
    dashboardResponse?.data ||
    dashboardResponse ||
    {};

  // ========================================
  // VISITOR
  // ========================================

  const visitor =
    dashboard?.visitor || {};

  // ========================================
  // SUMMARY
  // ========================================

  const summary =
    dashboard?.summary || {};

  // ========================================
  // NOTIFICATION COUNT
  // ========================================

  const unreadCount =
    dashboard?.notifications?.unread || 0;

  // ========================================
  // TODAY JOBS
  // ========================================

  const todayJobs =
    Array.isArray(dashboard?.todayJobs)
      ? dashboard.todayJobs
      : [];

  // ========================================
  // UPCOMING TASKS
  // ========================================

  const upcomingTasks =
    Array.isArray(dashboard?.upcomingTasks)
      ? dashboard.upcomingTasks
      : [];

  // ========================================
  // LIST DATA
  // ========================================

  const listData = useMemo(() => {

    if (activeTab === "today") {
      return todayJobs;
    }

    return upcomingTasks;

  }, [
    activeTab,
    todayJobs,
    upcomingTasks,
  ]);

  // ========================================
  // ERROR
  // ========================================

  const hasError = !!dashboardError;

  // ========================================
  // FETCHING
  // ========================================

  const fetching = isFetchingDashboard;

  // ========================================
  // CARD DATA MAPPING
  // ========================================

  const getJobCardData = (item) => {

    return {
      customerName:
        item?.customer?.name || "-",

      applicationId:
        item?.applicationId || "-",

      verificationStatus:
        item?.verificationStatus || "",

      city:
        "-",

      productName:
        item?.product?.name || "-",

      displayDate:
        item?.assignedAt || "",

      displayDateLabel:
        "ASSIGNED DATE",

      contact:
        item?.customer?.mobile || "-",
    };
  };

  // ========================================
  // JOB PRESS
  // ========================================

  const handleJobPress = useCallback(
    (item) => {

      const loanId =
        item?.loanId ||
        item?.id;

      if (!loanId) {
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

  // ========================================
  // RETRY
  // ========================================

  const handleRetry = useCallback(
    async () => {

      await refetchDashboard();

    },
    [refetchDashboard]
  );

  // ========================================
  // EMPTY TITLE
  // ========================================

  const emptyTitle =
    activeTab === "today"
      ? "No current jobs"
      : "No upcoming tasks";

  // ========================================
  // EMPTY DESCRIPTION
  // ========================================

  const emptyDescription =
    activeTab === "today"
      ? "You don't have any current verification jobs assigned."
      : "You don't have any upcoming verification tasks.";

  // ========================================
  // SCREEN
  // ========================================

  return (

    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#F7F8F8",
      }}
      edges={["right", "left"]}
    >

      {/* HEADER */}

      <VisitorHomeScreenHeader
        visitor={visitor}
        unreadCount={unreadCount}
        onNotificationPress={() => {
          navigation.navigate(
            "visitor-get-notification-screen"
          );
        }}
      />

      {/* MAIN LIST */}

      <FlatList

        data={
          hasError || loading
            ? []
            : listData
        }

        // ====================================
        // KEY
        // ====================================

        keyExtractor={(item, index) => (

          String(
            item?.jobId ||
            item?.verificationId ||
            item?.loanId ||
            item?.applicationId ||
            item?._id ||
            item?.id ||
            index
          )

        )}

        // ====================================
        // JOB CARD
        // ====================================

        renderItem={({ item }) => (
 
          <VisitorHomeScreenAndHistoryScreenJobCard

            item={item}

            cardData={getJobCardData(item)}

            onPress={handleJobPress}

            marginHorizontal={16}

          />

        )}

        // ====================================
        // HEADER
        // ====================================

        ListHeaderComponent={

          <View>

            {/* STATS */}

            <VisitorHomeScreenStats
              summary={summary}
              loading={loading}
            />

            {/* TABS */}

            <View
              style={{
                marginTop: 4,
                marginBottom: 2,
              }}
            >

              <JobTabs
                activeTab={activeTab}
                onChange={setActiveTab}
              />

            </View>

            {/* SKELETON */}

            {loading && (

              <View
                style={{
                  marginTop: 4,
                }}
              >

                <VisitorHomeScreenSkeleton />

                <VisitorHomeScreenSkeleton />

                <VisitorHomeScreenSkeleton />

              </View>

            )}

            {/* RETRY */}

            {!loading && hasError && (

              <DashboardRetry
                onRetry={handleRetry}
                loading={fetching}
              />

            )}

          </View>

        }

        // ====================================
        // EMPTY
        // ====================================

        ListEmptyComponent={

          !loading && !hasError ? (

            <DashboardEmpty
              title={emptyTitle}
              description={emptyDescription}
            />

          ) : null

        }

        // ====================================
        // FOOTER
        // ====================================

        ListFooterComponent={

          !loading && fetching ? (

            <View
              style={{
                paddingVertical: 20,
                alignItems: "center",
              }}
            >

              <Text
                style={{
                  fontSize: 12,
                  color: "#888888",
                  fontFamily: theme.fonts.regular,
                }}
              >
                Updating...
              </Text>

            </View>

          ) : (

            <View
              style={{
                height: 25,
              }}
            />

          )

        }

        // ====================================
        // REFRESH
        // ====================================

        refreshControl={

          <RefreshControl
            refreshing={
              refreshing || isFetchingDashboard
            }
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary500}
          />

        }

        showsVerticalScrollIndicator={false}

        contentContainerStyle={{
          paddingBottom:
            bottomTabHeight + theme.spacing.screen,
        }}

      />

    </SafeAreaView>

  );

};

export default VisitorDashboardScreen;
