export const paymentMethods = [
  {
    id: "upi",
    title: "UPI Transfer",
    description:
      "Instant confirmation directly linked to your bank account via UPI handle.",
    tags: ["Google Pay", "PhonePe", "Paytm", "BHIM"],
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    description:
      "Pay securely using Visa, MasterCard, RuPay, or Maestro card with OTP authentication.",
    tags: ["VISA", "MASTERCARD", "RUPAY", "MAESTRO"],
  },
  {
    id: "bank",
    title: "Net Banking",
    description:
      "All major Indian nationalized and private banks supported with secure gateway routing.",
    tags: ["50+ Indian Banks"],
  },
  {
    id: "wallet",
    title: "AstroMul Digital Wallet",
    description: "Current Balance: ₹0.00",
    tags: [],
    disabled: true,
  },
];
