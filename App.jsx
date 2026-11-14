import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Toast from "react-native-toast-message";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";

import {
  BottomSheetModalProvider,
} from "@gorhom/bottom-sheet";

import RootNavigator from "./src/navigation/RootNavigator";
import { store } from "./src/redux/store";
import toastConfig from "./src/components/common/Toast/toastConfig.js";
import { debugStorage } from "./src/utils/storageDebugger.js";
const App = () => {


//  useEffect(()=>{
//   debugStorage()
//  },[])
  return (
    <Provider store={store}>

      <GestureHandlerRootView
        style={{
          flex: 1,
        }}
      >

        <SafeAreaProvider>

          <BottomSheetModalProvider>

            <RootNavigator />

          </BottomSheetModalProvider>

          <Toast
            config={toastConfig}
          />

        </SafeAreaProvider>

      </GestureHandlerRootView>

    </Provider>
  );
};

export default App;