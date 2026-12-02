
import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  AppState,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";

import { RESULTS } from "react-native-permissions";

import {
  Camera,
  useCameraDevice,
  usePhotoOutput,
} from "react-native-vision-camera";

import { useIsFocused } from "@react-navigation/native";

import {
  MapPin,
  RefreshCw,
  RotateCcw,
  Navigation,
  Camera as CameraIcon,
} from '../../../../components/common/HugeiconsCompat.jsx';

import {
  Image as ImageCompressor,
} from "react-native-compressor";

import useCameraPermission from "../../hooks/useCameraPermission";
import useCurrentLocation from "../../hooks/useCurrentLocation";

import VisitorLocationPermissionModal from "../components/VisitorLocationPermissionModal";
import ReportIssueButton from "./ReportIssueButton";

import { theme } from "../../../../theme";

// =====================================================
// COMPONENT
// =====================================================

const VisitorLivePhotoCapture = ({
  data = {},
  onChange,
}) => {

  const { width } = useWindowDimensions();

  const isFocused = useIsFocused();

  const takingRef = useRef(false);

  const isSmallScreen = width < 380;

  // ===================================================
  // CAMERA STATES
  // ===================================================

  const [cameraPosition, setCameraPosition] =
    useState("front");

  const [cameraReady, setCameraReady] =
    useState(false);

  const [isActive, setIsActive] =
    useState(true);

  const [isCapturing, setIsCapturing] =
    useState(false);

  const [
    showLocationPermissionModal,
    setShowLocationPermissionModal,
  ] = useState(false);

  // ===================================================
  // PHOTO STATE
  // ===================================================

  const [capturedPhoto, setCapturedPhoto] =
    useState(data?.photo || null);

  // Keep local photo state synchronized with parent data.
  useEffect(() => {
    setCapturedPhoto(data?.photo || null);
  }, [data?.photo]);

  // ===================================================
  // TIME
  // ===================================================

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString(
    [],
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  const formattedDate = time.toLocaleDateString(
    [],
    {
      weekday: "long",
      month: "short",
      day: "numeric",
    }
  );

  // ===================================================
  // CAMERA DEVICE
  // ===================================================

  const device = useCameraDevice(cameraPosition);

  const photoOutput = usePhotoOutput({
    quality: 0.85,
    qualityPrioritization: "balanced",
  });

  // ===================================================
  // CAMERA PERMISSION
  // ===================================================

  const {
    hasCameraPermission,
    isLoading: cameraPermissionLoading,
  } = useCameraPermission();

  // ===================================================
  // LOCATION
  // ===================================================

  const {
    location,
    getCurrentLocation,
    isLoading: locationLoading,
    hasLocationPermission,
    isPermanentlyDenied: isLocationPermanentlyDenied,
    permissionLoading: locationPermissionLoading,
    requestLocationPermission,
    openLocationSettings,
  } = useCurrentLocation();

  const locationRequestStartedRef = useRef(false);

  // ===================================================
  // RESPONSIVE DIMENSIONS
  // ===================================================

  const horizontalPadding = theme.spacing.lg;

  const previewWidth =
    width -
    theme.spacing.xxl * 2 -
    horizontalPadding * 2;

  const previewHeight = Math.min(
    previewWidth * 1.05,
    320
  );

  // ===================================================
  // THEME COLORS
  // ===================================================

  const colors = theme.colors;

  const orange = colors.primary500;
  const navy = colors.navy900;

  // ===================================================
  // LOCATION PERMISSION
  // ===================================================

  useEffect(() => {

    if (
      cameraPermissionLoading ||
      !hasCameraPermission ||
      locationPermissionLoading ||
      locationRequestStartedRef.current
    ) {
      return;
    }

    if (hasLocationPermission) {
      setShowLocationPermissionModal(false);
      return;
    }

    locationRequestStartedRef.current = true;

    const requestLocationForFirstTime = async () => {

      const result = await requestLocationPermission();

      const granted =
        result === RESULTS.GRANTED || result === true;

      if (granted) {

        setShowLocationPermissionModal(false);

        const currentLocation =
          await getCurrentLocation();

        if (!currentLocation) {
          console.log(
            "Location permission granted, but GPS location is unavailable."
          );
        }

      } else {

        setShowLocationPermissionModal(true);

      }
    };

    requestLocationForFirstTime();

  }, [
    cameraPermissionLoading,
    hasCameraPermission,
    locationPermissionLoading,
    hasLocationPermission,
    requestLocationPermission,
    getCurrentLocation,
  ]);

  // Close modal when location permission is granted.
  useEffect(() => {
    if (hasLocationPermission) {
      setShowLocationPermissionModal(false);
    }
  }, [hasLocationPermission]);

  // ===================================================
  // ENABLE LOCATION
  // ===================================================

  const handleEnableLocation = async () => {

    const result = await requestLocationPermission();

    const granted =
      result === RESULTS.GRANTED || result === true;

    if (granted) {

      setShowLocationPermissionModal(false);

      const currentLocation =
        await getCurrentLocation();

      if (!currentLocation) {
        console.log(
          "Location permission granted, but GPS location is unavailable."
        );
      }

    } else {

      setShowLocationPermissionModal(true);

    }
  };

  const handleOpenLocationSettings = async () => {
    await openLocationSettings();
  };

  // ===================================================
  // CAMERA READY RESET
  // ===================================================

  useEffect(() => {
    setCameraReady(false);
  }, [cameraPosition]);

  // ===================================================
  // LOCATION INITIALIZATION
  // ===================================================

  useEffect(() => {

    if (
      hasCameraPermission &&
      hasLocationPermission &&
      !location &&
      !locationLoading
    ) {
      getCurrentLocation();
    }

  }, [
    hasCameraPermission,
    hasLocationPermission,
    location,
    locationLoading,
    getCurrentLocation,
  ]);

  // ===================================================
  // APP BACKGROUND HANDLING
  // ===================================================

  useEffect(() => {

    const subscription =
      AppState.addEventListener(
        "change",
        state => {
          setIsActive(state === "active");
        }
      );

    return () => subscription.remove();

  }, []);

  // ===================================================
  // LOCATION FORMAT
  // ===================================================

  const locationText = location
    ? `${Number(location.latitude).toFixed(4)}° ${
        Number(location.latitude) >= 0 ? "N" : "S"
      }, ${Number(location.longitude).toFixed(4)}° ${
        Number(location.longitude) >= 0 ? "E" : "W"
      }`
    : "Location not available";

  const hasValidLocation =
    location?.latitude !== undefined &&
    location?.longitude !== undefined &&
    Number.isFinite(Number(location.latitude)) &&
    Number.isFinite(Number(location.longitude));

  // ===================================================
  // UPDATE PARENT DATA
  // ===================================================

  const updateParent = (
    photo,
    currentLocation
  ) => {

    onChange?.({

      photo: photo || null,

      location: currentLocation
        ? {
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
            address: currentLocation.address || "",
            accuracy: currentLocation.accuracy || null,
          }
        : null,

    });

  };

  // ===================================================
  // CAPTURE PHOTO
  // ===================================================

  const takePhoto = async () => {

    if (takingRef.current || isCapturing) return;

    if (!hasCameraPermission || cameraPermissionLoading) {
      return;
    }

    if (!hasLocationPermission) {
      setShowLocationPermissionModal(true);
      return;
    }

    if (!cameraReady) {
      console.log("Camera is not configured yet");
      return;
    }

    if (capturedPhoto) return;

    try {

      takingRef.current = true;
      setIsCapturing(true);

      // Location is mandatory for verification.
      let currentLocation = location;

      if (!currentLocation) {
        currentLocation = await getCurrentLocation();
      }

      if (!currentLocation) {

        setShowLocationPermissionModal(
          !hasLocationPermission
        );

        console.log(
          "Photo capture stopped: current location is unavailable."
        );

        return;
      }

      // VISION CAMERA V5 PHOTO CAPTURE
      const photo =
        await photoOutput.capturePhotoToFile(
          {
            flashMode: "off",
          },
          {}
        );

      console.log("Captured Photo:", photo);

      let compressedPath = photo.filePath;

      // IMAGE COMPRESSION
      try {

        compressedPath = await ImageCompressor.compress(
          photo.filePath,
          {
            compressionMethod: "auto",
            maxWidth: 1400,
            quality: 0.85,
          }
        );

      } catch (error) {

        console.log(
          "Image Compression Error:",
          error
        );

      }

      // PHOTO DATA
      const photoData = {

        path: compressedPath,

        name: `customer-verification-${Date.now()}.jpg`,

        capturedAt: new Date().toISOString(),

      };

      // UPDATE LOCAL STATE
      setCapturedPhoto(photoData);

      // UPDATE PARENT STATE
      updateParent(
        photoData,
        currentLocation
      );

      console.log(
        "PHOTO CAPTURE SUCCESS:",
        photoData
      );

    } catch (error) {

      console.log(
        "PHOTO CAPTURE ERROR:",
        error
      );

    } finally {

      takingRef.current = false;
      setIsCapturing(false);

    }
  };

  // ===================================================
  // RETAKE PHOTO
  // ===================================================

  const retakePhoto = () => {

    if (takingRef.current || isCapturing) return;

    // Clear previously captured photo.
    setCapturedPhoto(null);

    // Keep current location.
    updateParent(null, location);

    console.log("Photo cleared. Ready to capture again.");

  };

  // ===================================================
  // MAIN CAMERA BUTTON ACTION
  // ===================================================

  const handleCaptureButton = () => {

    if (capturedPhoto?.path) {

      // If photo exists, button works as Retake.
      retakePhoto();

      return;
    }

    // If no photo exists, button works as Capture.
    takePhoto();

  };

  // ===================================================
  // FLIP CAMERA
  // ===================================================

  const flipCamera = () => {

    if (takingRef.current || isCapturing) return;

    setCameraReady(false);

    setCameraPosition(previous =>
      previous === "front" ? "back" : "front"
    );

  };

  // ===================================================
  // RETRY LOCATION
  // ===================================================

  const retryLocation = async () => {

    if (!hasLocationPermission) {
      setShowLocationPermissionModal(true);
      return;
    }

    const result = await getCurrentLocation();

    if (result && capturedPhoto) {
      updateParent(capturedPhoto, result);
    }

  };

  // ===================================================
  // CORNER FRAME
  // ===================================================

const CornerFrame = ({ position }) => {
  const base = {
    position: "absolute",
    width: 33,
    height: 33,
    borderColor: orange,
  };

  const positions = {
    topLeft: {
      top: 20,
      left: 20,
      borderTopWidth: 4,
      borderLeftWidth: 4,
      borderTopLeftRadius: 10,
    },

    topRight: {
      top: 20,
      right: 20,
      borderTopWidth: 4,
      borderRightWidth: 4,
      borderTopRightRadius: 10,
    },

    bottomLeft: {
      bottom: 20,
      left: 20,
      borderBottomWidth: 4,
      borderLeftWidth: 4,
      borderBottomLeftRadius: 10,
    },

    bottomRight: {
      bottom: 20,
      right: 20,
      borderBottomWidth: 4,
      borderRightWidth: 4,
      borderBottomRightRadius: 10,
    },
  };

  return (
    <View
      style={[
        base,
        positions[position],
      ]}
    />
  );
};

  // ===================================================
  // RENDER
  // ===================================================

  return (

    <View
      style={{
        flex: 1,
        width: "100%",
      }}
    >

      {/* ============================================= */}
      {/* CAMERA CARD */}
      {/* ============================================= */}

      <View
        style={{
          backgroundColor: "#050505",
          borderRadius: theme.radius.xl,
          paddingHorizontal: horizontalPadding,
          paddingTop: theme.spacing.xl,
          paddingBottom: theme.spacing.lg,
          marginTop: theme.spacing.sm,
          alignItems: "center",
        }}
      >

        {/* TITLE */}

        <View
          style={{
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: theme.spacing.xxl,
          }}
        >

          <Text
            style={{
              flex: 1,
              color: '#E16524',
              fontFamily: theme.fonts.extraBold,
              fontSize: theme.typography.b1,
              marginRight: theme.spacing.sm,
            }}
          >
            Position your face inside the frame
          </Text>

          <ReportIssueButton
            buttonSize={34}
            iconSize={18}
            iconColor={orange}
            buttonBackgroundColor={colors.white}
            sheetHeightPercent={0.66}
            onSubmit={async payload => {
              console.log("CUSTOMER VERIFICATION REPORT:", payload);

              // TODO: Call your report API here.
            }}
          />

        </View>

        {/* ========================================= */}
        {/* CAMERA PREVIEW */}
        {/* ========================================= */}

        <View
          style={{
            width: "100%",
            height: previewHeight,
            backgroundColor: navy,
            borderRadius: theme.radius.lg,
            overflow: "hidden",
          }}
        >

          {/* LIVE CAMERA PREVIEW */}

          {device && hasCameraPermission ? (

            <Camera
              key={cameraPosition}
              style={{
                width: "100%",
                height: "100%",
              }}
              device={device}
              isActive={isActive && isFocused}
              outputs={[photoOutput]}
              onConfigured={() => {
                console.log(
                  "CAMERA CONFIGURED SUCCESSFULLY"
                );

                setCameraReady(true);
              }}
              onStarted={() => {
                console.log(
                  "CAMERA STARTED SUCCESSFULLY"
                );
              }}
              onError={error => {
                console.log("CAMERA ERROR:", error);
                setCameraReady(false);
              }}
            />

          ) : (

            <View
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ActivityIndicator
                size="large"
                color={orange}
              />
            </View>

          )}

          {/* CAMERA DARK OVERLAY */}

          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(5,12,25,0.24)",
            }}
          />

          {/* CORNER FRAMES */}

          <CornerFrame position="topLeft" />
          <CornerFrame position="topRight" />
          <CornerFrame position="bottomLeft" />
          <CornerFrame position="bottomRight" />

        </View>

        {/* ========================================= */}
        {/* CAMERA LOCATION + TIME */}
        {/* ========================================= */}

        <View
          style={{
            width: "100%",
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.md,
            backgroundColor: "rgba(4,11,25,0.78)",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >

          {/* LOCATION */}

          <View
            style={{
              flex: 1,
              paddingRight: theme.spacing.xs,
            }}
          >

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: theme.spacing.xs,
              }}
            >

              <MapPin
                size={14}
                color={colors.white}
              />

              <Text
                numberOfLines={1}
                style={{
                  color: colors.white,
                  fontFamily: theme.fonts.semiBold,
                  fontSize: 11,
                  marginLeft: 5,
                }}
              >
                Current Location
              </Text>

            </View>

            <Text
              numberOfLines={1}
              style={{
                color: "#D0D4DB",
                fontFamily: theme.fonts.regular,
                fontSize: 14,
              }}
            >
              {locationLoading
                ? "Fetching location..."
                : locationText}
            </Text>

          </View>

          {/* TIME */}

          <View
            style={{
              alignItems: "flex-end",
            }}
          >

            <Text
              style={{
                color: colors.white,
                fontFamily: theme.fonts.extraBold,
                fontSize: 24,
              }}
            >
              {formattedTime}
            </Text>

            <Text
              style={{
                color: "#D0D4DB",
                fontFamily: theme.fonts.regular,
                fontSize: 11,
              }}
            >
              {formattedDate}
            </Text>

          </View>

        </View>

        {/* ========================================= */}
        {/* CAMERA CONTROLS */}
        {/* ========================================= */}

        <View
          style={{
            width: "100%",
            height: 100,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: theme.spacing.lg,
            marginTop: theme.spacing.sm,
      
          
          }}
        >

          {/* CAPTURED PHOTO THUMBNAIL - SHOWS AFTER CAPTURE */}

          {capturedPhoto?.path ? (
            <View
              style={{
                width: 46,
                height: 46,
                borderRadius: 11,
                overflow: "hidden",
                borderWidth: 2,
                borderColor: colors.white,
                backgroundColor: navy,
               
              }}
            >
              <Image
                source={{
                  uri:
                    capturedPhoto.path.startsWith("file://") ||
                    capturedPhoto.path.startsWith("content://")
                      ? capturedPhoto.path
                      : `file://${capturedPhoto.path}`,
                }}
                resizeMode="cover"
                style={{
                  width: "100%",
                  height: "100%",
                }}
              />
            </View>
          ) : (
            <View style={{ width: 46, height: 46 }} />
          )}

          {/* CAPTURE / RETAKE BUTTON */}

          <TouchableOpacity
            onPress={handleCaptureButton}
            disabled={
              isCapturing ||
              (!capturedPhoto && !cameraReady)
            }
            activeOpacity={0.8}
            style={{
              position: "absolute",
              left: "56%",
              transform: [{ translateX: -39 }],
              width: 79,
              height: 79,
              borderRadius: 40,
              borderWidth: 6,
              borderColor: theme.colors.primary300,
              backgroundColor: orange,
              alignItems: "center",
              justifyContent: "center",
              opacity:
                cameraReady && !isCapturing
                  ? 1
                  : 0.65,

                  
            }}
          >

            {isCapturing ? (

              <ActivityIndicator
                size="large"
                color={colors.white}
              />

            ) : (

              <View
                style={{
                  width: 59,
                  height: 59,
                  borderRadius: 30,
                  backgroundColor: colors.white,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >

                {capturedPhoto?.path ? (

                  // After capturing: show Retake icon.
                  <RotateCcw
                    size={25}
                    color={orange}
                    strokeWidth={2}
                  />

                ) : (

                  // Before capturing: show Camera icon.
                  <CameraIcon
                    size={25}
                    color={orange}
                    strokeWidth={1.9}
                  />

                )}

              </View>

            )}

          </TouchableOpacity>

          {/* FLIP CAMERA */}

          <TouchableOpacity
            onPress={flipCamera}
            disabled={!device || isCapturing}
            activeOpacity={0.8}
            style={{
              width: 46,
              height: 46,
              borderRadius: 25,
              backgroundColor: "#1C2A40",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <RefreshCw
              size={21}
              color="#D5DCE7"
            />
          </TouchableOpacity>

        </View>

      </View>

      {/* ============================================= */}
      {/* LOCATION STATUS */}
      {/* ============================================= */}

      {capturedPhoto?.path && !hasValidLocation && (

        <TouchableOpacity
          onPress={retryLocation}
          disabled={locationLoading}
          activeOpacity={0.8}
          style={{
            marginTop: theme.spacing.md,
            padding: theme.spacing.md,
            borderRadius: theme.radius.md,
            backgroundColor: colors.primary50,
            flexDirection: "row",
            alignItems: "center",
          }}
        >

          {locationLoading ? (

            <ActivityIndicator
              size="small"
              color={orange}
            />

          ) : (

            <Navigation
              size={18}
              color={orange}
            />

          )}

          <Text
            style={{
              flex: 1,
              color: colors.text,
              fontFamily: theme.fonts.medium,
              fontSize: theme.typography.b3,
              marginLeft: theme.spacing.sm,
            }}
          >
            {locationLoading
              ? "Getting current location..."
              : "Location required. Tap to retry."}
          </Text>

        </TouchableOpacity>

      )}

      {/* ============================================= */}
      {/* LOCATION PERMISSION MODAL */}
      {/* ============================================= */}

      <VisitorLocationPermissionModal
        visible={
          showLocationPermissionModal &&
          hasCameraPermission &&
          !cameraPermissionLoading
        }
        onEnable={handleEnableLocation}
        onOpenSettings={handleOpenLocationSettings}
        isPermanentlyDenied={isLocationPermanentlyDenied}
        loading={locationPermissionLoading}
      />

    </View>

  );
};

export default VisitorLivePhotoCapture;
