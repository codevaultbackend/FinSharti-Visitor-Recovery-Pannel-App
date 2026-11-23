
import React, { memo } from "react";
import { View } from "react-native";

import InlineRetry from "../../../../components/common/RetryScreen/InlineRetry";

const RecoveryHomeScreenRetry = ({
  onRetry,
  loading = false,
}) => {
  return (
    <View
      style={{
        marginHorizontal: 4,
        marginTop: 8,
        marginBottom: 12,
      }}
    >
      <InlineRetry
        title="Unable to load schedule"
        description="We couldn't fetch your recovery dashboard data. Please try again."
        buttonText="Retry"
        loading={loading}
        onRetry={onRetry}
        containerStyle={{
          borderRadius: 16,
          paddingVertical: 24,
          paddingHorizontal: 20,
          borderColor: "#EEEEEE",
        }}
        buttonContainerStyle={{
          width: 145,
        }}
      />
    </View>
  );
};

export default memo(RecoveryHomeScreenRetry);
