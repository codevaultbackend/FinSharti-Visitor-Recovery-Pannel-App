import React from "react";

import {
  StatusBar,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "../../../theme";

import VisitorTechnicalSupportHeader from "./components/VisitorTechnicalSupportHeader";

import VisitorContactInformationCard from "./components/VisitorContactInformationCard";

const VisitorTechnicalSupportScreen = () => {
  return (
    <SafeAreaView
      // edges={["left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: "#F6F8F7",
      }}
    >
      <StatusBar
        backgroundColor="#F6F8F7"
        barStyle="dark-content"
      />

      <VisitorTechnicalSupportHeader />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xxl,
          paddingTop: theme.spacing.md,
          paddingBottom: theme.spacing.screen,
        }}
      >
        <VisitorContactInformationCard />
      </ScrollView>
    </SafeAreaView>
  );
};

export default VisitorTechnicalSupportScreen;