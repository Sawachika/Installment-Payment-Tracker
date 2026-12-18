<script setup lang="ts">
import type { PaymentRecord } from '~/types/payment'

defineProps<{
  records: PaymentRecord[]
  projectOptions: string[]
  selectedProject: string
}>()

const emit = defineEmits<{
  'update:selectedProject': [value: string]
}>()

function formatCurrency(value: number): string {
  return `$${value.toLocaleString('en-US')}`
}
</script>

<template>
  <el-card shadow="never" class="border border-gray-200 rounded-xl">
    <template #header>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-base font-semibold text-gray-800 m-0">
            分期款項明細（共 {{ records.length }} 筆）
          </h2>
          <p class="text-xs text-gray-500 mt-1 mb-0">
            可依專案篩選檢視；手機版自動切換為卡片清單
          </p>
        </div>

        <div class="w-full sm:w-56">
          <el-select
            :model-value="selectedProject"
            placeholder="篩選專案"
            class="w-full"
            @update:model-value="emit('update:selectedProject', String($event))"
          >
            <el-option label="全部專案" value="ALL" />
            <el-option
              v-for="project in projectOptions"
              :key="project"
              :label="project"
              :value="project"
            />
          </el-select>
        </div>
      </div>
    </template>

    <!-- Desktop Table -->
    <div class="hidden md:block">
      <el-table :data="records" stripe class="w-full">
        <el-table-column prop="paidDate" label="日期" width="120" />
        <el-table-column prop="projectName" label="專案名稱" min-width="160" />
        <el-table-column prop="memberAlias" label="員工化名" width="140" />
        <el-table-column prop="installmentLabel" label="期別說明" min-width="160" />
        <el-table-column label="金額" width="130" align="right">
          <template #default="{ row }">
            <span class="font-medium text-gray-900">
              {{ formatCurrency(row.amount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="狀態" width="110" align="center">
          <template #default="{ row }">
            <el-tag
              :type="row.status === 'paid' ? 'success' : 'warning'"
              size="small"
            >
              {{ row.status === 'paid' ? '已付款' : '待付款' }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- Mobile Card List -->
    <div class="flex flex-col gap-3 md:hidden">
      <div
        v-for="row in records"
        :key="row.id"
        class="p-3.5 rounded-xl border border-gray-200 bg-white flex flex-col gap-2"
      >
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="font-semibold text-gray-900">{{ row.projectName }}</div>
            <div class="text-xs text-gray-500">
              {{ row.memberAlias }}・{{ row.installmentLabel }}
            </div>
          </div>
          <el-tag
            :type="row.status === 'paid' ? 'success' : 'warning'"
            size="small"
          >
            {{ row.status === 'paid' ? '已付款' : '待付款' }}
          </el-tag>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-gray-100 text-sm">
          <span class="text-xs text-gray-500">{{ row.paidDate }}</span>
          <span class="font-bold text-gray-900">{{ formatCurrency(row.amount) }}</span>
        </div>
      </div>
    </div>
  </el-card>
</template>