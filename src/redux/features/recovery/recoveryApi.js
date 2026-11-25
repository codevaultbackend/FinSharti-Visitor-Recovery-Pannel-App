
import { baseApi } from "../../api/baseApi";

// =====================================================
// MOCK DATA - RECOVERY DASHBOARD
// =====================================================

const FAKE_RECOVERY_DASHBOARD = {
  success: true,
  message: "Recovery dashboard fetched successfully",

  data: {
    employee: {
      id: "recovery-demo-001",
      employeeId: "REC1001",
      fullName: "Parth Sarthi Singh",
      designation: "Field Recovery Officer",
      profileImage: {
        url: "",
        publicId: "",
      },
    },

    stats: {
      todayVisits: 25,
      totalOverdueCases: 293,
      pendingPTP: 25,
      totalAssignedCases: 293,
    },

    todaySchedule: [
      {
        id: "TASK001",
        taskId: "TASK001",
        customerName: "Vikram Singh",
        visitType: "Field Visit",
        time: "10:00 AM",
        type: "VISIT",
        status: "PENDING",
      },
      {
        id: "TASK002",
        taskId: "TASK002",
        customerName: "Amit Kumar",
        visitType: "Follow-up Call",
        time: "11:30 AM",
        type: "CALL",
        status: "COMPLETED",
      },
      {
        id: "TASK003",
        taskId: "TASK003",
        customerName: "Rakesh Sharma",
        visitType: "Payment Collection",
        time: "01:00 PM",
        type: "PAYMENT",
        status: "PENDING",
      },
      {
        id: "TASK004",
        taskId: "TASK004",
        customerName: "Rahul Sharma",
        visitType: "Field Visit",
        time: "01:30 PM",
        type: "VISIT",
        status: "PENDING",
      },
      {
        id: "TASK005",
        taskId: "TASK005",
        customerName: "Neha Verma",
        visitType: "Follow-up Call",
        time: "02:00 PM",
        type: "CALL",
        status: "PENDING",
      },
      {
        id: "TASK006",
        taskId: "TASK006",
        customerName: "Suresh Kumar",
        visitType: "Payment Collection",
        time: "02:30 PM",
        type: "PAYMENT",
        status: "PENDING",
      },
      {
        id: "TASK007",
        taskId: "TASK007",
        customerName: "Pankaj Gupta",
        visitType: "Field Visit",
        time: "03:00 PM",
        type: "VISIT",
        status: "PENDING",
      },
      {
        id: "TASK008",
        taskId: "TASK008",
        customerName: "Ankit Verma",
        visitType: "Follow-up Call",
        time: "03:30 PM",
        type: "CALL",
        status: "PENDING",
      },
      {
        id: "TASK009",
        taskId: "TASK009",
        customerName: "Deepak Yadav",
        visitType: "Payment Collection",
        time: "04:00 PM",
        type: "PAYMENT",
        status: "PENDING",
      },
      {
        id: "TASK010",
        taskId: "TASK010",
        customerName: "Mohit Singh",
        visitType: "Field Visit",
        time: "04:30 PM",
        type: "VISIT",
        status: "PENDING",
      },
    ],
  },
};

// =====================================================
// MOCK DATA - RECOVERY TASK DETAIL
// =====================================================

