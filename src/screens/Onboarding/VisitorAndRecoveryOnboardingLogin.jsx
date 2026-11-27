import React, { memo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  useWindowDimensions,
  ImageBackground,
  Image,
} from "react-native";

import Svg, {
  Path,
  Circle,
  Ellipse,
  Rect,
 
} from "react-native-svg";

import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRight } from "lucide-react-native";
import { theme } from "../../theme";
import LinearGradient from "react-native-linear-gradient";
import RecoveryOnboardingImage from './assets/recovery-onboarding-login.png'
import VisitorOnboardingImage from './assets/visitor-onboarding-login.png'

// ======================================================
// VISITOR ILLUSTRATION
// ======================================================

const VisitorIllustration = memo(() => {
  return (
    <Svg width={110} height={112} viewBox="0 0 110 112">
      {/* Body */}
      <Path
        d="M7 110 L14 84 Q21 72 42 73 L63 77 Q79 83 85 110 Z"
        fill="#F46D25"
      />

      <Path
        d="M19 110 L28 84 L43 89 L46 110 Z"
        fill="#D95A1E"
      />

      <Path
        d="M50 88 L66 81 L79 110 L61 110 Z"
        fill="#B94D1D"
      />

      {/* Neck */}
      <Rect
        x={41}
        y={59}
        width={16}
        height={19}
        rx={5}
        fill="#F4A16F"
      />

      {/* Face */}
      <Ellipse
        cx={49}
        cy={43}
        rx={22}
        ry={25}
        fill="#FFB47D"
      />

      {/* Ears */}
      <Ellipse
        cx={28}
        cy={44}
        rx={4}
        ry={6}
        fill="#F4A16F"
      />

      <Ellipse
        cx={70}
        cy={44}
        rx={4}
        ry={6}
        fill="#F4A16F"
      />

      {/* Hair */}
      <Path
        d="M27 41 Q22 20 41 15 Q61 11 72 29 L70 38 Q62 25 52 25 Q39 23 32 35 Z"
        fill="#493027"
      />

      <Path
        d="M27 28 Q26 13 43 11 Q59 8 69 20 Q75 23 76 30 Q64 22 55 22 Q39 20 27 28"
        fill="#F36B1F"
      />

      <Path
        d="M31 28 Q36 17 49 17 Q60 16 69 25 L72 31 Q62 24 53 24 Q41 23 33 33 Z"
        fill="#FF7B26"
      />

      {/* Eyes */}
      <Circle cx={41} cy={43} r={2} fill="#493126" />
      <Circle cx={57} cy={43} r={2} fill="#493126" />

      {/* Nose */}
      <Path
        d="M48 46 L45 52 L51 53"
        stroke="#D17B50"
        strokeWidth={1.5}
        fill="none"
        strokeLinecap="round"
      />

      {/* Smile */}
      <Path
        d="M43 58 Q50 63 57 57"
        stroke="#9D4935"
        strokeWidth={1.8}
        fill="none"
        strokeLinecap="round"
      />

      {/* Left arm */}
      <Path
        d="M18 84 Q9 88 8 99 L17 103 Q27 96 36 89"
        fill="#FFB47D"
      />

      {/* Phone hand */}
      <Path
        d="M66 83 Q78 78 83 89 L76 99 Q67 94 61 92"
        fill="#FFB47D"
      />

      {/* Phone */}
      <Rect
        x={67}
        y={79}
        width={15}
        height={30}
        rx={4}
        fill="#333943"
        transform="rotate(12 67 79)"
      />

      <Rect
        x={70}
        y={84}
        width={9}
        height={20}
        rx={2}
        fill="#17212B"
        transform="rotate(12 70 84)"
      />

      {/* ID Card */}
      <Rect
        x={38}
        y={87}
        width={10}
        height={16}
        rx={2}
        fill="#FFE8CB"
      />

      <Circle
        cx={43}
        cy={92}
        r={2}
        fill="#F07B31"
      />

      <Path
        d="M40 97 H46"
        stroke="#F07B31"
        strokeWidth={1}
      />
    </Svg>
  );
});

// ======================================================
// RECOVERY ILLUSTRATION
// ======================================================

