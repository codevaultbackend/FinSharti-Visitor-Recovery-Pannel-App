import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  View,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  RefreshControl,
  Animated,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";

import { theme } from "../../../theme/index.js";

import RecoveryProfileBanner from "./components/RecoveryProfileBanner.jsx";

import VisitorSettingsSection from "./components/RecoverySettingsSection.jsx";

import VisitorLogoutButton from "./components/RecoveryLogoutButton.jsx";

import RecoveryProfileSyncProgress from "../RecoveryCommonComponent/RecoveryProfileSyncProgress/RecoveryProfileSyncProgress.jsx";

import {
  syncVisitorProfile,
} from "../../../utils/syncVisitorProfile.js";

import {
  useBottomTabHeight,
} from "../../../navigation/BottomTabHeightContext.jsx";

import RecoveryCommonBackHeader from "../common/Header/RecoveryCommonBackHeader.jsx";

// ===============================================
// RECOVERY PROFILE SCREEN
// ===============================================

const RecoveryProfileScreen = () => {
  const navigation = useNavigation();

  const { height: bottomTabHeight } = useBottomTabHeight();

  // ===============================================
  // RECOVERY USER
  // ===============================================

  const user = useSelector(
    (state) => state.auth?.user
  );

  // ===============================================
  // PROFILE LOADING
  // ===============================================

  const profileLoading = !user;

  // ===============================================
  // REFRESH STATE
  // ===============================================

  const [refreshing, setRefreshing] = useState(false);

  // ===============================================
  // ANIMATED PROGRESS
  // ===============================================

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
  }, [
    refreshing,
    progressWidth,
    translateX,
  ]);

  // ===============================================
  // PULL TO REFRESH
  // ===============================================

  const onRefresh = async () => {
    try {
      setRefreshing(true);

      // SYNC RECOVERY PROFILE
      await syncVisitorProfile();

    } catch (error) {
      console.log(
        "Recovery Profile Refresh Error:",
        error
      );
    } finally {
      setRefreshing(false);
    }
  };

  // ===============================================
  // BACK
  // ===============================================

  const handleBack = () => {
    navigation.goBack();
  };

  // ===============================================
  // SCREEN
  // ===============================================

  return (
    <SafeAreaView
      edges={['bottom', 'left', 'right']}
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

          <View style={{ paddingBottom: theme.spacing.lg }}>
            {/* HEADER + CONTENT */}

            <RecoveryCommonBackHeader
              showNotification={false}
              title="Settings"
              onBackPress={() => {
                navigation.goBack();
              }}
            />
          </View>

          <View
            style={{
              flex: 1,
              paddingHorizontal: theme.spacing.xxl,
            }}
          >
            {/* HEADER - NO NOTIFICATION ICON */}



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
              {/* SYNC PROGRESS */}

              <RecoveryProfileSyncProgress
                visible={refreshing}
              />

              {/* PROFILE BANNER */}

              <RecoveryProfileBanner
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

export default RecoveryProfileScreen;