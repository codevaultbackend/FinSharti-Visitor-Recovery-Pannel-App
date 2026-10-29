import React, { useEffect, useRef, useState } from "react";

import {
  View,
  Text,
} from "react-native";



import SettingItem from "./SettingItem";
import { useNavigation } from "@react-navigation/native";
import { useGetSettingsQuery, useGetupdateSettingsMutation } from "../../../redux/features/customer/customerApi";
import useHandleMutation from "../../../hooks/useHandleMutation";
import InlineRetry from "../../../components/common/RetryScreen/InlineRetry";
import ChangePinBottomSheet from "./ChangePinBottomSheet";
import {
  ContactRound,
  Landmark,
  BadgeCheck,
  Fingerprint,
  Mail,
  KeyRound,
  CircleHelp,
  FileText,
  ShieldCheck,
  Bell,
  Headset,
} from "lucide-react-native";
import { theme } from "../../../theme";

const SettingsSection = () => {
  const navigation = useNavigation();
  const [changePinVisible, setChangePinVisible] = useState(false);
  const [

    loadingKey,

    setLoadingKey,

  ] = useState("");


  const debounceRef = useRef({});

  // Setting Api Call STart
  const {

    //  isFetching,
    data,
    error: settingsError,
    isLoading: settingsLoading,
    isFetching: settingsisFetching,
    refetch,

  } = useGetSettingsQuery();

  const settings =
    data?.settings;
  // console.log(settings, "setting")

  const [

    updateSettings,

    {

      isLoading,

      isSuccess,

      isError,

      error,

    },

  ] = useGetupdateSettingsMutation();

  const {

    handleMutation,

  } = useHandleMutation();


  const [

    biometric,

    setBiometric,

  ] = useState(false);

  const [

    emailNotification,

    setEmailNotification,

  ] = useState(false);

  const [

    pushNotification,

    setPushNotification,

  ] = useState(false);


  useEffect(() => {



    if (!settings) return;

    if (loadingKey || settingsLoading ||
      settingsisFetching) return;


    console.log(settings, "settings ---------")

    setBiometric(
      settings.biometricEnabled
    );

    setEmailNotification(
      settings.emailNotification
    );

    setPushNotification(
      settings.pushNotification
    );

  }, [

    settings,

    loadingKey,

    settingsLoading,

    settingsisFetching,

  ]);

  useEffect(() => {

    return () => {

      Object.values(
        debounceRef.current
      ).forEach(clearTimeout);

    };

  }, []);
  const handleSettingToggle = (

    key,

    value,

    setter,

  ) => {

    // Optimistic UI
    setter(value);

    // Previous debounce clear
    if (debounceRef.current[key]) {

      clearTimeout(
        debounceRef.current[key]
      );

    }

    debounceRef.current[key] =
      setTimeout(async () => {

        setLoadingKey(key);

        const response =
          await handleMutation({

            apiFunc: updateSettings,

            params: {

              [key]: value,

            },

            timeoutMs: 10000,

            showError: true,

            showSuccess: false,

          });

        // API Fail -> Rollback UI
        if (!response) {

          setter(!value);

        }

        // Unlock Switch
        setLoadingKey("");

      }, 500);

  };
  //  Setting Api Call End 
  return (

    <>

      {/* ACCOUNT */}

      <Text
        style={{
          marginBottom: 12,
          marginTop: 10,
          fontSize: 14,
          color: "#000000",
          fontFamily: theme.fonts.bold
        }}
      >
        ACCOUNT
      </Text>

      <View
        style={{
          backgroundColor: "#F6F6F7",
          borderRadius: 20,
          overflow: "hidden",
        }}
      >



        <SettingItem
          title="Personal Info"
          icon={ContactRound}
          onPress={() =>
            navigation.navigate("profile-screen-personal-info-screen")
          }
        />
        <SettingItem
          title="Link Bank Accounts"
          icon={Landmark}
          onPress={() =>
            navigation.navigate("get-user-all-link-bank")
          }
        />
        <SettingItem
          title="KYC Details"
          icon={BadgeCheck}
          onPress={() =>
            navigation.navigate("profile-screen-kyc-details")
          }
          isLast
        />

      </View>

      {/* SECURITY */}

      <Text
        style={{
          marginBottom: 8,
          marginTop: 16,
          fontSize: 14,
          color: "#000000",
          fontFamily: theme.fonts.bold
        }}
      >
        SECURITY
      </Text>


      <View
        style={{
          backgroundColor: "#F6F6F7",
          borderRadius: 20,
          overflow: "hidden",
        }}
      >
        {settingsError ?
          <InlineRetry
            title="Unable to load settings"
            description="Please try again."
            loading={settingsLoading}
            onRetry={refetch}
            containerStyle={{
              margin: theme.spacing.md,
              width: 'auto',
              paddingVertical: theme.spacing.md,
              paddingHorizontal: theme.spacing.md,

              borderRadius: theme.radius.lg,

              minHeight: 110,

              alignItems: "center",
              justifyContent: "center",
            }}
          />
          :

          <>


            <SettingItem
              title="Biometric Login"
              icon={Fingerprint}
              type="toggle"
              value={biometric}
              loading={loadingKey === "biometricEnabled"}
              disabled={loadingKey ? true : false || settingsLoading || settingsisFetching}
              onToggle={(value) =>
                handleSettingToggle(
                  "biometricEnabled",
                  value,
                  setBiometric
                )
              }
            />
            <SettingItem
              title="Email Notification"
              icon={Mail}
              type="toggle"
              value={emailNotification}
              loading={loadingKey === "emailNotification"}
              disabled={loadingKey ? true : false || settingsLoading || settingsisFetching}
              onToggle={(value) =>
                handleSettingToggle(
                  "emailNotification",
                  value,
                  setEmailNotification
                )
              }
            />




          </>}
        <SettingItem
          title="Change Pin"
          icon={KeyRound}
          type="button"
          isLast
          onPress={() => setChangePinVisible(true)}
        />

      </View>

      {/* HELP & LEGAL */}

      <Text
        style={{
          marginBottom: 8,
          marginTop: 16,
          fontSize: 14,
          color: "#000000",
          fontFamily: theme.fonts.bold
        }}
      >
        HELP & LEGAL
      </Text>

      <View
        style={{
          backgroundColor: "#F6F6F7",
          borderRadius: 20,
          overflow: "hidden",
        }}
      >

        <SettingItem
          title="FAQ"
          icon={CircleHelp}
          onPress={() => navigation.navigate("help-support-faq-question")}

        />

        <SettingItem
          title="Raise Support Ticket"
          icon={Headset}
          onPress={() =>
            navigation.navigate("raise-support-ticket")
          }
        />

        <SettingItem
          title="Terms of Services"
          icon={FileText}
        />

        <SettingItem
          title="User Policy"
          icon={ShieldCheck}
          isLast
        />

      </View>


      <ChangePinBottomSheet
        visible={changePinVisible}
        onClose={() => setChangePinVisible(false)}
        onSubmitPin={async ({ currentPin, newPin, confirmPin }) => {
          // TODO: Yahan apni Change PIN API call karna.
          // API success hone par true return karo.
          // API fail hone par false return karo.

          console.log("Change PIN requested");

          return false;
        }}
      />

    </>

  );




};

export default SettingsSection;