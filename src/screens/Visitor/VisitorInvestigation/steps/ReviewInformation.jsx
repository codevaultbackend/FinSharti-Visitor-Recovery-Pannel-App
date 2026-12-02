
import React, { memo, useMemo } from "react";

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import {
  ClipboardList,
  CheckCircle2,
  Clock3,
  Image as ImageIcon,
  FileText,
  Users,
  Pencil,
} from '../../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../../theme";

import ShimmerPlaceholder from "../../../../components/common/Loader/ShimmerPlaceholder.jsx";

// =====================================================
// COLORS
// =====================================================

const COLORS = {
  text: "#182331",
  secondary: "#687589",
  muted: "#94A0B1",
  border: "#DCE5F0",
  surface: "#FBFCFE",
  orange: "#FF7438",
  orangeDark: "#F05E24",
  orangeLight: "#FFF1E8",
  green: "#218545",
  greenLight: "#EAF7EF",
  amber: "#B7791F",
  amberLight: "#FFF7E8",
  white: "#FFFFFF",
};

// =====================================================
// HELPERS
// =====================================================

const asArray = (value) => {
  return Array.isArray(value) ? value : [];
};

// Check whether a backend field actually exists.
const hasBackendField = (object, field) => {
  return (
    object != null &&
    Object.prototype.hasOwnProperty.call(object, field)
  );
};

// Extract only actual backend file URLs.
// No dummy or hardcoded image URLs.
const getFileUri = (file) => {
  if (typeof file === "string") {
    return file;
  }

  return (
    file?.url ||
    file?.secure_url ||
    file?.imageUrl ||
    file?.docUrl ||
    file?.uri ||
    file?.path ||
    ""
  );
};

// Unique attachment key.
const getFileKey = (file, index) => {
  return (
    file?.publicId ||
    file?._id ||
    getFileUri(file) ||
    file?.name ||
    file?.fileName ||
    file?.docTypeName ||
    `file-${index}`
  );
};

// Remove duplicate backend attachments.
const uniqueFiles = (files = []) => {
  const seen = new Set();

  return asArray(files).filter((file, index) => {
    const key = getFileKey(file, index);

    if (!key || seen.has(key)) {
      return false;
    }

    seen.add(key);

    return true;
  });
};

// Check whether URL is an image.
const isImageFile = (uri = "") => {
  const value = uri.toLowerCase();

  return (
    value.includes("/image/upload/") ||
    /\.(png|jpe?g|webp|gif|bmp)(\?.*)?$/.test(value)
  );
};

const formatCount = (
  count,
  singular,
  plural = `${singular}s`
) => {
  return `${count} ${count === 1 ? singular : plural}`;
};

// =====================================================
// STATUS PILL
// =====================================================

const StatusPill = ({ completed, label }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        backgroundColor: completed
          ? COLORS.greenLight
          : COLORS.amberLight,
        borderRadius: 20,
        paddingHorizontal: 8,
        paddingVertical: 4,
      }}
    >
      {completed ? (
        <CheckCircle2
          size={12}
          color={COLORS.green}
        />
      ) : (
        <Clock3
          size={12}
          color={COLORS.amber}
        />
      )}

      <Text
        style={{
          marginLeft: 5,
          color: completed
            ? COLORS.green
            : COLORS.amber,
          fontSize: 10,
          fontFamily: theme.fonts.medium,
        }}
      >
        {label}
      </Text>
    </View>
  );
};

// =====================================================
// FILE THUMBNAILS
// =====================================================

