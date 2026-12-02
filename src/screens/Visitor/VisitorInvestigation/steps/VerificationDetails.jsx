import React, {
  memo,
  useEffect,
  useRef,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
} from "react-native";

import LinearGradient from "react-native-linear-gradient";

import {
  UserRoundCheck,
  Phone,
  Home,
  CalendarDays,
  FileText,
  RefreshCw,
  Eye,
  MapPin,
  ArrowRight,

} from '../../../../components/common/HugeiconsCompat.jsx';

import {
  theme,
} from "../../../../theme";

import {
  useGetVisitorApplicationDetailsQuery,
} from "../../../../redux/features/visitor/visitorApi";
import { Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
// =======================================================
// SHIMMER BLOCK
// =======================================================

const ShimmerBlock = ({
  width = "100%",
  height = 16,
  borderRadius = 6,
}) => {

  const translateX =
    useRef(
      new Animated.Value(-1)
    ).current;


  useEffect(() => {

    const animation =
      Animated.loop(

        Animated.timing(
          translateX,
          {
            toValue: 1,

            duration: 1100,

            easing:
              Easing.linear,

            useNativeDriver: true,
          }
        )

      );

    animation.start();

    return () => {
      animation.stop();
    };

  }, [translateX]);


  const translate =
    translateX.interpolate({
      inputRange: [-1, 1],
      outputRange: [-180, 180],
    });


  return (

    <View
      style={{
        width,
        height,
        borderRadius,
        overflow: "hidden",
        backgroundColor: "#ECEEEF",
      }}
    >

      <Animated.View
        style={{
          position: "absolute",

          top: 0,
          bottom: 0,

          width: 120,

          transform: [
            {
              translateX,
            },
          ],
        }}
      >

        <LinearGradient
          colors={[
            "#ECEEEF",
            "#FFFFFF",
            "#ECEEEF",
          ]}
          start={{
            x: 0,
            y: 0,
          }}
          end={{
            x: 1,
            y: 0,
          }}
          style={{
            flex: 1,
          }}
        />

      </Animated.View>

    </View>

  );
};


// =======================================================
// LOADING SKELETON
// =======================================================

const VerificationDetailsSkeleton = ({ }) => {



  return (

    <View
      style={{
        width: "100%",
      }}
    >

      {/* =================================================
          STATUS SKELETON
      ================================================= */}

      <View
        style={{
          backgroundColor:
            theme.colors.white,

          borderRadius: 18,

          paddingHorizontal:
            theme.spacing.lg,

          paddingVertical:
            theme.spacing.lg,

          marginBottom:
            theme.spacing.lg,

          ...theme.shadows.card,
        }}
      >

        <View
          style={{
            flexDirection: "row",

            alignItems: "center",

            justifyContent:
              "space-between",
          }}
        >

          <View
            style={{
              flex: 1,
            }}
          >

            <ShimmerBlock
              width={135}
              height={12}
            />

            <View
              style={{
                marginTop: 10,
              }}
            >

              <ShimmerBlock
                width={115}
                height={36}
                borderRadius={9}
              />

            </View>

          </View>


          <ShimmerBlock
            width={48}
            height={48}
            borderRadius={14}
          />

        </View>

      </View>


      {/* =================================================
          LOAN DETAILS SKELETON
      ================================================= */}

      <View
        style={{
          backgroundColor:
            theme.colors.white,

          borderRadius: 18,

          overflow: "hidden",

          ...theme.shadows.card,
        }}
      >

        {/* Header */}

        <View
          style={{
            minHeight: 56,

            flexDirection: "row",

            alignItems: "center",

            justifyContent:
              "space-between",

            paddingHorizontal:
              theme.spacing.lg,

            backgroundColor:
              "#FFF1E8",
          }}
        >

          <ShimmerBlock
            width={120}
            height={18}
          />

          <ShimmerBlock
            width={105}
            height={26}
            borderRadius={14}
          />

        </View>


        {/* Content */}

        <View
          style={{
            paddingHorizontal:
              theme.spacing.lg,

            paddingVertical:
              theme.spacing.xl,
          }}
        >

          {/* Customer */}

          <View
            style={{
              marginBottom:
                theme.spacing.lg,
            }}
          >

            <ShimmerBlock
              width={105}
              height={11}
            />

            <View
              style={{
                marginTop: 9,
              }}
            >

              <ShimmerBlock
                width="68%"
                height={27}
              />

            </View>

          </View>


          {/* Mobile */}

          <View
            style={{
              marginBottom:
                theme.spacing.lg,
            }}
          >

            <ShimmerBlock
              width={105}
              height={11}
            />

            <View
              style={{
                marginTop: 9,
                flexDirection: "row",
                alignItems: "center",
              }}
            >

              <ShimmerBlock
                width={20}
                height={20}
                borderRadius={10}
              />

              <View
                style={{
                  marginLeft: 10,
                }}
              >

                <ShimmerBlock
                  width={145}
                  height={18}
                />

              </View>

            </View>

          </View>


          {/* Product */}

          <View
            style={{
              marginBottom:
                theme.spacing.lg,
            }}
          >

            <ShimmerBlock
              width={85}
              height={11}
            />

            <View
              style={{
                marginTop: 9,
                flexDirection: "row",
                alignItems: "center",
              }}
            >

              <ShimmerBlock
                width={20}
                height={20}
                borderRadius={5}
              />

              <View
                style={{
                  marginLeft: 10,
                }}
              >

                <ShimmerBlock
                  width={110}
                  height={18}
                />

              </View>

            </View>

          </View>


          {/* Date */}

          <ShimmerBlock
            width={90}
            height={11}
          />

          <View
            style={{
              marginTop: 9,
              flexDirection: "row",
              alignItems: "center",
            }}
          >

            <ShimmerBlock
              width={20}
              height={20}
              borderRadius={5}
            />

            <View
              style={{
                marginLeft: 10,
              }}
            >

              <ShimmerBlock
                width={110}
                height={18}
              />

            </View>

          </View>

        </View>

      </View>

    </View>

  );
};


// =======================================================
// RETRY CARD
// =======================================================

const VerificationDetailsRetry = ({
  onRetry,
  isFetching,

}) => {

  return (

    <View
      style={{
        width: "100%",

        backgroundColor:
          theme.colors.white,

        borderRadius: 18,

        paddingHorizontal:
          theme.spacing.xl,

        paddingVertical:
          30,

        alignItems: "center",

        ...theme.shadows.card,
      }}
    >

      <View
        style={{
          width: 48,

          height: 48,

          borderRadius: 14,

          backgroundColor:
            "#FFF1E8",

          alignItems: "center",

          justifyContent: "center",

          marginBottom: 14,
        }}
      >

        <RefreshCw
          size={23}
          color="#FF641F"
          strokeWidth={2.2}
        />

      </View>


      <Text
        style={{
          fontSize:
            theme.typography.b2,

          color:
            theme.colors.black,

          fontFamily:
            theme.fonts.semiBold,

          textAlign: "center",
        }}
      >
        Unable to load customer details
      </Text>


      <Text
        style={{
          marginTop: 6,

          fontSize:
            theme.typography.b3,

          color:
            theme.colors.textSecondary,

          fontFamily:
            theme.fonts.regular,

          textAlign: "center",

          lineHeight: 20,
        }}
      >
        Please check your connection and try again.
      </Text>


      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onRetry}
        disabled={isFetching}
        style={{
          marginTop: 18,

          minWidth: 120,

          height: 42,

          paddingHorizontal: 18,

          borderRadius: 9,

          backgroundColor:
            "#FF641F",

          alignItems: "center",

          justifyContent: "center",

          flexDirection: "row",

          opacity:
            isFetching ? 0.6 : 1,
        }}
      >

        <RefreshCw
          size={17}
          color="#FFFFFF"
          strokeWidth={2.2}
        />

        <Text
          style={{
            marginLeft: 7,

            color: "#FFFFFF",

            fontSize:
              theme.typography.b3,

            fontFamily:
              theme.fonts.semiBold,
          }}
        >
          {isFetching
            ? "Retrying..."
            : "Retry"}
        </Text>

      </TouchableOpacity>

    </View>

  );
};


