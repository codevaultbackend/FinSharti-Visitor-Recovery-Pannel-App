import React from "react";
import CommonProfileIdentityCard from "../../../components/common/ProfileIdentity/CommonProfileIdentityCard";

const ProfileIdentityCard = ({
  variant = "kyc",
  verification,
  loading,
  profileImage,
  onEditProfileImage,
}) => {
  return (
    <CommonProfileIdentityCard
      variant={variant}
      verification={verification}
      loading={loading}
      profileImage={profileImage}
      onEditProfileImage={onEditProfileImage}
    />
  );
};

export default ProfileIdentityCard;