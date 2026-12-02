
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import     NewCustomBottomSheet  from "../../../../components/common/Modal/NewCustomBottomSheet";
import { theme } from "../../../../theme";
import { Check } from '../../../../components/common/HugeiconsCompat.jsx';

const EditLoanDetailsBottomSheet = ({
  visible,
  onClose,
  initialValues = {},
  onSave,
}) => {
  const [form, setForm] = useState({
    employmentType: "",
    companyName: "",
    designation: "",
    monthlyIncome: "",
    experience: "",
    pinCode: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible) {
      setForm({
        employmentType: initialValues.employmentType || "",
        companyName: initialValues.companyName || "",
        designation: initialValues.designation || "",
        monthlyIncome: String(initialValues.monthlyIncome || ""),
        experience: String(initialValues.experience || ""),
        pinCode: String(initialValues.pinCode || ""),
      });
      setErrors({});
    }
  }, [visible, initialValues]);

  const updateField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.employmentType.trim()) {
      nextErrors.employmentType = "Please enter employment type";
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = "Please enter company name";
    }
    if (!form.designation.trim()) {
      nextErrors.designation = "Please enter designation";
    }
    if (!form.monthlyIncome.trim()) {
      nextErrors.monthlyIncome = "Please enter monthly income";
    }
    if (!form.experience.trim()) {
      nextErrors.experience = "Please enter experience";
    }
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      nextErrors.pinCode = "Enter a valid 6-digit pin code";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = async () => {
    Keyboard.dismiss();

    if (!validate()) return;

    try {
      setLoading(true);
      await onSave?.({
        ...form,
        monthlyIncome: Number(form.monthlyIncome),
        experience: Number(form.experience),
        pinCode: form.pinCode.trim(),
      });
      onClose?.();
    } catch (error) {
      console.log("Update loan details error:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderField = (label, key, placeholder, keyboardType = "default") => (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          color: theme.colors.navy900 || "#172033",
          fontSize: 13,
          fontFamily: theme.fonts.medium,
          marginBottom: 7,
        }}
      >
        {label} <Text style={{ color: "#F04444" }}>*</Text>
      </Text>

      <TextInput
        value={form[key]}
        onChangeText={value => updateField(key, value)}
        placeholder={placeholder}
        placeholderTextColor="#9AA8BA"
        keyboardType={keyboardType}
        style={{
          height: 48,
          borderWidth: 1,
          borderColor: errors[key] ? "#EF4444" : "#DFE6EF",
          borderRadius: 12,
          paddingHorizontal: 14,
          backgroundColor: "#FAFBFD",
          color: "#172033",
          fontSize: 14,
          fontFamily: theme.fonts.regular,
        }}
      />

      {!!errors[key] && (
        <Text style={{ color: "#EF4444", fontSize: 11, marginTop: 5 }}>
          {errors[key]}
        </Text>
      )}
    </View>
  );

  return (
    <NewCustomBottomSheet
      visible={visible}
      onClose={onClose}
      sheetheading="Edit Loan Details"
      heightPercent={0.85}
      showHeader
      showDragHandle
      enableDrag
      closeOnBackdrop
      closeOnDragDown
      contentStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
    >
      <View style={{ paddingTop: 8 }}>
        {renderField("Employment Type", "employmentType", "e.g. Salaried person")}
        {renderField("Company Name", "companyName", "Enter company name")}
        {renderField("Designation", "designation", "Enter designation")}
        {renderField("Monthly Income", "monthlyIncome", "Enter monthly income", "numeric")}
        {renderField("Experience (Years)", "experience", "Enter experience", "numeric")}
        {renderField("Pin Code", "pinCode", "Enter 6-digit pin code", "numeric")}

        <TouchableOpacity
          activeOpacity={0.85}
          disabled={loading}
          onPress={handleSave}
          style={{
            height: 54,
            borderRadius: 14,
            backgroundColor: "#FF762B",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            marginTop: 6,
          }}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Check size={18} color="#FFFFFF" strokeWidth={2.5} />
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 15,
                  fontFamily: theme.fonts.semiBold,
                  marginLeft: 8,
                }}
              >
                Save Changes
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </NewCustomBottomSheet>
  );
};

export default EditLoanDetailsBottomSheet;
