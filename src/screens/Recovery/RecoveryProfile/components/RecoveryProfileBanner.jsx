
import React, {
  useState,
  useCallback,
} from "react";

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
} from '../../../../components/common/HugeiconsCompat.jsx';

import {
  launchCamera,
  launchImageLibrary,
} from "react-native-image-picker";

import {
  useUploadRecoveryProfileImageMutation, 
} from "../../../../redux/features/recovery/recoveryApi.js";

import {
  theme,
} from "../../../../theme/index.js";

import UploadBottomSheet from "../../../../components/common/Modal/UploadBottomSheet.jsx";

import VisitorProfileBannerSkeleton from "./RecoveryProfileBannerSkeleton.jsx";

const RecoveryLogoutButton = ({
  user,
  loading = false,
}) => {
  const [sheetVisible, setSheetVisible] = useState(false);

  const [localProfileImage, setLocalProfileImage] = useState(null);

  const [
    uploadProfileImage,
    { isLoading: uploading },
  ] = useUploadRecoveryProfileImageMutation();

  if (loading) {
    return <VisitorProfileBannerSkeleton />;
  }

  // USER INFORMATION
  const basicInformation =
    user?.basicInformation || {};

  const employmentInformation =
    user?.employmentInformation || {};

  const profile =
    user?.profile || {};

  // PROFILE IMAGE
  const profileImage =
    localProfileImage ||
    (
      typeof profile?.profileImage?.url === "string" &&
      profile.profileImage.url.trim()
        ? profile.profileImage.url
        : null
    );

  // USER DATA
  const fullName =
    basicInformation?.fullName ||
    user?.fullName ||
    "—";

  const designation =
    employmentInformation?.designation ||
    user?.designation ||
    "—";

  const employeeId =
    basicInformation?.employeeId ||
    user?.employeeId ||
    "—";

  // IMAGE UPLOAD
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

        const response = await uploadProfileImage({
          uri: image.uri,
          name: image.fileName || "profile-image.jpg",
          type: image.type || "image/jpeg",
        }).unwrap();

        if (response?.success && response?.data?.uri) {
          setLocalProfileImage(response.data.uri);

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
    [uploadProfileImage]
  );

  // CAMERA
  const openCamera = useCallback(() => {
    handleImageSelection(() =>
      launchCamera({
        mediaType: "photo",
        cameraType: "front",
        quality: 0.8,
        saveToPhotos: false,
      })
    );
  }, [handleImageSelection]);

  // GALLERY
  const openGallery = useCallback(() => {
    handleImageSelection(() =>
      launchImageLibrary({
        mediaType: "photo",
        selectionLimit: 1,
        quality: 0.8,
      })
    );
  }, [handleImageSelection]);

  return (
    <>
      <View
        style={{
          width: "100%",
          backgroundColor: theme.colors.white,
          borderRadius: 16,
          paddingTop: 24,
          paddingBottom: 22,
          paddingHorizontal: 16,
          alignItems: "center",
          marginBottom: theme.spacing.xl,
        }}
      >
        {/* PROFILE IMAGE */}
        <View
          style={{
            width: 96,
            height: 96,
            borderRadius: 48,
            borderWidth: 4,
            borderColor: "#FFB49F",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              width: 84,
              height: 84,
              borderRadius: 42,
              backgroundColor: "#172235",
              overflow: "hidden",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {profileImage ? (
              <Image
                source={{
                  uri: profileImage,
                }}
                resizeMode="cover"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 42,
                }}
              />
            ) : (
              <>
                {/* DEFAULT AVATAR HEAD */}
                <View
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    backgroundColor: "#3D4B60",
                    position: "absolute",
                    top: 15,
                  }}
                />

                {/* DEFAULT AVATAR BODY */}
                <View
                  style={{
                    width: 56,
                    height: 29,
                    borderTopLeftRadius: 30,
                    borderTopRightRadius: 30,
                    backgroundColor: "#3D4B60",
                    position: "absolute",
                    bottom: 10,
                  }}
                />
              </>
            )}
          </View>

          {/* EDIT PROFILE IMAGE */}
          <TouchableOpacity
            activeOpacity={0.8}
            disabled={uploading}
            onPress={() => setSheetVisible(true)}
            style={{
              position: "absolute",
              right: -3,
              bottom: -2,
              width: 27,
              height: 27,
              borderRadius: 14,
              backgroundColor: "#FF6426",
              borderWidth: 2,
              borderColor: theme.colors.white,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {uploading ? (
              <ActivityIndicator
                size="small"
                color="#FFFFFF"
              />
            ) : (
              <Camera
                size={14}
                color="#FFFFFF"
                strokeWidth={2.4}
              />
            )}
          </TouchableOpacity>
        </View>

        {/* NAME */}
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={{
            marginTop: 13,
            textAlign: "center",
            color: "#172033",
            fontSize: 16,
            fontFamily: theme.fonts.semiBold,
          }}
        >
          {fullName}
        </Text>

        {/* DESIGNATION */}
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={{
            marginTop: 4,
            textAlign: "center",
            color: "#747780",
            fontSize: 12,
            fontFamily: theme.fonts.regular,
          }}
        >
          {designation}
        </Text>

        {/* EMPLOYEE ID */}
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={{
            marginTop: 3,
            textAlign: "center",
            color: "#747780",
            fontSize: 11,
            fontFamily: theme.fonts.regular,
          }}
        >
          Employee ID: {employeeId}
        </Text>
      </View>

      {/* UPLOAD BOTTOM SHEET */}
      <UploadBottomSheet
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

export default RecoveryLogoutButton;
