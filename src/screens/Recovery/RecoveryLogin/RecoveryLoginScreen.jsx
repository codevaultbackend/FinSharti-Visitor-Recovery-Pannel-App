
import React, {
  useState,
  useCallback,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  useWindowDimensions,
  ImageBackground,
  Alert,
} from "react-native";

import LinearGradient from "react-native-linear-gradient";

import Svg, { Path } from "react-native-svg";

import {
  Eye,
  EyeOff,
  UserRound,
  ArrowRight,
} from "lucide-react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useDispatch } from "react-redux";

import { useNavigation } from "@react-navigation/native";

 

import { setUser } from "../../../redux/slices/authSlice";

 

 
 
 

 
 
 
import CommonInput from "../../../components/common/Input/CommonInput";
import CommonButton from "../../../components/common/Button/CommonButton";
import KeyboardAvoidingBottomView from "../../../components/common/KeyBoard/KeyboardAvoidingBottomView";
import useHandleMutation from "../../../hooks/useHandleMutation";
import { useRecoveryLoginMutation } from "../../../redux/features/recovery/recoveryApi";
import { theme } from "../../../theme";
import { saveAuth } from "../../../utils/saveAuth";

// =====================================================
// RECOVERY LOGIN SCREEN
// =====================================================

const RecoveryLoginScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const { width, height } = useWindowDimensions();

  const {handleMutation} =useHandleMutation()

  // =====================================================
  // API
  // =====================================================

  const [
    recoveryLogin,
    { isLoading },
  ] = useRecoveryLoginMutation();

  // =====================================================
  // FORM STATES
  // =====================================================

  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // =====================================================
  // ERROR STATES
  // =====================================================

  const [employeeIdError, setEmployeeIdError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // =====================================================
  // RESPONSIVE
  // =====================================================

  const isSmall = height < 700;
  const isTablet = width >= 768;

  const topHeight = 380;

  // =====================================================
  // VALIDATION
  // =====================================================

  const validate = () => {
    let valid = true;

    setEmployeeIdError("");
    setPasswordError("");

    if (!employeeId.trim()) {
      setEmployeeIdError("Employee ID is required");
      valid = false;
    }

    if (!password.trim()) {
      setPasswordError("Password is required");
      valid = false;
    }

    return valid;
  };

  // =====================================================
  // LOGIN
  // =====================================================


  const RecoveryhandleLogin = useCallback(async () => {
    if (!employeeId.trim()) {
      Alert.alert("Required", "Please enter Employee ID.");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Required", "Please enter Password.");
      return;
    }

    const response = await handleMutation({
      // =========================================
      // API FUNCTION
      // =========================================

      apiFunc: recoveryLogin,

      // =========================================
      // REQUEST BODY
      // =========================================

      params: {
        employeeId: employeeId.trim(),
        password,
      },

      // =========================================
      // TIMEOUT
      // =========================================

      timeoutMs: 15000,

      // =========================================
      // SUCCESS TOAST
      // =========================================

      showSuccess: true,
      customSuccessMsg: "Recovery login successful",

      // =========================================
      // SUCCESS CALLBACK
      // =========================================

      onSuccess: async (response) => {
        try {
          // Employee data
          const employee = response?.data;

          // Recovery role validation
          if (
            !employee?.role ||
            employee.role.toUpperCase() !== "RECOVERY"
          ) {
            setPasswordError(
              "This account is not a Recovery account."
            );
            return;
          }

          // Validate tokens
          if (
            !response?.accessToken ||
            !response?.refreshToken
          ) {
            Alert.alert(
              "Login Failed",
              "Authentication tokens not received."
            );
            return;
          }

          // =====================================
          // SAVE TOKENS + USER IN REDUX
          // =====================================

          const authSaved = await saveAuth(
            dispatch,
            response
          );

          if (!authSaved) {
            Alert.alert(
              "Login Failed",
              "Unable to save authentication details."
            );
            return;
          }

          // =====================================
          // UPDATE REDUX USER WITH TOKENS
          // =====================================

          dispatch(
            setUser({
              ...employee,
              accessToken: response.accessToken,
              refreshToken: response.refreshToken,
            })
          );

          // =====================================
          // DEBUG LOGS
          // =====================================

          console.log(
            "RECOVERY EMPLOYEE:",
            employee
          );

          console.log(
            "RECOVERY ACCESS TOKEN:",
            response.accessToken
          );

          console.log(
            "RECOVERY REFRESH TOKEN:",
            response.refreshToken
          );

          console.log(
            "RECOVERY LOGIN SUCCESS"
          );

        } catch (error) {
          console.log(
            "RECOVERY AUTH SAVE ERROR:",
            error
          );

          Alert.alert(
            "Login Failed",
            "Unable to complete login."
          );
        }
      },
    });

    if (!response) {
      return;
    }
  }, [
    employeeId,
    password,
    recoveryLogin,
    handleMutation,
    dispatch,
  ]);


  // =====================================================
  // BUTTON STATE
  // =====================================================

  const isLoginDisabled =
    !employeeId.trim() ||
    !password.trim() ||
    isLoading;

  // =====================================================
  // SCREEN
  // =====================================================

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: "#FFFDFD",
      }}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={theme.statusBar.dark}
      />

      <KeyboardAvoidingBottomView keyboardSpacing={8}>
        <View style={{ flex: 1 }}>

          {/* SCROLLABLE CONTENT */}

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              flexGrow: 1,
              backgroundColor: "#FFFDFD",
              paddingBottom: 24,
            }}
          >

            {/* TOP GRADIENT HEADER */}

            <LinearGradient
              colors={[
                "rgba(255, 98, 31, 0.8)",
                "#FF9B63",
              ]}
              locations={[0, 1]}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={{
                height: topHeight,
                width: "100%",
                position: "relative",
                overflow: "hidden",
              }}
            >

              {/* REMOTE BACKGROUND IMAGE */}

              <ImageBackground
                source={{
                  uri: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&q=85",
                }}
                resizeMode="cover"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  width: "100%",
                  height: "100%",
                }}
                imageStyle={{
                  opacity: 0.20,
                }}
              />

              {/* BOTTOM WAVE */}

              <Svg
                width={width}
                height={125}
                viewBox={`0 0 ${width} 125`}
                style={{
                  position: "absolute",
                  bottom: -1,
                  left: 0,
                }}
              >
                <Path
                  d={`
                    M 0 63
                    C ${width * 0.08} 53,
                      ${width * 0.16} 43,
                      ${width * 0.25} 43
                    C ${width * 0.35} 43,
                      ${width * 0.42} 62,
                      ${width * 0.50} 78
                    C ${width * 0.58} 95,
                      ${width * 0.67} 106,
                      ${width * 0.77} 105
                    C ${width * 0.86} 105,
                      ${width * 0.94} 98,
                      ${width} 83
                    L ${width} 125
                    L 0 125
                    Z
                  `}
                  fill="#FFFDFD"
                />
              </Svg>
            </LinearGradient>

            {/* FORM SECTION */}

            <View
              style={{
                flex: 1,
                backgroundColor: "#FFFDFD",
                paddingHorizontal: 24,
                paddingBottom: 20,
                marginTop: -1,
              }}
            >

              {/* TITLE */}

              <View
                style={{
                  marginTop: isSmall ? -7 : -35,
                  marginBottom: 36,
                }}
              >
                <Text
                  style={{
                    fontSize: isTablet ? 26 : 24,
                    lineHeight: 30,
                    fontFamily: theme.fonts.headingBold,
                    color: "#454545",
                    fontWeight: "700",
                  }}
                >
                  Recovery Login
                </Text>

                <View
                  style={{
                    width: 76,
                    height: 3,
                    backgroundColor: theme.colors.primary500,
                    borderRadius: 3,
                    marginTop: 7,
                  }}
                />
              </View>

              {/* EMPLOYEE ID */}

              <CommonInput
                label="Employee ID"
                placeholder="REC1001"
                value={employeeId}
                onChangeText={(text) => {
                  setEmployeeIdError("");
                  setEmployeeId(text.toUpperCase());
                }}
                error={employeeIdError}
                autoCapitalize="characters"
                autoCorrect={false}
                returnKeyType="next"
                leftIcon={
                  <UserRound
                    size={17}
                    color="#BDBDBF"
                  />
                }
                containerStyle={{
                  marginBottom: 20,
                }}
                labelStyle={{
                  marginBottom: 8,
                  color: "#5B5B5F",
                  fontSize: 16,
                  fontFamily: theme.fonts.medium,
                }}
                inputContainerStyle={{
                  minHeight: 48,
                  height: 48,
                  backgroundColor: "transparent",
                  borderRadius: 0,
                  borderWidth: 0,
                  borderBottomWidth: 1,
                  borderBottomColor: employeeIdError
                    ? theme.colors.error
                    : theme.colors.primary500,
                  paddingHorizontal: 0,
                }}
                inputStyle={{
                  minHeight: 48,
                  height: 48,
                  paddingHorizontal: 4,
                  fontSize: 15,
                  color: "#454545",
                  fontFamily: theme.fonts.medium,
                }}
              />

              {/* PASSWORD */}

              <CommonInput
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={(text) => {
                  setPasswordError("");
                  setPassword(text);
                }}
                error={passwordError}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={RecoveryhandleLogin}
                leftIcon={
                  <Text
                    style={{
                      color: "#BDBDBF",
                      fontSize: 13,
                      fontFamily: theme.fonts.medium,
                    }}
                  >
                    **
                  </Text>
                }
                rightIcon={
                  showPassword ? (
                    <EyeOff
                      size={17}
                      color="#BDBDBF"
                    />
                  ) : (
                    <Eye
                      size={17}
                      color="#BDBDBF"
                    />
                  )
                }
                onRightIconPress={() => {
                  setShowPassword((previous) => !previous);
                }}
                containerStyle={{
                  marginBottom: 0,
                }}
                labelStyle={{
                  marginBottom: 8,
                  color: "#5B5B5F",
                  fontSize: 16,
                  fontFamily: theme.fonts.medium,
                }}
                inputContainerStyle={{
                  minHeight: 48,
                  height: 48,
                  backgroundColor: "transparent",
                  borderRadius: 0,
                  borderWidth: 0,
                  borderBottomWidth: 1,
                  borderBottomColor: passwordError
                    ? theme.colors.error
                    : "#D0D0D0",
                  paddingHorizontal: 0,
                }}
                inputStyle={{
                  minHeight: 48,
                  height: 48,
                  paddingHorizontal: 4,
                  fontSize: 15,
                  color: "#454545",
                  fontFamily: theme.fonts.medium,
                }}
              />

            </View>
          </ScrollView>

          {/* FIXED BOTTOM ACTION */}

          <View
            style={{
              paddingHorizontal: 24,
              paddingTop: 8,
              backgroundColor: "#FFFDFD",
            }}
          >

            <CommonButton
              title="Login"
              loading={isLoading}
              disabled={isLoginDisabled}
              onPress={RecoveryhandleLogin}
              rightIcon={
                !isLoading ? (
                  <ArrowRight
                    size={22}
                    color={
                      isLoginDisabled
                        ? theme.button.disabled.textColor
                        : theme.button.primary.textColor
                    }
                  />
                ) : null
              }
              containerStyle={{
                width: "100%",
                height: 58,
                marginTop: 0,
                borderRadius: 17,
                backgroundColor: isLoginDisabled
                  ? theme.button.disabled.backgroundColor
                  : theme.button.primary.backgroundColor,
                borderColor: isLoginDisabled
                  ? theme.button.disabled.borderColor
                  : theme.button.primary.backgroundColor,
              }}
              textStyle={{
                fontSize: 16,
                fontFamily: theme.fonts.bold,
                color: isLoginDisabled
                  ? theme.button.disabled.textColor
                  : theme.button.primary.textColor,
              }}
            />

            {/* NEED HELP */}

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                // TODO: Recovery Help Flow
              }}
              style={{
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 10,
                marginTop: 2,
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: theme.fonts.medium,
                  color: "#999999",
                }}
              >
                Need Help ?
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </KeyboardAvoidingBottomView>
    </SafeAreaView>
  );
};

export default RecoveryLoginScreen;
