import React, {
  useCallback,
  useMemo,
  useState,
} from "react";

import {
  View,
  Text,
  FlatList,
  RefreshControl,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { theme } from "../../../theme";

import {
  useGetRecoveryDashboardQuery,
} from "../../../redux/features/recovery/recoveryApi";

import RecoveryCasesHeader from "./components/RecoveryCasesHeader";
import RecoveryCasesSearchBar from "./components/RecoveryCasesSearchBar";
import RecoveryCasesFilterButton from "./components/RecoveryCasesFilterButton";
import RecoveryAssignedCaseCard from "./components/RecoveryAssignedCaseCard";
import RecoveryAssignedCasesSkeleton from "./components/RecoveryAssignedCasesSkeleton";
import RecoveryAssignedCasesEmpty from "./components/RecoveryAssignedCasesEmpty";
import RecoveryAssignedCasesRetry from "./components/RecoveryAssignedCasesRetry";

import RecoveryAssignedCasesFilterBottomSheet from "./components/sheets/RecoveryAssignedCasesFilterBottomSheet";

import {
  filterAssignedCases,
} from "./components/utils/RecoveryfilterAssignedCases";
import RecoveryCommonBackHeader from "../common/Header/RecoveryCommonBackHeader";
import { useBottomTabHeight } from "../../../navigation/BottomTabHeightContext";

// =====================================================
// CONSTANTS
// =====================================================

const BACKGROUND_COLOR = "#F6F8F7";
const PRIMARY_COLOR = "#FF571A";

const SKELETON_DATA = [
  { id: "skeleton-1" },
  { id: "skeleton-2" },
  { id: "skeleton-3" },
  { id: "skeleton-4" },
  { id: "skeleton-5" },
];

const INITIAL_FILTERS = {
  statuses: [],
  loanTypes: [],
  overdueRanges: [],
};

// =====================================================
// SCREEN
// =====================================================

const RecoveryAssignedCases = () => {

  const { height: bottomTabHeight } =
    useBottomTabHeight();
  const navigation = useNavigation();

  // ===================================================
  // STATE
  // ===================================================

  const [search, setSearch] = useState("");
  const [filterVisible, setFilterVisible] = useState(false);

  const [filters, setFilters] = useState({
    statuses: [],
    loanTypes: [],
    overdueRanges: [],
  });

  // ===================================================
  // API
  // ===================================================

  const {
    data: dashboardResponse,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetRecoveryDashboardQuery();

  // ===================================================
  // DASHBOARD DATA
  // ===================================================

  const dashboard = dashboardResponse?.data || {};

  // ===================================================
  // EXTRACT ASSIGNED CASES
  // ===================================================

  const cases = useMemo(() => {
    const possibleLists = [
      dashboard?.assignedCases,
      dashboard?.cases,
      dashboard?.allCases,
      dashboard?.todaySchedule,
    ];

    const result = possibleLists.find(list =>
      Array.isArray(list),
    );

    return result || [];
  }, [dashboard]);

  // ===================================================
  // SEARCH + FILTER
  // ===================================================

  const filteredCases = useMemo(() => {
    return filterAssignedCases(
      cases,
      search,
      filters,
    );
  }, [cases, search, filters]);

  // ===================================================
  // ACTIVE FILTER COUNT
  // ===================================================

  const activeFilterCount = useMemo(() => {
    return (
      filters.statuses.length +
      filters.loanTypes.length +
      filters.overdueRanges.length
    );
  }, [filters]);

  // ===================================================
  // REFRESH
  // ===================================================

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  const handleRetry = useCallback(() => {
    refetch();
  }, [refetch]);

  // ===================================================
  // BACK
  // ===================================================

  const handleBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate("Home");
    }
  }, [navigation]);

  // ===================================================
  // NOTIFICATION
  // ===================================================

  const handleNotificationPress = useCallback(() => {
    navigation.navigate("recovery-notification-screen");
  }, [navigation]);

  // ===================================================
  // CASE DETAIL
  // ===================================================

  const handleCasePress = useCallback(
    item => {
      navigation.navigate(
        "recovery-task-detail-screen",
        {
          taskId:
            item?.id ||
            item?._id ||
            item?.taskId,

          loanId: item?.loanId,

          caseData: item,
        },
      );
    },
    [navigation],
  );

  // ===================================================
  // SEARCH
  // ===================================================

  const handleSearch = useCallback(value => {
    setSearch(value);
  }, []);

  // ===================================================
  // APPLY FILTERS
  // ===================================================

  const handleApplyFilters = useCallback(newFilters => {
    setFilters({
      statuses: newFilters?.statuses || [],
      loanTypes: newFilters?.loanTypes || [],
      overdueRanges: newFilters?.overdueRanges || [],
    });

    setFilterVisible(false);
  }, []);

  // ===================================================
  // RESET FILTERS
  // ===================================================

  const handleResetFilters = useCallback(() => {
    setFilters({
      statuses: [],
      loanTypes: [],
      overdueRanges: [],
    });
  }, []);

  // ===================================================
  // LIST HEADER
  // ===================================================

  const renderListHeader = useCallback(() => {
    return (
      <View>
        {/* SEARCH + FILTER */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <RecoveryCasesSearchBar
            value={search}
            onChangeText={handleSearch}
          />

          <RecoveryCasesFilterButton
            onPress={() => setFilterVisible(true)}
            count={activeFilterCount}
          />
        </View>

        {/* HEADING */}

        <View
          style={{
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              fontSize: 17,
              color: "#111827",
              fontFamily: theme.fonts.bold,
            }}
          >
            All Assigned Cases
          </Text>

          {!isLoading && !isError && (
            <Text
              style={{
                marginTop: 4,
                fontSize: 12,
                color: "#718096",
                fontFamily: theme.fonts.regular,
              }}
            >
              {filteredCases.length}{" "}
              {filteredCases.length === 1
                ? "case"
                : "cases"}{" "}
              found
            </Text>
          )}
        </View>
      </View>
    );
  }, [
    search,
    handleSearch,
    activeFilterCount,
    isLoading,
    isError,
    filteredCases.length,
  ]);

  // ===================================================
  // LIST ITEM
  // ===================================================

  const renderItem = useCallback(
    ({ item }) => {
      if (isLoading) {
        return <RecoveryAssignedCasesSkeleton />;
      }

      return (
        <RecoveryAssignedCaseCard
          item={item}
          onPress={handleCasePress}
        />
      );
    },
    [isLoading, handleCasePress],
  );

  // ===================================================
  // EMPTY STATE
  // ===================================================

  const renderEmpty = useCallback(() => {
    if (isLoading || isError) {
      return null;
    }

    return (
      <RecoveryAssignedCasesEmpty
        searching={Boolean(search || activeFilterCount)}
      />
    );
  }, [
    isLoading,
    isError,
    search,
    activeFilterCount,
  ]);

  // ===================================================
  // FOOTER
  // ===================================================

  const renderFooter = useCallback(() => {
    if (isError) {
      return (
        <RecoveryAssignedCasesRetry
          onRetry={handleRetry}
          loading={isFetching}
        />
      );
    }

    return <View style={{ height: 15 }} />;
  }, [
    isError,
    handleRetry,
    isFetching,
  ]);

  // ===================================================
  // KEY EXTRACTOR
  // ===================================================

  const keyExtractor = useCallback((item, index) => {
    return String(
      item?.id ||
      item?._id ||
      item?.taskId ||
      index,
    );
  }, []);

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <SafeAreaView
      edges={["left", "right"]}
      style={{
        flex: 1,
        backgroundColor: BACKGROUND_COLOR,
      }}
    >
      <StatusBar
        backgroundColor={BACKGROUND_COLOR}
        barStyle="dark-content"
        translucent={false}
      />

      {/* HEADER */}

      <View style={{ marginBottom: 5 }}>
        <RecoveryCommonBackHeader
          title="Assigned Cases"
          onBack={handleBack}
          onNotificationPress={handleNotificationPress}
          unreadCount={0}
        />
      </View>



      {/* CASE LIST */}

      <FlatList
        data={
          isLoading
            ? SKELETON_DATA
            : filteredCases
        }
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListHeaderComponent={renderListHeader}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 4,
          paddingBottom: 24,
          flexGrow: 1,
          paddingBottom:bottomTabHeight+20
        }}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={handleRefresh}
            colors={[PRIMARY_COLOR]}
            tintColor={PRIMARY_COLOR}
          />
        }
      />

      {/* FILTER BOTTOM SHEET */}

      <RecoveryAssignedCasesFilterBottomSheet
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        filters={filters}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />
    </SafeAreaView>
  );
};

export default RecoveryAssignedCases;