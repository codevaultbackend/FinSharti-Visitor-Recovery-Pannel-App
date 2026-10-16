import React, { memo } from "react";

import {
  View,
  Text,
} from "react-native";
import { theme } from "../../../../theme";

 

const SectionHeader = ({
  title,
  rightText,
}) => {

  return (

    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        marginBottom: theme.spacing.lg,
        marginTop: theme.spacing.sm,
      }}
    >

      {/* ================= TITLE ================= */}

      <Text
        style={{
          color: theme.colors.black,

          fontSize: theme.typography.b2 ,

          fontFamily: theme.fonts.semiBold,

         

          letterSpacing: 0.5,
        }}
      >
        {title}
      </Text>

      {/* ================= RIGHT TEXT ================= */}

      {!!rightText && (

        <Text
          style={{
            color: theme.colors.gray900,

            fontSize: theme.typography.caption,

            fontFamily: theme.fonts.bold,

            
          }}
        >
          {rightText}
        </Text>

      )}

    </View>

  );

};

export default memo(SectionHeader);