
import React, {
  memo,
  useState,
} from "react";

import {
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";

import {
  Search,
  X,
  SlidersHorizontal,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

import VisitorLoanHistoryFilter from "./VisitorLoanHistoryFilter.jsx";

const LoanSearchBar = ({
  value = "",
  onChangeText,
  onClear,
  onFilterPress,
  onApplyFilters,
  filters,
  placeholder = "Search by Loan ID, Name.......",
}) => {
  const hasValue = value?.length > 0;

  const [filterVisible, setFilterVisible] =
    useState(false);

  // =====================================================
  // OPEN FILTER
  // =====================================================

  const handleFilterPress = () => {
    onFilterPress?.();
    setFilterVisible(true);
  };

  // =====================================================
  // CLOSE FILTER
  // =====================================================

  const handleCloseFilter = () => {
    setFilterVisible(false);
  };

  // =====================================================
  // APPLY FILTER
  // =====================================================

  const handleApplyFilters = (selectedFilters) => {
    onApplyFilters?.(selectedFilters);
    setFilterVisible(false);
  };

  // =====================================================
  // RESET FILTER
  // =====================================================

  const handleResetFilters = () => {
    onApplyFilters?.({
      loanTypes: [],
      statuses: [],
      dateRange: "LAST_30_DAYS",
    });
  };

  return (
    <>
      <View
        style={{
          width: "100%",
          flexDirection: "row",
          alignItems: "center",
          gap: 14,
        }}
      >
        {/* SEARCH INPUT */}

        <View
          style={{
            height: 52,
            flex: 1,
            backgroundColor: theme.colors.white,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: "#DFE5EE",
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 14,
          }}
        >
          <Search
            size={19}
            color={theme.colors.gray500}
            strokeWidth={2}
          />

          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={theme.colors.gray500}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            style={{
              flex: 1,
              marginLeft: 9,
              marginRight: hasValue ? 6 : 0,
              color: theme.colors.black,
              fontSize: 13,
              fontFamily: theme.fonts.regular,
              paddingVertical: 0,
              includeFontPadding: false,
            }}
          />

          {hasValue && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onClear}
              hitSlop={{
                top: 8,
                bottom: 8,
                left: 8,
                right: 8,
              }}
              style={{
                width: 22,
                height: 22,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: "#E5E5EA",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X
                  size={11}
                  color={theme.colors.gray700}
                  strokeWidth={2.4}
                />
              </View>
            </TouchableOpacity>
          )}
        </View>

        {/* FILTER BUTTON */}

        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleFilterPress}
          style={{
            width: 52,
            height: 52,
            borderRadius: 12,
            backgroundColor: theme.colors.white,
            borderWidth: 1,
            borderColor: "#DFE5EE",
            alignItems: "center",
            justifyContent: "center",

            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.04,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <SlidersHorizontal
            size={21}
            color="#34445D"
            strokeWidth={1.8}
          />
        </TouchableOpacity>
      </View>

      {/* HISTORY FILTER BOTTOM SHEET */}

      <VisitorLoanHistoryFilter
        visible={filterVisible}
        filters={filters}
        onClose={handleCloseFilter}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />
    </>
  );
};

export default memo(LoanSearchBar);
