
import React, { useState } from "react";

import {
  View,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import NewFlowCommonHeader from "../../../components/common/BackButton/NewFlowCommonHeader.jsx";

import ProfileIdentityCard from "../components/ProfileIdentityCard.jsx";
import BasicInformationCard from "./components/BasicInformationCard";
import ContactDetailsCard from "./components/ContactDetailsCard";
import AddressCard from "./components/AddressCard";
import AddressEditBottomSheet from "./components/AddressEditBottomSheet";

const PersonalInfoScreen = () => {
  const navigation = useNavigation();

  // ==============================
  // ADDRESS BOTTOM SHEET STATE
  // ==============================
  const [addressSheetVisible, setAddressSheetVisible] =
    useState(false);

  const [addressDetails, setAddressDetails] = useState({
    address: "Pyramid Urban Homes - Phase 1",
    city: "Gurugram",
    state: "Haryana",
    pinCode: "122011",
  });

  // ==============================
  // LIST DATA
  // ==============================
  const DATA = [
    { id: "profile" },
    { id: "basic" },
    { id: "contact" },
    { id: "address" },
  ];

  // ==============================
  // RENDER LIST ITEMS
  // ==============================
  const renderItem = ({ item }) => {
    switch (item.id) {
      case "profile":
        return <ProfileIdentityCard variant="profile" />;

      case "basic":
        return <BasicInformationCard />;

      case "contact":
        return <ContactDetailsCard />;

      case "address":
        return (
          <AddressCard
            address={`${addressDetails.address},\nSec - 70 A, ${addressDetails.city}, ${addressDetails.pinCode}`}
            onEdit={() => setAddressSheetVisible(true)}
          />
        );

      default:
        return null;
    }
  };

  // ==============================
  // SAVE ADDRESS
  // ==============================
  const handleSaveAddress = (data) => {
    setAddressDetails({
      address: data.address,
      city: data.city,
      state: data.state,
      pinCode: data.pinCode,
    });

    setAddressSheetVisible(false);
  };

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: "#FCEDD6",
      }}
    > 
      {/* STATUS BAR */}
      <StatusBar
        translucent={false}
        backgroundColor="#FAF5EB"
        barStyle="dark-content"
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* HEADER */}
        <NewFlowCommonHeader
          title="Personal Information"
          subtitle="Manage your profile details"
          onBack={() => navigation.goBack()}
          showNotification={false}
        />

        {/* SCROLLABLE CONTENT */}
        <FlatList
          data={DATA}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ItemSeparatorComponent={() => (
            <View style={{ height: 16 }} />
          )}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 12,
            paddingBottom: 24,
          }}
        />

        {/* ADDRESS EDIT BOTTOM SHEET */}
        <AddressEditBottomSheet
          visible={addressSheetVisible}
          onClose={() => setAddressSheetVisible(false)}
          initialAddress={addressDetails.address}
          initialCity={addressDetails.city}
          initialState={addressDetails.state}
          initialPinCode={addressDetails.pinCode}
          onSave={handleSaveAddress}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default PersonalInfoScreen;
