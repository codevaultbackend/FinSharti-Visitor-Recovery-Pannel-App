import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  View,
  ScrollView,
  StatusBar,
  Alert,
  RefreshControl,
  ActivityIndicator,
  Text,
  TouchableOpacity,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  useNavigation,
} from "@react-navigation/native";

import {
  useSelector,
} from "react-redux";

import {
  syncVisitorProfile,
} from "../../../utils/syncVisitorProfile";

import {
  theme,
} from "../../../theme";

import VisitorProfileHeader from "./components/VisitorProfileHeader";
import VisitorBasicInformationCard from "./components/VisitorBasicInformationCard";
import VisitorContactDetailsCard from "./components/VisitorContactDetailsCard";
import VisitorCurrentAddressCard from "./components/VisitorCurrentAddressCard";
import VisitorSaveChangesButton from "./components/VisitorSaveChangesButton";

// NEW: Common sync progress component
import VisitorProfileSyncProgress from "../VisitorCommonComponent/VisitorProfileSyncProgress/VisitorProfileSyncProgress";
import { Ionicons } from '../../../components/common/HugeiconsCompat.jsx';
const VisitorPersonalInfoScreen = () => {

  const navigation = useNavigation();

  // =====================================================
  // USER FROM REDUX
  // =====================================================

  const user = useSelector(
    (state) => state.auth?.user
  );

  // =====================================================
  // STATES
  // =====================================================

  const [refreshing, setRefreshing] = useState(false);

  const [profileLoading, setProfileLoading] = useState(
    !user
  );

  // =====================================================
  // INITIAL PROFILE SYNC
  // =====================================================

  useEffect(() => {

    const fetchProfile = async () => {

      try {

        if (!user) {
          setProfileLoading(true);
        }

        await syncVisitorProfile();

      } catch (error) {

        console.log(
          "Profile Initial Sync Error:",
          error
        );

      } finally {

        setProfileLoading(false);

      }

    };

    fetchProfile();

  }, []);

  // =====================================================
  // REFRESH PROFILE
  // =====================================================

  const handleRefresh = useCallback(
    async () => {

      try {

        setRefreshing(true);

        console.log(
          "🔄 Syncing Visitor Profile..."
        );

        await syncVisitorProfile();

      } catch (error) {

        console.log(
          "❌ Visitor Profile Refresh Error:",
          error
        );

      } finally {

        setRefreshing(false);

      }

    },
    []
  );

  // =====================================================
  // SAVE CHANGES
  // =====================================================

  const handleSave = useCallback(() => {

    Alert.alert(
      "Profile",
      "Profile update API is not available yet."
    );

  }, []);

  // =====================================================
  // CAMERA PRESS
  // =====================================================

  const handleCameraPress = useCallback(() => {

    console.log(
      "Profile image camera pressed"
    );

  }, []);

  // =====================================================
  // PROFILE DATA
  // =====================================================

  const profile = user || {};

  const basicInformation =
    profile?.basicInformation || {};

  const contactDetails =
    profile?.contactDetails || {};

  const residentialAddress =
    profile?.residentialAddress || {};

  // =====================================================
  // MAIN SCREEN
  // =====================================================

  return (

    <SafeAreaView

      style={{
        flex: 1,
        backgroundColor: "#F5F7F7",
      }}
    >

      <StatusBar
        backgroundColor="#F5F7F7"
        barStyle="dark-content"
      />

      {/* ================================================= */}
      {/* LOADING */}
      {/* ================================================= */}

      {profileLoading && !user ? (

        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >

          <ActivityIndicator
            size="large"
            color={theme.colors.primary500}
          />

          <Text
            style={{
              marginTop: 12,
              fontSize: 14,
              color: "#64748B",
            }}
          >
            Loading profile...
          </Text>

        </View>

      ) : (

        <>

          {/* ================================================= */}
          {/* PROFILE CONTENT */}
          {/* ================================================= */}


          <>

    {/* HEADER */}

      <View
        style={{
          width: "100%",
          flexDirection: "row",
          alignItems: "flex-start",
          marginBottom: 10,
          paddingTop:2,
          paddingHorizontal: 16,

        
        }}
      >
        {/* BACK BUTTON */}

        <TouchableOpacity
          onPress={()=>{() => navigation.goBack()}}
          style={{
            width: 45,
            height: 45,
            borderRadius: 30,
            backgroundColor: "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons
            name="arrow-back"
            size={25}
            color="#111827"
          />
        </TouchableOpacity>

        {/* CENTER TITLE */}

        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
            
          }}
        >
          <Text
            style={{
              fontSize: 21,
              fontFamily: theme.fonts.semiBold,
              color: "#111827",
              textAlign: "center",
            }}
          >
            Personal Information
          </Text>

          <Text
            style={{
              fontSize: 14,
              fontFamily: theme.fonts.regular,
              color: "#667085",
              marginTop: 3,
              textAlign: "center",
            }}
          >
            Your Profile Details
          </Text>
        </View>
      </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={handleRefresh}
                  colors={[
                    theme.colors.primary500,
                  ]}
                  tintColor={
                    theme.colors.primary500
                  }
                />
              }
              contentContainerStyle={{
                paddingBottom: 20,
              }}
            >
              <View style={{ paddingTop:10, paddingHorizontal: theme.spacing.lg }}>

                {/* PROFILE SYNC PROGRESS */}

                <VisitorProfileSyncProgress
                  visible={refreshing}
                  title="Syncing Profile"
                  description="Updating your latest profile information..."
                />
              </View>




              {/* PROFILE HEADER */}

              <VisitorProfileHeader
                profile={profile}
                onBack={() => navigation.goBack()}
                onCameraPress={handleCameraPress}
              />

              {/* PROFILE CARDS */}

              <View
                style={{
                  paddingHorizontal: 16,
                  marginTop: 16,
                }}
              >

                <VisitorBasicInformationCard
                  profile={basicInformation}
                />

                <VisitorContactDetailsCard
                  profile={contactDetails}
                />

                <VisitorCurrentAddressCard
                  profile={residentialAddress}
                />

              </View>

            </ScrollView>
          </>
          {/* SAVE BUTTON */}

        </>

      )}

    </SafeAreaView>

  );

};

export default VisitorPersonalInfoScreen;