
import React, {
  useCallback,
  useMemo,
} from "react";

import {
  View,
  Text,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";

import { theme } from "../../../theme";

import {
  useGetRecoveryDashboardQuery,
} from "../../../redux/features/recovery/recoveryApi";

import RecoveryHeader from "./components/RecoveryHeader";
import RecoveryStatsSection from "./components/RecoveryStatsSection";
import RecoveryScheduleCard from "./components/RecoveryScheduleCard";
import RecoveryBottomTab from "./components/RecoveryBottomTab";
import RecoveryHomeScreenRetry from "./components/RecoveryHomeScreenRetry";
import RecoveryScheduleSkeleton from "./components/RecoveryScheduleSkeleton";

const BACKGROUND_COLOR = "#F5F8F7";
const PRIMARY_COLOR = "#FF571A";

// Schedule skeleton items
const SCHEDULE_SKELETONS = [
  { id: "skeleton-1" },
  { id: "skeleton-2" },
  { id: "skeleton-3" },
];

const RecoveryHomeScreen = () => {
  const navigation = useNavigation();

  const user = useSelector(
    (state) => state.auth.user
  );

  // =====================================================
  // DASHBOARD API
  // =====================================================

  const {
    data: dashboardResponse,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetRecoveryDashboardQuery();

  // =====================================================
  // LOADING VARIABLE
  // =====================================================

  const dashboardLoading = isLoading;

  // =====================================================
  // RESPONSE DATA
  // =====================================================

  const dashboard = dashboardResponse?.data || {};

  const employee = dashboard?.employee || {};

  const stats = dashboard?.stats || {};

  const schedule = useMemo(() => {
    return Array.isArray(dashboard?.todaySchedule)
      ? dashboard.todaySchedule
      : [];
  }, [dashboard?.todaySchedule]);

  // =====================================================
  // EMPLOYEE DETAILS
  // =====================================================

  const recovery = useMemo(
    () => ({
      ...user,
      ...employee,
    }),
    [user, employee]
  );

  // =====================================================
  // SCHEDULE DATA
  // =====================================================

  const listData = useMemo(() => {
    if (dashboardLoading) {
      return SCHEDULE_SKELETONS;
    }

    return schedule;
  }, [dashboardLoading, schedule]);

  // =====================================================
  // REFRESH / RETRY
  // =====================================================

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  // =====================================================
  // BOTTOM TAB NAVIGATION
  // =====================================================

  const handleTabPress = useCallback(
    (tab) => {
      if (tab === "home") return;

      if (tab === "cases") {
        navigation.navigate("recovery-cases-screen");
        return;
      }

      if (tab === "profile") {
        navigation.navigate("recovery-profile-screen");
      }
    },
    [navigation]
  );

  // =====================================================
  // NOTIFICATION
  // =====================================================

  const handleNotificationPress = useCallback(() => {
    navigation.navigate("recovery-notification-screen");
  }, [navigation]);

  // =====================================================
  // SCHEDULE CARD PRESS
  // =====================================================

  const handleSchedulePress = useCallback((item) => {
   navigation.navigate('recovery-task-detail-screen')
  }, []);

  // =====================================================
  // SEE ALL
  // =====================================================

  const handleSeeAll = useCallback(() => {
    navigation.navigate("recovery-cases-screen");
  }, [navigation]);

  // =====================================================
  // LIST HEADER
  // =====================================================

  const renderListHeader = useCallback(
    () => (
      <View>
        {/* STATS CARDS */}

        <RecoveryStatsSection
          stats={stats}
          loading={dashboardLoading}
        />

        {/* SCHEDULE HEADING */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 2,
            marginBottom: 13,
          }}
        >
          <Text
            style={{
              fontSize: 17,
              color: "#111827",
              fontFamily: theme.fonts.bold,
            }}
          >
            Today’s Schedule
          </Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleSeeAll}
          >
            <Text
              style={{
                fontSize: 13,
                color: PRIMARY_COLOR,
                fontFamily: theme.fonts.semiBold,
              }}
            >
              See All
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    ),
    [stats, dashboardLoading, handleSeeAll]
  );

  // =====================================================
  // SCHEDULE ITEM
  // =====================================================

  const renderScheduleItem = useCallback(
    ({ item }) => {
      // Initial loading skeleton
      if (dashboardLoading) {
        return <RecoveryScheduleSkeleton />;
      }

      return (
        <RecoveryScheduleCard
          item={item}
          onPress={handleSchedulePress}
        />
      );
    },
    [dashboardLoading, handleSchedulePress]
  );

  // =====================================================
  // EMPTY SCHEDULE
  // =====================================================

  const renderEmptySchedule = useCallback(() => {
    if (isError) {
      return null;
    }

    return (
      <View
        style={{
          paddingVertical: 24,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontFamily: theme.fonts.regular,
            fontSize: 13,
          }}
        >
          No schedule available for today.
        </Text>
      </View>
    );
  }, [isError]);

  // =====================================================
  // LIST FOOTER
  // =====================================================

  const renderListFooter = useCallback(() => {
    if (isError) {
      return (
        <RecoveryHomeScreenRetry
          onRetry={handleRefresh}
          loading={isFetching}
        />
      );
    }

    return <View style={{ height: 20 }} />;
  }, [isError, isFetching, handleRefresh]);

  // =====================================================
  // KEY EXTRACTOR
  // =====================================================

  const keyExtractor = useCallback((item, index) => {
    return String(item?.id || item?._id || index);
  }, []);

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
        backgroundColor="#FFFDF9"
        barStyle="dark-content"
        translucent={false}
      />

      <View
        style={{
          flex: 1,
          backgroundColor: BACKGROUND_COLOR,
        }}
      >
        {/* FIXED HEADER */}

        <RecoveryHeader
          recovery={recovery}
          unreadCount={0}
          onNotificationPress={handleNotificationPress}
        />

        {/* SCROLLABLE CONTENT */}

        <FlatList
          data={listData}
          keyExtractor={keyExtractor}
          renderItem={renderScheduleItem}
          ListHeaderComponent={renderListHeader}
          ListEmptyComponent={renderEmptySchedule}
          ListFooterComponent={renderListFooter}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 20,
            flexGrow: 1,
          }}
          ItemSeparatorComponent={() => (
            <View style={{ height: 0 }} />
          )}
          refreshControl={
            <RefreshControl
              refreshing={isFetching && !dashboardLoading}
              onRefresh={handleRefresh}
              colors={[PRIMARY_COLOR]}
              tintColor={PRIMARY_COLOR}
            />
          }
        />

        {/* FIXED BOTTOM TAB */}

        <View
          style={{
            backgroundColor: "#FFFFFF",
            paddingTop: 2,
            paddingBottom: 4,
          }}
        >
          <RecoveryBottomTab
            activeTab="home"
            onTabPress={handleTabPress}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RecoveryHomeScreen;
