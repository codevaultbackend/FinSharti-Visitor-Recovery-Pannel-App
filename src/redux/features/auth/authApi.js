import { baseApi } from "../../api/baseApi";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    // ==========================
    // SEND OTP
    // ==========================
   

    // ==========================
    // VERIFY OTP
    // ==========================
 

    // ==========================
    // REGISTER
    // ==========================
  
    // ==========================
    // LOGIN WITH MPIN
    // ==========================
 

    // ==========================
    // REFRESH TOKEN
    // ==========================
   

    // ==========================
    // CUSTOMER PROFILE
    // GET /User/v1/profile
    // ==========================
    getProfile: builder.query({
      query: () => ({
        url: "/User/v1/profile",
        method: "GET",
      }),
    }),

    saveFcmToken: builder.mutation({
      query: ({ fcmToken }) => ({
        url: "/User/fcm-token",
        method: "PATCH",
        body: {
          fcmToken,
        },
      }),
    }),

    // ==========================
    // VISITOR / EMPLOYEE PROFILE
    // GET /User/my-profile
    // ==========================
    getVisitorProfile: builder.query({
      query: () => ({
        url: "/User/my-profile",
        method: "GET",
      }),
    }),

  }),
});

export const {

  useLoginMutation,

  useVerifyOtpMutation,

  useRegisterMutation,

  useLoginWithMpinMutation,

  useRefreshTokenMutation,

  useGetProfileQuery,

  useGetVisitorProfileQuery,
    useSaveFcmTokenMutation,

} = authApi;