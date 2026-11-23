
import React, { memo } from "react";
import { View } from "react-native";
import InlineRetry from "../../../../components/common/RetryScreen/InlineRetry";

const CustomerDetailRetry = ({ onRetry, loading }) => {
  return (
    <View style={{ marginHorizontal: 16, marginTop: 15 }}>
      <InlineRetry
        title="Unable to load customer details"
        description="We couldn't fetch customer information. Please try again."
        buttonText="Retry"
        loading={loading}
        onRetry={onRetry}
        containerStyle={{
          borderRadius: 16,
          paddingVertical: 28,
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

export default memo(CustomerDetailRetry);
