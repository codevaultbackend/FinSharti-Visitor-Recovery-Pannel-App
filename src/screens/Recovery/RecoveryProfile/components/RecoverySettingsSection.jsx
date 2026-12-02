
import React from "react";

import {
  View,
  Text,
} from "react-native";

import {
  ContactRound,
  Bell,
  CircleHelp,
  FileText,
} from '../../../../components/common/HugeiconsCompat.jsx';

import {
  useNavigation,
} from "@react-navigation/native";

import VisitorSettingItem from "./RecoverySettingItem";

const RecoverySettingsSection = () => {
  const navigation = useNavigation();

  const headingStyle = {
    marginBottom: 10,
    marginTop: 16,
    fontSize: 14,
    color: "#171717",
    fontWeight: "500",
  };

  const sectionStyle = {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#FFD0C0",
    overflow: "hidden",
  };

  return (
    <View>

      {/* ACCOUNT */}

      <Text style={headingStyle}>
        Account
      </Text>

      <View style={sectionStyle}>
        <VisitorSettingItem
          title="Personal Info"
          icon={ContactRound}
          onPress={() =>
            navigation.navigate(
              "visitor-personal-info-screen"
            )
          }
        />

        <VisitorSettingItem
          title="Notification"
          icon={Bell}
          onPress={() =>
            navigation.navigate(
              "recovery-notification-screen"
            )
          }
          isLast
        />
      </View>

      {/* TERMS & LEGAL */}

      <Text style={headingStyle}>
        Terms & Legal
      </Text>

      <View style={sectionStyle}>
        <VisitorSettingItem
          title="Terms of Services"
          icon={FileText}
          onPress={() =>
            navigation.navigate(
              "visitor-terms-policy-screen"
            )
          }
          isLast
        />
      </View>

      {/* SUPPORT ENGINE */}

      <Text style={headingStyle}>
        Support Engine
      </Text>

      <View style={sectionStyle}>
        <VisitorSettingItem
          title="Help & support"
          icon={CircleHelp}
          onPress={() =>
            navigation.navigate(
             "visitor-help-support-screen"
            )
          }
          isLast
        />
      </View>

    </View>
  );
};

export default RecoverySettingsSection;

 
