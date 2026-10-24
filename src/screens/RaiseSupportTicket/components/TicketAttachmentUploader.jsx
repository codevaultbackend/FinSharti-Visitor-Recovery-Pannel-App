import React, { useState } from "react";
import {
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  launchCamera,
  launchImageLibrary,
} from "react-native-image-picker";

import {
  pick,
  types,
  isCancel,
} from "@react-native-documents/picker";

import {
  CloudUpload,
  FileText,
  Image as ImageIcon,
  X,
} from "lucide-react-native";

import { theme } from "../../../theme";

import NewUploadBottomSheet from "../../../components/common/Modal/NewUploadBottomSheet";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const TicketAttachmentUploader = ({
  file,
  onFileSelected,
  onRemove,
}) => {
  const [sheetVisible, setSheetVisible] = useState(false);

  // ---------------------------------------------
  // NORMALIZE PICKER RESPONSE
  // ---------------------------------------------
  const normalizeFile = result => {
    if (!result || result.didCancel || result.cancelled) {
      return null;
    }

    if (result.assets?.length) {
      return result.assets[0];
    }

    if (Array.isArray(result)) {
      return result[0] || null;
    }

    return result;
  };

  // ---------------------------------------------
  // VALIDATE FILE
  // ---------------------------------------------
  const isAllowedFile = selectedFile => {
    if (!selectedFile?.uri) {
      Alert.alert("File unavailable", "Please select a valid file.");
      return false;
    }

    const name =
      selectedFile.name ||
      selectedFile.fileName ||
      selectedFile.uri.split("/").pop() ||
      "";

    const mimeType = String(
      selectedFile.type || selectedFile.mimeType || ""
    ).toLowerCase();

    const size = selectedFile.size ?? selectedFile.fileSize;

    const allowedMimeTypes = [
      "image/jpeg",
      "image/png",
      "application/pdf",
    ];

    const allowedExtension = /\.(png|jpe?g|pdf)$/i.test(name);

    if (typeof size === "number" && size > MAX_FILE_SIZE) {
      Alert.alert(
        "File too large",
        "Please select a file up to 5 MB."
      );
      return false;
    }

    if (
      mimeType &&
      !allowedMimeTypes.includes(mimeType) &&
      !allowedExtension
    ) {
      Alert.alert(
        "Unsupported file",
        "Please select a PNG, JPG, or PDF file."
      );
      return false;
    }

    if (!mimeType && !allowedExtension) {
      Alert.alert(
        "Unsupported file",
        "Please select a PNG, JPG, or PDF file."
      );
      return false;
    }

    return true;
  };

  // ---------------------------------------------
  // PROCESS SELECTED FILE
  // ---------------------------------------------
  const processSelectedFile = result => {
    const selectedFile = normalizeFile(result);

    if (!selectedFile) {
      return;
    }

    if (!isAllowedFile(selectedFile)) {
      return;
    }

    const name =
      selectedFile.name ||
      selectedFile.fileName ||
      selectedFile.uri.split("/").pop() ||
      "attachment";

    const extension = name.split(".").pop()?.toLowerCase();

    const type =
      selectedFile.type ||
      selectedFile.mimeType ||
      (extension === "pdf"
        ? "application/pdf"
        : extension === "png"
          ? "image/png"
          : ["jpg", "jpeg"].includes(extension)
            ? "image/jpeg"
            : undefined);

    onFileSelected?.({
      ...selectedFile,
      name,
      size: selectedFile.size ?? selectedFile.fileSize,
      type,
    });

    setSheetVisible(false);
  };

  // ---------------------------------------------
  // CAMERA
  // ---------------------------------------------
  const handleCamera = async () => {
    try {
      const result = await launchCamera({
        mediaType: "photo",
        cameraType: "back",
        quality: 0.8,
        saveToPhotos: false,
      });

      if (result.didCancel) {
        return;
      }

      if (result.errorCode) {
        Alert.alert(
          "Camera error",
          result.errorMessage || "Unable to open the camera."
        );
        return;
      }

      processSelectedFile(result);
    } catch (error) {
      console.warn("Ticket camera error:", error);

      Alert.alert(
        "Camera unavailable",
        "Unable to open the camera. Please try again."
      );
    }
  };

  // ---------------------------------------------
  // GALLERY
  // ---------------------------------------------
  const handleGallery = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: "photo",
        selectionLimit: 1,
        quality: 0.8,
      });

      if (result.didCancel) {
        return;
      }

      if (result.errorCode) {
        Alert.alert(
          "Gallery error",
          result.errorMessage || "Unable to open the gallery."
        );
        return;
      }

      processSelectedFile(result);
    } catch (error) {
      console.warn("Ticket gallery error:", error);

      Alert.alert(
        "Gallery unavailable",
        "Unable to open the gallery. Please try again."
      );
    }
  };

  // ---------------------------------------------
  // DOCUMENT PICKER
  // ---------------------------------------------
  const handleDocument = async () => {
    try {
      const result = await pick({
        type: [types.images, types.pdf],
        allowMultiSelection: false,
      });

      processSelectedFile(result);
    } catch (error) {
      if (isCancel(error)) {
        return;
      }

      console.warn("Ticket document picker error:", error);

      Alert.alert(
        "File selection failed",
        "Unable to select the file. Please try again."
      );
    }
  };

  // ---------------------------------------------
  // SELECTED FILE DETAILS
  // ---------------------------------------------
  const fileName =
    file?.name || file?.fileName || "Selected file";

  const fileSize = file?.size ?? file?.fileSize;

  const isImage =
    String(file?.type || file?.mimeType || "").startsWith("image/") ||
    /\.(png|jpe?g)$/i.test(fileName);

  return (
    <View style={{ marginBottom: 16 }}>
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
            color: "#111111",
            fontSize: 16,
            fontFamily: theme.fonts.bold,
          }}
        >
          Attach File
        </Text>

        <Text
          style={{
            color: "#64748B",
            fontSize: 12,
            fontFamily: theme.fonts.regular,
          }}
        >
          Optional
        </Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => setSheetVisible(true)}
        style={{
          minHeight: 140,
          padding: 16,
          borderRadius: 15,
          borderWidth: 1,
          borderStyle: "dashed",
          borderColor: theme.colors.primary500,
          backgroundColor: "#FFFFFF",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <View
          style={{
            width: 54,
            height: 54,
            borderRadius: 27,
            backgroundColor: "#FFF0D9",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 10,
          }}
        >
          <CloudUpload
            size={25}
            color={theme.colors.primary500}
            strokeWidth={2.2}
          />
        </View>

        <Text
          style={{
            color: "#111827",
            fontSize: 14,
            fontFamily: theme.fonts.bold,
            textAlign: "center",
          }}
        >
          {file ? "Tap to change file" : "Tap to upload or select a file"}
        </Text>

        <Text
          style={{
            color: "#64748B",
            fontSize: 12,
            fontFamily: theme.fonts.regular,
            marginTop: 6,
          }}
        >
          PNG, JPG, PDF up to 5 MB
        </Text>
      </TouchableOpacity>

      {!!file && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 10,
            padding: 12,
            borderRadius: 12,
            backgroundColor: "#FFFFFF",
            borderWidth: 1,
            borderColor: "#E2E8F0",
          }}
        >
          {isImage ? (
            <ImageIcon size={20} color={theme.colors.primary500} />
          ) : (
            <FileText size={20} color={theme.colors.primary500} />
          )}

          <View style={{ flex: 1, marginHorizontal: 10 }}>
            <Text
              numberOfLines={1}
              style={{
                color: "#111827",
                fontSize: 12,
                fontFamily: theme.fonts.semiBold,
              }}
            >
              {fileName}
            </Text>

            <Text
              style={{
                color: "#64748B",
                fontSize: 11,
                marginTop: 3,
                fontFamily: theme.fonts.regular,
              }}
            >
              {typeof fileSize === "number"
                ? `${(fileSize / (1024 * 1024)).toFixed(2)} MB`
                : "Selected"}
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onRemove}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Remove attachment"
          >
            <X
              size={19}
              color={theme.colors.error || "#DC2626"}
            />
          </TouchableOpacity>
        </View>
      )}

      <NewUploadBottomSheet
        sheetVisible={sheetVisible}
        setSheetVisible={setSheetVisible}
        documentTitle="Support Ticket Attachment"
        type="photo"
        openCamera={handleCamera}
        openGallery={handleGallery}
        openDocument={handleDocument}
      />
    </View>
  );
};

export default TicketAttachmentUploader;
