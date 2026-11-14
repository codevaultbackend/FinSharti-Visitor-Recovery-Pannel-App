
import React from "react";

import {
  View,
  Text,
  ImageBackground,
} from "react-native";

import {
  FileText,
  CircleCheck,
} from "lucide-react-native";

import LinearGradient from "react-native-linear-gradient";

import { theme } from "../../../../theme";

const CommonInfoCard = ({
  variant = "standard",

  step = 1,
  totalSteps = 5,
  progress,

  title = "Get Ready for Verification",

  description =
    "Keep your details and documents ready for quick verification.",

  imageUri,
}) => {
  const currentProgress =
    progress ?? Math.round((step / totalSteps) * 100);

  const safeProgress = Math.max(
    0,
    Math.min(100, currentProgress)
  );

  // =========================================
  // COMMON PROGRESS SECTION
  // =========================================

  const renderProgress = () => (
    <View>
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 14,
          fontFamily: theme.fonts.bold,
        }}
      >
        Verification Progress
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 7,
          marginBottom: 6,
        }}
      >
        <Text
          style={{
            color: "rgba(255,255,255,0.72)",
            fontSize: 12,
            fontFamily: theme.fonts.regular,
          }}
        >
          Step {step} of {totalSteps}
        </Text>

        <Text
          style={{
            color: "rgba(255,255,255,0.78)",
            fontSize: 12,
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {safeProgress}%
        </Text>
      </View>

      <View
        style={{
          height: 12,
          borderRadius: 10,
          backgroundColor: "#FFFFFF",
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${safeProgress}%`,
            height: "100%",
            backgroundColor: "#F47736",
            borderRadius: 10,
          }}
        />
      </View>
    </View>
  );

  // =========================================
  // TYPE 1 - STANDARD INFO CARD
  // =========================================

  if (variant === "standard") {
    return (
      <LinearGradient
        colors={["#1D333C", "#14262D"]}
        locations={[0, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{
          borderRadius: 18,
          padding: 16,
          ...theme.shadows.card,
        }}
      >
        {/* HEADER */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "flex-start",
          }}
        >
          {/* ICON */}

          <View
            style={{
              width: 46,
              height: 46,
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.10)",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.10)",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 16,
            }}
          >
            <View style={{ position: "relative" }}>
              <FileText
                size={27}
                color="#FF762F"
                strokeWidth={1.8}
              />

              <View
                style={{
                  position: "absolute",
                  right: -4,
                  top: -3,
                  backgroundColor: "#1D333C",
                  borderRadius: 10,
                }}
              >
                <CircleCheck
                  size={15}
                  color="#FF762F"
                  strokeWidth={2}
                />
              </View>
            </View>
          </View>

          {/* TITLE */}

          <View style={{ flex: 1 }}>
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 16,
                lineHeight: 21,
                fontFamily: theme.fonts.bold,
              }}
            >
              {title}
            </Text>

            <Text
              style={{
                marginTop: 5,
                color: "rgba(255,255,255,0.70)",
                fontSize: 12,
                lineHeight: 17,
                fontFamily: theme.fonts.medium,
              }}
            >
              {description}
            </Text>
          </View>
        </View>

        {/* DIVIDER */}

        <View
          style={{
            height: 1,
            backgroundColor: "rgba(255,255,255,0.12)",
            marginVertical: 16,
          }}
        />

        {renderProgress()}

      </LinearGradient>
    );
  }

  // =========================================
  // TYPE 2 - IMAGE HERO PROGRESS CARD
  // =========================================

  if (variant === "hero") {
    return (
      <View
        style={{
          borderRadius: 18,
          overflow: "hidden",
          backgroundColor: "#14262D",
          ...theme.shadows.card,
        }}
      >
        {/* HERO IMAGE */}

        <ImageBackground
          source={
            imageUri
              ? { uri: imageUri }
              : undefined
          }
          resizeMode="cover"
          style={{
            height: 135,
            justifyContent: "flex-end",
          }}
        />

        {/* DARK PROGRESS SECTION */}

        <View
          style={{
            backgroundColor: "#14262D",
            padding: 16,
          }}
        >
          {renderProgress()}
        </View>
      </View>
    );
  }

  // =========================================
  // TYPE 3 - COMPACT PROGRESS CARD
  // =========================================

  if (variant === "compact") {
    return (
      <LinearGradient
        colors={["#1D333C", "#14262D"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          borderRadius: 16,
          padding: 16,
          ...theme.shadows.card,
        }}
      >
        {renderProgress()}
      </LinearGradient>
    );
  }

  return null;
};

export default CommonInfoCard;
