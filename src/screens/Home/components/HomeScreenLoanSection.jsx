import React, {
  memo,
  useCallback,
  useEffect,
  useRef,
} from "react";

import {
  View,
  FlatList,
  Alert,
} from "react-native";

import {
  useGetAllLoanQuery,
} from "../../../redux/features/customer/customerApi";

import {
  useNavigation,
} from "@react-navigation/native";

import LoanCard from "../../Loan/components/LoanSectionComponents/LoanCard";

import LoanCardSkeleton from "../../Loan/components/LoanSectionComponents/LoanCardSkeleton";

import InlineRetry from "../../../components/common/RetryScreen/InlineRetry";

import { theme } from "../../../theme";

const HomeScreenLoanSection = ({
  onRefetchReady,
}) => {
  const navigation = useNavigation();

  // ==========================================
  // FLATLIST REF
  // ==========================================

  const listRef = useRef(null);

  // ==========================================
  // INITIAL SCROLL CONTROL
  // ==========================================

  const hasInitialScrolled = useRef(false);

  // ==========================================
  // API
  // ==========================================

  const {
    data,
    error,
    isLoading,
    isFetching,
    refetch,
  } = useGetAllLoanQuery();

  // ==========================================
  // LOADING
  // ==========================================

  const loading =
    isLoading ||
    isFetching;

  // ==========================================
  // GIVE REFETCH TO HOME COMPONENT
  // ==========================================

  useEffect(() => {
    if (onRefetchReady) {
      onRefetchReady(() => refetch());
    }
  }, [
    onRefetchReady,
    refetch,
  ]);

  // ==========================================
  // RESET TO FIRST CARD WHEN LOADING STARTS
  // ==========================================

  useEffect(() => {
    if (!loading) {
      return;
    }

    // Allow initial scroll again
    hasInitialScrolled.current = false;

    // ==========================================
    // LOADING / REFETCH
    // ALWAYS START FROM FIRST CARD
    // ==========================================

    requestAnimationFrame(() => {
      listRef.current?.scrollToOffset({
        offset: 0,
        animated: false,
      });
    });
  }, [loading]);

  // ==========================================
  // AFTER LOADING COMPLETE
  // GIVE USER SCROLL HINT
  // ==========================================

  useEffect(() => {
    if (loading) {
      return;
    }

    if (hasInitialScrolled.current) {
      return;
    }

    // Don't scroll if there is no data
    if (!loans?.length) {
      return;
    }

    hasInitialScrolled.current = true;

    // ==========================================
    // WAIT FOR FLATLIST TO RENDER
    // ==========================================

    requestAnimationFrame(() => {
      setTimeout(() => {
        listRef.current?.scrollToOffset({
          offset: 100,
          animated: false,
        });
      }, 50);
    });
  }, [
    loading,
  ]);

  // ==========================================
  // API LOANS
  // ==========================================

  const apiLoans =
    data?.data || [];

  const loans =
    apiLoans;

  // ==========================================
  // LOAN PRESS
  // ==========================================



  const handleLoanPress = useCallback(
    (item) => {
      console.log("HOME LOAN API ITEM:", item);



      // 2. SINGLE LOAN
      const loan = item?.loan;



      navigation.navigate(
        "step1-apply-loan-personal-detail",
        {
          loan,
          loanId: loan?._id,
       
        }
      );





    },
    [navigation]
  );



  // ==========================================
  // RENDER ITEM
  // ==========================================

  const renderItem =
    useCallback(
      ({ item }) => {

        // ==========================================
        // LOADING / SKELETON
        // ==========================================

        if (loading) {

          return (
            <View
              style={{
                width: 180,

                marginRight:
                  theme.spacing.md,
              }}
            >
              <LoanCardSkeleton
                horizontal={true}
              />
            </View>
          );
        }

        // ==========================================
        // ACTUAL LOAN CARD
        // ==========================================

        return (
          <View
            style={{
              width: 180,

              marginRight:
                theme.spacing.md,

              paddingBottom: 2,

            }}
          >
            <LoanCard
              horizontal={true}

              loan={item}

              onPress={() =>
                handleLoanPress(
                  item
                )
              }
            />
          </View>
        );

      },
      [
        loading,
        handleLoanPress,
      ]
    );

  // ==========================================
  // KEY
  // ==========================================

  const keyExtractor =
    useCallback(
      (item, index) =>
        item?._id ||
        index.toString(),
      []
    );

  // ==========================================
  // LOADING DATA
  // ==========================================

  const listData =
    loading
      ? Array.from({
        length: 4,
      })
      : loans;

  // ==========================================
  // RETURN
  // ==========================================

  return (
    <View
      style={{
        marginBottom:
          theme.spacing.lg,

      }}
    >

      {/* =================================
          ERROR
      ================================= */}

      {error && !loading
        ? (

          <InlineRetry
            title="Unable to load loans"
            description="Please try again."
            loading={
              isFetching
            }
            onRetry={
              refetch
            }
            containerStyle={{
              marginHorizontal:
                theme.spacing.xs,
            }}
          />

        ) : (

          <FlatList
            ref={listRef}

            horizontal

            data={
              listData
            }

            keyExtractor={
              keyExtractor
            }

            renderItem={
              renderItem
            }

            showsHorizontalScrollIndicator={
              false
            }

            contentContainerStyle={{
            }}
          />

        )}

    </View>
  );
};

export default memo(
  HomeScreenLoanSection
);