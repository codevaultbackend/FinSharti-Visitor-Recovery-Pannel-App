
import React, { useState, useEffect } from "react";

import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    Keyboard,
    Dimensions,
} from "react-native";

import LinearGradient from "react-native-linear-gradient";

import {
    X,
    MapPin,
    Building2,
    MapPinned,
} from "lucide-react-native";

import { theme } from "../../../../theme";

import NewCustomBottomSheet from "../../../../components/common/Modal/NewCustomBottomSheet";

const AddressEditBottomSheet = ({
    visible,
    onClose,
    initialAddress = "",
    initialCity = "",
    initialState = "",
    initialPinCode = "",
    onSave,
}) => {

    const SCREEN_HEIGHT = Dimensions.get("window").height;
    
    const SHEET_HEIGHT = Math.round(SCREEN_HEIGHT * 0.56);
    const HEADER_HEIGHT = 64;
    const CONTENT_HEIGHT = SHEET_HEIGHT - HEADER_HEIGHT;
    const [address, setAddress] = useState(initialAddress);
    const [city, setCity] = useState(initialCity);
    const [state, setState] = useState(initialState);
    const [pinCode, setPinCode] = useState(initialPinCode);

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (visible) {
            setAddress(initialAddress);
            setCity(initialCity);
            setState(initialState);
            setPinCode(initialPinCode);
            setErrors({});
        }
    }, [
        visible,
        initialAddress,
        initialCity,
        initialState,
        initialPinCode,
    ]);

    const handleSave = () => {
        Keyboard.dismiss();

        const nextErrors = {};

        if (!address.trim()) {
            nextErrors.address = "Please enter your current address";
        }

        if (!city.trim()) {
            nextErrors.city = "Please enter your city";
        }

        if (!state.trim()) {
            nextErrors.state = "Please enter your state";
        }

        if (!/^\d{6}$/.test(pinCode.trim())) {
            nextErrors.pinCode = "Enter a valid 6-digit PIN code";
        }

        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        onSave?.({
            address: address.trim(),
            city: city.trim(),
            state: state.trim(),
            pinCode: pinCode.trim(),
        });
    };

    const renderLabel = (label) => (
        <Text
            style={{
                marginBottom: 7,
                fontSize: 14,
                lineHeight: 20,
                color: "#172033",
                fontFamily: theme.fonts.medium,
            }}
        >
            {label}
            <Text style={{ color: "#FF4438" }}> *</Text>
        </Text>
    );

    const inputContainer = (error) => ({
        height: 56,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: error ? "#EF4444" : "#EDF0F4",
        backgroundColor: "#F8F9FB",
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
    });

    const inputTextStyle = {
        flex: 1,
        paddingVertical: 0,
        fontSize: 15,
        color: "#172033",
        fontFamily: theme.fonts.regular,
        includeFontPadding: false,
    };

    const renderError = (error) =>
        error ? (
            <Text
                style={{
                    marginTop: 4,
                    fontSize: 11,
                    color: "#EF4444",
                }}
            >
                {error}
            </Text>
        ) : null;

    const renderTextField = ({
        label,
        value,
        onChangeText,
        placeholder,
        icon: Icon,
        error,
        keyboardType = "default",
        maxLength,
        autoCapitalize = "words",
    }) => (
        <View style={{ flex: 1 }}>
            {renderLabel(label)}

            <View style={inputContainer(error)}>
                <Icon size={19} color="#93A5BE" />

                <TextInput
                    value={value}
                    onChangeText={(text) => {
                        onChangeText(text);

                        setErrors((previous) => ({
                            ...previous,
                            [label === "Current Address"
                                ? "address"
                                : label === "City"
                                    ? "city"
                                    : label === "State"
                                        ? "state"
                                        : "pinCode"]: undefined,
                        }));
                    }}
                    placeholder={placeholder}
                    placeholderTextColor="#91A2BB"
                    keyboardType={keyboardType}
                    maxLength={maxLength}
                    autoCapitalize={autoCapitalize}
                    style={{
                        ...inputTextStyle,
                        marginLeft: 12,
                    }}
                    returnKeyType="next"
                />
            </View>

            {renderError(error)}
        </View>
    );

    return (
        <NewCustomBottomSheet
            visible={visible}
                       onClose={onClose}
                       sheetheading="Link Bank Account"
                       showHeader
                       heightPercent={0.66}
                       sheetBg="#FFFFFF"
                       enableDrag
                       dragOnlyAtContentBottom={true}
                       showDragHandle={false}
                       closeOnBackdrop
                       closeOnDragDown
                       sheetStyle={{
                           borderTopLeftRadius: 32,
                           borderTopRightRadius: 32,
                           overflow: "visible",
                       }}
                    //    headerStyle={{
                    //        height: HEADER_HEIGHT,
                    //        minHeight: HEADER_HEIGHT,
                    //        paddingTop: 18,
                    //        paddingBottom: 5,
                    //        justifyContent: "center",
                    //        overflow: "visible",
                    //    }}
                       headingContainerStyle={{
                           flex: 1,
                           alignItems: "center",
                           justifyContent: "center",
                           paddingHorizontal: 24,
                       }}
                       headingStyle={{
                           fontSize: 16,
                           lineHeight: 22,
                           fontFamily: theme.fonts.semiBold,
                           color: "#080808",
                           textAlign: "center",
                       }}
                       closeButtonStyle={{
                           position: "absolute",
                           top: -60,
                           left: "50%",
                           marginLeft: -22,
                           width: 44,
                           height: 44,
                           borderRadius: 22,
                           backgroundColor: "#000000",
                           borderWidth: 1,
                           borderColor: "#FFFFFF",
                           alignItems: "center",
                           justifyContent: "center",
                           zIndex: 999,
                           elevation: 10,
                       }}
                       closeIconColor="#FFFFFF"
                       closeIconSize={20}
                       contentStyle={{
                           paddingHorizontal: 0,
                           paddingTop: 0,
                           paddingBottom: 0,
                           flexGrow: 0,
                       }}
        >
            {/* CLOSE BUTTON */}
     

            {/* FORM */}
            <View
                style={{
                    paddingHorizontal: 20,
                    paddingTop: 16,
                    paddingBottom: 12,
                }}
            >
                {/* CURRENT ADDRESS */}
                <View style={{ marginBottom: 14 }}>
                    {renderTextField({
                        label: "Current Address",
                        value: address,
                        onChangeText: setAddress,
                        placeholder: "Enter your complete address",
                        icon: MapPin,
                        error: errors.address,
                    })}
                </View>

                {/* CITY + STATE */}
                <View
                    style={{
                        flexDirection: "row",
                        gap: 12,
                        marginBottom: 14,
                        alignItems: "flex-start",
                    }}
                >
                    {renderTextField({
                        label: "City",
                        value: city,
                        onChangeText: setCity,
                        placeholder: "Enter city",
                        icon: Building2,
                        error: errors.city,
                    })}

                    {renderTextField({
                        label: "State",
                        value: state,
                        onChangeText: setState,
                        placeholder: "Enter state",
                        icon: Building2,
                        error: errors.state,
                    })}
                </View>

                {/* PIN CODE */}
                {renderTextField({
                    label: "Pin Code",
                    value: pinCode,
                    onChangeText: (value) =>
                        setPinCode(value.replace(/\D/g, "").slice(0, 6)),
                    placeholder: "Enter 6-digit PIN",
                    icon: MapPinned,
                    error: errors.pinCode,
                    keyboardType: "number-pad",
                    maxLength: 6,
                    autoCapitalize: "none",
                })}
            </View>

            {/* SAVE BUTTON */}
            <View
                style={{
                    paddingHorizontal: 32,
                    paddingTop: 14,
                    paddingBottom: 24,
                    backgroundColor: "#FFFFFF",
                }}
            >
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={handleSave}
                    style={{
                        height: 55,
                        borderRadius: 14,
                        overflow: "hidden",
                    }}
                >
                    <LinearGradient
                        colors={["#FF9250", "#FF7136"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={{
                            flex: 1,
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Text
                            style={{
                                fontSize: 14,
                                color: "#FFFFFF",
                                fontFamily: theme.fonts.semiBold,
                            }}
                        >
                            Save Changes
                        </Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </NewCustomBottomSheet>
    );
};

export default AddressEditBottomSheet;
