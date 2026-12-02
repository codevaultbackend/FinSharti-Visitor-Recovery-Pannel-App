
import React, { useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { ChevronRight } from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

import VisitorFAQItem from "./VisitorFAQItem";

import { FAQ_DATA } from "./VisitorFAQData";

const VisitorFAQSection = () => {
  const [expandedId, setExpandedId] = useState(1);
  const [showAll, setShowAll] = useState(false);

  const visibleFAQs = showAll
    ? FAQ_DATA
    : FAQ_DATA.slice(0, 4);

  return (
    <View
      style={{
        marginTop: theme.spacing.lg,
      }}
    >
      {/* SECTION HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: theme.spacing.md,
        }}
      >
        <Text
          style={{
            fontSize: theme.typography.b2,
            fontFamily: theme.fonts.bold,
            color: "#171717",
          }}
        >
          FAQ
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setShowAll(!showAll)}
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: theme.typography.b2,
              fontFamily: theme.fonts.bold,
              color: theme.colors.gray700,
            }}
          >
            {showAll ? "Show less" : "View all"}
          </Text>

          {showAll && (
            <ChevronRight
              size={15}
              color={theme.colors.gray700}
              style={{
                transform: [{ rotate: "-90deg" }],
              }}
            />
          )}
        </TouchableOpacity>
      </View>

      {/* FAQ LIST */}
      {visibleFAQs.map((item) => (
        <VisitorFAQItem
          key={item.id}
          item={item}
          expanded={expandedId === item.id}
          onPress={() =>
            setExpandedId(
              expandedId === item.id ? null : item.id
            )
          }
        />
      ))}
    </View>
  );
};

export default VisitorFAQSection;
