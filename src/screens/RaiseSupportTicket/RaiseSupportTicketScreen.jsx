import React, { useState } from "react";

import {
  View,
  ScrollView,
  StatusBar,
  Alert,
  Platform,
  Keyboard,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import NewFlowCommonHeader from "../../components/common/BackButton/NewFlowCommonHeader.jsx";

import KeyboardAvoidingBottomView from "../../components/common/KeyBoard/KeyboardAvoidingBottomView.jsx";

import TicketCategorySection from "./components/TicketCategorySection";
import TicketSubjectInput from "./components/TicketSubjectInput";
import TicketDescriptionInput from "./components/TicketDescriptionInput";
import TicketAttachmentUploader from "./components/TicketAttachmentUploader";
import TicketSubmitButton from "./components/TicketSubmitButton";

import { validateTicket } from "./utils/ticketValidation";

const SCREEN_BACKGROUND = "#FFF0D9";

const RaiseSupportTicketScreen = ({
  navigation,
  onSubmitTicket,
  openCamera,
  openGallery,
  openDocument,
}) => {
  const [category, setCategory] = useState("card");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // =========================================
  // HANDLE FORM SUBMISSION
  // =========================================
  const handleSubmit = async () => {
    if (submitting) return;

    Keyboard.dismiss();

    const nextErrors = validateTicket({
      category,
      subject,
      description,
    });

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const payload = {
      category,
      subject: subject.trim(),
      description: description.trim(),
      attachment,
    };

    try {
      setSubmitting(true);

      if (onSubmitTicket) {
        await onSubmitTicket(payload);
      } else {
        Alert.alert(
          "Ticket details ready",
          "Form validation passed. Connect your ticket creation API to submit."
        );
      }
    } catch (error) {
      console.warn("Support ticket submission failed:", error);

      Alert.alert(
        "Unable to submit",
        "Please try again in a moment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // =========================================
  // SCREEN UI
  // =========================================
  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: SCREEN_BACKGROUND,
      }}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent={true}
      />

      <KeyboardAvoidingBottomView
        keyboardSpacing={8}
        style={{
          flex: 1,
          backgroundColor: SCREEN_BACKGROUND,
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: SCREEN_BACKGROUND,
          }}
        >
          {/* FIXED HEADER */}
          <NewFlowCommonHeader
            title="Raise Support Ticket"
            showNotification={false}
            onBack={() => navigation?.goBack?.()}
            containerStyle={{
              backgroundColor: SCREEN_BACKGROUND,
            }}
            backButtonStyle={{
              width: 52,
              height: 52,
            }}
          />

          {/* SCROLLABLE FORM */}
          <ScrollView
            style={{
              flex: 1,
            }}
            contentContainerStyle={{
              paddingTop: 12,
              paddingHorizontal: 20 ,
              paddingBottom: 24,
              flexGrow: 1,
            }}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode={
              Platform.OS === "ios"
                ? "interactive"
                : "on-drag"
            }
            showsVerticalScrollIndicator={false}
          >
            {/* CATEGORY */}
            <TicketCategorySection
              selectedCategory={category}
              onSelectCategory={(value) => {
                setCategory(value);

                setErrors((previous) => ({
                  ...previous,
                  category: undefined,
                }));
              }}
              error={errors.category}
            />

            {/* SUBJECT */}
            <TicketSubjectInput
              value={subject}
              onChangeText={(value) => {
                setSubject(value);

                if (errors.subject) {
                  setErrors((previous) => ({
                    ...previous,
                    subject: undefined,
                  }));
                }
              }}
              error={errors.subject}
            />

            {/* DESCRIPTION */}
            <TicketDescriptionInput
              value={description}
              onChangeText={(value) => {
                setDescription(value);

                if (errors.description) {
                  setErrors((previous) => ({
                    ...previous,
                    description: undefined,
                  }));
                }
              }}
              error={errors.description}
            />

            {/* ATTACHMENT */}
            <TicketAttachmentUploader
              file={attachment}
              onFileSelected={setAttachment}
              onRemove={() => setAttachment(null)}
              openCamera={openCamera}
              openGallery={openGallery}
              openDocument={openDocument}
            />
          </ScrollView>

          {/* FIXED SUBMIT BUTTON */}
          <TicketSubmitButton
            onPress={handleSubmit}
            loading={submitting}
          />
        </View>
      </KeyboardAvoidingBottomView>
    </SafeAreaView>
  );
};

export default RaiseSupportTicketScreen;