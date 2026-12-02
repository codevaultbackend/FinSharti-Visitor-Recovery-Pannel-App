
import React from "react";

import {
  View,
} from "react-native";

import {
  BookOpenCheck,
  Headset,
} from '../../../../components/common/HugeiconsCompat.jsx';

import {
  useNavigation,
} from "@react-navigation/native";

import VisitorHelpSupportCard from "./VisitorHelpSupportCard";

const VisitorHelpSupportActionCards = () => {
  const navigation = useNavigation();

  return (
    <View
      style={{
        flexDirection: "row",
        gap: 16,
        marginTop: 12,
      }}
    >
      <VisitorHelpSupportCard
        title="Verification Guide"
        description="Complete your verification step by step."
        icon={BookOpenCheck}
        onPress={() => {
          // Verification Guide navigation
        }}
      />

      <VisitorHelpSupportCard
        title="Technical Support"
        description="Get expert support throughout your verification process."
        icon={Headset}
        onPress={() =>
          navigation.navigate(
            "visitor-technical-support-contact-screen"
          )
        }
      />
    </View>
  );
};

export default VisitorHelpSupportActionCards;
