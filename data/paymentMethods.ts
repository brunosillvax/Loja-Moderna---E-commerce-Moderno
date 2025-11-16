import { PaymentMethod } from "@/types";

export const paymentMethods: PaymentMethod[] = [
  {
    id: "pix",
    name: "PIX",
    icon: "Smartphone",
    description: "Aprovação imediata",
  },
  {
    id: "credit",
    name: "Cartão de Crédito",
    icon: "CreditCard",
    description: "Parcelamento em até 12x",
  },
  {
    id: "debit",
    name: "Cartão de Débito",
    icon: "Wallet",
    description: "Débito automático",
  },
  {
    id: "boleto",
    name: "Boleto",
    icon: "FileText",
    description: "Vencimento em 3 dias",
  },
];

