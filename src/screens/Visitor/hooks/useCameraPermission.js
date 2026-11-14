
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  AppState,
  Linking,
  PermissionsAndroid,
  Platform,
} from "react-native";

import { Camera } from "react-native-vision-camera";

const CAMERA_PERMISSION =
  PermissionsAndroid.PERMISSIONS.CAMERA;

const useCameraPermission = () => {
  const [hasCameraPermission, setHasCameraPermission] =
    useState(false);

  const [isLoading, setIsLoading] = useState(true);

  const [permissionStatus, setPermissionStatus] =
    useState("not-determined");

  const isMountedRef = useRef(false);
  const isRequestingRef = useRef(false);
  const permissionStatusRef = useRef("not-determined");
  const appStateRef = useRef(AppState.currentState);
  const settingsOpenedRef = useRef(false);

  // UPDATE PERMISSION STATUS
  const updatePermissionStatus = useCallback((status) => {
    permissionStatusRef.current = status;

    if (!isMountedRef.current) return;

    setPermissionStatus(status);
    setHasCameraPermission(status === "granted");
  }, []);

  // CHECK CAMERA PERMISSION
  const checkCameraPermission = useCallback(async () => {
    try {
      if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.check(
          CAMERA_PERMISSION
        );

        if (granted) {
          updatePermissionStatus("granted");
          return true;
        }

        return false;
      }

      const status = Camera.getCameraPermissionStatus();

      updatePermissionStatus(status);

      return status === "granted";
    } catch (error) {
      return false;
    }
  }, [updatePermissionStatus]);

  // REQUEST CAMERA PERMISSION
  const requestCameraPermission = useCallback(async () => {
    if (isRequestingRef.current) return false;

    isRequestingRef.current = true;

    if (isMountedRef.current) {
      setIsLoading(true);
    }

    try {
      if (Platform.OS === "android") {
        const alreadyGranted = await PermissionsAndroid.check(
          CAMERA_PERMISSION
        );

        if (alreadyGranted) {
          updatePermissionStatus("granted");
          return true;
        }

        const result = await PermissionsAndroid.request(
          CAMERA_PERMISSION
        );

        if (result === PermissionsAndroid.RESULTS.GRANTED) {
          updatePermissionStatus("granted");
          return true;
        }

        if (
          result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
        ) {
          updatePermissionStatus("never_ask_again");
          return false;
        }

        updatePermissionStatus("denied");
        return false;
      }

      const currentStatus = Camera.getCameraPermissionStatus();

      if (currentStatus === "granted") {
        updatePermissionStatus("granted");
        return true;
      }

      if (
        currentStatus === "denied" ||
        currentStatus === "restricted"
      ) {
        updatePermissionStatus(currentStatus);
        return false;
      }

      const result = await Camera.requestCameraPermission();

      updatePermissionStatus(result);

      return result === "granted";
    } catch (error) {
      updatePermissionStatus("denied");
      return false;
    } finally {
      isRequestingRef.current = false;

      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [updatePermissionStatus]);

  // OPEN APP SETTINGS
  const openCameraSettings = useCallback(async () => {
    try {
      settingsOpenedRef.current = true;

      await Linking.openSettings();
    } catch (error) {
      settingsOpenedRef.current = false;
    }
  }, []);

  // INITIALIZE PERMISSION
  useEffect(() => {
    isMountedRef.current = true;

    let isActive = true;

    const initializePermission = async () => {
      setIsLoading(true);

      try {
        const granted = await checkCameraPermission();

        if (!isActive || granted) return;

        if (Platform.OS === "android") {
          await requestCameraPermission();
          return;
        }

        const status = permissionStatusRef.current;

        if (status === "denied" || status === "restricted") {
          return;
        }

        await requestCameraPermission();
      } finally {
        if (isActive && isMountedRef.current) {
          setIsLoading(false);
        }
      }
    };

    initializePermission();

    // APP STATE LISTENER
    const subscription = AppState.addEventListener(
      "change",
      async (nextState) => {
        const previousState = appStateRef.current;

        appStateRef.current = nextState;

        if (
          previousState !== "active" &&
          nextState === "active" &&
          settingsOpenedRef.current &&
          !isRequestingRef.current
        ) {
          settingsOpenedRef.current = false;

          if (isMountedRef.current) {
            setIsLoading(true);
          }

          try {
            const granted = await checkCameraPermission();

            if (!granted && isMountedRef.current) {
              await requestCameraPermission();
            }
          } finally {
            if (isMountedRef.current) {
              setIsLoading(false);
            }
          }
        }
      }
    );

    return () => {
      isActive = false;
      isMountedRef.current = false;

      subscription.remove();
    };
  }, [checkCameraPermission, requestCameraPermission]);

  return {
    hasCameraPermission,
    isLoading,
    permissionStatus,
    checkCameraPermission,
    requestCameraPermission,
    openCameraSettings,
  };
};

export default useCameraPermission;
