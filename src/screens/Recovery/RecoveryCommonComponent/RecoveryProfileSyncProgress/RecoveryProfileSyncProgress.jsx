
import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  View,
  Text,
  Animated,
} from "react-native";

import { theme } from "../../../../theme/index";

const RecoveryProfileSyncProgress = ({
  visible = false,
  title = "Syncing Profile",
  description = "Updating your latest profile information...",
}) => {
  const [progressWidth, setProgressWidth] = useState(0);

  const translateX = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    if (!visible || progressWidth <= 0) {
      return;
    }

    const barWidth = progressWidth * 0.4;

    translateX.setValue(-barWidth);

    const animation = Animated.loop(
      Animated.timing(translateX, {
        toValue: progressWidth,
        duration: 1100,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => {
      animation.stop();
      translateX.stopAnimation();
    };
  }, [visible, progressWidth, translateX]);

  if (!visible) {
    return null;
  }

  return (
    <View
      style={{
        backgroundColor: theme.colors.white,
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: "#FCE5D5",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 11,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: theme.colors.primary500,
              marginRight: 9,
            }}
          />

          <Text
            style={{
              fontSize: 13,
              fontFamily: theme.fonts.semiBold,
              color: "#172033",
            }}
          >
            {title}
          </Text>
        </View>

        <Text
          style={{
            fontSize: 11,
            fontFamily: theme.fonts.medium,
            color: theme.colors.primary500,
          }}
        >
          Please wait
        </Text>
      </View>

      <View
        onLayout={(event) =>
          setProgressWidth(event.nativeEvent.layout.width)
        }
        style={{
          height: 5,
          width: "100%",
          backgroundColor: "#FCEBDD",
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        {progressWidth > 0 && (
          <Animated.View
            style={{
              width: progressWidth * 0.4,
              height: 5,
              borderRadius: 10,
              backgroundColor: theme.colors.primary500,
              transform: [{ translateX }],
            }}
          />
        )}
      </View>

      <Text
        style={{
          fontSize: 11,
          fontFamily: theme.fonts.regular,
          color: "#8993A4",
          marginTop: 9,
        }}
      >
        {description}
      </Text>
    </View>
  );
};

export default RecoveryProfileSyncProgress;


 