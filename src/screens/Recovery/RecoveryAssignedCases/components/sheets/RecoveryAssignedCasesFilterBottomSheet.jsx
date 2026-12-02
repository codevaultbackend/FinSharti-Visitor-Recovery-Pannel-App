import React, {
  useEffect,
  useState,
  useCallback,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import LinearGradient from "react-native-linear-gradient";

import {
  ClipboardList,
  FileText,
  CalendarDays,
} from '../../../../../components/common/HugeiconsCompat.jsx';

import NewCustomBottomSheet
  from "../../../../../components/common/Modal/NewCustomBottomSheet";

import { theme } from "../../../../../theme";

// =====================================================
// CONSTANTS
// =====================================================

const PRIMARY = "#FF571A";

const STATUS_OPTIONS = [
  { label: "All", value: "All" },
  { label: "Pending PTP", value: "Pending PTP" },
  { label: "Overdue", value: "Overdue" },
  { label: "Active", value: "Active" },
  { label: "Follow-up", value: "Follow-up" },
  { label: "Closed", value: "Closed" },
  { label: "Visit Due", value: "Visit Due" },
];

const LOAN_TYPE_OPTIONS = [
  { label: "Instant loan", value: "Instant loan" },
  { label: "Gold loan", value: "Gold loan" },
  { label: "Personal loan", value: "Personal loan" },
  { label: "Educational loan", value: "Educational loan" },
  { label: "Agriculture loan", value: "Agriculture loan" },
  { label: "Vehicle loan", value: "Vehicle loan" },
];

const OVERDUE_OPTIONS = [
  { label: "0 – 30", value: "0-30" },
  { label: "31 – 60", value: "31-60" },
  { label: "61 – 90", value: "61-90" },
  { label: "90+", value: "90+" },
];

const INITIAL_FILTERS = {
  statuses: [],
  loanTypes: [],
  overdueRanges: [],
};

// =====================================================
// FILTER CHIP
// =====================================================

const FilterChip = ({
  label,
  selected,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={{
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: selected
          ? PRIMARY
          : "transparent",
        backgroundColor: selected
          ? "#FFF0E6"
          : "#EFF2F6",
        marginRight: 6,
        marginBottom: 8,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        allowFontScaling={false}
        style={{
          fontSize: 13,
          lineHeight: 18,
          fontFamily: theme.fonts.medium,
          color: selected
            ? PRIMARY
            : "#344054",
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

// =====================================================
// FILTER SECTION
// =====================================================

const FilterSection = ({
  icon: Icon,
  title,
  subtitle,
  options,
  selectedValues,
  onToggle,
  allSelected = false,
}) => {
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 22,
        padding: 16,
        marginBottom: 14,
      }}
    >
      {/* SECTION HEADER */}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {/* ICON */}

        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            backgroundColor: "#FFF0E8",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
          }}
        >
          <Icon
            size={19}
            color={PRIMARY}
            strokeWidth={1.8}
          />
        </View>

        {/* TITLE */}

        <View style={{ flex: 1 }}>
          <Text
            allowFontScaling={false}
            style={{
              fontSize: 15,
              lineHeight: 20,
              color: "#172033",
              fontFamily: theme.fonts.semiBold,
            }}
          >
            {title}
          </Text>

          <Text
            allowFontScaling={false}
            style={{
              marginTop: 3,
              fontSize: 12,
              lineHeight: 17,
              color: "#718096",
              fontFamily: theme.fonts.regular,
            }}
          >
            {subtitle}
          </Text>
        </View>
      </View>

      {/* OPTIONS */}

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          marginTop: 14,
          alignItems: "center",
        }}
      >
        {options.map(option => {
          const selected =
            option.value === "All"
              ? allSelected
              : selectedValues.includes(option.value);

          return (
            <FilterChip
              key={option.value}
              label={option.label}
              selected={selected}
              onPress={() => onToggle(option.value)}
            />
          );
        })}
      </View>
    </View>
  );
};

// =====================================================
// FOOTER BUTTON
// =====================================================

