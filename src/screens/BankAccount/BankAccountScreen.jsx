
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
import DeleteBankAccountModal from "./components/DeleteBankAccountModal";
import NoBankAccounts from "./components/NoBankAccounts";
const BankAccountScreen = () => {
  const navigation = useNavigation();

  const [deleteModalVisible, setDeleteModalVisible] =
    useState(false);

  const [selectedAccount, setSelectedAccount] =
    useState(null);

  const { data, isLoading, isFetching } =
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



  // Open confirmation modal
  const handleDeleteAccount = (accountId) => {
    const accountToDelete = bankAccounts.find(
      (account) => account.id === accountId
    );

    if (!accountToDelete) {
      return;
    }

    setSelectedAccount(accountToDelete);
    setDeleteModalVisible(true);
  };

  // Close confirmation modal
  const handleCancelDelete = () => {
    setDeleteModalVisible(false);
    setSelectedAccount(null);
  };

  // Confirm deletion
  const handleConfirmDelete = () => {
    if (!selectedAccount) {
      return;
    }

    const accountId = selectedAccount.id;

    setAccounts((previous) => {
      const current = previous ?? apiAccounts;

      return current.filter(
        (account) => account.id !== accountId
      );
    });

    setDeleteModalVisible(false);
    setSelectedAccount(null);
  };

  const handleAddBank = () => {
    navigation.navigate("AddBankAccountScreen");
  };




  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{
        flex: 1,
        backgroundColor: "#FCEDD6",
        position: "relative",
      }}
    >
      <StatusBar
        translucent={false}
        backgroundColor="#FAF5EB"
        barStyle="dark-content"
      />
      {/* HEADER */}
      <NewFlowCommonHeader
        title="Bank Account"
        subtitle="Manage your linked Bank Accounts"
        onBack={() => navigation.goBack()}
        showNotification={false}
      />

      {/* FIXED ADD BANK BUTTON */}


      {/* BANK ACCOUNTS + ABSOLUTE ADD BANK BUTTON */}
      <View
        style={{
          flex: 1,
          position: "relative",

        }}
      >


        {
          bankAccounts?.length > 0 && <>

            {/* ABSOLUTE ADD BANK BUTTON */}
            <TouchableOpacity
              onPress={handleAddBank}
              activeOpacity={0.8}
              style={{
                position: "absolute",
                bottom: 50,
                right: 22,
                zIndex: 100,


                height: 34,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
                paddingHorizontal: 9,

                backgroundColor: "#F36B21",
                borderRadius: 8,
              }}
            >
              {/* Plus icon inside outlined square */}
              <View
                style={{
                  width: 17,
                  height: 17,
                  borderWidth: 1,
                  borderColor: "#FFFFFF",
                  borderRadius: 4,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Plus size={12} color="#FFFFFF" />
              </View>

              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 13,
                  fontFamily: theme.fonts.headingSemiBold,
                }}
              >
                Add Bank
              </Text>
            </TouchableOpacity>
          </>
        }





        {/* SCROLLABLE BANK ACCOUNTS */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: 28,
            flexGrow: 1,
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

              {/* EMPTY STATE */}
              {bankAccounts.length === 0 && (
                <NoBankAccounts onAddBank={handleAddBank} />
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
        </ScrollView>
        <DeleteBankAccountModal
          visible={deleteModalVisible}
          account={selectedAccount}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      </View>
    </SafeAreaView>
  );
};

export default BankAccountScreen;
