import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import VisitorHomeScreen from "../screens/Visitor/VisitorHomeScreen/VisitorHomeScreen.jsx";
import MyApplicationsScreen from "../screens/Visitor/MyApplications/MyApplicationsScreen.jsx";
import VisitorProfileScreen from "../screens/Visitor/Profile/VisitorProfileScreen.jsx";

import RecoveryHomeScreen from "../screens/Recovery/RecoveryHomeScreen/RecoveryHomeScreen.jsx";
import RecoveryAssignedCases from "../screens/Recovery/RecoveryAssignedCases/RecoveryAssignedCases.jsx";
import RecoveryProfileScreen from "../../src/screens/Recovery/RecoveryProfile/RecoveryProfileScreen.jsx";

import useUserRole from "../hooks/useUserRole.js";

import FinsaarthiCustomTabBar from "./FinsaarthiCustomTabBar.jsx";
import { BottomTabHeightProvider } from "./BottomTabHeightContext.jsx";

const Tab = createBottomTabNavigator();

// =====================================================
// BOTTOM TAB NAVIGATOR
// VISITOR + RECOVERY
// =====================================================

const BottomTabNavigator = () => {
  const { isVisitor, isRecovery } = useUserRole();

  // =====================================================
  // ROLE BASED SCREENS
  // =====================================================

  const HomeScreen = isRecovery
    ? RecoveryHomeScreen
    : VisitorHomeScreen;

  const HistoryScreen = isRecovery
    ? RecoveryAssignedCases
    : MyApplicationsScreen;

  const ProfileScreen = isRecovery
    ? RecoveryProfileScreen
    : VisitorProfileScreen;

  return (
    <BottomTabHeightProvider>
      <Tab.Navigator
        initialRouteName="Home"
        tabBarHideOnKeyboard
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,

          tabBarStyle: {
            backgroundColor: "transparent",
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
            shadowColor: "transparent",
          },

          tabBarBackground: () => null,
        }}
        tabBar={(props) => (
          <FinsaarthiCustomTabBar
            {...props}
            isHomeScreen={
              props.state.routes[props.state.index]?.name === "Home"
            }
            isVisitor={isVisitor}
            isRecovery={isRecovery}
          />
        )}
      >
        {/* ================= HOME ================= */}

        <Tab.Screen
          name="Home"
          component={HomeScreen}
        />

        {/* ================= HISTORY ================= */}

        <Tab.Screen
          name="History"
          component={HistoryScreen}
        />

        {/* ================= PROFILE ================= */}

        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
        />

      </Tab.Navigator>
    </BottomTabHeightProvider>
  );
};

export default BottomTabNavigator;