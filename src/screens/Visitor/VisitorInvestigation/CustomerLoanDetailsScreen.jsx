
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";

import {
  ArrowLeft,
  Bell,
  ClipboardList,
  Pencil,
  Eye,
  FileText,
  FileImage,
  Building2,
  BriefcaseBusiness,
  IndianRupee,
  CalendarDays,
  MapPin,
} from '../../../components/common/HugeiconsCompat.jsx';

import { theme } from "../../../theme";
import EditLoanDetailsBottomSheet from "./components/EditLoanDetailsBottomSheet";
import BackButtonLinerGradint from "../../../components/common/BackButton/BackButtonLinerGradint";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const DEFAULT_LOAN_DETAILS = {
  employmentType: "Salaried person",
  companyName: "Infosys Limited",
  designation: "Software Engineering",
  monthlyIncome: 65000,
  experience: 5,
  pinCode: "560001",
};

const DEFAULT_DOCUMENTS = [
  {
    id: "pan",
    title: "PAN Card",
    fileName: "pan_card.jpg",
    size: "450 KB",
    uploadedAt: "Today, 10:24 AM",
    status: "Uploaded",
    type: "image/jpeg",
    uri: null,
  },
  {
    id: "aadhaar",
    title: "Aadhaar Card",
    fileName: "aadhaar_card.jpg",
    size: "320 KB",
    uploadedAt: "Today, 10:24 AM",
    status: "Uploaded",
    type: "image/jpeg",
    uri: null,
  },
  {
    id: "salary",
    title: "Salary Slips",
    fileName: "salary_slip.pdf",
    size: "1.2 MB",
    uploadedAt: "Today, 10:28 AM",
    status: "Uploaded",
    type: "application/pdf",
    uri: null,
  },
  {
    id: "bank",
    title: "Bank Statement",
    fileName: "bank_statement.pdf",
    size: "980 KB",
    uploadedAt: "Today, 10:30 AM",
    status: "Uploaded",
    type: "application/pdf",
    uri: null,
  },
  {
    id: "address",
    title: "Address Proof",
    fileName: "utility_bill.jpg",
    size: "410 KB",
    uploadedAt: "Today, 10:32 AM",
    status: "Uploaded",
    type: "image/jpeg",
    uri: null,
  },
];

