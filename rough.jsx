import React, {
  memo,
  useState,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";

import {
  FileText,
  Trash2,
  Upload,
} from "lucide-react-native";

import LinearGradient from "react-native-linear-gradient";

import {
  theme,
} from "../../../../theme";

import UploadBottomSheet from
  "../../../../components/common/Modal/UploadBottomSheet";

import DocumentNameModal from
  "../components/DocumentNameModal";

import ReportIssueButton from
  "../steps/ReportIssueButton";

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
  useSaveVisitorSiteDetailsMutation,
  useUploadSitePhotoMutation,
  useDeleteLoanFileMutation,
} from "../../../../redux/features/visitor/visitorApi";

import useHandleMutation from
  "../../../../hooks/useHandleMutation";

// =====================================================
// CONSTANTS
// =====================================================

const MAX_UPLOADS = 10;

const MAX_FILE_SIZE =
  10 * 1024 * 1024;

// =====================================================
// COMPONENT
// =====================================================

const SiteDetails = ({
  job,
  data = {},
  onChange,
}) => {

  // ===================================================
  // DELETE FILE API
  // ===================================================

  const [
    deleteLoanFile,
  ] = useDeleteLoanFileMutation();

  // ===================================================
  // DELETE LOADING
  // Only the selected file shows loading
  // ===================================================

  const [deletingFileKey, setDeletingFileKey] =
    useState(null);

  // ===================================================
  // DOCUMENT NAME MODAL
  // ===================================================

  const [
    documentNameVisible,
    setDocumentNameVisible,
  ] = useState(false);

  // ===================================================
  // UPLOAD SHEET
  // ===================================================

  const [
    uploadSheetVisible,
    setUploadSheetVisible,
  ] = useState(false);

  // ===================================================
  // DOCUMENT NAME
  // ===================================================

  const [
    documentName,
    setDocumentName,
  ] = useState("");

  // ===================================================
  // HANDLE MUTATION
  // ===================================================

  const {
    handleMutation,
  } = useHandleMutation();

  // ===================================================
  // UPLOAD PHOTO API
  // ===================================================

  const [
    uploadSitePhoto,
    { isLoading: isUploadLoading },
  ] = useUploadSitePhotoMutation();

  // ===================================================
  // SAVE SITE DETAILS API
  // ===================================================

  const [
    saveVisitorSiteDetails,
  ] = useSaveVisitorSiteDetailsMutation();

  // ===================================================
  // FINAL UPLOAD LOADING
  // ===================================================

  const isDocumentUploading =
    isUploadLoading;

  // ===================================================
  // DOCUMENTS
  // ===================================================

  const uploadedDocuments =
    Array.isArray(
      data?.uploadedDocuments
    )
      ? data.uploadedDocuments
      : [];

  const uploadedCount =
    uploadedDocuments.length;

  // ===================================================
  // PREVIOUSLY UPLOADED DOCUMENTS
  // ===================================================

  const uploadedOldDocuments =
    Array.isArray(
      data?.uploadedOldDocuments
    )
      ? data.uploadedOldDocuments
      : [];

  // ===================================================
  // PROGRESS
  // ===================================================

  const uploadPercentage =
    Math.min(
      Math.round(
        (
          uploadedCount /
          MAX_UPLOADS
        ) * 100
      ),
      100
    );

  // ===================================================
  // OPEN DOCUMENT NAME MODAL
  // ===================================================

  const handleOpenDocumentModal =
    () => {

      if (isDocumentUploading) {
        return;
      }

      if (
        uploadedCount >=
        MAX_UPLOADS
      ) {
        Alert.alert(
          "Maximum Documents",
          "Maximum 10 documents can be uploaded."
        );

        return;
      }

      setDocumentName("");

      setDocumentNameVisible(
        true
      );
    };

  // ===================================================
  // DOCUMENT NAME SUBMIT
  // ===================================================

  const handleDocumentNameContinue =
    (name) => {

      const trimmedName =
        name?.trim();

      if (!trimmedName) {
        return;
      }

      setDocumentName(
        trimmedName
      );

      setDocumentNameVisible(
        false
      );

      setTimeout(() => {
        setUploadSheetVisible(
          true
        );
      }, 250);
    };

  // ===================================================
  // SAVE DOCUMENT LOCALLY
  // ===================================================

  const saveDocument =
    (document) => {

      const updatedDocuments = [
        document,
        ...uploadedDocuments,
      ].slice(
        0,
        MAX_UPLOADS
      );

      onChange?.({
        uploadedDocuments:
          updatedDocuments,
      });
    };

  // ===================================================
  // VALIDATE FILE
  // ===================================================

  const validateFile =
    (file) => {

      if (!file?.uri) {

        Alert.alert(
          "File Missing",
          "Selected file is not available."
        );

        return false;
      }

      if (
        file?.size &&
        file.size >
        MAX_FILE_SIZE
      ) {

        Alert.alert(
          "File Too Large",
          "Maximum file size is 10 MB."
        );

        return false;
      }

      return true;
    };

  // ===================================================
  // HANDLE SELECTED FILE
  // ===================================================

  const handleSelectedFile =
    async (file) => {

      // -----------------------------------------------
      // VALIDATE FILE
      // -----------------------------------------------

      if (
        !validateFile(file)
      ) {
        return;
      }

      // -----------------------------------------------
      // LOAN ID
      // -----------------------------------------------

      if (!job?.loanId) {

        Alert.alert(
          "Error",
          "Loan ID is missing."
        );

        return;
      }

      // -----------------------------------------------
      // DOCUMENT NAME
      // -----------------------------------------------

      const trimmedDocumentName =
        documentName?.trim();

      if (!trimmedDocumentName) {

        Alert.alert(
          "Document Name Required",
          "Please enter document name first."
        );

        return;
      }

      try {

        // =============================================
        // FORM DATA
        // =============================================

        const formData =
          new FormData();

        // =============================================
        // PHOTO FILE
        // =============================================

        formData.append(
          "files",
          {
            uri:
              file?.uri,

            name:
              file?.name ||
              `document_${Date.now()}`,

            type:
              file?.type ||
              "application/octet-stream",
          }
        );

        // =============================================
        // CATEGORY
        // =============================================

        formData.append(
          "category",
          trimmedDocumentName
        );

        // =============================================
        // CONSOLE PAYLOAD
        // =============================================

        console.log(
          "DOCUMENT UPLOAD PAYLOAD",
          {
            endpoint:
              `/applyloan/${job?.loanId}/upload-photo`,

            loanId:
              job?.loanId,

            photo: {
              name:
                file?.name,

              type:
                file?.type,

              size:
                file?.size,

              uri:
                file?.uri,
            },

            category:
              trimmedDocumentName,
          }
        );

        // =============================================
        // API CALL
        // =============================================

        const response =
          await handleMutation({
            apiFunc:
              uploadSitePhoto,

            params: {
              loanId:
                job?.loanId,

              formData,
            },

            showSuccess:
              true,

            customSuccessMsg:
              "Document uploaded successfully",

            onSuccess:
              (apiResponse) => {

                console.log(
                  "DOCUMENT UPLOAD RESPONSE:",
                  apiResponse
                );
              },
          });

        // =============================================
        // FAILED
        // =============================================

        if (!response) {
          return;
        }

        // =============================================
        // SERVER RESPONSE
        // =============================================

        const serverData =
          response?.data?.[0] || {}



        // =============================================
        // MAP RECENT DOCUMENT
        // =============================================

        const uploadedDocument = {

          id:
            serverData?.publicId ||
            `${Date.now()}`,

          name:
            trimmedDocumentName,

          title:
            trimmedDocumentName,

          category:
            serverData?.category ||
            trimmedDocumentName,

          fileName:
            file?.name ||
            "document",

          uri:
            file?.uri,

          url:
            serverData?.url ||
            file?.uri,

          publicId:
            serverData?.publicId ||
            null,

          uploadedBy:
            serverData?.uploadedBy ||
            null,

          type:
            file?.type ||
            "application/octet-stream",

          size:
            file?.size ||
            0,

          uploaded:
            true,

          uploadedAt:
            serverData?.uploadedAt ||
            new Date().toISOString(),
        };

        // =============================================
        // ADD TO RECENTLY UPLOADED
        // =============================================
        console.log(uploadedDocument, "uploadedDocument")
        saveDocument(
          uploadedDocument
        );

        // =============================================
        // CLOSE FILE SHEET
        // =============================================

        setUploadSheetVisible(
          false
        );

        // =============================================
        // RESET
        // =============================================

        setDocumentName("");

      } catch (error) {

        console.log(
          "DOCUMENT UPLOAD ERROR:",
          error
        );

      }
    };

  // ===================================================
  // CAMERA
  // ===================================================

  const handleCamera =
    async () => {

      try {

        const result =
          await launchCamera({
            mediaType:
              "photo",

            cameraType:
              "back",

            quality:
              0.85,

            includeBase64:
              false,
          });

        if (
          result?.didCancel
        ) {
          return;
        }

        if (
          result?.errorCode
        ) {

          Alert.alert(
            "Camera Error",
            result?.errorMessage ||
            "Unable to open camera."
          );

          return;
        }

        const asset =
          result?.assets?.[0];

        if (!asset?.uri) {
          return;
        }

        await handleSelectedFile({
          uri:
            asset.uri,

          name:
            asset.fileName ||
            `document_${Date.now()}.jpg`,

          type:
            asset.type ||
            "image/jpeg",

          size:
            asset.fileSize ||
            0,
        });

      } catch (error) {

        console.log(
          "CAMERA ERROR:",
          error
        );

        Alert.alert(
          "Error",
          "Unable to capture image."
        );
      }
    };

  // ===================================================
  // GALLERY
  // ===================================================

  const handleGallery =
    async () => {

      try {

        const result =
          await launchImageLibrary({
            mediaType:
              "photo",

            selectionLimit:
              1,

            quality:
              0.85,

            includeBase64:
              false,
          });

        if (
          result?.didCancel
        ) {
          return;
        }

        if (
          result?.errorCode
        ) {

          Alert.alert(
            "Gallery Error",
            result?.errorMessage ||
            "Unable to open gallery."
          );

          return;
        }

        const asset =
          result?.assets?.[0];

        if (!asset?.uri) {
          return;
        }

        await handleSelectedFile({
          uri:
            asset.uri,

          name:
            asset.fileName ||
            `document_${Date.now()}.jpg`,

          type:
            asset.type ||
            "image/jpeg",

          size:
            asset.fileSize ||
            0,
        });

      } catch (error) {

        console.log(
          "GALLERY ERROR:",
          error
        );

        Alert.alert(
          "Error",
          "Unable to select image."
        );
      }
    };

  // ===================================================
  // DOCUMENT / PDF
  // ===================================================

  const handleDocument =
    async () => {

      try {

        const [
          result,
        ] =
          await pick({
            type: [
              types.images,
              types.pdf,
            ],

            allowMultiSelection:
              false,
          });

        if (!result) {
          return;
        }

        await handleSelectedFile({
          uri:
            result.uri,

          name:
            result.name ||
            `document_${Date.now()}`,

          type:
            result.type ||
            "application/octet-stream",

          size:
            result.size ||
            0,
        });

      } catch (error) {

        if (
          isCancel(error)
        ) {
          return;
        }

        console.log(
          "DOCUMENT PICK ERROR:",
          error
        );

        Alert.alert(
          "Error",
          "Unable to select document."
        );
      }
    };
  // =====================================================
  // COMMON DELETE FILE FUNCTION
  // =====================================================

  const handleDeleteFile = ({
    item,
    index,
    list,
    stateKey,
  }) => {
    // ============================================
    // LOCAL FILE
    // ============================================

    if (!item?.publicId) {
      const updatedList = list.filter(
        (_, itemIndex) => itemIndex !== index
      );

      onChange?.({
        [stateKey]: updatedList,
      });

      return;
    }

    // ============================================
    // LOAN ID
    // ============================================

    if (!job?.loanId) {
      Alert.alert(
        "Delete Failed",
        "Loan ID is missing."
      );

      return;
    }

    // ============================================
    // UNIQUE FILE KEY
    // ============================================

    const fileKey =
      `${stateKey}:${item?.publicId || item?.id || index}`;

    // ============================================
    // CONFIRMATION
    // ============================================

    Alert.alert(
      "Delete File",
      "This file will be permanently deleted. Once deleted, it cannot be recovered.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",

          onPress: async () => {
            // ========================================
            // START LOADING FOR THIS FILE ONLY
            // ========================================

            setDeletingFileKey(fileKey);

            try {
              // ========================================
              // DELETE API
              // ========================================

              await handleMutation({
                apiFunc: deleteLoanFile,

                params: {
                  loanId: job.loanId,
                  publicId: item.publicId,
                },

                showSuccess: true,

                customSuccessMsg:
                  "File deleted successfully",

                // ======================================
                // ONLY AFTER API SUCCESS
                // REMOVE FROM UI
                // ======================================

                onSuccess: () => {
                  const updatedList =
                    list.filter(
                      (file) =>
                        file?.publicId !==
                        item.publicId
                    );

                  onChange?.({
                    [stateKey]: updatedList,
                  });
                },
              });
            } catch (error) {
              console.log(
                "DELETE FILE ERROR:",
                error
              );

              // ======================================
              // API FAILED
              // DO NOT REMOVE FROM UI
              // ======================================
            } finally {
              // ======================================
              // STOP LOADING FOR THIS FILE
              // ======================================

              setDeletingFileKey(null);
            }
          },
        },
      ],
      {
        cancelable: true,
      }
    );
  };

  // ===================================================
  // DELETE RECENT DOCUMENT
  // ===================================================

  const handleDeleteDocument = (
    documentId,
    index
  ) => {
    const selectedDocument =
      uploadedDocuments.find(
        (item) =>
          item?.id === documentId ||
          item?.publicId === documentId
      ) || uploadedDocuments?.[index];

    handleDeleteFile({
      item: selectedDocument,
      index,
      list: uploadedDocuments,
      stateKey: "uploadedDocuments",
    });
  };

  // ===================================================
  // DELETE PREVIOUSLY UPLOADED DOCUMENT
  // ===================================================

  const handleDeleteOldDocument = (
    documentId,
    index
  ) => {
    const selectedDocument =
      uploadedOldDocuments.find(
        (item) =>
          item?.id === documentId ||
          item?.publicId === documentId
      ) || uploadedOldDocuments?.[index];

    handleDeleteFile({
      item: selectedDocument,
      index,
      list: uploadedOldDocuments,
      stateKey: "uploadedOldDocuments",
    });
  };


  // ===================================================
  // RENDER PREVIOUSLY UPLOADED ITEM
  // ===================================================

  const renderOldUploadedItem =
    (
      item,
      index
    ) => {

      const imageUri =
        item?.url ||
        item?.uri;

      const fileKey =
        `uploadedOldDocuments:${item?.publicId || item?.id || index}`;

      const isDeleting =
        deletingFileKey === fileKey;

      return (
        <View
          key={
            item?.id ||
            item?.publicId ||
            `${imageUri}-${index}`
          }
          style={{
            minHeight: 86,
            backgroundColor:
              theme.colors.white,
            borderRadius: 16,
            padding:
              theme.spacing.md,
            marginBottom:
              theme.spacing.sm,
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor:
              "#F0F1F3",
          }}
        >

          {/* PREVIEW */}

          <View
            style={{
              width: 54,
              height: 54,
              borderRadius: 13,
              overflow: "hidden",
              backgroundColor:
                "#FFF4EA",
              alignItems: "center",
              justifyContent:
                "center",
            }}
          >

            {imageUri ? (
              <Image
                source={{
                  uri:
                    imageUri,
                }}
                style={{
                  width: "100%",
                  height: "100%",
                }}
                resizeMode="cover"
              />
            ) : (
              <FileText
                size={25}
                color={
                  theme.colors.primary500
                }
              />
            )}

          </View>

          {/* DETAILS */}

          <View
            style={{
              flex: 1,
              marginLeft:
                theme.spacing.md,
            }}
          >

            <Text
              numberOfLines={1}
              style={{
                color:
                  theme.colors.black,
                fontSize:
                  theme.typography.b1,
                fontFamily:
                  theme.fonts.semiBold,
              }}
            >
              {item?.name ||
                item?.title ||
                item?.fileName ||
                item?.category ||
                "Site Photo"}
            </Text>

            <Text
              style={{
                marginTop: 3,
                color:
                  theme.colors.gray500,
                fontSize: 12,
                fontFamily:
                  theme.fonts.regular,
              }}
            >
              Previously uploaded
            </Text>

            <Text
              style={{
                marginTop: 2,
                color:
                  theme.colors.success,
                fontSize: 11,
                fontFamily:
                  theme.fonts.medium,
              }}
            >
              ✓ Available
            </Text>

          </View>

          {/* DELETE */}

          <TouchableOpacity
            activeOpacity={0.8}
            disabled={
              isDeleting
            }
            onPress={() =>
              handleDeleteOldDocument(
                item?.id ||
                item?.publicId,
                index
              )
            }
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              backgroundColor:
                "#FFF5F5",
              alignItems:
                "center",
              justifyContent:
                "center",
            }}
          >

            {isDeleting ? (
              <ActivityIndicator
                size="small"
                color={
                  theme.colors.error
                }
              />
            ) : (
              <Trash2
                size={18}
                color={
                  theme.colors.error
                }
              />
            )}

          </TouchableOpacity>

        </View>
      );
    };

  // ===================================================
  // RENDER RECENT DOCUMENT
  // ===================================================

  const renderUploadedItem =
    (
      item,
      index
    ) => {

      const isImage =
        item?.type
          ?.toLowerCase()
          ?.startsWith(
            "image/"
          );

      const imageUri =
        item?.url ||
        item?.uri;

      const fileKey =
        `uploadedDocuments:${item?.publicId || item?.id || index}`;

      const isDeleting =
        deletingFileKey === fileKey;

      return (
        <View
          key={
            item?.id ||
            index
          }
          style={{
            minHeight: 86,
            backgroundColor:
              theme.colors.white,
            borderRadius: 16,
            padding:
              theme.spacing.md,
            marginBottom:
              theme.spacing.sm,
            flexDirection:
              "row",
            alignItems:
              "center",
            borderWidth: 1,
            borderColor:
              "#F0F1F3",
          }}
        >

          {/* PREVIEW */}

          <View
            style={{
              width: 54,
              height: 54,
              borderRadius: 13,
              overflow: "hidden",
              backgroundColor:
                "#FFF4EA",
              alignItems: "center",
              justifyContent:
                "center",
            }}
          >

            {isImage &&
              imageUri ? (
              <Image
                source={{
                  uri:
                    imageUri,
                }}
                style={{
                  width: "100%",
                  height: "100%",
                }}
                resizeMode="cover"
              />
            ) : (
              <FileText
                size={25}
                color={
                  theme.colors.primary500
                }
              />
            )}

          </View>

          {/* DETAILS */}

          <View
            style={{
              flex: 1,
              marginLeft:
                theme.spacing.md,
            }}
          >

            <Text
              numberOfLines={1}
              style={{
                color:
                  theme.colors.black,
                fontSize:
                  theme.typography.b1,
                fontFamily:
                  theme.fonts.semiBold,
              }}
            >
              {item?.category ||
                item?.title ||
                item?.name ||
                "Uploaded Document"}
            </Text>

            <Text
              style={{
                color:
                  theme.colors.gray500,
                fontSize: 12,
                fontFamily:
                  theme.fonts.semiBold,
              }}
            >
              Uploaded just now
            </Text>

            <Text
              style={{
                color:
                  theme.colors.success,
                fontSize: 11,
                fontFamily:
                  theme.fonts.medium,
                marginTop: 2,
              }}
            >
              ✓ Uploaded
            </Text>

          </View>

          {/* DELETE */}
          {/* LOCAL DELETE ONLY */}

          <TouchableOpacity
            activeOpacity={0.8}
            disabled={
              isDeleting
            }
            onPress={() =>
              handleDeleteDocument(
                item?.id,
                index
              )
            }
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              backgroundColor:
                "#FFF5F5",
              alignItems:
                "center",
              justifyContent:
                "center",
            }}
          >

            {isDeleting ? (
              <ActivityIndicator
                size="small"
                color={theme.colors.error}
              />
            ) : (
              <Trash2
                size={18}
                color={theme.colors.error}
              />
            )}

          </TouchableOpacity>

        </View>
      );
    };

  // ===================================================
  // UPDATED SUPPORTING EVIDENCE DESIGN
  // ===================================================
  const uploadDisabled = isDocumentUploading || uploadedCount >= MAX_UPLOADS;

  return (
    <View style={{ width: "100%" ,marginTop:theme.spacing.lg }}>
      {/* EVIDENCE COLLECTION + UPLOAD */}
      <View
        style={{
          backgroundColor: theme.colors.white,
          borderRadius: 18,
          borderWidth: 1,
          borderColor: "#FFB18A",
         
          padding: 15,
          marginBottom: theme.spacing.lg,
          position: "relative",
          overflow: "visible",
        }}
      >
        {/* REPORT ISSUE ICON - TRANSPARENT, NO BACKGROUND */}
        <ReportIssueButton
          buttonSize={34}
          iconSize={17}
          iconColor="#FF6428"
          buttonBackgroundColor="transparent"
          buttonStyle={{
            position: "absolute",
            top: -1,
            right: -1,
            width: 34,
            height: 34,
            borderTopWidth: 0,
            borderRightWidth: 0,
            borderLeftWidth: 1,
            borderBottomWidth: 1,
            borderColor: "#FFB18A",
            borderTopLeftRadius: 0,
            borderTopRightRadius: 18,
            borderBottomLeftRadius: 12,
            borderBottomRightRadius: 0,
            backgroundColor:  "#F6F8F7" ,
            elevation: 0,
            shadowOpacity: 0,
            alignItems: "center",
            justifyContent: "center",
            zIndex: 20,
          }}
        />

        {/* COLLECTION PROGRESS */}
        <View
          style={{
            backgroundColor: "#FBFCFE",
            borderRadius: 13,
            borderWidth: 1,
            borderColor: "#DFE7F0",
            padding: 14,
            marginBottom: 16,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 9,
                backgroundColor: "#FFF0E8",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FileText size={19} color="#FF641F" strokeWidth={1.8} />
            </View>
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={{ color: "#182333", fontSize: 14, fontFamily: theme.fonts.semiBold }}>
                Evidence Collection
              </Text>
              <Text style={{ color: "#8B929D", fontSize: 11, fontFamily: theme.fonts.regular, marginTop: 2 }}>
                Keep adding verification files
              </Text>
            </View>
            <Text style={{ color: "#FF641F", fontSize: 14, fontFamily: theme.fonts.bold }}>
              {uploadPercentage}%
            </Text>
          </View>

          <View
            style={{
              height: 6,
              borderRadius: 20,
              backgroundColor: "#F0F1F3",
              overflow: "hidden",
              marginTop: 15,
            }}
          >
            <LinearGradient
              colors={["#F4B397", "#FF8651"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ width: `${uploadPercentage}%`, height: "100%", borderRadius: 20 }}
            />
          </View>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 6 }}>
            <Text style={{ color: "#8B9DB5", fontSize: 11, fontFamily: theme.fonts.regular }}>
              {uploadedCount} files uploaded
            </Text>
            <Text style={{ color: "#8B9DB5", fontSize: 11, fontFamily: theme.fonts.regular }}>
              {Math.max(MAX_UPLOADS - uploadedCount, 0)} remaining
            </Text>
          </View>
        </View>

        {/* ADD PHOTOS AND DOCUMENTS */}
        <TouchableOpacity
          activeOpacity={0.92}
          onPress={handleOpenDocumentModal}
          disabled={uploadDisabled}
          style={{
            backgroundColor: theme.colors.white,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "#DFE7F0",
            overflow: "hidden",
            opacity: uploadDisabled ? 0.65 : 1,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", padding: 16 }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 13,
                backgroundColor: "#FFF0E5",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {isDocumentUploading ? (
                <ActivityIndicator size="small" color="#FF641F" />
              ) : (
                <Upload size={22} color="#FF641F" strokeWidth={1.8} />
              )}
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ color: "#172033", fontSize: 14, fontFamily: theme.fonts.semiBold }}>
                Add Photos &amp; Documents
              </Text>
              <Text style={{ color: "#9AA3B2", fontSize: 11, fontFamily: theme.fonts.regular, marginTop: 3 }}>
                Capture photos or upload files for verification.
              </Text>
            </View>
          </View>

          <View
            style={{
              marginHorizontal: 16,
              marginBottom: 16,
              minHeight: 188,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: "#F0CBB6",
              borderStyle: "dashed",
              backgroundColor: "#FFFEFD",
              alignItems: "center",
              justifyContent: "center",
              padding: 16,
            }}
          >
            <View
              style={{
                width: 58,
                height: 58,
                borderRadius: 18,
                backgroundColor: "#FFF2E8",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 14,
              }}
            >
              {isDocumentUploading ? (
                <ActivityIndicator size="large" color="#FF641F" />
              ) : (
                <Upload size={26} color="#FF641F" strokeWidth={2} />
              )}
            </View>
            <Text style={{ color: "#172033", fontSize: 13, fontFamily: theme.fonts.semiBold, textAlign: "center" }}>
              {isDocumentUploading ? "Uploading document..." : uploadDisabled ? "Upload limit reached" : "Tap to Add Photos or Files"}
            </Text>
            <Text style={{ color: "#7D8493", fontSize: 12, fontFamily: theme.fonts.regular, marginTop: 6, textAlign: "center" }}>
              {isDocumentUploading ? "Uploading securely to server" : "Camera, Gallery or PDF"}
            </Text>
            {!isDocumentUploading && (
              <Text style={{ color: "#A3AAB6", fontSize: 10.5, fontFamily: theme.fonts.regular, marginTop: 12 }}>
                Maximum file size 10 MB
              </Text>
            )}
          </View>

          <View
            style={{
              backgroundColor: "#FBF3EC",
              paddingHorizontal: 16,
              paddingVertical: 11,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", marginRight: 7 }}>
                <FileText size={15} color="#FF641F" />
              </View>
              <Text style={{ color: "#747D8C", fontSize: 11, fontFamily: theme.fonts.regular }}>
                {isDocumentUploading ? "Uploading..." : "Documents uploaded"}
              </Text>
            </View>
            <Text style={{ color: "#FF641F", fontSize: 11, fontFamily: theme.fonts.bold }}>
              {uploadedCount} / {MAX_UPLOADS}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* RECENTLY UPLOADED */}
      <View style={{ marginBottom: theme.spacing.lg }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <Text style={{ color: theme.colors.black, fontSize: 13, fontFamily: theme.fonts.extraBold }}>
            RECENTLY UPLOADED
          </Text>
          <Text style={{ color: "#8B9DB5", fontSize: 12, fontFamily: theme.fonts.medium }}>
            {uploadedCount} Uploaded
          </Text>
        </View>
        {uploadedCount > 0 ? uploadedDocuments.map(renderUploadedItem) : (
          <View style={{ backgroundColor: theme.colors.white, borderRadius: 16, padding: 24, alignItems: "center" }}>
            <FileText size={28} color={theme.colors.gray500} />
            <Text style={{ marginTop: 8, color: theme.colors.gray500, fontSize: 12, fontFamily: theme.fonts.medium }}>
              No documents uploaded yet
            </Text>
          </View>
        )}
      </View>

      {/* PREVIOUSLY UPLOADED - EXISTING FUNCTIONALITY PRESERVED */}
      <View style={{ marginBottom: theme.spacing.xl }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <Text style={{ color: theme.colors.black, fontSize: 13, fontFamily: theme.fonts.extraBold }}>
            PREVIOUSLY UPLOADED
          </Text>
          <Text style={{ color: "#8B9DB5", fontSize: 12, fontFamily: theme.fonts.medium }}>
            {uploadedOldDocuments.length} Uploaded
          </Text>
        </View>
        {uploadedOldDocuments.length > 0 ? uploadedOldDocuments.map(renderOldUploadedItem) : (
          <View style={{ backgroundColor: theme.colors.white, borderRadius: 16, padding: 24, alignItems: "center" }}>
            <FileText size={28} color={theme.colors.gray500} />
            <Text style={{ marginTop: 8, color: theme.colors.gray500, fontSize: 12, fontFamily: theme.fonts.medium, textAlign: "center" }}>
              No previously uploaded documents
            </Text>
          </View>
        )}
      </View>

      <DocumentNameModal
        visible={documentNameVisible}
        onClose={() => {
          setDocumentNameVisible(false);
          setDocumentName("");
        }}
        onContinue={handleDocumentNameContinue}
      />

      <UploadBottomSheet
        sheetVisible={uploadSheetVisible}
        setSheetVisible={setUploadSheetVisible}
        openCamera={handleCamera}
        openGallery={handleGallery}
        openDocument={handleDocument}
        type="photo"
      />
    </View>
  );
};

export default memo(SiteDetails);
