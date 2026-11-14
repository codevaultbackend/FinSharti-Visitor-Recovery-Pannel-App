
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Linking,
  Platform,
} from "react-native";

import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
} from "react-native-permissions";

import Geolocation from "react-native-geolocation-service";

// LOCATION PERMISSION
const LOCATION_PERMISSION =
  Platform.OS === "ios"
    ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
    : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

const useCurrentLocation = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isWatching, setIsWatching] = useState(false);
  const [hasLocationPermission, setHasLocationPermission] =
    useState(false);

  const [permissionStatus, setPermissionStatus] =
    useState(RESULTS.DENIED);

  const [locationError, setLocationError] = useState(null);

  const watchIdRef = useRef(null);
  const mountedRef = useRef(true);

  // UPDATE LOCATION
  const updateLocation = useCallback((position) => {
    const coords = position?.coords;

    if (
      typeof coords?.latitude !== "number" ||
      typeof coords?.longitude !== "number"
    ) {
      return null;
    }

    const locationData = {
      latitude: coords.latitude,
      longitude: coords.longitude,
      accuracy: coords.accuracy ?? null,
      altitude: coords.altitude ?? null,
      heading: coords.heading ?? null,
      speed: coords.speed ?? null,
      timestamp: position.timestamp || Date.now(),
    };

    if (mountedRef.current) {
      setLocation(locationData);
      setLocationError(null);
    }

    return locationData;
  }, []);

  // CHECK PERMISSION
  const checkLocationPermission = useCallback(async () => {
    try {
      const status = await check(LOCATION_PERMISSION);

      if (mountedRef.current) {
        setPermissionStatus(status);
        setHasLocationPermission(status === RESULTS.GRANTED);
      }

      return status === RESULTS.GRANTED;
    } catch (error) {
      if (mountedRef.current) {
        setHasLocationPermission(false);
      }

      return false;
    }
  }, []);

  // REQUEST PERMISSION
  const requestLocationPermission = useCallback(async () => {
    try {
      const currentStatus = await check(LOCATION_PERMISSION);

      if (currentStatus === RESULTS.GRANTED) {
        setPermissionStatus(RESULTS.GRANTED);
        setHasLocationPermission(true);
        return true;
      }

      if (currentStatus === RESULTS.BLOCKED) {
        setPermissionStatus(RESULTS.BLOCKED);
        setHasLocationPermission(false);
        return false;
      }

      const status = await request(LOCATION_PERMISSION);

      setPermissionStatus(status);

      const granted = status === RESULTS.GRANTED;

      setHasLocationPermission(granted);

      return granted;
    } catch (error) {
      setHasLocationPermission(false);
      return false;
    }
  }, []);

  // OPEN SETTINGS
  const openLocationSettings = useCallback(async () => {
    try {
      await Linking.openSettings();
    } catch (error) {
      // Settings could not be opened.
    }
  }, []);

  // GET CURRENT LOCATION - ONE TIME
  const getCurrentLocation = useCallback(async () => {
    try {
      setLoading(true);

      setLocationError(null);

      const granted = await checkLocationPermission();

      if (!granted) {
        return null;
      }

      const position = await new Promise((resolve, reject) => {
        Geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy: true,
            timeout: 20000,
            maximumAge: 0,
            forceRequestLocation: true,
            showLocationDialog: true,
          }
        );
      });

      return updateLocation(position);
    } catch (error) {
      if (mountedRef.current) {
        setLocationError(error?.message || "Unable to get location");
      }

      return null;
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [checkLocationPermission, updateLocation]);

  // START LIVE LOCATION TRACKING
  const startWatchingLocation = useCallback(async () => {
    try {
      if (watchIdRef.current !== null) {
        return true;
      }

      setLocationError(null);

      const granted = await checkLocationPermission();

      if (!granted) {
        return false;
      }

      const watchId = Geolocation.watchPosition(
        (position) => {
          updateLocation(position);
        },
        (error) => {
          if (mountedRef.current) {
            setLocationError(
              error?.message || "Live location failed"
            );
          }
        },
        {
          enableHighAccuracy: true,
          distanceFilter: 10,
          interval: 5000,
          fastestInterval: 2000,
          timeout: 20000,
          maximumAge: 0,
          forceRequestLocation: true,
          showLocationDialog: true,
        }
      );

      watchIdRef.current = watchId;

      setIsWatching(true);

      return true;
    } catch (error) {
      setLocationError(error?.message || "Unable to track location");

      return false;
    }
  }, [checkLocationPermission, updateLocation]);

  // STOP LIVE LOCATION TRACKING
  const stopWatchingLocation = useCallback(() => {
    if (watchIdRef.current !== null) {
      Geolocation.clearWatch(watchIdRef.current);

      watchIdRef.current = null;
    }

    if (mountedRef.current) {
      setIsWatching(false);
    }
  }, []);

  // CLEANUP
  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      if (watchIdRef.current !== null) {
        Geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
    };
  }, []);

  return {
    location,

    latitude: location?.latitude ?? null,
    longitude: location?.longitude ?? null,

    loading,
    isLoading: loading,

    isWatching,
    locationError,

    hasLocationPermission,
    permissionStatus,

    isPermanentlyDenied:
      permissionStatus === RESULTS.BLOCKED,

    checkLocationPermission,
    requestLocationPermission,
    openLocationSettings,

    getCurrentLocation,

    startWatchingLocation,
    stopWatchingLocation,
  };
};

export default useCurrentLocation;
