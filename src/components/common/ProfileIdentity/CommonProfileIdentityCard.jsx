import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";

import {
  Camera,
  BadgeCheck,
  CircleCheck,
  CircleX,
  UserRoundX,
} from "lucide-react-native";

import { useSelector } from "react-redux";
import {
  launchCamera,
  launchImageLibrary,
} from "react-native-image-picker";

import { theme } from "../../../theme";
import NewUploadBottomSheet from "../../common/Modal/NewUploadBottomSheet";
import { useUploadProfileImageMutation } from "../../../redux/features/customer/customerApi";

const CommonProfileIdentityCard = ({
  variant = "kyc",
  verification = {},
  loading = false,
  profileImage,
  onEditProfileImage,
  onProfileImageUpdated,
}) => {
  const user = useSelector((state) => state.auth.user);

  const [sheetVisible, setSheetVisible] = useState(false);
  const [localProfileImage, setLocalProfileImage] = useState(null);

  const [uploadProfileImage, { isLoading: uploading }] =
    useUploadProfileImageMutation();

  const isKycVerified =
    verification?.isVerification === true &&
    verification?.kycStatus === "VERIFIED";

  const isProfile = variant === "profile";
  const isVerified = isProfile || isKycVerified;

  const statusText = isProfile
    ? "Profile completed"
    : isKycVerified
      ? "KYC : Verified"
      : "KYC : Not Verified";

  const statusBg = isVerified ? "#FFF0DD" : "#FFF0EF";
  const statusBorder = isVerified ? "#FFDDBB" : "#FFB0A9";

  const avatarSize = isProfile ? 96 : 90;
  const innerSize = isProfile ? 86 : 84;

  const currentProfileImage =
    profileImage || localProfileImage || user?.profileImage || null;

  const handleImageSelection = useCallback(
    async (picker) => {
      try {
        const result = await picker();

        if (result.didCancel) {
          return;
        }

        if (result.errorCode) {
          Alert.alert(
            "Image Error",
            result.errorMessage || "Unable to select image."
          );
          return;
        }

        const image = result.assets?.[0];

        if (!image?.uri) {
          return;
        }

        setSheetVisible(false);

        const response = await uploadProfileImage({
          uri: image.uri,
          name: image.fileName || "profile-image.jpg",
          type: image.type || "image/jpeg",
        }).unwrap();

        if (response?.success && response?.data?.uri) {
          setLocalProfileImage(response.data.uri);

          onProfileImageUpdated?.(response.data.uri);

          Alert.alert(
            "Success",
            "Profile image updated successfully."
          );
        }
      } catch (error) {
        Alert.alert(
          "Upload Failed",
          error?.data?.error ||
            error?.data?.message ||
            error?.message ||
            "Unable to update profile image."
        );
      }
    },
    [uploadProfileImage, onProfileImageUpdated]
  );

  const openCamera = useCallback(
    () =>
      handleImageSelection(() =>
        launchCamera({
          mediaType: "photo",
          cameraType: "front",
          quality: 0.8,
          saveToPhotos: false,
        })
      ),
    [handleImageSelection]
  );

  const openGallery = useCallback(
    () =>
      handleImageSelection(() =>
        launchImageLibrary({
          mediaType: "photo",
          selectionLimit: 1,
          quality: 0.8,
        })
      ),
    [handleImageSelection]
  );

  return (
    <>
      <View
        style={{
          width: "100%",
          minHeight: isProfile ? 220 : undefined,
          paddingHorizontal: 16,
          paddingVertical: isProfile ? 24 : 28,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: isVerified ? "#FCEDD6" : "#FFF0EF",
          borderRadius: 16,
          borderWidth: 1,
          borderColor: isVerified ? "#FFFFFF" : "#F04444",
          ...(isProfile ? {} : theme.shadows.card),
        }}
      >
        {/* AVATAR */}
        <View
          style={{
            width: avatarSize,
            height: avatarSize,
            borderRadius: avatarSize / 2,
            borderWidth: 3,
            borderColor: isVerified ? "#FFA68C" : "#FFB0A9",
            backgroundColor: "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              width: innerSize,
              height: innerSize,
              borderRadius: innerSize / 2,
              overflow: "hidden",
              backgroundColor: isVerified ? "#131B2C" : "#BC2025",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {currentProfileImage ? (
              <Image
                source={{ uri: currentProfileImage }}
                resizeMode="cover"
                style={{ width: "100%", height: "100%" }}
              />
            ) : isVerified ? (
              <View
                style={{
                  width: "100%",
                  height: "100%",
                  alignItems: "center",
                  backgroundColor: "#131B2C",
                }}
              >
                <View
                  style={{
                    position: "absolute",
                    top: isProfile ? 15 : 18,
                    width: isProfile ? 28 : 30,
                    height: isProfile ? 28 : 30,
                    borderRadius: isProfile ? 14 : 15,
                    backgroundColor: isProfile ? "#354359" : "#010102",
                  }}
                />

                <View
                  style={{
                    position: "absolute",
                    bottom: isProfile ? 10 : 12,
                    width: 54,
                    height: isProfile ? 25 : 24,
                    borderTopLeftRadius: 28,
                    borderTopRightRadius: 28,
                    backgroundColor: isProfile ? "#354359" : "#2E3A50",
                  }}
                />
              </View>
            ) : (
              <UserRoundX
                size={44}
                color="#FFFFFF"
                strokeWidth={1.7}
              />
            )}
          </View>

          {/* CAMERA BUTTON */}
          <TouchableOpacity
            activeOpacity={0.8}
            disabled={uploading}
            onPress={() => {
              onEditProfileImage?.();
              setSheetVisible(true);
            }}
            accessibilityRole="button"
            accessibilityLabel="Change profile photo"
            style={{
              position: "absolute",
              right: -4,
              bottom: -4,
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: "#FF6338",
              borderWidth: 2,
              borderColor: "#FFFFFF",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {uploading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Camera size={14} color="#FFFFFF" strokeWidth={2} />
            )}
          </TouchableOpacity>
        </View>

        {/* NAME */}
        <Text
          numberOfLines={2}
          style={{
            marginTop: isProfile ? 14 : 8,
            textAlign: "center",
            color: "#172033",
            fontSize: isProfile ? 16 : 18,
            lineHeight: isProfile ? 23 : 28,
            fontFamily: theme.fonts.bold,
          }}
        >
          {user?.fullName || "-"}
        </Text>

        {/* STATUS */}

{/* STATUS BADGE */}
{!loading && (
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      marginTop: 8,
      paddingHorizontal: isProfile ? 10 : 11,
      paddingVertical: 5,
      borderRadius: 30,
      borderWidth: 1,
      borderColor: isProfile
        ? "#FFE0BD"
        : isKycVerified
          ? "#9BE6C0"
          : "#FFB0A9",
      backgroundColor: isProfile
        ? "#FFF0DD"
        : isKycVerified
          ? "#E5F8EE"
          : "#FFF0EF",
    }}
  >
    {isProfile ? (
      <CircleCheck
        size={12}
        color="#FF6338"
        fill="#FF6338"
        stroke="#FFFFFF"
        strokeWidth={2}
      />
    ) : isKycVerified ? (
      <BadgeCheck
        size={13}
        color="#008F55"
        fill="#008F55"
        stroke="#E5F8EE"
        strokeWidth={2}
      />
    ) : (
      <CircleX
        size={13}
        color="#C82025"
        strokeWidth={1.8}
      />
    )}

    <Text
      style={{
        marginLeft: 5,
        color: isProfile
          ? "#FF6338"
          : isKycVerified
            ? "#008F55"
            : "#AF0505",
        fontSize: 12,
        lineHeight: 16,
        fontFamily: theme.fonts.semiBold,
      }}
    >
      {statusText}
    </Text>
  </View>
)}

      </View>

      {/* COMMON BOTTOM SHEET */}
      <NewUploadBottomSheet
        sheetVisible={sheetVisible}
        setSheetVisible={setSheetVisible}
        openCamera={openCamera}
        openGallery={openGallery}
        documentTitle="Profile Photo"
        type="photo"
      />
    </>
  );
};

export default CommonProfileIdentityCard;