const FileThumbnailList = ({
  files = [],
  emptyText,
  loading = false,
}) => {
  // Keep the existing skeleton loading design.
  if (loading) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 12 }}
        contentContainerStyle={{
          flexDirection: "row",
          paddingRight: 3,
        }}
      >
        {[1, 2, 3, 4].map((item) => (
          <ShimmerPlaceholder
            key={item}
            width={76}
            height={76}
            borderRadius={8}
            style={{ marginRight: 6 }}
          />
        ))}
      </ScrollView>
    );
  }

  // No backend files: show a message instead of fake images.
  if (!files.length) {
    return (
      <View
        style={{
          minHeight: 54,
          marginTop: 12,
          paddingHorizontal: 11,
          paddingVertical: 10,
          borderRadius: 9,
          borderWidth: 1,
          borderColor: "#E8EDF3",
          borderStyle: "dashed",
          backgroundColor: COLORS.white,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <FileText
          size={17}
          color={COLORS.muted}
        />

        <Text
          style={{
            marginLeft: 8,
            flex: 1,
            color: COLORS.muted,
            fontSize: 11,
            lineHeight: 16,
            fontFamily: theme.fonts.regular,
          }}
        >
          {emptyText}
        </Text>
      </View>
    );
  }

  const visibleFiles = files.slice(0, 4);

  const remaining = Math.max(
    files.length - visibleFiles.length,
    0
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginTop: 12 }}
      contentContainerStyle={{ paddingRight: 2 }}
    >
      {visibleFiles.map((file, index) => {
        const uri = getFileUri(file);

        const showMore =
          index === visibleFiles.length - 1 &&
          remaining > 0;

        return (
          <View
            key={getFileKey(file, index)}
            style={{
              width: 76,
              height: 76,
              marginRight: 6,
              borderRadius: 8,
              overflow: "hidden",
              backgroundColor: "#EEF2F6",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {uri && isImageFile(uri) ? (
              <Image
                source={{ uri }}
                resizeMode="cover"
                style={{
                  width: "100%",
                  height: "100%",
                }}
                onError={() => {
                  // TODO: Handle expired or invalid backend image URLs.
                  // Ask backend team to verify the returned image URL.
                }}
              />
            ) : (
              <View
                style={{
                  flex: 1,
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingHorizontal: 5,
                }}
              >
                <FileText
                  size={24}
                  color={COLORS.secondary}
                />

                <Text
                  numberOfLines={1}
                  style={{
                    marginTop: 5,
                    color: COLORS.secondary,
                    fontSize: 9,
                    fontFamily: theme.fonts.medium,
                  }}
                >
                  {file?.docTypeName ||
                    file?.name ||
                    file?.fileName ||
                    "Document"}
                </Text>
              </View>
            )}

            {showMore && (
              <View
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  left: 0,
                  backgroundColor: "rgba(16,27,39,0.68)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{
                    color: COLORS.white,
                    fontSize: 17,
                    fontFamily: theme.fonts.bold,
                  }}
                >
                  +{remaining}
                </Text>
              </View>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
};

// =====================================================
// REVIEW CARD
// =====================================================

const ReviewCard = ({
  title,
  Icon,
  files = [],
  completed,
  statusLabel,
  emptyText,
  onEdit,
  loading,
}) => {
  return (
    <View
      style={{
        padding: 12,
        marginBottom: 11,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.surface,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {/* ICON */}
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: "#F0F3F7",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
          }}
        >
          <Icon
            size={19}
            color="#52647B"
            strokeWidth={1.8}
          />
        </View>

        {/* TITLE + STATUS */}
        <View style={{ flex: 1 }}>
          <Text
            numberOfLines={1}
            style={{
              color: COLORS.text,
              fontSize: 13,
              fontFamily: theme.fonts.semiBold,
            }}
          >
            {title}
          </Text>

          <View style={{ marginTop: 5 }}>
            {loading ? (
              <ShimmerPlaceholder
                width={112}
                height={10}
                borderRadius={5}
              />
            ) : (
              <Text
                style={{
                  color: COLORS.secondary,
                  fontSize: 11,
                  fontFamily: theme.fonts.regular,
                }}
              >
                {statusLabel}
              </Text>
            )}
          </View>
        </View>

        {/* EDIT BUTTON */}
        {loading ? (
          <ShimmerPlaceholder
            width={58}
            height={30}
            borderRadius={8}
          />
        ) : (
          typeof onEdit === "function" && (
            <TouchableOpacity
              onPress={onEdit}
              activeOpacity={0.75}
              hitSlop={{
                top: 8,
                bottom: 8,
                left: 8,
                right: 8,
              }}
              style={{
                minWidth: 66,
                height: 32,
                paddingHorizontal: 10,
                borderRadius: 9,
                borderWidth: 1,
                borderColor: "#FFD0B9",
                backgroundColor: COLORS.orangeLight,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginLeft: 6,
              }}
            >
              <Pencil
                size={12}
                color={COLORS.orangeDark}
                strokeWidth={2}
              />

              <Text
                style={{
                  marginLeft: 5,
                  color: COLORS.orangeDark,
                  fontSize: 11,
                  fontFamily: theme.fonts.bold,
                }}
              >
                Edit
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      {/* FILES / BACKEND MESSAGE / SKELETON */}
      <FileThumbnailList
        files={files}
        emptyText={emptyText}
        loading={loading}
      />
    </View>
  );
};

// =====================================================
// REVIEW INFORMATION
// =====================================================

const ReviewInformation = ({
  job,
  data = {},
  verificationSummary,
  onEditStep,
  isLoading = false,
  isFetching = false,
}) => {
  // Preserve existing loading flow.
  const loading = isLoading || isFetching;

  // Supports RTK Query and unwrapped API responses.
  const summary =
    verificationSummary?.data ||
    verificationSummary ||
    data?.data ||
    data ||
    {};

  const photos = summary?.photos || {};
  const documents = summary?.documents || {};
  const witness = summary?.witnessDetails || {};

  // ===================================================
  // 1. CUSTOMER VERIFICATION
  // ===================================================

  /*
   * Backend field expected:
   * photos.verificationPhotos.items
   *
   * IMPORTANT:
   * photos.sitePhotos.items is a separate field.
   * Do not silently mix site photos with verification photos.
   *
   * TODO:
   * Confirm with backend team whether sitePhotos should
   * also be included in Customer Verification.
   */

  const hasVerificationPhotosField =
    hasBackendField(photos, "verificationPhotos") &&
    hasBackendField(
      photos?.verificationPhotos,
      "items"
    );

  const customerVerificationFiles = useMemo(
    () =>
      uniqueFiles(
        photos?.verificationPhotos?.items
      ),
    [photos?.verificationPhotos?.items]
  );

  const customerVerificationMessage =
    !hasVerificationPhotosField
      ? "Backend field not received. Please confirm photos.verificationPhotos.items with the backend team."
      : "No customer verification photos uploaded.";

  const customerVerificationCompleted =
    photos?.verificationPhotos?.completed === true ||
    summary?.verificationDetails?.completed === true;

  // ===================================================
  // 2. SUPPORT DOCUMENT
  // ===================================================

  /*
   * Backend field expected:
   * documents.items
   *
   * Shared API response:
   * documents.completed = false
   * documents.count = 0
   * documents.items = []
   *
   * TODO:
   * If backend changes the response field,
   * update this mapping.
   */

  const hasDocumentsField =
    hasBackendField(documents, "items");

  const supportDocumentFiles = useMemo(
    () => uniqueFiles(documents?.items),
    [documents?.items]
  );

  const supportDocumentMessage =
    !hasDocumentsField
      ? "Backend field not received. Please confirm documents.items with the backend team."
      : "No supporting documents uploaded.";

  const documentsCompleted =
    documents?.completed === true;

  // ===================================================
  // 3. WITNESS VERIFICATION
  // ===================================================

  /*
   * Backend fields expected:
   * witnessDetails.photos
   * witnessDetails.documents
   * witnessDetails.signatures
   *
   * Shared API response included:
   * - photos with imageUrl
   * - documents with docUrl
   * - signatures with imageUrl
   *
   * TODO:
   * Confirm these field names with backend team.
   */

  const hasWitnessPhotos =
    hasBackendField(witness, "photos");

  const hasWitnessDocuments =
    hasBackendField(witness, "documents");

  const hasWitnessSignatures =
    hasBackendField(witness, "signatures");

  const hasWitnessAttachmentFields =
    hasWitnessPhotos ||
    hasWitnessDocuments ||
    hasWitnessSignatures;

  const witnessFiles = useMemo(
    () =>
      uniqueFiles([
        ...asArray(witness?.photos),
        ...asArray(witness?.documents),
        ...asArray(witness?.signatures),
      ]),
    [
      witness?.photos,
      witness?.documents,
      witness?.signatures,
    ]
  );

  const witnessMessage =
    !hasWitnessAttachmentFields
      ? "Backend witness attachment fields not received. Please confirm photos, documents and signatures with the backend team."
      : "No witness files uploaded.";

  const witnessCompleted =
    witness?.completed === true ||
    witness?.agreed === true;

  // ===================================================
  // STATUS LABELS
  // ===================================================

  const customerStatusLabel =
    customerVerificationFiles.length > 0
      ? `${formatCount(
          customerVerificationFiles.length,
          "Photo",
          "Photos"
        )} Uploaded`
      : customerVerificationCompleted
        ? "Completed"
        : !hasVerificationPhotosField
          ? "Backend Field Missing"
          : "No Photos Uploaded";

  const documentStatusLabel =
    supportDocumentFiles.length > 0
      ? `${formatCount(
          supportDocumentFiles.length,
          "Document",
          "Documents"
        )} Uploaded`
      : documentsCompleted
        ? "Completed"
        : !hasDocumentsField
          ? "Backend Field Missing"
          : "No Documents Uploaded";

  const witnessStatusLabel =
    witnessCompleted
      ? "Completed"
      : witnessFiles.length > 0
        ? `${formatCount(
            witnessFiles.length,
            "File",
            "Files"
          )} Uploaded`
        : !hasWitnessAttachmentFields
          ? "Backend Fields Missing"
          : "Pending";

  // ===================================================
  // UI
  // ===================================================

  return (
    <View
      style={{
        marginTop: theme.spacing.lg,
        width: "100%",
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: "#FFE2D2",
        borderRadius: 18,
        padding: 14,
      }}
    >
      {/* REVIEW HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 5,
        }}
      >
        <ClipboardList
          size={20}
          color="#34445A"
          strokeWidth={1.8}
        />

        <Text
          style={{
            marginLeft: 8,
            color: COLORS.text,
            fontSize: 15,
            fontFamily: theme.fonts.semiBold,
          }}
        >
          Review Details
        </Text>
      </View>

      <Text
        style={{
          color: "#687282",
          fontSize: 12,
          lineHeight: 18,
          fontFamily: theme.fonts.regular,
          marginBottom: 15,
        }}
      >
        Please confirm all information is accurate before final submission.
      </Text>

      {/* ============================================= */}
      {/* 1. CUSTOMER VERIFICATION */}
      {/* ============================================= */}

      <ReviewCard
        title="Customer Verification"
        Icon={ImageIcon}
        files={customerVerificationFiles}
        completed={customerVerificationCompleted}
        statusLabel={customerStatusLabel}
        emptyText={customerVerificationMessage}
        loading={loading}
        onEdit={() => onEditStep?.(2)}
      />

      {/* ============================================= */}
      {/* 2. SUPPORT DOCUMENT */}
      {/* Always keep this section visible. */}
      {/* ============================================= */}

      <ReviewCard
        title="Support Document"
        Icon={FileText}
        files={supportDocumentFiles}
        completed={documentsCompleted}
        statusLabel={documentStatusLabel}
        emptyText={supportDocumentMessage}
        loading={loading}
        onEdit={() => onEditStep?.(3)}
      />

      {/* ============================================= */}
      {/* 3. WITNESS VERIFICATION */}
      {/* ============================================= */}

      <ReviewCard
        title="Witness Verification"
        Icon={Users}
        files={witnessFiles}
        completed={witnessCompleted}
        statusLabel={witnessStatusLabel}
        emptyText={witnessMessage}
        loading={loading}
        onEdit={() => onEditStep?.(4)}
      />
    </View>
  );
};

export default memo(ReviewInformation);
