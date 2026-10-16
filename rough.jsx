<NewCustomBottomSheet
      visible={visible}
      onClose={handleClose}
      showHeader
      sheetheading=""
      heightPercent={0.72}
      sheetBg={COLORS.background}
      enableDrag
      dragOnlyAtContentBottom
      showDragHandle={false}
      closeOnBackdrop
      closeOnDragDown
      sheetStyle={{
        borderTopLeftRadius: 38,
        borderTopRightRadius: 38,
        overflow: "visible",
      }}
      headerStyle={{
        height: 0,
        minHeight: 0,
        paddingTop: 0,
        paddingBottom: 0,
      }}
      closeButtonStyle={{
        position: "absolute",
        top: -60,
        left: "50%",
        marginLeft: -20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#000000",
        borderWidth: 1,
        borderColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
        elevation: 10,
      }}
      closeIconColor="#FFFFFF"
      closeIconSize={22}
    contentStyle={{
  paddingHorizontal: 16,
  paddingTop: 18,
  paddingBottom: 24,
}}
    >
      {/* Scrollable PIN fields */}
      <View
  
      >
        <Text
          style={{
            fontSize: 21,
            lineHeight: 28,
            color: COLORS.text,
            fontFamily: theme.fonts.bold,
          }}
        >
          Change Pin
        </Text>

        <Text
          style={{
            marginTop: 1,
            marginBottom: 18,
            fontSize: 14,
            lineHeight: 20,
            color: COLORS.secondary,
            fontFamily: theme.fonts.regular,
          }}
        >
          Update your login PIN securely
        </Text>

        <PinInputSection
          title="Current PIN"
          subtitle="Enter your current PIN"
          value={currentPin}
          onChangeText={(value) => {
            setCurrentPin(value);
            setErrors((prev) => ({ ...prev, currentPin: "" }));
          }}
          secure={!showCurrentPin}
          onToggleSecure={() =>
            setShowCurrentPin((prev) => !prev)
          }
          inputRef={currentPinRef}
          error={errors.currentPin}
          focused={focusedField === "currentPin"}
          onFocus={(focused) =>
            setFocusedField(focused ? "currentPin" : "")
          }
          onSubmitEditing={() => newPinRef.current?.focus()}
        />

        <PinInputSection
          title="New PIN"
          subtitle="Create a new 6-digit PIN"
          value={newPin}
          onChangeText={(value) => {
            setNewPin(value);
            setErrors((prev) => ({
              ...prev,
              newPin: "",
              confirmPin: "",
            }));
          }}
          secure={!showNewPin}
          onToggleSecure={() =>
            setShowNewPin((prev) => !prev)
          }
          inputRef={newPinRef}
          error={errors.newPin}
          focused={focusedField === "newPin"}
          onFocus={(focused) =>
            setFocusedField(focused ? "newPin" : "")
          }
          onSubmitEditing={() => confirmPinRef.current?.focus()}
        />

        <PinInputSection
          title="Confirm PIN"
          subtitle="Re-enter the new PIN to confirm"
          value={confirmPin}
          onChangeText={(value) => {
            setConfirmPin(value);
            setErrors((prev) => ({
              ...prev,
              confirmPin: "",
            }));
          }}
          secure={!showConfirmPin}
          onToggleSecure={() =>
            setShowConfirmPin((prev) => !prev)
          }
          inputRef={confirmPinRef}
          error={errors.confirmPin}
          focused={focusedField === "confirmPin"}
          onFocus={(focused) =>
            setFocusedField(focused ? "confirmPin" : "")
          }
          onSubmitEditing={handleSubmit}
        />

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 0,
            marginBottom: 8,
          }}
        >
          <ShieldCheck size={15} color={COLORS.green} />

          <Text
            style={{
              marginLeft: 6,
              fontSize: 12,
              color: COLORS.secondary,
              fontFamily: theme.fonts.regular,
            }}
          >
            Your PIN is protected and kept secure.
          </Text>
        </View>
      </View>

      {/* Fixed bottom action */}
      <View
        style={{
          paddingTop: 10,
          paddingBottom: 4,
          backgroundColor: COLORS.background,
        }}
      >
        <CommonButton
          title="Update PIN"
          onPress={handleSubmit}
          loading={loading}
          disabled={loading}
          containerStyle={{
            width: "100%",
            height: 54,
            minHeight: 54,
            borderRadius: 14,
            backgroundColor: COLORS.orange,
          }}
          textStyle={{
            fontSize: 15,
            color: "#FFFFFF",
            fontFamily: theme.fonts.semiBold,
          }}
        />
      </View>
    </NewCustomBottomSheet>
  