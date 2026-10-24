// src/data/helpCenterData.js

export const HELP_CATEGORIES = [
  {
    id: "loan",
    subtitle: "Questions About",
    title: "Loan Started",
    icon: "bell",
    color: "#2878FF",
  },
  {
    id: "investment",
    subtitle: "Questions About",
    title: "How to Invest",
    icon: "investment",
    color: "#00A878",
  },
  {
    id: "payment",
    subtitle: "Questions About",
    title: "Payment Methods",
    icon: "payment",
    color: "#F04452",
  },
];

export const HELP_QUESTIONS = [
  {
    id: "1",
    category: "loan",
    question: "How to create an account?",
    answer:
      "Open the Finsaarthi app and tap Sign Up. Enter your mobile number, verify it using the OTP, and follow the instructions to complete your account registration.",
  },
  {
    id: "2",
    category: "payment",
    question: "How to add a payment method by this app?",
    answer:
      "Open your profile or payment settings, select Add Payment Method, and follow the instructions to link an available payment option.",
  },
  {
    id: "3",
    category: "loan",
    question: "How can I apply for a loan?",
    answer:
      "Open the Loans section, select your preferred loan category, review the available details, and follow the application steps.",
  },
  {
    id: "4",
    category: "loan",
    question: "How can I check my loan application status?",
    answer:
      "Go to My Applications to view your loan application status. Open an application to check its latest available details.",
  },
  {
    id: "5",
    category: "loan",
    question: "What documents are required for a loan?",
    answer:
      "The required documents depend on the loan product and your eligibility. You may be asked to provide identity proof, address proof, income details, and supporting documents.",
  },
  {
    id: "6",
    category: "investment",
    question: "How can I explore investment options?",
    answer:
      "Open the relevant financial products section in the app to explore the available options. Review product details and associated risks before making a decision.",
  },
  {
    id: "7",
    category: "investment",
    question: "Is my investment return guaranteed?",
    answer:
      "Returns depend on the specific financial product. Carefully review its terms, risks, and disclosures before investing.",
  },
  {
    id: "8",
    category: "payment",
    question: "How can I check my payment status?",
    answer:
      "Open the relevant loan or payment details screen to check the latest status. Keep the transaction reference available if you need to contact support.",
  },
  {
    id: "9",
    category: "payment",
    question: "What should I do if my payment fails?",
    answer:
      "Check your bank or payment app for the transaction status. If the amount was debited but the payment is still pending, contact customer support.",
  },
  {
    id: "10",
    category: "loan",
    question: "How can I contact customer support?",
    answer:
      "Open the Help Center and look for the available support options. Share your application reference when requested, but never share your OTP or PIN.",
  },
];