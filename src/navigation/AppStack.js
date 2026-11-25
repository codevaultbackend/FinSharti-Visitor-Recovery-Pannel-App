// src/navigation/AppStack.jsx

import React from "react";

import {
  createNativeStackNavigator,
} from "@react-navigation/native-stack";

// Bottom Tab Navigation
import BottomTabNavigator from "./BottomTabNavigator";
 
 
 
 
 

 
 
 
 
 
 
 
 
 
 
 

 
 
 
 
 
 
import VisitorInvestigationScreen from '../screens/Visitor/VisitorInvestigation/VisitorInvestigationScreen.jsx';
import VisitorApplicationDetailsScreen from '../screens/Visitor/VisitorApplicationDetails/VisitorApplicationDetailsScreen.jsx';
import VisitorPersonalInfoScreen from '../screens/Visitor/VisitorProfileInfoScreen/VisitorPersonalInfoScreen.jsx';
import VisitorGetNotificationScreen from '../screens/Visitor/Notification/VisitorNotificationScreen.jsx'
 
 

 
 
 
 
 
 


 
 
 
 
import VisitorHelpAndSupportScreen from '../screens/Visitor/HelpAndSupport/VisitorHelpAndSupportScreen.jsx'

 
 
import CustomerLoanDetailsScreen from '../screens/Visitor/VisitorInvestigation/CustomerLoanDetailsScreen.jsx'
import VisitorTrackApplicationScreen from
  "../screens/Visitor/VisitorInvestigation/VisitorTrackApplicationScreen.jsx";

import VisitorTechnicalSupportScreen from
  "../screens/Visitor/VisitorTechnicalSupport/VisitorTechnicalSupportScreen.jsx";
import RecoveryNotificationScreen from
  "../screens/Recovery/RecoveryNotification/RecoveryNotificationScreen.jsx";

import RecoveryTaskDetail from '../screens/Recovery/RecoveryTaskDetail/RecoveryTaskDetail.jsx'

 
const Stack = createNativeStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >

      {/* ========================= */}
      {/* MAIN BOTTOM TABS */}
      {/* ========================= */}

      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
      />

    
     
    

   
 
    


      {/* ========================= */}
      {/* Profile  SCREENS  Route */}
      {/* ========================= */}
   
     
    
      

 

       
   
   
  
      

   
 
   
  

   
  
 
 
 
 
 
 
   
      

   


   

 




      {/* Visitory Flow ---------- start  */}

      <Stack.Screen
        name="visitor-investingation-screen"
        component={VisitorInvestigationScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="visitor-application-details-screen"
        component={VisitorApplicationDetailsScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="visitor-personal-info-screen"
        component={VisitorPersonalInfoScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="visitor-get-notification-screen"
        component={VisitorGetNotificationScreen}
        options={{
          headerShown: false,
        }}
      />
     

      {/* Visitory Flow ----------  end */}


      {/* Step One Apply Loan  */}
    

      <Stack.Screen
        name="customer-loan-details"
        component={CustomerLoanDetailsScreen}
      />
      <Stack.Screen
        name="visitor-track-application-screen"
        component={VisitorTrackApplicationScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="visitor-help-support-screen"
        component={VisitorHelpAndSupportScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="visitor-technical-support-contact-screen"
        component={VisitorTechnicalSupportScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="recovery-task-detail-screen"
        component={RecoveryTaskDetail}
      />
      <Stack.Screen
        name="recovery-notification-screen"
        component={RecoveryNotificationScreen}
      />
    





      {/* // Recovery  Screen   //  */}

    </Stack.Navigator>
  );
};

export default AppStack;