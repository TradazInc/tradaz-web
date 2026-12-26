export enum TransactionStatus {
  pending = "pending",
  paid = "paid",
}

export enum OrderStatus {
  pending = "pending",
  paid = "paid",
  fulfilled = "fulfilled",
  cancelled = "cancelled",
}

export enum Gateway {
  opay = "opay",
  moniepoint = "moniepoint",
  monnify = "monnify",
  paystack = "paystack",
}
export const subaccountGateways = [Gateway.paystack, Gateway.monnify] as const; // Gateways that support subaccounts (web checkout)

export enum Gender {
  male = "male",
  female = "female",
  unisex = "unisex",
}

export enum ProductStatus {
  approved = "approved",
  pending = "pending",
  rejected = "rejected",
}

export enum DiscountType {
  percentage = "percentage",
  fixed = "fixed",
}

// Storefront pages a business can customize
export enum Page {
  cart = "cart",
  checkout = "checkout",
  coupons = "coupons",
  products = "products",
  product = "product",
  orders = "orders",
  order = "order",
  signin = "signin",
}
