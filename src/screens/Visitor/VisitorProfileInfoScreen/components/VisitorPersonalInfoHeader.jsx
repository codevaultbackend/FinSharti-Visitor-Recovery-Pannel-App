import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { ArrowLeft } from '../../../../components/common/HugeiconsCompat.jsx';

const PersonalInfoHeader = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onBack}
        activeOpacity={0.8}
        style={styles.backButton}
      >
        <ArrowLeft size={25} color="#111827" />
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text style={styles.title}>
          Personal Information
        </Text>

        <Text style={styles.subtitle}>
          Your Profile Details
        </Text>
      </View>
    </View>
  );
};

export default PersonalInfoHeader;

const styles = StyleSheet.create({
  container: {
    height: 68,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  backButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  titleContainer: {
    flex: 1,
    alignItems: "center",
    marginRight: 52,
  },

  title: {
    fontSize: 21,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    fontSize: 13,
    color: "#667085",
    marginTop: 3,
  },
});