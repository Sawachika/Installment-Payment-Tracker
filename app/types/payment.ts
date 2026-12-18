export type PaymentStatus = 'paid' | 'pending'

export interface PaymentRecord {
  id: string
  projectName: string
  memberAlias: string
  installmentLabel: string
  paidDate: string
  amount: number
  status: PaymentStatus
}

export interface CreatePaymentInput {
  projectName: string
  memberAlias: string
  installmentLabel: string
  paidDate: string
  amount: number
  status: PaymentStatus
}

export interface AggregationSummary {
  key: string
  label: string
  paidAmount: number
  pendingAmount: number
  totalAmount: number
  count: number
}