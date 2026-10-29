// src/components/HelpCenter/HelpQuestionItem.jsx

import React from "react";

import {
  View,
  Text,
  Pressable,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";

import {
  Plus,
  Minus,
} from "lucide-react-native";
import { theme } from "../../../theme";

// Enable smooth layout animations on Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const HelpQuestionItem = ({
  item,
  expanded,
  onPress,
}) => {
  const handlePress = () => {
    // Smooth expand and collapse animation
    LayoutAnimation.configureNext({
      duration: 280,

      create: {
        type: LayoutAnimation.Types.easeInEaseOut,
        property: LayoutAnimation.Properties.opacity,
        duration: 180,
      },

      update: {
        type: LayoutAnimation.Types.easeInEaseOut,
        duration: 280,
      },

      delete: {
        type: LayoutAnimation.Types.easeInEaseOut,
        property: LayoutAnimation.Properties.opacity,
        duration: 180,
      },
    });

    onPress();
  };

  return (
    <View
      style={{
        backgroundColor: "transparent",
        borderWidth: 1.5,
        borderColor: "#FFFFFF",
        borderRadius: 14,
        marginBottom: 10,
        overflow: "hidden",
      }}
    >
      {/* Question Header */}

      <Pressable
     
        onPress={handlePress}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        accessibilityLabel={item.question}
        style={{
          
      
          paddingHorizontal: 17,
          paddingVertical: 16,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            flex: 1,
            fontSize: 16,
            lineHeight: 21,
            color: "#111111",
            fontFamily: theme.fonts.bold,
            paddingRight: 12,
          }}
        >
          {item.question}
        </Text>

        {/* Plus / Minus Icon */}

        <View
          style={{
            width: 24,
            height: 24,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {expanded ? (
            <Minus
              size={21}
              color="#111111"
              strokeWidth={2.3}
            />
          ) : (
            <Plus
              size={21}
              color="#111111"
              strokeWidth={2.3}
            />
          )}
        </View>
      </Pressable>

      {/* Animated Answer Section */}

      {expanded && (
        <View
          style={{
            paddingHorizontal: 17,
            paddingBottom: 16,
          }}
        >
          <Text
            style={{

              fontSize: 16,
              lineHeight: 23,
              color: "#777777",
              fontFamily: theme.fonts.medium,
            }}
          >
            {item.answer} 
          </Text>
        </View>
      )}
    </View>
  );
};

export default React.memo(HelpQuestionItem);