// =======================================================
// COMMON CUSTOMER DETAIL ROW
// =======================================================

const DetailRow = ({
  icon: Icon,
  label,
  value,
  last = false,
}) => (
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      marginBottom: last ? 0 : 15,
    }}
  >
    <View
      style={{
        width: 37 ,
        height:  37,
        borderRadius: 12,
        backgroundColor: "#F6F8FB",
        borderWidth: 1,
        borderColor: "#EDF1F5",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon size={16} color="#52647D" strokeWidth={1.7} />
    </View>

    <View style={{ flex: 1, marginLeft: 12 }}>
      <Text
        style={{
          fontSize: 12,
          color: "#8A9DB8",
          fontFamily: theme.fonts.bold,
          letterSpacing: 0.2,
        }}
      >
        {label}
      </Text>

      <Text
        style={{
    
          fontSize: 15,
          lineHeight: 22,
          color: "#243047",
          fontFamily: theme.fonts.semiBold,
        }}
      >
        {value || "-"}
      </Text>
    </View>
  </View>
);


// =======================================================
// MAIN COMPONENT
// =======================================================

const VerificationDetails = ({
  job,
  data,
  onChange,
  onRefetchReady,
}) => {

  // =====================================================
  // LOAN ID
  // =====================================================

  const loanId =
    job?.loanId || null;


  // =====================================================
  // APPLICATION DETAILS API
  // =====================================================

  const {
    data: applicationResponse,

    isLoading,

    isFetching,

    isError,

    refetch,

  } =
    useGetVisitorApplicationDetailsQuery(
      loanId,
      {
        skip: !loanId,
      }
    );


  // =====================================================
  // API DATA
  // =====================================================

  const applicationData =
    applicationResponse?.data ||
    applicationResponse?.result ||
    applicationResponse ||
    {};


  // =====================================================
  // CUSTOMER
  // =====================================================

  const customer =
    applicationData?.customer ||
    job?.customer ||
    {};


  // =====================================================
  // LOAN
  // =====================================================

  const loan =
    applicationData?.loan ||
    {};


  // =====================================================
  // PRODUCT
  // =====================================================

  const product =
    applicationData?.product ||
    loan?.product ||
    job?.product ||
    {};


  // =====================================================
  // STATUS
  // =====================================================

  const verificationStatus =
    applicationData?.verificationStatus ||
    applicationData?.status ||
    job?.verificationStatus ||
    job?.status ||
    "ASSIGNED";


  // =====================================================
  // STATUS TEXT
  // =====================================================

  const getStatusText = () => {

    switch (verificationStatus) {

      case "IN_PROGRESS":
        return "In Progress";

      case "SUBMITTED":
        return "Submitted";

      case "COMPLETED":
        return "Completed";

      case "REJECTED":
        return "Rejected";

      case "PENDING":
        return "Pending";

      case "ASSIGNED":
      default:
        return "Assigned";

    }

  };


  // =====================================================
  // STATUS COLORS
  // =====================================================

  const getStatusColors = () => {

    switch (verificationStatus) {

      case "IN_PROGRESS":

        return {
          background: "#FFF4D6",
          border: "#F5D58A",
          text: "#806500",
          dot: "#D9A400",
        };


      case "SUBMITTED":
      case "COMPLETED":

        return {
          background: "#E8F7ED",
          border: "#B9E5C7",
          text: "#24763D",
          dot: "#28A745",
        };


      case "REJECTED":

        return {
          background: "#FFE8E8",
          border: "#F5BABA",
          text: "#A12D2D",
          dot: "#D32323",
        };


      case "PENDING":

        return {
          background: "#FFF1E8",
          border: "#FFD1B5",
          text: "#A64A22",
          dot: "#FF641F",
        };


      case "ASSIGNED":
      default:

        return {
          background: "#FFF1E8",
          border: "#FFCFB5",
          text: "#292929",
          dot: "#FF641F",
        };

    }

  };


  const statusColors =
    getStatusColors();


  // =====================================================
  // DATE FORMATTER
  // =====================================================

  const formatDate = (date) => {

    if (!date) {
      return "-";
    }

    const parsedDate =
      new Date(date);

    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {
      return "-";
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );

  };



  useEffect(() => {
    onRefetchReady?.(() => refetch);

    return () => {
      onRefetchReady?.(null);
    };
  }, [refetch, onRefetchReady]);
  // =====================================================
  // DISPLAY DATA
  // =====================================================

  const displayLoanId =
    loan?.loanId ||
    applicationData?.loanId ||
    loanId ||
    "-";


  const customerName =
    customer?.name ||
    customer?.fullName ||
    "-";


  const customerMobile =
    customer?.mobile ||
    customer?.phone ||
    "-";


  const loanProduct =
    product?.name ||
    product?.displayName ||
    loan?.productName ||
    "Loan";


  const assignedDate =
    formatDate(
      applicationData?.assignedAt ||
      job?.assignedAt
    );


  // =====================================================
  // LOADING
  // =====================================================

  if (
    isLoading ||
    isFetching
  ) {

    return (
      <VerificationDetailsSkeleton />
    );

  }


  // =====================================================
  // ERROR
  // =====================================================

  if (isError) {

    return (

      <VerificationDetailsRetry
        onRetry={refetch}
        isFetching={isFetching}
      />

    );

  }
  console.log(loanId, "loanIdloanIdloanIdloanId Investigtaion Detail")

  // =====================================================
  // NO LOAN ID
  // =====================================================

  if (!loanId) {

    return (

      <VerificationDetailsRetry
        onRetry={() => { }}
        isFetching={false}
      />

    );

  }


  // =====================================================
  // RENDER
  // =====================================================

  const navigation = useNavigation();

  return (
    <View style={{ width: "100%" }}>
      {/* STATUS + LOAN DETAILS */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#FFFCF8",
          borderWidth: 1,
          borderColor: "#F1F5F9",
          borderRadius: 17,
          paddingHorizontal: 15,
          paddingVertical: 17,
          marginBottom: 16,
          marginTop: 15,
          justifyContent:"space-between"
        }}
      >
        {/* LEFT SECTION */}
        <View style={{  minWidth: 0  }}>
          <Text
            style={{
              fontSize: 12,
              color: "#020202",
              fontFamily: theme.fonts.semiBold,
              marginBottom: 9,
              
            }}
          >
            VERIFICATION STATUS
          </Text>

          <View
            style={{
              alignSelf: "flex-start",
              flexDirection: "row",
              alignItems: "center",
              borderWidth: 1,
              borderColor: statusColors.border,
              borderRadius: 9,
              paddingHorizontal: 12,
              height: 36,
              backgroundColor: statusColors.background,
            }}
          >
            <View
              style={{
                width: 7,
                height: 7,
                borderRadius: 4,
                backgroundColor: statusColors.dot,
                marginRight: 8,
              }}
            />

            <Text
              numberOfLines={1}
              style={{
                fontSize: 13,
                color: statusColors.text,
                fontFamily: theme.fonts.medium,
              }}
            >
              {getStatusText()}
            </Text>
          </View>
        </View>

        {/* CENTER DIVIDER */}
        <View
          style={{
            width: 1,
            height: 42,
            borderLeftWidth: 1,
            borderStyle: "dashed",
            borderColor: "#FFD0AA",
            marginHorizontal: 14,
            alignSelf: "center",
          }}
        />

        {/* RIGHT SECTION */}
        <View style={{    minWidth: 0 }}>
          <Text
            style={{
              fontSize: 12,
              color: "#000000",
              fontFamily: theme.fonts.semiBold,
              marginBottom: 9,
            }}
          >
            LOAN DETAILS
          </Text>

          <Pressable
            onPress={() => navigation.navigate("customer-loan-details")}
            style={{
              height: 36,
              borderWidth: 1,
              borderColor: "#FFB99A",
              borderRadius: 9,
              backgroundColor: "#FFFFFF",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              paddingHorizontal: 8,
              borderWidth: 1 ,
             borderColor:"#F1F5F9"
          
            }}
          >
            <Eye size={15} color="#52647D" />

            <Text
              numberOfLines={1}
              style={{
                marginLeft: 7,
                fontSize: 13,
                color: "#64748B",
                fontFamily: theme.fonts.medium,
              }}
            >
              View More Loan
            </Text>
          </Pressable>
        </View>
      </View>

      {/* IN-PROGRESS TRACKING BANNER */}
      {verificationStatus === "IN_PROGRESS" && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#FFFFFF",
            borderWidth: 1,
            borderColor: "#FF641F",
            borderRadius: 16,
            padding: 12,
            marginBottom: 16,
          }}
        >
          <View
            style={{
              width: 52,
              height: 52,
              borderRadius: 11,
              backgroundColor: "#101010",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FileText size={27} color="#FFFFFF" />
          </View>

          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text
              style={{
                fontSize: 12,
                color: "#172033",
                fontFamily: theme.fonts.semiBold,
              }}
            >
              Track Your loan status
            </Text>
            <Text
              style={{
                fontSize: 10,
                lineHeight: 15,
                color: "#8A9DB8",
                fontFamily: theme.fonts.regular,
                marginTop: 3,
              }}
            >
              Track your loan progress and status updates.
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              navigation.navigate(
                "visitor-track-application-screen",
                {
                  job: job,
                  loanId: loanId,
                }
              );
            }}
            style={{
              backgroundColor: "#10B981",
              paddingHorizontal: 11,
              paddingVertical: 9,
              borderRadius: 22,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 10,
                fontFamily: theme.fonts.semiBold,
              }}
            >
              To Continue
            </Text>

            <ArrowRight
              size={13}
              color="#FFFFFF"
              style={{ marginLeft: 5 }}
            />
          </TouchableOpacity>
        </View>
      )}

      {/* CUSTOMER INFORMATION CARD */}
      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 18,
          paddingHorizontal: 22,
          paddingVertical: 26,
          borderWidth: 1,
          borderColor: "#F0F2F4",
        }}
      >
        <Text
          style={{
            fontSize: 13,
            color: "#8A9DB8",
            fontFamily: theme.fonts.extraBold,
            letterSpacing: 0.3,
          }}
        >
          CUSTOMER NAME
        </Text>

        <Text
          style={{
            fontSize: 20,
            color: "#151D30",
            fontFamily: theme.fonts.extraBold,
            
            marginBottom: 16,
          }}
        >
          {customerName} 
        </Text>

        <DetailRow
          icon={Phone}
          label="MOBILE NUMBER"
          value={customerMobile}
        />

        <DetailRow
          icon={Home}
          label="LOAN PRODUCT"
          value={loanProduct}
        />

        <DetailRow
          icon={CalendarDays}
          label="ASSIGNED DATE"
          value={assignedDate}
        />

        <DetailRow
          icon={FileText}
          label="LOAN NUMBER"
          value={displayLoanId}
        />

        <View
          style={{
            height: 1,
            backgroundColor: "#EDF1F5",
            marginVertical: 12,
          }}
        />

        <DetailRow
          icon={MapPin}
          label="SITE ADDRESS"
          value="-"
          last
        />
      </View>
    </View>
  );
};


export default memo(
  VerificationDetails
);