const FilterButton = ({
  title,
  onPress,
  primary = false,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        flex: 1,
        height: 46,
        borderRadius: 25,
        backgroundColor: primary
          ? PRIMARY
          : "#FCEDE5",
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {primary && (
        <LinearGradient
          colors={["#FF995D", "#FF571A"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        />
      )}

      <Text
        allowFontScaling={false}
        style={{
          fontSize: 14,
          color: primary
            ? "#FFFFFF"
            : PRIMARY,
          fontFamily: theme.fonts.semiBold,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

// =====================================================
// MAIN COMPONENT
// =====================================================

const RecoveryAssignedCasesFilterBottomSheet = ({
  visible,
  onClose,
  filters = INITIAL_FILTERS,
  onApply,
  onReset,
}) => {
  const [draft, setDraft] = useState(INITIAL_FILTERS);

  // ===================================================
  // SYNC FILTERS WHEN SHEET OPENS
  // ===================================================

  useEffect(() => {
    if (!visible) return;

    setDraft({
      statuses: [...(filters?.statuses || [])],
      loanTypes: [...(filters?.loanTypes || [])],
      overdueRanges: [...(filters?.overdueRanges || [])],
    });
  }, [visible]);

  // ===================================================
  // TOGGLE FILTER
  // ===================================================

  const toggleFilter = useCallback((key, value) => {
    setDraft(previous => {
      const current = previous[key] || [];

      // ALL STATUS
      if (key === "statuses" && value === "All") {
        return {
          ...previous,
          statuses: [],
        };
      }

      const exists = current.includes(value);

      const updated = exists
        ? current.filter(item => item !== value)
        : [...current, value];

      return {
        ...previous,
        [key]: updated,
      };
    });
  }, []);

  // ===================================================
  // RESET
  // ===================================================

  const handleReset = useCallback(() => {
    const emptyFilters = {
      statuses: [],
      loanTypes: [],
      overdueRanges: [],
    };

    setDraft(emptyFilters);
    onReset?.();
  }, [onReset]);

  // ===================================================
  // APPLY
  // ===================================================

  const handleApply = useCallback(() => {
    onApply?.({
      statuses: [...draft.statuses],
      loanTypes: [...draft.loanTypes],
      overdueRanges: [...draft.overdueRanges],
    });

    onClose?.();
  }, [draft, onApply, onClose]);

  // ===================================================
  // FIXED FOOTER
  // ===================================================

  const fixedFooter = (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 32,
        paddingTop: 12,
        paddingBottom: 16,
        backgroundColor: "#FFFFFF",
      }}
    >
      <View
        style={{
          flex: 1,
          marginRight: 8,
        }}
      >
        <FilterButton
          title="Reset"
          onPress={handleReset}
        />
      </View>

      <View
        style={{
          flex: 1,
          marginLeft: 8,
        }}
      >
        <FilterButton
          title="Apply Filters"
          primary
          onPress={handleApply}
        />
      </View>
    </View>
  );

  // ===================================================
  // UI
  // ===================================================

  return (
    <NewCustomBottomSheet
      visible={visible}
      onClose={onClose}
      sheetheading=""
      showHeader
      showDragHandle={false}
      heightPercent={0.69}
      sheetBg="#F7F7F7"
      enableDrag
      dragOnlyAtContentBottom
      closeOnBackdrop
      closeOnDragDown
      sheetStyle={{
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        overflow: "visible",
      }}
      headerStyle={{
        height: 0,
        paddingTop: 20,
        paddingBottom: 4,
      }}
      closeButtonStyle={{
        position: "absolute",
        top: -60,
        left: "50%",
        marginLeft: -22,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#000000",
        borderWidth: 1,
        borderColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
        elevation: 10,
      }}
      closeIconColor="#FFFFFF"
      closeIconSize={22}
      contentStyle={{
        flexGrow: 1,
        paddingHorizontal: 16,
        paddingTop: 0,
        paddingBottom: 100,
      }}
      footer={fixedFooter}
    >
      {/* SCROLL CONTENT */}

      <View
        style={{
          paddingTop: 12,
          paddingBottom: 20,
        }}
      >
        {/* SUBTITLE */}
     <View>
  <Text
    allowFontScaling={false}
    style={{
      color: "#111827",
      fontFamily: "Manrope-SemiBold",
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: -0.7,
    }}
  >
    Filter Cases
  </Text>

  <Text
    allowFontScaling={false}
    style={{
      color: "#718096",
      fontFamily: "Manrope-Regular",
      fontSize: 14,
      lineHeight: 20,
      paddingBottom: 13,
    }}
  >
    Refine your search to find the right cases
  </Text>
</View>


        {/* CASE STATUS */}

        <FilterSection
          icon={ClipboardList}
          title="Case Status"
          subtitle="Filter cases by their current status"
          options={STATUS_OPTIONS}
          selectedValues={draft.statuses}
          allSelected={draft.statuses.length === 0}
          onToggle={value =>
            toggleFilter("statuses", value)
          }
        />

        {/* LOAN TYPE */}

        <FilterSection
          icon={FileText}
          title="Loan Type"
          subtitle="Filter cases by their loan product type"
          options={LOAN_TYPE_OPTIONS}
          selectedValues={draft.loanTypes}
          onToggle={value =>
            toggleFilter("loanTypes", value)
          }
        />

        {/* OVERDUE DAYS */}

        <FilterSection
          icon={CalendarDays}
          title="Overdue Days"
          subtitle="Filter cases by number of overdue days"
          options={OVERDUE_OPTIONS}
          selectedValues={draft.overdueRanges}
          onToggle={value =>
            toggleFilter("overdueRanges", value)
          }
        />
      </View>
    </NewCustomBottomSheet>
  );
};

export default RecoveryAssignedCasesFilterBottomSheet;