const CustomerLoanDetailsScreen = ({ navigation, route }) => {

   const insets = useSafeAreaInsets();
  const [editVisible, setEditVisible] = useState(false);

  const [loanDetails, setLoanDetails] = useState({
    ...DEFAULT_LOAN_DETAILS,
    ...(route?.params?.loanDetails || {}),
  });

  const documents =
    route?.params?.documents || DEFAULT_DOCUMENTS;

  const handleSaveLoanDetails = async updatedDetails => {
    // Connect your update loan details API here.
    // Example:
    // await updateLoanDetails(updatedDetails).unwrap();

    setLoanDetails(prev => ({
      ...prev,
      ...updatedDetails,
    }));
  };

  const handleViewDocument = item => {
    // Open your existing CommonPreviewModal / ImagePreviewModal here.
    // Pass item.uri or item.url to your preview component.
    if (route?.params?.onViewDocument) {
      route.params.onViewDocument(item);
    }
  };

  
const renderHeader = () => (
  <BackButtonLinerGradint
    title="Customer Loan Details"
    onPress={() => navigation.goBack()}
    containerStyle={{
      paddingTop: insets.top + 8,
      paddingHorizontal: theme.spacing.xxl,
    }}
    rightComponent={
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate("visitor-get-notification-screen")
        }
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          backgroundColor: "#FFF0D8",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Bell
          size={23}
          color="#FF641F"
          strokeWidth={2.2}
          fill="#FF641F"
        />

        <View
          style={{
            position: "absolute",
            top: 5,
            right: 5,
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: "#FF3B30",
            borderWidth: 1,
            borderColor: "#FFF0D8",
          }}
        />
      </TouchableOpacity>
    }
  />
);


  const renderLoanDetails = () => {
    const rows = [
      {
        label: "Employment Type",
        value: loanDetails.employmentType,
        icon: BriefcaseBusiness,
      },
      {
        label: "Company Name",
        value: loanDetails.companyName,
        icon: Building2,
      },
      {
        label: "Designation",
        value: loanDetails.designation,
        icon: ClipboardList,
      },
      {
        label: "Monthly Income",
        value: `₹ ${Number(loanDetails.monthlyIncome || 0).toLocaleString("en-IN")}`,
        icon: IndianRupee,
      },
      {
        label: "Experience",
        value: `${loanDetails.experience} Years`,
        icon: CalendarDays,
      },
      {
        label: "Pin Code",
        value: loanDetails.pinCode,
        icon: MapPin,
      },
    ];

    return (
      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 18,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: "#FFF1E8",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 12,
            }}
          >
            <ClipboardList size={18} color="#FF6428" />
          </View>

          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 14,
                color: "#172033",
                fontFamily: theme.fonts.semiBold,
              }}
            >
              Loan Details
            </Text>
            <Text
              style={{
                fontSize: 11,
                color: "#888888",
                fontFamily: theme.fonts.regular,
                marginTop: 2,
              }}
            >
              Keep adding or editing details
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setEditVisible(true)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingVertical: 8,
              paddingLeft: 8,
            }}
          >
            <Pencil size={15} color="#FF6428" />
            <Text
              style={{
                color: "#FF6428",
                fontSize: 13,
                fontFamily: theme.fonts.semiBold,
                marginLeft: 5,
              }}
            >
              Edit
            </Text>
          </TouchableOpacity>
        </View>

        {rows.map((item, index) => (
          <View
            key={item.label}
            style={{
              minHeight: 53,
              borderRadius: 12,
              backgroundColor: "#F7F7F8",
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 10,
              marginBottom: index === rows.length - 1 ? 0 : 12,
            }}
          >
            <View
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: "#FFF2E9",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Text
                style={{
                  color: "#FF6428",
                  fontSize: 13,
                  fontFamily: theme.fonts.semiBold,
                }}
              >
                {index + 1}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: "#26364A",
                  fontSize: 13,
                  fontFamily: theme.fonts.regular,
                }}
              >
                {item.label} <Text style={{ color: "#EF4444" }}>*</Text>
              </Text>
              <Text
                style={{
                  color: "#344054",
                  fontSize: 12,
                  fontFamily: theme.fonts.semiBold,
                  marginTop: 3,
                }}
              >
                {item.value || "—"}
              </Text>
            </View>
          </View>
        ))}
      </View>
    );
  };

  const renderDocumentItem = item => {
    const isImage = item.type?.startsWith("image/");
    const imageUri = item.thumbnail || item.uri || item.url;

    return (
      <View
        key={item.id}
        style={{
          minHeight: 96,
          backgroundColor: "#FFFFFF",
          borderRadius: 17,
          padding: 12,
          marginBottom: 10,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 84,
            height: 58,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#DFE6EF",
            backgroundColor: "#F8FAFC",
            overflow: "hidden",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {isImage && imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={{ width: "100%", height: "100%" }}
              resizeMode="cover"
            />
          ) : (
            <FileText size={27} color="#9AAAC0" />
          )}
        </View>

        <View
          style={{
            flex: 1,
            marginLeft: 10,
            minWidth: 0,
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              color: "#172033",
              fontSize: 13,
              fontFamily: theme.fonts.semiBold,
            }}
          >
            {item.title || item.category || "Document"}
          </Text>

          <Text
            numberOfLines={1}
            style={{
              color: "#91A0B5",
              fontSize: 11,
              fontFamily: theme.fonts.regular,
              marginTop: 3,
            }}
          >
            {item.fileName || item.name || "Uploaded file"}
          </Text>

          <Text
            style={{
              color: "#91A0B5",
              fontSize: 10,
              fontFamily: theme.fonts.regular,
              marginTop: 3,
            }}
          >
            {item.size || ""}
          </Text>
        </View>

        <View
          style={{
            width: 104,
            alignItems: "flex-start",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              paddingHorizontal: 9,
              paddingVertical: 4,
              borderRadius: 20,
              backgroundColor: "#E5F8EF",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "#00A66A",
                fontSize: 10,
                fontFamily: theme.fonts.semiBold,
              }}
            >
              ✓ {item.status || "Uploaded"}
            </Text>
          </View>

          <Text
            numberOfLines={1}
            style={{
              color: "#91A0B5",
              fontSize: 10,
              fontFamily: theme.fonts.regular,
              marginTop: 5,
            }}
          >
            {item.uploadedAt || ""}
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => handleViewDocument(item)}
          style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            backgroundColor: "#FFF5EB",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: 4,
          }}
        >
          <Eye size={17} color="#FF6428" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F8F7" }}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFF9F2"
      />

      {renderHeader()}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 4,
          paddingBottom: 28,
        }}
      >
        {renderLoanDetails()}

        {documents.map(renderDocumentItem)}
      </ScrollView>

      <EditLoanDetailsBottomSheet
        visible={editVisible}
        onClose={() => setEditVisible(false)}
        initialValues={loanDetails}
        onSave={handleSaveLoanDetails}
      />
    </View>
  );
};

export default CustomerLoanDetailsScreen;
