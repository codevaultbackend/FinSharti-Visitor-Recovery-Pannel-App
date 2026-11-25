// src/navigation/AuthStack.js

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// ================= VISITOR & RECOVERY AUTH SCREENS =================

import VisitorLoginScreen from "../screens/Auth/Visitor/VisitorLoginScreen.jsx";
import RecoveryLoginScreen from "../screens/Recovery/RecoveryLogin/RecoveryLoginScreen.jsx";
import VisitorAndRecoveryOnboardingLogin from "../screens/Onboarding/VisitorAndRecoveryOnboardingLogin.jsx";

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="visitor-recovery-onboarding-login"
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      {/* ========================= */}
      {/* ROLE SELECTION */}
      {/* ========================= */}

      <Stack.Screen
        name="visitor-recovery-onboarding-login"
        component={VisitorAndRecoveryOnboardingLogin}
      />

      {/* ========================= */}
      {/* VISITOR LOGIN */}
      {/* ========================= */}

      <Stack.Screen
        name="visitor-login-pannel"
        component={VisitorLoginScreen}
      />

      {/* ========================= */}
      {/* RECOVERY LOGIN */}
      {/* ========================= */}

      <Stack.Screen
        name="recovery-login-screen"
        component={RecoveryLoginScreen}
      />

    </Stack.Navigator>
  );
};

export default AuthStack;