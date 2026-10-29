// src/screens/HelpCenter/HelpCenterScreen.jsx

import React, { useMemo, useState } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StatusBar,
  Keyboard,
  KeyboardAvoidingView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  ArrowLeft,
  Search,
  X,
} from "lucide-react-native";

import { theme } from "../../theme";

import HelpCategoryCard from "./components/HelpCategoryCard";
import HelpQuestionItem from "./components/HelpQuestionItem";

import {
  HELP_CATEGORIES,
  HELP_QUESTIONS,
} from "./data/helpCenterData";
import NewFlowCommonHeader from "../../components/common/BackButton/NewFlowCommonHeader";

const INITIAL_QUESTION_COUNT = 2;

const HelpCenterScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedQuestion, setExpandedQuestion] = useState("1");
  const [showAllQuestions, setShowAllQuestions] = useState(false);

  const filteredQuestions = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return HELP_QUESTIONS.filter((item) => {
      const matchesCategory =
        !selectedCategory ||
        item.category === selectedCategory;

      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchText, selectedCategory]);

  const visibleQuestions = useMemo(() => {
    if (
      showAllQuestions ||
      searchText.trim() ||
      selectedCategory
    ) {
      return filteredQuestions;
    }

    return filteredQuestions.slice(
      0,
      INITIAL_QUESTION_COUNT
    );
  }, [
    filteredQuestions,
    showAllQuestions,
    searchText,
    selectedCategory,
  ]);

  const handleCategoryPress = (categoryId) => {
    setSelectedCategory((previous) =>
      previous === categoryId ? null : categoryId
    );

    setShowAllQuestions(true);
    setExpandedQuestion(null);
  };

  const handleQuestionPress = (questionId) => {
    setExpandedQuestion((previous) =>
      previous === questionId ? null : questionId
    );
  };

  const handleSearchChange = (value) => {
    setSearchText(value);
    setShowAllQuestions(true);
    setExpandedQuestion(null);
  };

  const clearSearch = () => {
    setSearchText("");
    setShowAllQuestions(false);
    setExpandedQuestion(null);
    Keyboard.dismiss();
  };

  const resetFilters = () => {
    setSearchText("");
    setSelectedCategory(null);
    setShowAllQuestions(false);
    setExpandedQuestion(null);
    Keyboard.dismiss();
  };

  const handleViewAll = () => {
    setShowAllQuestions((previous) => !previous);
    setExpandedQuestion(null);
  };

  const handleBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView
      edges={["left", "right"]}
      style={{
        flex: 1,
        backgroundColor: "#FFF0D9",
      }}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent={true}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{
          flex: 1,
          backgroundColor: "#FFF0D9",
        }}
      >
        {/* Header */}

        <NewFlowCommonHeader
          showNotification={false}
          title="How we can Help You"
          onBack={() =>
            navigation?.goBack?.()
          }
          onNotificationPress={() =>
            navigation?.navigate?.(
              "get-notification-screen"
            )
          }
        />

        {/* Main scrollable content */}

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingTop: 14,
            paddingBottom: 32,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Search Bar */}

          <View
            style={{
              minHeight: 56,
              marginHorizontal: 16,
              paddingHorizontal: 24,
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#FFFFFF",
              borderRadius: 14,
              marginBottom: 12,
            }}
          >
            <Search
              size={19}
              color="#687386"
              strokeWidth={1.8}
            />

            <TextInput
              value={searchText}
              onChangeText={handleSearchChange}
              placeholder="Search by Exchange ID..."
              placeholderTextColor="#737C8E"
              returnKeyType="search"
              autoCorrect={false}
              accessibilityLabel="Search help questions"
              style={{
                flex: 1,
                height: 54,
                paddingHorizontal: 13,
                color: "#111827",
                fontSize: 14,
                fontFamily: theme.fonts.medium,
              }}
            />

            {searchText.length > 0 && (
              <Pressable
                onPress={clearSearch}
                hitSlop={10}
                accessibilityLabel="Clear search"
              >
                <X size={19} color="#687386" />
              </Pressable>
            )}
          </View>

          {/* Category Cards */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingBottom: 2,
            }}
            keyboardShouldPersistTaps="handled"
          >
            {HELP_CATEGORIES.map((item) => (
              <HelpCategoryCard
                key={item.id}
                item={item}
                selected={selectedCategory === item.id}
                onPress={() => handleCategoryPress(item.id)}
              />
            ))}
          </ScrollView>

          {/* Questions Header */}

          <View
            style={{
              marginTop: 32,
              marginBottom: 14,
              paddingHorizontal: 16,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                fontSize: 18,
                color: "#111111",
                fontFamily: theme.fonts.bold,
              }}
            >
              {searchText.trim() || selectedCategory
                ? "Related Questions"
                : "Top Questions"}
            </Text>

            {!searchText.trim() && !selectedCategory && (
              <Pressable
                onPress={handleViewAll}
                hitSlop={8}
                accessibilityRole="button"
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: "#5F6570",
                    fontFamily: theme.fonts.bold,
                  }}
                >
                  {showAllQuestions ? "View less" : "View all"}
                </Text>
              </Pressable>
            )}

            {(searchText.trim() || selectedCategory) && (
              <Pressable
                onPress={resetFilters}
                hitSlop={8}
              >
                <Text
                  style={{
                    fontSize: 13,
                    color: "#5F6570",
                    fontFamily: theme.fonts.semiBold,
                  }}
                >
                  Clear filters
                </Text>
              </Pressable>
            )}
          </View>

          {/* FAQ List */}

          <View style={{ paddingHorizontal: 16 }}>
            {visibleQuestions.length > 0 ? (
              visibleQuestions.map((item) => (
                <HelpQuestionItem
                  key={item.id}
                  item={item}
                  expanded={expandedQuestion === item.id}
                  onPress={() =>
                    handleQuestionPress(item.id)
                  }
                />
              ))
            ) : (
              <View
                style={{
                  alignItems: "center",
                  paddingHorizontal: 24,
                  paddingVertical: 36,
                  borderWidth: 1,
                  borderColor: "#FFFFFF",
                  borderRadius: 16,
                }}
              >
                <Search
                  size={30}
                  color={theme.colors.gray500}
                />

                <Text
                  style={{
                    marginTop: 12,
                    fontSize: 16,
                    color: "#111111",
                    fontFamily: theme.fonts.headingSemiBold,
                  }}
                >
                  No questions found
                </Text>

                <Text
                  style={{
                    marginTop: 6,
                    fontSize: 13,
                    lineHeight: 20,
                    color: "#737373",
                    fontFamily: theme.fonts.regular,
                    textAlign: "center",
                  }}
                >
                  Try another search or select a different
                  category.
                </Text>

                <Pressable
                  onPress={resetFilters}
                  style={{
                    marginTop: 16,
                    paddingHorizontal: 18,
                    paddingVertical: 10,
                    backgroundColor: theme.colors.primary500,
                    borderRadius: 12,
                  }}
                >
                  <Text
                    style={{
                      color: "#FFFFFF",
                      fontSize: 13,
                      fontFamily: theme.fonts.semiBold,
                    }}
                  >
                    Show all questions
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default HelpCenterScreen;