const RecoveryIllustration = memo(() => {
  return (
    <Svg width={110} height={112} viewBox="0 0 110 112">
      {/* Body */}
      <Path
        d="M7 110 L14 84 Q21 72 42 73 L63 77 Q79 83 85 110 Z"
        fill="#E87827"
      />

      <Path
        d="M19 110 L29 84 L43 89 L46 110 Z"
        fill="#D95A1E"
      />

      <Path
        d="M50 88 L66 81 L79 110 L61 110 Z"
        fill="#B94D1D"
      />

      {/* Neck */}
      <Rect
        x={41}
        y={59}
        width={16}
        height={19}
        rx={5}
        fill="#EFA070"
      />

      {/* Face */}
      <Ellipse
        cx={49}
        cy={43}
        rx={22}
        ry={25}
        fill="#F4A879"
      />

      {/* Ears */}
      <Ellipse
        cx={28}
        cy={44}
        rx={4}
        ry={6}
        fill="#F4A879"
      />

      <Ellipse
        cx={70}
        cy={44}
        rx={4}
        ry={6}
        fill="#F4A879"
      />

      {/* Hair */}
      <Path
        d="M27 40 Q22 20 41 15 Q61 11 72 29 L70 38 Q62 25 52 25 Q39 23 32 35 Z"
        fill="#303137"
      />

      <Path
        d="M29 27 Q33 13 47 13 Q62 11 71 24 L68 31 Q60 23 51 23 Q39 22 31 32 Z"
        fill="#39363A"
      />

      {/* Eyes */}
      <Circle cx={41} cy={43} r={2} fill="#493026" />
      <Circle cx={57} cy={43} r={2} fill="#493026" />

      {/* Nose */}
      <Path
        d="M48 46 L45 52 L51 53"
        stroke="#D17B4C"
        strokeWidth={1.5}
        fill="none"
        strokeLinecap="round"
      />

      {/* Smile */}
      <Path
        d="M43 58 Q50 63 57 57"
        stroke="#9A4934"
        strokeWidth={1.8}
        fill="none"
        strokeLinecap="round"
      />

      {/* Left arm */}
      <Path
        d="M25 84 Q13 88 12 99 L21 103 Q31 95 39 89"
        fill="#F4A879"
      />

      {/* Right arm */}
      <Path
        d="M66 84 Q80 78 92 86 L89 95 Q78 93 65 92"
        fill="#F4A879"
      />

      {/* Payment Card */}
      <Rect
        x={62}
        y={77}
        width={36}
        height={24}
        rx={5}
        fill="#FFF0DF"
        stroke="#FFD3A9"
        strokeWidth={1}
      />

      <Circle
        cx={73}
        cy={89}
        r={7}
        fill="#FF7A24"
      />

      <Path
        d="M71 86 H75 M71 89 H75 M71 92 H75"
        stroke="#FFFFFF"
        strokeWidth={1.2}
        strokeLinecap="round"
      />

      <Path
        d="M83 85 H94 M83 89 H94 M83 93 H91"
        stroke="#FF9D65"
        strokeWidth={1.7}
        strokeLinecap="round"
      />

      {/* Tick */}
      <Circle
        cx={94}
        cy={101}
        r={6}
        fill="#46A56B"
      />

      <Path
        d="M91 101 L93 103 L97 98"
        stroke="#FFFFFF"
        strokeWidth={1.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
});

 // ======================================================
// ROLE CARD
// ======================================================

const RoleCard = memo(({ role, title, onPress }) => {
  const isVisitor = role === "visitor";

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={onPress}
      style={{
        height: 116,
        width: "100%",
        borderRadius: 23,
        borderWidth: 1,
        borderColor: isVisitor ? "#FFD8C4" : "#EBEBEB",
        backgroundColor: isVisitor ? "#FFF9F6" : "#F4F4F4",
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden",
        paddingHorizontal: 8,
        marginBottom: 20,
      }}
    >
      {/* Onboarding Image */}
      <View
        style={{
          width: 150,
          height: 'auto',
          alignItems: "center",
          justifyContent: "flex-end",
          overflow: "hidden",
        }}
      >
        <Image
          source={
            isVisitor
              ? VisitorOnboardingImage
              : RecoveryOnboardingImage
          }
          resizeMode="contain"
          style={{
            width: 150,
            height: '100%',
          
          }}
        />
      </View>

      {/* Card Title */}
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          paddingLeft: 5,
        }}
      >
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={{
            fontSize: 15,
            fontFamily: theme.fonts.headingSemiBold,
            color: "#484848",
          }}
        >
          {title}
        </Text>
      </View>

      {/* Double Arrow */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: 3,
        }}
      >
        <ChevronRight
          size={19}
          color="#777777"
          strokeWidth={1.8}
        />

        <ChevronRight
          size={19}
          color={isVisitor ? "#777777" : "#202A43"}
          strokeWidth={1.8}
          style={{
            marginLeft: -9,
          }}
        />
      </View>
    </TouchableOpacity>
  );
});

