import type {
  AggregationSummary,
  CreatePaymentInput,
  PaymentRecord,
} from '~/types/payment'

const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-001',
    projectName: 'Project Apollo',
    memberAlias: 'Designer Lin',
    installmentLabel: '第 1 期（簽約款）',
    paidDate: '2026-12-01',
    amount: 30000,
    status: 'paid',
  },
  {
    id: 'pay-002',
    projectName: 'Project Apollo',
    memberAlias: 'Dev Chen',
    installmentLabel: '第 1 期（開發款）',
    paidDate: '2026-12-05',
    amount: 45000,
    status: 'paid',
  },
  {
    id: 'pay-003',
    projectName: 'Studio Website Redesign',
    memberAlias: 'Designer Lin',
    installmentLabel: '第 1 期（視覺稿）',
    paidDate: '2026-12-08',
    amount: 20000,
    status: 'pending',
  },
  {
    id: 'pay-004',
    projectName: 'Studio Website Redesign',
    memberAlias: 'Dev Chen',
    installmentLabel: '第 2 期（前端切版）',
    paidDate: '2026-12-12',
    amount: 25000,
    status: 'pending',
  },
]

function buildSummaryMap(
  records: PaymentRecord[],
  groupBy: 'projectName' | 'memberAlias',
): AggregationSummary[] {
  const map = new Map<string, AggregationSummary>()

  for (const item of records) {
    const key = item[groupBy]
    const existing = map.get(key) ?? {
      key,
      label: key,
      paidAmount: 0,
      pendingAmount: 0,
      totalAmount: 0,
      count: 0,
    }

    if (item.status === 'paid') {
      existing.paidAmount += item.amount
    } else {
      existing.pendingAmount += item.amount
    }
    existing.totalAmount += item.amount
    existing.count += 1

    map.set(key, existing)
  }

  return Array.from(map.values())
}

export function usePayments() {
  const payments = ref<PaymentRecord[]>([...INITIAL_PAYMENTS])
  const selectedProject = ref<string>('ALL')
  const isSubmitting = ref<boolean>(false)
  const simulateApiError = ref<boolean>(false)
  const lastErrorMessage = ref<string>('')

  const projectOptions = computed<string[]>(() => {
    const names = new Set(payments.value.map((item) => item.projectName))
    return Array.from(names)
  })

  const filteredPayments = computed<PaymentRecord[]>(() => {
    if (selectedProject.value === 'ALL') {
      return payments.value
    }
    return payments.value.filter(
      (item) => item.projectName === selectedProject.value,
    )
  })

  const byProjectSummary = computed<AggregationSummary[]>(() =>
    buildSummaryMap(payments.value, 'projectName'),
  )

  const byMemberSummary = computed<AggregationSummary[]>(() =>
    buildSummaryMap(payments.value, 'memberAlias'),
  )

  async function addPayment(input: CreatePaymentInput): Promise<{
    ok: boolean
    error?: string
  }> {
    lastErrorMessage.value = ''
    isSubmitting.value = true

    try {
      await new Promise<void>((resolve) => setTimeout(resolve, 600))

      if (simulateApiError.value) {
        const message = '模擬 API 錯誤：款項寫入逾時或失敗，請重試。'
        lastErrorMessage.value = message
        return { ok: false, error: message }
      }

      const newRecord: PaymentRecord = {
        id: `pay-${Date.now()}`,
        projectName: input.projectName.trim(),
        memberAlias: input.memberAlias.trim(),
        installmentLabel: input.installmentLabel.trim(),
        paidDate: input.paidDate,
        amount: Number(input.amount),
        status: input.status,
      }

      payments.value = [newRecord, ...payments.value]
      return { ok: true }
    } finally {
      isSubmitting.value = false
    }
  }

  return {
    payments,
    selectedProject,
    isSubmitting,
    simulateApiError,
    lastErrorMessage,
    projectOptions,
    filteredPayments,
    byProjectSummary,
    byMemberSummary,
    addPayment,
  }
}