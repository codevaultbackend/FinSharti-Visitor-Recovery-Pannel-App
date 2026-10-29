import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  Animated,
  Easing,
  TouchableOpacity,
} from "react-native";
import {
  Check,
  RefreshCw,
} from "lucide-react-native";
import { theme } from "../../../theme";
import LoanEligibilityImage from '../assets/check-loan-eligibility-screen-1.png'

// const LoanEligibilityImage = require("../assets/check-loan-eligibilty-icon.png");

const CheckingEligibility = ({ onRetry, isError }) => {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0.2)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const floating = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -9,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.045,
          duration: 950,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 950,
          useNativeDriver: true,
        }),
      ])
    );

    const rotation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 7000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    const progress = Animated.loop(
      Animated.sequence([
        Animated.timing(progressAnim, {
          toValue: 0.82,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
        Animated.timing(progressAnim, {
          toValue: 0.42,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
      ])
    );

    floating.start();
    pulse.start();
    rotation.start();
    progress.start();

    return () => {
      floating.stop();
      pulse.stop();
      rotation.stop();
      progress.stop();
    };
  }, [floatAnim, pulseAnim, progressAnim, rotateAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const ringRotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FAECD5",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
        paddingBottom: 30,
      }}
    >
      <Animated.View
        style={{
          width: 250,
          height: 250,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 38,
          transform: [{ translateY: floatAnim }],
        }}
      >
        <Animated.View
          style={{
            position: "absolute",
            width: 226,
            height: 226,
            borderRadius: 113,
            backgroundColor: "#FFFAF4",
            transform: [{ scale: pulseAnim }],
          }}
        />

        <Animated.View
          style={{
            position: "absolute",
            width: 244,
            height: 244,
            borderRadius: 122,
            borderWidth: 1,
            borderColor: "#F2D1A9",
            borderStyle: "dashed",
            transform: [{ rotate: ringRotation }],
          }}
        />

        <Image
          source={LoanEligibilityImage}
          resizeMode="contain"
          style={{
            width: 220,
            height: 220,
          }}
        />

        <Animated.View
          style={{
            position: "absolute",
            right: 24,
            top: 27,
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: "#10B981",
            borderWidth: 3,
            borderColor: "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
            transform: [{ scale: pulseAnim }],
            ...theme.shadows.md,
          }}
        >
          <Check size={22} color="#FFFFFF" strokeWidth={3} />
        </Animated.View>
      </Animated.View>

      <Text
        style={{
          fontSize: 23,
          lineHeight: 32,
          fontFamily: theme.fonts.bold,
          color: "#111827",
          textAlign: "center",
        }}
      >
        Checking Your Eligibility...
      </Text>

      <Text
        style={{
          marginTop: 4,
          fontSize: 16,
          lineHeight: 23,
          fontFamily: theme.fonts.medium,
          color: "#64748B",
          textAlign: "center",
        }}
      >
        Please wait while we verify{"\n"}your details
      </Text>

      <View
        style={{
          width: "92%",
          height: 10,
          marginTop: 26,
          borderRadius: 10,
          backgroundColor: "#FFFAF4",
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={{
            height: "100%",
            width: progressWidth,
            borderRadius: 10,
            backgroundColor: "#12B981",
          }}
        />
      </View>

      {isError ? (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onRetry}
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 18,
            padding: 12,
          }}
        >
          <RefreshCw size={18} color="#C85A14" />
          <Text
            style={{
              marginLeft: 8,
              color: "#C85A14",
              fontSize: 14,
              fontFamily: theme.fonts.semiBold,
            }}
          >
            Tap to retry
          </Text>
        </TouchableOpacity>
      ) : (
        <Text
          style={{
            marginTop: 12,
            fontSize: 16,
            fontFamily: theme.fonts.medium,
            color: "#64748B",
          }}
        >
          This may take a few seconds
        </Text>
      )}
    </View>
  );
};

export default CheckingEligibility;