// ======================================================
// MAIN SCREEN
// ======================================================

const VisitorAndRecoveryOnboardingLogin = ({ navigation }) => {
  const { width, height } = useWindowDimensions();

  const isSmallScreen = height < 750;
  const isTablet = width >= 768;

  const topHeight = height * (isSmallScreen ? 0.47 : 0.49);

  const horizontalPadding = isTablet ? 40 : 24;

  // ====================================================
  // NAVIGATION
  // ====================================================

  const handleVisitorPress = () => {
    navigation.navigate("visitor-login-pannel");
   


  };

  const handleRecoveryPress = () => {
    navigation.navigate("recovery-login-screen");
  };

  // ====================================================
  // UI
  // ====================================================

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: "#FFFDFD",
      }}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      <View
        style={{
          flex: 1,
          backgroundColor: "#FFFDFD",
        }}
      >
        {/* =========================================
          ORANGE GRADIENT BACKGROUND
          Gradient colors unchanged
      ========================================= */}

        <LinearGradient
          colors={[
            "rgba(255, 98, 31, 0.8)",
            "#FF9B63",
          ]}
          locations={[0, 1]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            width: "100%",
            height: topHeight,
            overflow: "hidden",
          }}
        >
          {/* Topographic pattern */}
          <ImageBackground
            source={require("../../screens/Auth/Visitor/assets/visitor-pattern.webp")}
            resizeMode="cover"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: "100%",
              height: "100%",
            }}
            imageStyle={{
              width: "100%",
              height: "100%",
              opacity: 0.20,
            }}
          />

          {/* White wave */}
          <Svg
            width={width}
            height={125}
            viewBox={`0 0 ${width} 125`}
            style={{
              position: "absolute",
              bottom: -1,
              left: 0,
            }}
          >
            <Path
              d={`
              M 0 63
              C ${width * 0.08} 53,
                ${width * 0.16} 43,
                ${width * 0.25} 43

              C ${width * 0.35} 43,
                ${width * 0.42} 62,
                ${width * 0.50} 78

              C ${width * 0.58} 95,
                ${width * 0.67} 106,
                ${width * 0.77} 105

              C ${width * 0.86} 105,
                ${width * 0.94} 98,
                ${width} 83

              L ${width} 125
              L 0 125
              Z
            `}
              fill="#FFFDFD"
            />
          </Svg>
        </LinearGradient>

        {/* =========================================
          WHITE CONTENT AREA
          FIX: Correct top positioning
      ========================================= */}

        <View
          style={{
            flex: 1,
            marginTop: topHeight - 42,


            borderTopLeftRadius: 65,
            paddingHorizontal: horizontalPadding,
            paddingTop: 10,
            paddingBottom: 12,
         
          }}
        >
          {/* Heading */}
          <View
            style={{
              marginBottom: isSmallScreen ? 32 : 40,
            }}
          >
            <Text
              style={{
                fontSize: isTablet ? 30 : 24,
            
                fontFamily: theme.fonts.headingSemiBold,
                color: "#454545",
              }}
            >
              Continue as
            </Text>

            <Text
              style={{
                fontSize: 14,
                 
         
                fontFamily: theme.fonts.semiBold,
                color: "#777777",
              }}
            >
              Select your role to proceed
            </Text>
          </View>
 
          {/* Visitor Card */}
          <RoleCard
            role="visitor"
            title="Visitor to Continue"
            onPress={handleVisitorPress}
          />

          {/* Recovery Card */}
          <RoleCard
            role="recovery"
            title="Recovery to Continue"
            onPress={handleRecoveryPress}
          />

          {/* Bottom Footer */}
          <View
            style={{
              marginTop: "auto",
              alignItems: "center",
              paddingVertical: 12,
            
            }}
          >
            <Text
              style={{
                fontSize: 11,
                fontFamily: theme.fonts.medium,
                color: "#C8C8C8",
                letterSpacing: 1.2,
              }}
            >
              FINSAARTHI
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default memo(VisitorAndRecoveryOnboardingLogin);
