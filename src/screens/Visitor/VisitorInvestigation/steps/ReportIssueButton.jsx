
import React, { useCallback, useEffect, useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  Alert,
  ActivityIndicator,
  Image,
  ScrollView,
} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import { ArrowRight } from '../../../../components/common/HugeiconsCompat.jsx';
import {
  MessageSquarePlus,
  FileText,
  CloudUpload,
  X,
  Send,
} from '../../../../components/common/HugeiconsCompat.jsx';

import {
  launchCamera,
  launchImageLibrary,
} from "react-native-image-picker";

import {
  pick,
  types,
  isCancel,
} from "@react-native-documents/picker";

import NewCustomBottomSheet from "../../../../components/common/Modal/NewCustomBottomSheet";
import UploadBottomSheet from "../../../../components/common/Modal/UploadBottomSheet";

import { theme } from "../../../../theme";

const MAX_FILES = 10;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ICON_STROKE_WIDTH = 1.8;

const ReportIssueButton = ({
  onSubmit,
  buttonSize = 34,
  buttonStyle,
  iconSize = 18,
  iconColor,
  buttonBackgroundColor,
  sheetHeightPercent = 0.75,
  title = "Report an Issue",
}) => {
  const colors = theme.colors;
  const orange = colors.primary500;

  const [visible, setVisible] = useState(false);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [uploadSheetVisible, setUploadSheetVisible] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // RESET FORM
  useEffect(() => {
    if (visible) {
      setSubject("");
      setDescription("");
      setAttachments([]);
      setErrors({});
      setSubmitting(false);
      setUploadSheetVisible(false);
    }
  }, [visible]);

  // CLOSE SHEET
  const closeSheet = useCallback(() => {
    Keyboard.dismiss();
    setUploadSheetVisible(false);
    setVisible(false);
  }, []);

  // CLEAR ERROR
  const clearError = key => {
    setErrors(previous => {
      if (!previous[key]) return previous;

      const next = { ...previous };
      delete next[key];

      return next;
    });
  };

  // VALIDATE FILE SIZE
  const validateFiles = files => {
    const validFiles = [];

    files.forEach(file => {
      if (file.size && file.size > MAX_FILE_SIZE) {
        Alert.alert(
          "File too large",
          `${file.name || "Selected file"} exceeds 5 MB.`,
        );
      } else {
        validFiles.push(file);
      }
    });

    return validFiles;
  };

  // ADD ATTACHMENTS
  const addAttachments = useCallback(newFiles => {
    if (!newFiles?.length) return;

    setAttachments(previous => {
      const updated = [...previous];

      newFiles.forEach(file => {
        if (!file?.uri) return;

        const alreadyExists = updated.some(
          item => item.uri === file.uri,
        );

        if (alreadyExists || updated.length >= MAX_FILES) {
          return;
        }

        updated.push({
          id: `${Date.now()}_${Math.random()}`,
          uri: file.uri,
          name: file.name || `attachment_${Date.now()}`,
          type: file.type || "application/octet-stream",
          size: file.size || 0,
        });
      });

      return updated;
    });

    clearError("attachments");
  }, []);

  // CAMERA
  const handleCamera = async () => {
    try {
      if (attachments.length >= MAX_FILES) {
        Alert.alert(
          "Maximum limit reached",
          `You can attach maximum ${MAX_FILES} files.`,
        );
        return;
      }

      const result = await launchCamera({
        mediaType: "photo",
        cameraType: "back",
        quality: 0.85,
        includeBase64: false,
      });

      if (result?.didCancel) return;

      if (result?.errorCode) {
        Alert.alert(
          "Camera Error",
          result.errorMessage || "Unable to open camera.",
        );
        return;
      }

      const asset = result?.assets?.[0];

      if (!asset?.uri) return;

      const files = validateFiles([
        {
          uri: asset.uri,
          name: asset.fileName || `image_${Date.now()}.jpg`,
          type: asset.type || "image/jpeg",
          size: asset.fileSize || 0,
        },
      ]);

      addAttachments(files);
    } catch (error) {
      console.log("REPORT CAMERA ERROR:", error);

      Alert.alert(
        "Camera Error",
        "Unable to capture image. Please try again.",
      );
    }
  };

  // GALLERY - MULTIPLE IMAGES
  const handleGallery = async () => {
    try {
      const remainingSlots = MAX_FILES - attachments.length;

      if (remainingSlots <= 0) {
        Alert.alert(
          "Maximum limit reached",
          `You can attach maximum ${MAX_FILES} files.`,
        );
        return;
      }

      const result = await launchImageLibrary({
        mediaType: "photo",
        selectionLimit: remainingSlots,
        quality: 0.85,
        includeBase64: false,
      });

      if (result?.didCancel) return;

      if (result?.errorCode) {
        Alert.alert(
          "Gallery Error",
          result.errorMessage || "Unable to open gallery.",
        );
        return;
      }

      const assets = result?.assets || [];

      const files = assets
        .filter(asset => asset?.uri)
        .map(asset => ({
          uri: asset.uri,
          name: asset.fileName || `image_${Date.now()}.jpg`,
          type: asset.type || "image/jpeg",
          size: asset.fileSize || 0,
        }));

      addAttachments(validateFiles(files));
    } catch (error) {
      console.log("REPORT GALLERY ERROR:", error);

      Alert.alert(
        "Gallery Error",
        "Unable to select images. Please try again.",
      );
    }
  };

  // DOCUMENT / PDF
  const handleDocument = async () => {
    try {
      if (attachments.length >= MAX_FILES) {
        Alert.alert(
          "Maximum limit reached",
          `You can attach maximum ${MAX_FILES} files.`,
        );
        return;
      }

      const results = await pick({
        type: [types.pdf],
        allowMultiSelection: false,
      });

      if (!results?.length) return;

      const files = results.map(file => ({
        uri: file.uri,
        name: file.name || `document_${Date.now()}.pdf`,
        type: file.type || "application/pdf",
        size: file.size || 0,
      }));

      addAttachments(validateFiles(files));
    } catch (error) {
      if (isCancel(error)) return;

      console.log("REPORT DOCUMENT ERROR:", error);

      Alert.alert(
        "Document Error",
        "Unable to select document. Please try again.",
      );
    }
  };

  // REMOVE ATTACHMENT
  const removeAttachment = id => {
    setAttachments(previous =>
      previous.filter(item => item.id !== id),
    );
  };

  // SUBMIT REPORT
  const handleSubmit = async () => {
    Keyboard.dismiss();

    const nextErrors = {};

    if (!subject.trim()) {
      nextErrors.subject = "Please enter a subject.";
    }

    if (!description.trim()) {
      nextErrors.description = "Please describe your issue.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    if (typeof onSubmit !== "function") {
      Alert.alert(
        "Report Not Connected",
        "Please connect the report submission API.",
      );
      return;
    }

    const payload = {
      subject: subject.trim(),
      description: description.trim(),
      attachments: attachments.map(file => ({
        uri: file.uri,
        name: file.name,
        type: file.type,
        size: file.size,
      })),
    };

    try {
      setSubmitting(true);

      const response = await onSubmit(payload);

      if (response === false) return;

      closeSheet();
    } catch (error) {
      console.log("REPORT SUBMIT ERROR:", error);

      Alert.alert(
        "Submission Failed",
        "Your report could not be submitted. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // LABEL
  const renderLabel = (label, required = false) => (
    <Text
      style={{
        marginBottom: 8,
        color: "#111827",
        fontFamily: theme.fonts.semiBold,
        fontSize: 14,
        lineHeight: 20,
      }}
    >
      {label}
      {required && (
        <Text style={{ color: "#FF4438" }}> *</Text>
      )}
    </Text>
  );

  // INPUT CONTAINER
  const inputBoxStyle = (error, multiline = false) => ({
    minHeight: multiline ? 82 : 54,
    height: multiline ? 82 : 54,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: error ? "#EF4444" : "#CBD5E1",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: multiline ? "flex-start" : "center",
    paddingHorizontal: 14,
    paddingVertical: multiline ? 10 : 0,
  });

  const inputTextStyle = {
    flex: 1,
    minWidth: 0,
    padding: 0,
    color: "#25384D",
    fontFamily: theme.fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    includeFontPadding: false,
  };

  // ATTACHMENT PREVIEW
  const renderAttachment = item => {
    const isImage = item.type?.startsWith("image/");

    return (
      <View
        key={item.id}
        style={{
          width: 88,
          marginRight: 12,
          marginBottom: 12,
        }}
      >
        <View
          style={{
            width: 88,
            height: 88,
            borderRadius: 12,
            backgroundColor: "#F1F5F9",
            overflow: "hidden",
            borderWidth: 1,
            borderColor: "#E2E8F0",
          }}
        >
          {isImage ? (
            <Image
              source={{ uri: item.uri }}
              resizeMode="cover"
              style={{
                width: "100%",
                height: "100%",
              }}
            />
          ) : (
            <View
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FileText
                size={30}
                color="#EA580C"
                strokeWidth={ICON_STROKE_WIDTH}
              />

              <Text
                numberOfLines={1}
                style={{
                  fontSize: 10,
                  color: "#475569",
                  marginTop: 5,
                  paddingHorizontal: 5,
                }}
              >
                PDF
              </Text>
            </View>
          )}
        </View>

        {/* REMOVE */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => removeAttachment(item.id)}
          style={{
            position: "absolute",
            top: -7,
            right: -7,
            width: 24,
            height: 24,
            borderRadius: 12,
            backgroundColor: "#EF4444",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2,
            elevation: 3,
          }}
        >
          <X
            size={14}
            color="#FFFFFF"
            strokeWidth={2.5}
          />
        </TouchableOpacity>

        <Text
          numberOfLines={1}
          style={{
            marginTop: 6,
            fontSize: 10,
            color: "#475569",
            fontFamily: theme.fonts.medium,
            textAlign: "center",
          }}
        >
          {item.name}
        </Text>
      </View>
    );
  };

  return (
    <>
      {/* REPORT BUTTON */}
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={() => setVisible(true)}
        accessibilityRole="button"
        accessibilityLabel="Report an issue"
        style={[
          {
            width: buttonSize,
            height: buttonSize,
            borderRadius: buttonSize / 2,
            backgroundColor: buttonBackgroundColor || colors.white,
            alignItems: "center",
            justifyContent: "center",
            elevation: 3,
          },
          buttonStyle,
        ]}
      >
        <MessageSquarePlus
          size={iconSize}
          color={iconColor || orange}
          strokeWidth={ICON_STROKE_WIDTH}
        />
      </TouchableOpacity>

      {/* REPORT FORM */}
      <NewCustomBottomSheet
        visible={visible}
        onClose={closeSheet}
        sheetheading=""
        showHeader
        showDragHandle={false}
        heightPercent={sheetHeightPercent}
        sheetBg="#FFFFFF"
        enableDrag
        closeOnBackdrop
        closeOnDragDown
        dragOnlyAtContentBottom
        sheetStyle={{
          borderTopLeftRadius: 42,
          borderTopRightRadius: 42,
          backgroundColor: "#FFFFFF",
          overflow: "visible",
        }}
        headerStyle={{
          paddingTop: 0,
          paddingBottom: 0,
          height: 0,
        }}
        headingContainerStyle={{
          height: 0,
          padding: 0,
        }}
        headingStyle={{
          fontSize: 0,
          lineHeight: 0,
        }}
        contentStyle={{
          paddingHorizontal: 0,
          paddingTop: 0,
          paddingBottom: 16,
          backgroundColor: "#FFFFFF",
          borderTopLeftRadius: 42,
          borderTopRightRadius: 42,
        }}
        closeButtonStyle={{
          position: "absolute",
          top: -60,
          left: "50%",
          marginLeft: -22,
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: "#000000",
          borderWidth: 1,
          borderColor: "#FFFFFF",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 999,
          elevation: 10,
        }}
        closeIconColor="#FFFFFF"
        closeIconSize={20}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 18,
            paddingBottom: 20,
          }}
        >
          {/* TITLE */}
          <Text
            style={{
              color: "#111827",
              fontFamily: theme.fonts.bold,
              fontSize: 18,
              marginBottom: 18,
            }}
          >
            {title}
          </Text>

          {/* SUBJECT */}
          <View style={{ marginBottom: 16 }}>
            {renderLabel("Subject", true)}

            <View style={inputBoxStyle(errors.subject)}>
              <FileText
                size={20}
                color="#91A2BB"
                strokeWidth={ICON_STROKE_WIDTH}
              />

              <TextInput
                value={subject}
                onChangeText={value => {
                  setSubject(value.slice(0, 100));
                  clearError("subject");
                }}
                placeholder="Brief summary of the issue"
                placeholderTextColor="#71839E"
                maxLength={100}
                autoCapitalize="sentences"
                autoCorrect={false}
                returnKeyType="next"
                style={[
                  inputTextStyle,
                  { marginLeft: 12 },
                ]}
              />

              <Text
                style={{
                  marginLeft: 8,
                  color: "#64748B",
                  fontFamily: theme.fonts.semiBold,
                  fontSize: 11,
                }}
              >
                {subject.length} / 100
              </Text>
            </View>

            {!!errors.subject && (
              <Text
                style={{
                  color: "#EF4444",
                  fontSize: 11,
                  marginTop: 5,
                }}
              >
                {errors.subject}
              </Text>
            )}
          </View>

          {/* DESCRIPTION */}
          <View style={{ marginBottom: 18 }}>
            {renderLabel("Description", true)}

            <View
              style={inputBoxStyle(errors.description, true)}
            >
              <View style={{ paddingTop: 2 }}>
                <FileText
                  size={19}
                  color="#91A2BB"
                  strokeWidth={ICON_STROKE_WIDTH}
                />
              </View>

              <TextInput
                value={description}
                onChangeText={value => {
                  setDescription(value.slice(0, 500));
                  clearError("description");
                }}
                placeholder="Tell us more about what's happening (e.g. what went wrong, when it happened, expected result)"
                placeholderTextColor="#71839E"
                multiline
                maxLength={500}
                textAlignVertical="top"
                autoCapitalize="sentences"
                autoCorrect={false}
                style={[
                  inputTextStyle,
                  {
                    marginLeft: 12,
                    height: 60,
                    paddingTop: 1,
                  },
                ]}
              />

              <Text
                style={{
                  position: "absolute",
                  right: 12,
                  bottom: 8,
                  color: "#64748B",
                  fontFamily: theme.fonts.semiBold,
                  fontSize: 11,
                  backgroundColor: "#FFFFFF",
                  paddingLeft: 4,
                }}
              >
                {description.length} / 500
              </Text>
            </View>

            {!!errors.description && (
              <Text
                style={{
                  color: "#EF4444",
                  fontSize: 11,
                  marginTop: 5,
                }}
              >
                {errors.description}
              </Text>
            )}
          </View>

          {/* ATTACHMENTS */}
          <View style={{ marginBottom: 18 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <Text
                style={{
                  color: "#111827",
                  fontFamily: theme.fonts.semiBold,
                  fontSize: 14,
                }}
              >
                Attach File ( Optional )
              </Text>

              <Text
                style={{
                  color: "#71839E",
                  fontFamily: theme.fonts.regular,
                  fontSize: 11,
                }}
              >
                Optional
              </Text>
            </View>

            {/* UPLOAD BOX */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setUploadSheetVisible(true)}
              disabled={attachments.length >= MAX_FILES}
              style={{
                minHeight: 140,
                borderRadius: 16,
                borderWidth: 1,
                borderStyle: "dashed",
                borderColor: "#FF6B2C",
                backgroundColor: "#F7F7F7",
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 14,
                paddingVertical: 14,
                opacity:
                  attachments.length >= MAX_FILES ? 0.5 : 1,
              }}
            >
              <View
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 27,
                  backgroundColor: "#FFF0D8",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 9,
                }}
              >
                <CloudUpload
                  size={25}
                  color="#FF6B2C"
                  strokeWidth={ICON_STROKE_WIDTH}
                />
              </View>

              <Text
                style={{
                  color: "#111827",
                  fontFamily: theme.fonts.bold,
                  fontSize: 13,
                  textAlign: "center",
                }}
              >
                {attachments.length >= MAX_FILES
                  ? "Maximum files selected"
                  : "Tap to upload or drag and drop"}
              </Text>

              <Text
                style={{
                  color: "#71839E",
                  fontFamily: theme.fonts.medium,
                  fontSize: 11,
                  marginTop: 5,
                  textAlign: "center",
                }}
              >
                PNG, JPG, PDF up to 5MB
              </Text>
            </TouchableOpacity>

            {/* SELECTED FILES */}
            {attachments.length > 0 && (
              <View style={{ marginTop: 16 }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 10,
                  }}
                >
                  <Text
                    style={{
                      color: "#111827",
                      fontFamily: theme.fonts.semiBold,
                      fontSize: 13,
                    }}
                  >
                    Selected Attachments
                  </Text>

                  <Text
                    style={{
                      color: "#71839E",
                      fontSize: 11,
                      fontFamily: theme.fonts.medium,
                    }}
                  >
                    {attachments.length}/{MAX_FILES}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                  }}
                >
                  {attachments.map(renderAttachment)}
                </View>
              </View>
            )}
          </View>

          {/* SUBMIT BUTTON */}

          {/* SUBMIT BUTTON */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleSubmit}
            disabled={submitting}
            style={{
              alignSelf: "flex-end",
              width: 165,
              height: 41,
              borderRadius: 9,
              overflow: "hidden",
              opacity: submitting ? 0.7 : 1,
              elevation: 2,


            }}
          >
        <LinearGradient
  colors={["#FF7540", "#FF6428"]}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 0 }}
  style={{
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  {submitting ? (
    <ActivityIndicator color="#FFFFFF" size="small" />
  ) : (
    <>
      <Text
        style={{
          color: "#FFFFFF",
          fontFamily: theme.fonts.bold,
          fontSize: 12,
         
          
        }}
      >
        Submit Your Report
      </Text>

   <ArrowRight
  size={16}
  color="#FFFFFF"
  strokeWidth={2}
  style={{
    position: "relative",
    left: 4,
    top:2,
  }}
/>
    </>
  )}
</LinearGradient>
          </TouchableOpacity>

        </ScrollView>
      </NewCustomBottomSheet>

      {/* EXISTING UPLOAD BOTTOM SHEET */}
      <UploadBottomSheet
        sheetVisible={uploadSheetVisible}
        setSheetVisible={setUploadSheetVisible}
        openCamera={handleCamera}
        openGallery={handleGallery}
        openDocument={handleDocument}
        type="photo"
      />
    </>
  );
};

export default ReportIssueButton;