const FAKE_RECOVERY_TASK_DETAIL = {
  success: true,
  message: "Customer details fetched successfully",

  data: {
    // =================================================
    // CUSTOMER INFORMATION
    // =================================================

    customer: {
      id: "CUSTOMER001",
      fullName: "Parth Sarthi Singh",
      customerId: "LN202601234",
      mobile: "9876543210",
      email: "parth@example.com",
      profileImage: "",
      loanType: "Personal Loan",
      status: "Overdue",
    },

    // =================================================
    // LOAN DETAILS - DETAILS TAB
    // =================================================

    loanDetails: {
      loanAmount: 50000,
      remainingAmount: 18500,
      emiAmount: 2450,

      overdueDays: 45,
      overdueAmount: 4350,

      nextEmiDate: "12 Dec 2026",
      startingDate: "16 Oct 2025",

      principalRepaid: 31500,
      principalRepaidPercentage: 63,

      siteAddress:
        "Sector 62, Noida, Uttar Pradesh - 201309",
    },

    // =================================================
    // PAYMENT OVERVIEW - PAYMENT TAB
    // =================================================

    paymentOverview: {
      totalLoanAmount: 50000,
      totalRepaid: 31500,
      overdueAmount: 4350,
      remainingAmount: 18500,

      totalEmi: 20,
      paidEmi: 13,
      pendingEmi: 6,
      overdueEmi: 1,

      lastPaymentAmount: 2450,
      lastPaymentDate: "12 Oct 2026",
      lastPaymentMode: "UPI",

      nextPaymentDate: "12 Dec 2026",
      nextPaymentAmount: 2450,

      paymentStatus: "OVERDUE",
    },

    // =================================================
    // REPAYMENT SCHEDULE - PAYMENT TAB
    // =================================================

    repaymentSchedule: [
      {
        id: "EMI001",
        installmentNumber: 1,
        date: "12 Aug 2026",
        amount: 4350,
        status: "PAID",
        paidDate: "12 Aug 2026",
        paymentMode: "UPI",
      },
      {
        id: "EMI002",
        installmentNumber: 2,
        date: "12 Sep 2026",
        amount: 4350,
        status: "PAID",
        paidDate: "12 Sep 2026",
        paymentMode: "UPI",
      },
      {
        id: "EMI003",
        installmentNumber: 3,
        date: "12 Oct 2026",
        amount: 4350,
        status: "PAID",
        paidDate: "12 Oct 2026",
        paymentMode: "BANK_TRANSFER",
      },
      {
        id: "EMI004",
        installmentNumber: 4,
        date: "12 Nov 2026",
        amount: 4350,
        status: "OVERDUE",
        paidDate: null,
        paymentMode: null,
      },
      {
        id: "EMI005",
        installmentNumber: 5,
        date: "12 Dec 2026",
        amount: 2450,
        status: "PENDING",
        paidDate: null,
        paymentMode: null,
      },
      {
        id: "EMI006",
        installmentNumber: 6,
        date: "12 Jan 2027",
        amount: 2450,
        status: "PENDING",
        paidDate: null,
        paymentMode: null,
      },
      {
        id: "EMI007",
        installmentNumber: 7,
        date: "12 Feb 2027",
        amount: 2450,
        status: "PENDING",
        paidDate: null,
        paymentMode: null,
      },
      {
        id: "EMI008",
        installmentNumber: 8,
        date: "12 Mar 2027",
        amount: 2450,
        status: "PENDING",
        paidDate: null,
        paymentMode: null,
      },
      {
        id: "EMI009",
        installmentNumber: 9,
        date: "12 Apr 2027",
        amount: 2450,
        status: "PENDING",
        paidDate: null,
        paymentMode: null,
      },
      {
        id: "EMI010",
        installmentNumber: 10,
        date: "12 May 2027",
        amount: 2450,
        status: "PENDING",
        paidDate: null,
        paymentMode: null,
      },
      {
        id: "EMI011",
        installmentNumber: 11,
        date: "12 Jun 2027",
        amount: 2450,
        status: "PENDING",
        paidDate: null,
        paymentMode: null,
      },
    ],

    // =================================================
    // CUSTOMER HISTORY - HISTORY TAB
    // =================================================

    history: [
      {
        id: "HISTORY001",
        title: "Payment Received",
        description: "₹2,450 collected successfully via UPI",
        date: "12 Oct 2026",
        time: "10:34 AM",
        type: "PAYMENT",
      },
      {
        id: "HISTORY002",
        title: "Promise to Pay",
        description:
          "Customer promised to clear the overdue amount.",
        date: "11 Nov 2026",
        time: "11:20 AM",
        type: "PROMISE",
      },
      {
        id: "HISTORY003",
        title: "Field Visit",
        description:
          "Recovery officer visited customer residence.",
        date: "10 Nov 2026",
        time: "02:30 PM",
        type: "VISIT",
      },
      {
        id: "HISTORY004",
        title: "Reminder Sent",
        description:
          "WhatsApp and SMS payment reminder sent.",
        date: "08 Nov 2026",
        time: "09:00 AM",
        type: "REMINDER",
      },
      {
        id: "HISTORY005",
        title: "Case Assigned",
        description:
          "Case assigned to Parth Sarthi Singh.",
        date: "05 Nov 2026",
        time: "10:00 AM",
        type: "ASSIGNED",
      },
    ],
  },
};

// =====================================================
// MOCK DATA - RECOVERY EMPLOYEE PROFILE
// =====================================================

const FAKE_RECOVERY_PROFILE = {
  success: true,
  message: "Profile fetched successfully",

  data: {
    profile: {
      profileImage: {
        url: "",
        publicId: "",
      },
    },

    basicInformation: {
      employeeId: "REC1001",
      fullName: "Parth Sarthi Singh",
      dateOfBirth: "2001-12-28T00:00:00.000Z",
      gender: "MALE",
    },

    contactDetails: {
      email: "recovery@finsaarthi.com",
      mobile: "9876543210",
    },

    employmentInformation: {
      role: "RECOVERY",
      designation: "Field Recovery Officer",
      department: "RECOVERY",
      branch: "Delhi",
      joiningDate: "2026-07-10T05:48:23.803Z",
      employmentType: "FULL_TIME",
      status: "ACTIVE",
    },

    reportingManager: {
      name: "Rahul Sharma",
      employeeId: "EMP1001",
      designation: "Recovery Manager",
    },

    residentialAddress: {
      street: "Sector 62",
      city: "Noida",
      state: "Uttar Pradesh",
      country: "India",
      pincode: "201309",
    },

    emergencyContact: {
      name: "Amit Singh",
      relation: "Brother",
      mobile: "9876501234",
    },

    permissions: [
      "VIEW_CUSTOMERS",
      "VIEW_TASKS",
      "UPDATE_TASKS",
      "VIEW_PAYMENTS",
    ],

    assignedBranches: [
      "Noida",
      "Delhi",
      "Ghaziabad",
    ],
  },
};

