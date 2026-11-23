// src/navigation/AuthStack.js

import React from "react";

import {
  createNativeStackNavigator,
} from "@react-navigation/native-stack";

// Screens
import OnboardingScreen from "../screens/Onboarding/OnboardingScreen";
import CreateAccountEnterMobileNumber from "../screens/Auth/Regester/CreateAccountEnterMobileNumber.jsx";

import EnterOtpScreen from "../screens/Auth/Regester/CreateAccountEnterOtpScreen.jsx";
import CreatePinScreen from "../screens/Auth/Regester/CreatePinScreen.jsx";
import LoginWithPin from "../screens/Auth/Login/LoginWithPin.jsx";
import VisitorLoginScreen from "../screens/Auth/Visitor/VisitorLoginScreen.jsx";
import RecoveryLoginScreen from "../screens/Recovery/RecoveryLogin/RecoveryLoginScreen.jsx";

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"


      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
      />

      <Stack.Screen
        name="enter-phone-register-user"
        component={CreateAccountEnterMobileNumber}
      />

      <Stack.Screen
        name="enter-otp-register-user"
        component={EnterOtpScreen}
      />

      <Stack.Screen
        name="create-pin-register-user"
        component={CreatePinScreen}
      />

      <Stack.Screen
        name="enter-mpin-login-user"
        component={LoginWithPin}
      />
      <Stack.Screen
        name="visitor-login-pannel"
        component={VisitorLoginScreen}
      />


      <Stack.Screen
        name="recovery-login-screen"
        component={RecoveryLoginScreen}
        options={{
          headerShown: false,
        }}
      />


    </Stack.Navigator>
  );
};

export default AuthStack;