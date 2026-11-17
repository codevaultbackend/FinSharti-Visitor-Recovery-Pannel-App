
import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  RefreshControl,
  Animated,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  useSelector,
} from "react-redux";

import {
  theme,
} from "../../../theme/index.js";

import BackButton from "../../../components/common/BackButton/BackButton.jsx";

import VisitorProfileBanner from "./components/VisitorProfileBanner";

import VisitorSettingsSection from "./components/VisitorSettingsSection";

import VisitorLogoutButton from "./components/VisitorLogoutButton.jsx";
import VisitorProfileSyncProgress from "../VisitorCommonComponent/VisitorProfileSyncProgress/VisitorProfileSyncProgress.jsx";

// ===============================================
// VISITOR PROFILE SYNC
// ===============================================

import {
  syncVisitorProfile,
} from "../../../utils/syncVisitorProfile.js";

import {
  useBottomTabHeight,
} from "../../../navigation/BottomTabHeightContext.jsx";

const VisitorProfileScreen = () => {
  const { height: bottomTabHeight } =
    useBottomTabHeight();

  // =====================================================
  // VISITOR USER
  // =====================================================

  const user = useSelector(
    (state) => state.auth?.user
  );

  // =====================================================
  // PROFILE LOADING
  // =====================================================

  const profileLoading = !user;

  // =====================================================
  // REFRESH STATE
  // =====================================================

  const [refreshing, setRefreshing] = useState(false);

  // =====================================================
  // ANIMATED PROGRESS BAR
  // =====================================================

  const [progressWidth, setProgressWidth] = useState(0);

  const translateX = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    if (!refreshing || progressWidth <= 0) {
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
  }, [refreshing, progressWidth, translateX]);

  // =====================================================
  // PULL TO REFRESH
  // =====================================================

  const onRefresh = async () => {
    try {
      setRefreshing(true);

      // =========================================
      // SYNC VISITOR PROFILE
      // GET /User/my-profile
      // =========================================

      await syncVisitorProfile();

    } catch (error) {
      console.log(
        "Visitor Profile Refresh Error:",
        error
      );
    } finally {
      setRefreshing(false);
    }
  };

  // =====================================================
  // SCREEN
  // =====================================================

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#F6F8F7",
      }}
    >

      {/* STATUS BAR */}

      <StatusBar
        backgroundColor="#F6F8F7"
        barStyle={theme.statusBar.dark}
      />

      {/* KEYBOARD AVOIDING VIEW */}

      <KeyboardAvoidingView
        style={{
          flex: 1,
        }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : "height"
        }
      >

        {/* MAIN CONTAINER */}

        <View
          style={{
            flex: 1,
          }}
        >

          {/* HEADER + CONTENT */}

          <View
            style={{
              flex: 1,
              paddingHorizontal: theme.spacing.xxl,
            }}
          >

            {/* HEADER */}

            <BackButton
              title="Settings"
            />

            {/* SCROLLABLE CONTENT */}

            <ScrollView
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  colors={[
                    theme.colors.primary500,
                  ]}
                  tintColor={theme.colors.primary500}
                />
              }
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{
                paddingBottom:
                  bottomTabHeight +
                  theme.spacing.screen +
                  20,
              }}
            >





              {/* PROFILE BANNER */}
              <VisitorProfileSyncProgress
                visible={refreshing}
              />


              <VisitorProfileBanner
                user={user}
                loading={profileLoading}
              />

              {/* SETTINGS */}

              <VisitorSettingsSection />

              {/* LOGOUT */}

              <VisitorLogoutButton />

            </ScrollView>

          </View>

        </View>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
};

export default VisitorProfileScreen;
