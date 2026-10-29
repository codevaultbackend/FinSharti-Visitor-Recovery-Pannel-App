
import React, { useCallback } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Linking,
    Alert,
    StatusBar,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import {
    Bot,
    Ticket,
    Headphones,
    Phone,
    Mail,
    MessageCircle,
    ChevronRight,
} from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";


import NewFlowCommonHeader from "../../components/common/BackButton/NewFlowCommonHeader";
import { theme } from "../../theme";


const COLORS = {
    background: "#FDF0D9",
    white: "#FFFFFF",
    primary: "#F45B16",
    iconBackground: "#FFF0DA",
    text: "#111827",
    secondary: "#7185A5",
    divider: "#EDF0F5",
};

const HelpSupportScreen = ({
    onLiveChatPress,
    onRaiseTicketPress,
}) => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    const openLink = useCallback(async (url) => {
        try {
            await Linking.openURL(url);
        } catch (error) {
            Alert.alert(
                "Unable to open",
                "Please try again later."
            );
        }
    }, []);

    const handleLiveChat = () => {
        if (onLiveChatPress) {
            onLiveChatPress();
            return;
        }

        Alert.alert(
            "Live Chat",
            "Live chat will be available soon."
        );
    };

    const handleRaiseTicket = () => {
        if (onRaiseTicketPress) {
            onRaiseTicketPress();
            return;
        }


         navigation.navigate('raise-support-ticket')
        // Alert.alert(
        //     "Raise Ticket",
        //     "Please connect your ticket screen here."
        // );
    };

    const ContactRow = ({
        icon: Icon,
        label,
        value,
        description,
        onPress,
    }) => (
        <TouchableOpacity
            activeOpacity={0.75}
            onPress={onPress}
            style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 16,
            }}
        >
            <View
                style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: "#FFF3E9",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 15,
                }}
            >
                <Icon
                    size={21}
                    color={COLORS.primary}
                    strokeWidth={1.9}
                />
            </View>

            <View style={{ flex: 1 }}>
                <Text
                    style={{
                        fontSize: 13,
                        fontFamily: theme.fonts.medium,
                        color: "#91A2BD",
                        // borderWidth:1,
                        
                    }}
                >
                    {label}
                </Text>

                <Text
                    style={{
                        fontSize: 15,
                        fontFamily: theme.fonts.bold,
                        color: COLORS.text,
                    }}
                >
                    {value}
                </Text>

                {!!description && (
                    <Text
                        style={{
                            fontSize: 11,
                            fontFamily: theme.fonts.regular,
                            color: "#91A2BD",
                            // marginTop: 4,
                        }}
                    >
                        {description}
                    </Text>
                )}
            </View>

            <ChevronRight
                size={21}
                color="#91A2BD"
                strokeWidth={2}
            />
        </TouchableOpacity>
    );

    const SupportCard = ({
        icon: Icon,
        title,
        description,
        onPress,
    }) => (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={{
                flex: 1,
                minHeight: 228,
                backgroundColor: COLORS.white,
                borderRadius: 20,
                padding: 16,
                justifyContent: "space-between",
            }}
        >
            <View>
                <View
                    style={{
                        width: 63,
                        height: 63,
                        borderRadius: 17,
                        backgroundColor: COLORS.iconBackground,
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 13,
                    }}
                >
                    <Icon
                        size={29}
                        color={COLORS.primary}
                        strokeWidth={1.8}
                    />
                </View>

                <Text
                    style={{
                        fontSize: 16,
                        fontFamily: theme.fonts.bold,
                        color: COLORS.text,
                        marginBottom: 6,
                    }}
                >
                    {title}
                </Text>

                <Text
                    style={{
                        fontSize: 13,
                        lineHeight: 20,
                        fontFamily: theme.fonts.medium,
                        color: COLORS.secondary,
                    }}
                >
                    {description}
                </Text>
            </View>

            <View
                style={{
                    width: 42,
                    height: 42,
                    borderRadius: 21,
                    backgroundColor: COLORS.iconBackground,
                    alignItems: "center",
                    justifyContent: "center",
                    alignSelf: "flex-end",
                    marginTop: 12,
                }}
            >
                <ChevronRight
                    size={23}
                    color={COLORS.primary}
                    strokeWidth={2}
                />
            </View>
        </TouchableOpacity>
    );

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: COLORS.background,
            }}
        >
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#FAF5EB"
            />

            <LinearGradient
                colors={["#FAF5EB", "#FDF0D9"]}
                locations={[0, 1]}
                style={{ flex: 1 }}
            >
                <NewFlowCommonHeader
                    title="Help & Support"
                    onBack={() => navigation.goBack()}
                    showNotification={false}
                />

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        paddingHorizontal: 16,
                        paddingTop: 16,
                        paddingBottom: Math.max(insets.bottom, 20) + 12,
                    }}
                >
                    {/* SUPPORT ACTION CARDS */}
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 16,
                            marginBottom: 16,
                        }}
                    >
                        <SupportCard
                            icon={Bot}
                            title="Live Chat"
                            description="Get instant help from our support team."
                            onPress={handleLiveChat}
                        />

                        <SupportCard
                            icon={Ticket}
                            title="Raise Ticket"
                            description="Submit a request and we'll get back to you."
                            onPress={handleRaiseTicket}
                        />
                    </View>

                    {/* CONTACT INFORMATION */}
                    <View
                        style={{
                            backgroundColor: COLORS.white,
                            borderRadius: 20,
                            paddingHorizontal: 16,
                            paddingTop: 16,
                            paddingBottom: 4,
                        }}
                    >
                        {/* SECTION HEADER */}
                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                marginBottom: 10,
                            }}
                        >
                            <View
                                style={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: 25,
                                    backgroundColor: COLORS.iconBackground,
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginRight: 15,
                                }}
                            >
                                <Headphones
                                    size={25}
                                    color={COLORS.primary}
                                    strokeWidth={1.8}
                                />
                            </View>

                            <View style={{ flex: 1 }}>
                                <Text
                                    style={{
                                        fontSize: 18,
                                        fontFamily: theme.fonts.bold,
                                        color: COLORS.text,
                                        marginBottom: 3,
                                    }}
                                >
                                    Contact Information
                                </Text>

                                <Text
                                    style={{
                                        fontSize: 14,
                                        lineHeight: 19,
                                        fontFamily: theme.fonts.regular,
                                        color: COLORS.secondary,
                                    }}
                                >
                                    Reach out to us through any of these
                                   channels.
                                </Text>
                            </View>
                        </View>

                        <View
                            style={{
                                height: 1,
                                backgroundColor: COLORS.divider,
                            }}
                        />

                        <ContactRow
                            icon={Phone}
                            label="Phone"
                            value="+91 123 456 7890"
                            description="Mon-Sat, 9 AM - 6 PM"
                            onPress={() => openLink("tel:+911234567890")}
                        />

                        <View
                            style={{
                                height: 1,
                                backgroundColor: COLORS.divider,
                            }}
                        />

                        <ContactRow
                            icon={Mail}
                            label="Email"
                            value="support@financeapp.com"
                            onPress={() =>
                                openLink(
                                    "mailto:support@financeapp.com"
                                )
                            }
                        />

                        <View
                            style={{
                                height: 1,
                                backgroundColor: COLORS.divider,
                            }}
                        />

                        <ContactRow
                            icon={MessageCircle}
                            label="WhatsApp"
                            value="+91 98765 43210"
                            onPress={() =>
                                openLink(
                                    "https://wa.me/919876543210"
                                )
                            }
                        />
                    </View>
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

export default HelpSupportScreen;
