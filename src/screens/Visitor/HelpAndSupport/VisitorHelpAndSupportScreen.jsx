
import React from "react";

import {
  View,
  ScrollView,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "../../../theme";

import VisitorHelpSupportHeader from "./components/VisitorHelpSupportHeader";

import VisitorHelpSupportActionCards from "./components/VisitorHelpSupportActionCards";

import VisitorFAQSection from "./components/VisitorFAQSection";

const VisitorHelpAndSupportScreen = () => {
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{
        flex: 1,
        backgroundColor: "#F6F8F7",
      }}
    >
      <StatusBar
        backgroundColor="#F6F8F7"
        barStyle="dark-content"
      />

      <View style={{ flex: 1 }}>

        {/* HEADER */}
        <VisitorHelpSupportHeader />

        {/* CONTENT */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.xxl,
            paddingBottom: theme.spacing.screen + 20,
          }}
        >
          <VisitorHelpSupportActionCards />

          <VisitorFAQSection />
        </ScrollView>

      </View>
    </SafeAreaView>
  );
};

export default VisitorHelpAndSupportScreen;