// =====================================================
// RECOVERY API
// =====================================================

export const recoveryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    // =================================================
    // RECOVERY EMPLOYEE LOGIN
    // =================================================

    recoveryLogin: builder.mutation({
      async queryFn({ employeeId, password }) {
        if (!employeeId?.trim() || !password) {
          return {
            error: {
              status: 400,
              data: {
                success: false,
                message: "Employee ID and password are required.",
              },
            },
          };
        }

        // Demo credentials
        if (
          employeeId.trim().toUpperCase() !== "REC1001" ||
          password !== "Recovery@123"
        ) {
          return {
            error: {
              status: 401,
              data: {
                success: false,
                message: "Invalid Employee ID or password.",
              },
            },
          };
        }

        return {
          data: {
            success: true,
            message: "Recovery login successful",

            data: {
              id: "recovery-demo-001",
              employeeId: "REC1001",
              fullName: "Parth Sarthi Singh",
              role: "RECOVERY",
              designation: "Field Recovery Officer",
              department: "RECOVERY",
              branch: "Delhi",

              profileImage: {
                url: "",
                publicId: "",
              },
            },

            // Demo tokens only - not valid backend credentials
            accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YTUwODdhNzJjOTMyNDU4YzEwYjAyYWUiLCJyb2xlIjoiVklTSVRPUiIsInRva2VuVmVyc2lvbiI6MCwiaWF0IjoxNzk1NDE5Nzk1LCJleHAiOjE3OTYyODM3OTUsImF1ZCI6ImZpbnNhcnRoaS1hcHAiLCJpc3MiOiJmaW5zYXJ0aGkifQ.KAyR28NwpwLxNHgyj0HMpnNSG7dFZEAdYy3V-x9cOJU",
            refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YTUwODdhNzJjOTMyNDU4YzEwYjAyYWUiLCJ0b2tlblZlcnNpb24iOjAsImZhbWlseUlkIjoiZjYzOGM4OWEtMDU0ZS00YTUxLTkwMDktNzg0NTA3MzkzMzgyIiwic2Vzc2lvbklkIjoiNDEwZjVlNDgtYjc4OS00MWQyLTllYzgtNjllZTYxYTc5NDUzIiwianRpIjoiNDhmMTdmMGMtNDUzZC00Njc5LWJiNzctNzZiZjc2OGI4MTI0IiwiaWF0IjoxNzk1NDE5Nzk1LCJleHAiOjE3OTgwMTE3OTUsImF1ZCI6ImZpbnNhcnRoaS1hcHAiLCJpc3MiOiJmaW5zYXJ0aGkifQ.UAxfNGlEPgj_tifjgLuaaqMly_gPCZId0djhH5LXrdg",
          },
        };
      },
    }),

    // =================================================
    // RECOVERY DASHBOARD
    // =================================================

    getRecoveryDashboard: builder.query({
      queryFn: async () => {
        return {
          data: FAKE_RECOVERY_DASHBOARD,
        };
      },

      providesTags: ["RecoveryDashboard"],
    }),

    // =================================================
    // RECOVERY EMPLOYEE PROFILE
    // =================================================

    getRecoveryProfile: builder.query({
      queryFn: async () => {
        return {
          data: FAKE_RECOVERY_PROFILE,
        };
      },

      providesTags: ["RecoveryProfile"],
    }),

    // =================================================
    // RECOVERY TASK DETAIL
    // =================================================

    getRecoveryTaskDetail: builder.query({
      queryFn: async ({ taskId }) => {
        if (!taskId) {
          return {
            error: {
              status: 400,
              data: {
                success: false,
                message: "Task ID is required.",
              },
            },
          };
        }

        return {
          data: FAKE_RECOVERY_TASK_DETAIL,
        };
      },

      providesTags: (result, error, { taskId }) => [
        { type: "RecoveryTaskDetail", id: taskId },
      ],
    }),

    uploadRecoveryProfileImage: builder.mutation({
      async queryFn(image) {
        try {
          await new Promise((resolve) => setTimeout(resolve, 700));

          if (!image?.uri) {
            return {
              error: {
                status: "CUSTOM_ERROR",
                error: "Please select a profile image.",
              },
            };
          }

          return {
            data: {
              success: true,
              message: "Profile image updated successfully",
              data: {
                uri: image.uri,
                name: image.name || "profile-image.jpg",
                type: image.type || "image/jpeg",
              },
            },
          };
        } catch (error) {
          return {
            error: {
              status: "CUSTOM_ERROR",
              error: error?.message || "Image upload failed",
            },
          };
        }
      },
    }),

  }),
});

// =====================================================
// EXPORT HOOKS
// =====================================================

export const {  
  useRecoveryLoginMutation,
  useGetRecoveryDashboardQuery,
  useGetRecoveryProfileQuery,
  useGetRecoveryTaskDetailQuery,
  useUploadRecoveryProfileImageMutation
} = recoveryApi;
