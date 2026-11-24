
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  View,
  Text,
  FlatList,
  StatusBar,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { useNavigation } from "@react-navigation/native";

import Ionicons from "@react-native-vector-icons/ionicons";

import {
  useGetEmployeeNotificationsQuery,
} from "../../../redux/features/visitor/visitorApi";

import { theme } from "../../../theme";

import InlineRetry from "../../../components/common/RetryScreen/InlineRetry";

import RecoveryNotificationTabFilter from "./components/RecoveryNotificationTabFilter";
import RecoveryNotificationCard from "./components/RecoveryNotificationCard";
import RecoveryNotificationSkeleton from "./components/RecoveryNotificationSkeleton";
import RecoveryNotificationEmptyState from "./components/RecoveryNotificationEmptyState";

const LIMIT = 20;

// =====================================================
// DATE GROUP
// =====================================================

const getDateGroup = (dateString) => {
  if (!dateString) return "THIS WEEK";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "THIS WEEK";
  }

  const now = new Date();

  const todayStart = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const dateStart = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  const diffDays = Math.floor(
    (todayStart.getTime() - dateStart.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  if (diffDays <= 0) return "TODAY";
  if (diffDays === 1) return "YESTERDAY";
  if (diffDays < 7) return "THIS WEEK";

  return "OLDER";
};

// =====================================================
// SCREEN
// =====================================================

const RecoveryNotificationScreen = () => {
  const inset = useSafeAreaInsets();
  const navigation = useNavigation();

  // =====================================================
  // STATES
  // =====================================================

  const [activeFilter, setActiveFilter] = useState("ALL");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [notifications, setNotifications] = useState([]);

  const [loadingMore, setLoadingMore] = useState(false);

  const [refreshing, setRefreshing] = useState(false);

  const [hasLoaded, setHasLoaded] = useState(false);

  // =====================================================
  // API
  // =====================================================

  const {
    currentData,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetEmployeeNotificationsQuery(
    {
      page,
      limit: LIMIT,
      filter: activeFilter,
    },
    {
      refetchOnMountOrArgChange: true,
    }
  );

  // =====================================================
  // API RESPONSE
  // =====================================================

  useEffect(() => {
    if (!currentData) return;

    const apiList = Array.isArray(currentData?.data)
      ? currentData.data
      : [];

    const responsePage = Number(
      currentData?.pagination?.page ?? page
    );

    // Ignore previous page response
    if (responsePage !== page) return;

    setTotalPages(
      Number(currentData?.pagination?.totalPages ?? 1)
    );

    if (responsePage === 1) {
      setNotifications(apiList);
    } else {
      setNotifications((previous) => {
        const existingIds = new Set(
          previous.map((item) => item?._id)
        );

        const newItems = apiList.filter(
          (item) => !existingIds.has(item?._id)
        );

        return [...previous, ...newItems];
      });
    }

    setHasLoaded(true);
    setLoadingMore(false);
    setRefreshing(false);

  }, [currentData, page]);

  // =====================================================
  // PAGINATION ERROR
  // =====================================================

  useEffect(() => {
    if (isError && !isFetching) {
      setLoadingMore(false);
      setRefreshing(false);
    }
  }, [isError, isFetching]);

  // =====================================================
  // FILTER CHANGE
  // =====================================================

  const handleFilterChange = useCallback((filter) => {
    if (filter === activeFilter) return;

    setActiveFilter(filter);

    setPage(1);
    setTotalPages(1);

    setNotifications([]);

    setLoadingMore(false);
    setRefreshing(false);

    setHasLoaded(false);

  }, [activeFilter]);

  // =====================================================
  // PULL TO REFRESH
  // =====================================================

  const handleRefresh = useCallback(async () => {
    if (refreshing || loadingMore) return;

    setRefreshing(true);

    setNotifications([]);
    setHasLoaded(false);

    setLoadingMore(false);
    setTotalPages(1);

    // If current page is greater than 1,
    // changing page to 1 will trigger API automatically.
    if (page !== 1) {
      setPage(1);
      return;
    }

    try {
      const response = await refetch().unwrap();

      const apiList = Array.isArray(response?.data)
        ? response.data
        : [];

      setNotifications(apiList);

      setTotalPages(
        Number(response?.pagination?.totalPages ?? 1)
      );

      setHasLoaded(true);

    } catch (error) {
      console.log(
        "Notification Refresh Error:",
        error
      );

      setHasLoaded(true);

    } finally {
      setRefreshing(false);
    }

  }, [
    page,
    refetch,
    refreshing,
    loadingMore,
  ]);

  // =====================================================
  // RETRY
  // =====================================================

  const handleRetry = useCallback(async () => {
    setNotifications([]);

    setLoadingMore(false);
    setRefreshing(false);

    setTotalPages(1);
    setHasLoaded(false);

    if (page !== 1) {
      setPage(1);
      return;
    }

    try {
      const response = await refetch().unwrap();

      const apiList = Array.isArray(response?.data)
        ? response.data
        : [];

      setNotifications(apiList);

      setTotalPages(
        Number(response?.pagination?.totalPages ?? 1)
      );

      setHasLoaded(true);

    } catch (error) {
      console.log(
        "Notification Retry Error:",
        error
      );

      setHasLoaded(true);
    }

  }, [page, refetch]);

  // =====================================================
  // LOAD MORE
  // =====================================================

  const handleLoadMore = useCallback(() => {
    if (
      !hasLoaded ||
      isFetching ||
      refreshing ||
      loadingMore ||
      page >= totalPages
    ) {
      return;
    }

    setLoadingMore(true);

    setPage((previous) => previous + 1);

  }, [
    hasLoaded,
    isFetching,
    refreshing,
    loadingMore,
    page,
    totalPages,
  ]);

  // =====================================================
  // GROUP NOTIFICATIONS
  // =====================================================

  const groupedNotifications = useMemo(() => {
    const result = [];

    let currentGroup = null;

    notifications.forEach((notification) => {
      const group = getDateGroup(
        notification?.createdAt
      );

      if (group !== currentGroup) {
        currentGroup = group;

        result.push({
          id: `group-${group}`,
          itemType: "GROUP",
          title: group,
        });
      }

      result.push({
        ...notification,
        itemType: "NOTIFICATION",
      });
    });

    return result;

  }, [notifications]);

  // =====================================================
  // RENDER ITEM
  // =====================================================

  const renderItem = useCallback(({ item }) => {
    if (item?.itemType === "GROUP") {
      return (
        <Text
          style={{
            marginTop: theme.spacing.md,
            marginBottom: theme.spacing.md,
            fontSize: theme.typography.b3,
            lineHeight: theme.lineHeight.b3,
            fontFamily: theme.fonts.semiBold,
            color: theme.colors.gray500,
          }}
        >
          {item.title}
        </Text>
      );
    }

    return (
      <RecoveryNotificationCard
        notification={item}
        onPress={(notification) => {
          console.log(
            "Notification pressed:",
            notification
          );
        }}
      />
    );

  }, []);

  // =====================================================
  // KEY EXTRACTOR
  // =====================================================

  const keyExtractor = useCallback((item, index) => {
    return String(
      item?.id ||
      item?._id ||
      `notification-${index}`
    );
  }, []);

  // =====================================================
  // FOOTER LOADING
  // =====================================================

  const renderFooter = useCallback(() => {
    if (!loadingMore) return null;

    return (
      <View
        style={{
          paddingVertical: theme.spacing.xl,
          alignItems: "center",
        }}
      >
        <ActivityIndicator
          size="small"
          color={theme.colors.primary500}
        />

        <Text
          style={{
            marginTop: 8,
            fontSize: theme.typography.caption,
            fontFamily: theme.fonts.regular,
            color: theme.colors.gray500,
          }}
        >
          Loading more notifications...
        </Text>
      </View>
    );

  }, [loadingMore]);

  // =====================================================
  // EMPTY STATE
  // =====================================================

  const renderEmpty = useCallback(() => {
    if (
      !hasLoaded ||
      isLoading ||
      isFetching ||
      refreshing ||
      isError
    ) {
      return null;
    }

    return (
      <RecoveryNotificationEmptyState
        activeFilter={activeFilter}
      />
    );

  }, [
    activeFilter,
    hasLoaded,
    isLoading,
    isFetching,
    refreshing,
    isError,
  ]);

  // =====================================================
  // LOADING STATES
  // =====================================================

  const showSkeleton =
    refreshing ||
    (
      !hasLoaded &&
      notifications.length === 0 &&
      !isError
    );

  const showError =
    isError &&
    !isFetching &&
    !refreshing &&
    notifications.length === 0;

  // =====================================================
  // MAIN UI
  // =====================================================

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: "#F5F7F7",
      }}
    >
      <StatusBar
        backgroundColor="#F5F7F7"
        barStyle="dark-content"
      />

      {/* HEADER */}

      <View
        style={{
          height: 68,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 16,
          backgroundColor: "#F5F7F7",
          marginTop: inset.top+theme.spacing.sm,
          marginBottom: theme.spacing.sm, 
        }}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
          style={{
            position: "absolute",
            left: 16,
            width: 52,
            height: 52,
            borderRadius: 30,
            backgroundColor: theme.colors.white,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons
            name="arrow-back"
            size={25}
            color={theme.colors.black}
          />
        </TouchableOpacity>

        <Text
          style={{
            fontSize: theme.typography.h3,
            lineHeight: theme.lineHeight.h3,
            fontFamily: theme.fonts.semiBold,
            color: theme.colors.black,
          }}
        >
          Notification
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => {
            console.log(
              "Mark all as read API is not available yet."
            );
          }}
          style={{
            position: "absolute",
            right: 16,
          }}
        >
          <Text
            style={{
              fontSize: theme.typography.caption,
              fontFamily: theme.fonts.medium,
              color: theme.colors.primary500,
            }}
          >
            Mark all as read
          </Text>
        </TouchableOpacity>
      </View>

      {/* FILTER */}

      <RecoveryNotificationTabFilter
        activeFilter={activeFilter}
        onSelectFilter={handleFilterChange}
      />

      {/* FIRST LOAD / REFRESH SKELETON */}

      {showSkeleton ? (

        <View
          style={{
            flex: 1,
            paddingHorizontal: 16,
          }}
        >
          <RecoveryNotificationSkeleton />
        </View>

      ) : showError ? (

        /* ERROR */

        <View
          style={{
            flex: 1,
            paddingHorizontal: 16,
            justifyContent: "center",
          }}
        >
          <InlineRetry
            title="Failed to load notifications"
            description={
              error?.data?.message ||
              error?.error ||
              "Please check your connection and try again."
            }
            buttonText="Retry"
            loading={isFetching}
            onRetry={handleRetry}
          />
        </View>

      ) : (

        /* NOTIFICATION LIST */

        <FlatList
          data={groupedNotifications}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"

          // PULL TO REFRESH

          refreshControl={
            <RefreshControl
              refreshing={false}
              onRefresh={handleRefresh}
              colors={[
                theme.colors.primary500,
              ]}
              tintColor={theme.colors.primary500}
              progressBackgroundColor={theme.colors.white}
            />
          }

          // SCROLL PAGINATION

          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.4}

          // FOOTER

          ListFooterComponent={renderFooter}

          // EMPTY STATE

          ListEmptyComponent={renderEmpty}

          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 4,
            paddingBottom: 40,
            flexGrow:
              groupedNotifications.length === 0
                ? 1
                : 0,
          }}

          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
          removeClippedSubviews
        />

      )}

    </SafeAreaView>
  );
};

export default RecoveryNotificationScreen;


 
 
 