<script setup lang="ts">
import type { AggregationSummary } from '~/types/payment'

defineProps<{
  byProjectSummary: AggregationSummary[]
  byMemberSummary: AggregationSummary[]
}>()

const activeGroup = ref<'project' | 'member'>('project')

function formatCurrency(value: number): string {
  return `$${value.toLocaleString('en-US')}`
}
</script>

<template>
  <el-card shadow="never" class="border border-gray-200 rounded-xl">
    <template #header>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-base font-semibold text-gray-800 m-0">
            即時累計彙整
          </h2>
          <p class="text-xs text-gray-500 mt-1 mb-0">
            依專案或員工自動計算已付、待付與總計金額
          </p>
        </div>

        <el-radio-group v-model="activeGroup" size="small">
          <el-radio-button value="project">依專案</el-radio-button>
          <el-radio-button value="member">依員工</el-radio-button>
        </el-radio-group>
      </div>
    </template>

    <div
      v-if="(activeGroup === 'project' ? byProjectSummary : byMemberSummary).length === 0"
      class="py-8 text-center text-sm text-gray-400"
    >
      尚無彙整資料
    </div>

    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
    >
      <div
        v-for="item in (activeGroup === 'project' ? byProjectSummary : byMemberSummary)"
        :key="item.key"
        class="p-4 rounded-xl border border-gray-200 bg-gray-50/70 flex flex-col gap-2"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="font-semibold text-gray-800 truncate">{{ item.label }}</span>
          <el-tag size="small" effect="plain">{{ item.count }} 筆</el-tag>
        </div>

        <div class="text-xl font-bold text-gray-900">
          {{ formatCurrency(item.totalAmount) }}
          <span class="text-xs font-normal text-gray-500">總計</span>
        </div>

        <div class="flex items-center justify-between text-xs pt-1 border-t border-gray-200/80">
          <span class="text-emerald-700">
            已付：{{ formatCurrency(item.paidAmount) }}
          </span>
          <span class="text-amber-700">
            待付：{{ formatCurrency(item.pendingAmount) }}
          </span>
        </div>
      </div>
    </div>
  </el-card>
</template>