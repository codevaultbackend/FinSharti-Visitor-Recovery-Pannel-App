import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Plus, Landmark } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

import { theme } from "../../theme";
import { useGetBankAccountsQuery } from "../../redux/features/customer/customerApi";

import NewFlowCommonHeader from "../../components/common/BackButton/NewFlowCommonHeader";
import BankAccountCard from "./components/BankAccountCard";
import BankAccountSkeleton from "./components/BankAccountSkeleton";

const BankAccountScreen = () => {
  const navigation = useNavigation();

  const { data, isLoading, isFetching, refetch } =
    useGetBankAccountsQuery();

  const [accounts, setAccounts] = useState(null);

  const apiAccounts = useMemo(() => {
    const response = data?.data ?? data;

    const list = Array.isArray(response)
      ? response
      : response?.accounts;

    return Array.isArray(list) ? list : [];
  }, [data]);

  const bankAccounts = accounts ?? apiAccounts;

  const handleSetPrimary = (accountId) => {
    setAccounts((previous) => {
      const current = previous ?? apiAccounts;

      return current.map((account) => ({
        ...account,
        isPrimary: account.id === accountId,
      }));
    });
  };

  const handleDeleteAccount = (accountId) => {
    setAccounts((previous) => {
      const current = previous ?? apiAccounts;

      return current.filter(
        (account) => account.id !== accountId
      );
    });
  };

  const handleAddBank = () => {
    navigation.navigate("AddBankAccountScreen");
  };

  return (
    <SafeAreaView
      edges={[, "left", "right" ,'bottom']}
      style={{
        flex: 1,
         backgroundColor: "#FCEDD6",
      }}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFF8EF"
      />

      {/* COMMON HEADER */}
      <NewFlowCommonHeader
        title="Bank Account"
           subtitle="Manage your linked Bank Accounts"
        onBack={() => navigation.goBack()}
        showNotification={false}
      />

      {/* HEADER SUBTITLE */}
     

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 28,
        }}
      >
        {isLoading ? (
          <BankAccountSkeleton />
        ) : (
          <>
            {bankAccounts.map((account, index) => (
              <BankAccountCard
                key={account.id}
                account={account}
                index={index}
                onSetPrimary={handleSetPrimary}
                onDelete={handleDeleteAccount}
              />
            ))}

            {bankAccounts.length === 0 && (
              <View
                style={{
                  backgroundColor: "#FFFFFF",
                  paddingHorizontal: 24,
                  paddingVertical: 36,
                  borderRadius: 20,
                  alignItems: "center",
                  marginTop: 12,
                }}
              >
                <View
                  style={{
                    width: 62,
                    height: 62,
                    backgroundColor: "#FFF0E5",
                    borderRadius: 18,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Landmark
                    size={30}
                    color="#F36B21"
                  />
                </View>

                <Text
                  style={{
                    marginTop: 16,
                    fontSize: 17,
                    color: "#172033",
                    fontFamily: theme.fonts.headingSemiBold,
                  }}
                >
                  No bank accounts added
                </Text>

                <Text
                  style={{
                    marginTop: 8,
                    fontSize: 13,
                    lineHeight: 20,
                    textAlign: "center",
                    color: "#64748B",
                    fontFamily: theme.fonts.regular,
                  }}
                >
                  Add a bank account to manage your loan
                  transactions.
                </Text>

                <TouchableOpacity
                  onPress={handleAddBank}
                  activeOpacity={0.8}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 8,
                    backgroundColor: "#F36B21",
                    paddingHorizontal: 18,
                    paddingVertical: 12,
                    borderRadius: 10,
                    marginTop: 20,
                  }}
                >
                  <Plus
                    size={18}
                    color="#FFFFFF"
                  />

                  <Text
                    style={{
                      color: "#FFFFFF",
                      fontSize: 14,
                      fontFamily: theme.fonts.headingSemiBold,
                    }}
                  >
                    Add Bank Account
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}

        {!isLoading && isFetching && (
          <Text
            style={{
              marginTop: 10,
              textAlign: "center",
              color: "#64748B",
              fontFamily: theme.fonts.regular,
              fontSize: 12,
            }}
          >
            Refreshing accounts...
          </Text>
        )}

        {!isLoading && bankAccounts.length > 0 && (
          <TouchableOpacity
            onPress={handleAddBank}
            activeOpacity={0.8}
            style={{
              height: 44,
              alignSelf: "flex-end",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 7,
              paddingHorizontal: 16,
              backgroundColor: "#F36B21",
              borderRadius: 10,
              marginTop: 0,
              marginBottom: 16,
            }}
          >
            <Plus
              size={19}
              color="#FFFFFF"
              strokeWidth={2.5}
            />

            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 14,
                fontFamily: theme.fonts.headingSemiBold,
              }}
            >
              Add Bank
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default BankAccountScreen;