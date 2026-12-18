<script setup lang="ts">
import { ElMessage } from 'element-plus'
import type { CreatePaymentInput } from '~/types/payment'
import PaymentForm from '~/components/PaymentForm.vue'

const {
  selectedProject,
  isSubmitting,
  simulateApiError,
  lastErrorMessage,
  projectOptions,
  filteredPayments,
  byProjectSummary,
  byMemberSummary,
  addPayment,
} = usePayments()

const paymentFormRef = ref<InstanceType<typeof PaymentForm> | null>(null)

async function handleCreatePayment(payload: CreatePaymentInput) {
  const result = await addPayment(payload)

  if (!result.ok) {
    ElMessage.error(result.error || '送出失敗，請稍後再試')
    return
  }

  ElMessage.success('已新增款項並更新累計彙整')
  paymentFormRef.value?.resetFormFields()
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-800 py-6 px-4 sm:px-6">
    <div class="max-w-6xl mx-auto flex flex-col gap-5">
      <header class="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h1 class="text-xl sm:text-2xl font-bold text-slate-900 m-0">
            專案與員工分期款項整理小工具
          </h1>
          <el-tag type="info" effect="plain">
            MVP・虛構測試資料
          </el-tag>
        </div>
        <p class="text-sm text-slate-600 m-0">
          單頁快速紀錄分期款項，即時計算各專案與各員工累計金額（模擬前端 MVP，不含真實帳務或後端資料庫）。
        </p>
      </header>

      <PaymentForm
        ref="paymentFormRef"
        v-model:simulate-api-error="simulateApiError"
        :is-submitting="isSubmitting"
        :last-error-message="lastErrorMessage"
        :project-options="projectOptions"
        @submit-payment="handleCreatePayment"
      />

      <SummaryCards
        :by-project-summary="byProjectSummary"
        :by-member-summary="byMemberSummary"
      />

      <PaymentTable
        v-model:selected-project="selectedProject"
        :records="filteredPayments"
        :project-options="projectOptions"
      />
    </div>
  </div>
</template>