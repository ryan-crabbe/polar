export const customerPortalKeys = {
  all: ['customer-portal'] as const,

  customer: () => [...customerPortalKeys.all, 'customer'] as const,

  subscriptions: () => [...customerPortalKeys.all, 'subscriptions'] as const,
  subscription: (id: string) =>
    [...customerPortalKeys.all, 'subscription', id] as const,
  subscriptionChargePreview: (id: string) =>
    [...customerPortalKeys.subscription(id), 'charge-preview'] as const,

  orders: () => [...customerPortalKeys.all, 'orders'] as const,
  order: (id: string) => [...customerPortalKeys.all, 'order', id] as const,
  orderPaymentStatus: (id: string) =>
    [...customerPortalKeys.order(id), 'payment-status'] as const,

  paymentMethods: () => [...customerPortalKeys.all, 'payment-methods'] as const,

  benefitGrants: (opts?: { subscriptionId?: string; orderId?: string }) =>
    [...customerPortalKeys.all, 'benefit-grants', opts] as const,
  licenseKeys: (opts?: { subscriptionId?: string; orderId?: string }) =>
    [...customerPortalKeys.all, 'license-keys', opts] as const,
  licenseKey: (id: string) =>
    [...customerPortalKeys.all, 'license-key', id] as const,
  downloadables: (opts?: { subscriptionId?: string; orderId?: string }) =>
    [...customerPortalKeys.all, 'downloadables', opts] as const,

  meters: () => [...customerPortalKeys.all, 'meters'] as const,

  seats: (opts: { subscriptionId?: string; orderId?: string }) =>
    [...customerPortalKeys.all, 'seats', opts] as const,
  claimedSubscriptions: () =>
    [...customerPortalKeys.all, 'claimed-subscriptions'] as const,
  seatClaimInvitation: (token: string) =>
    [...customerPortalKeys.all, 'seat-claim-invitation', token] as const,

  wallets: () => [...customerPortalKeys.all, 'wallets'] as const,
}
