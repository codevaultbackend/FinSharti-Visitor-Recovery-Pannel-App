import React from "react";
import CommonProfileIdentityCard from "../../../components/common/ProfileIdentity/CommonProfileIdentityCard";
import ProfileBannerSkeleton from "./ProfileBannerSkeleton.jsx";
import InlineRetry from "../../../components/common/RetryScreen/InlineRetry.jsx";

const ProfileBanner = ({
  verification,
  loading,
  refetch,
  error,
  profileImage,
  onEditProfileImage,
}) => {
  if (loading) {
    return <ProfileBannerSkeleton />;
  }

  if (error) {
    return (
      <InlineRetry
        title="Unable to load profile"
        description="Tap below to refresh your profile."
        loading={loading}
        onRetry={refetch}
        containerStyle={{
          backgroundColor: "transparent",
          borderWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          paddingHorizontal: 0,
          paddingVertical: 0,
        }}
      />
    );
  }

  return (
    <CommonProfileIdentityCard
      variant="kyc"
      verification={verification}
      profileImage={profileImage}
      onEditProfileImage={onEditProfileImage}
    />
  );
};

export default ProfileBanner;