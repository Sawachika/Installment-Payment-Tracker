<script setup lang="ts">
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import type { CreatePaymentInput } from '~/types/payment'

const props = defineProps<{
  isSubmitting: boolean
  simulateApiError: boolean
  lastErrorMessage: string
  projectOptions: string[]
}>()

const emit = defineEmits<{
  'update:simulateApiError': [value: boolean]
  submitPayment: [payload: CreatePaymentInput]
}>()

const formRef = ref<FormInstance>()

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10)
}

const formModel = reactive<CreatePaymentInput>({
  projectName: '',
  memberAlias: '',
  installmentLabel: '',
  paidDate: getTodayDateString(),
  amount: 10000,
  status: 'paid',
})

const rules: FormRules<CreatePaymentInput> = {
  projectName: [
    {
      required: true,
      message: '請輸入專案名稱',
      trigger: 'blur',
    },
    {
      validator: (_rule, value: string, callback) => {
        if (!value || !value.trim()) {
          callback(new Error('專案名稱不能只有空白'))
          return
        }
        callback()
      },
      trigger: 'blur',
    },
  ],
  memberAlias: [
    {
      required: true,
      message: '請輸入員工化名',
      trigger: 'blur',
    },
    {
      validator: (_rule, value: string, callback) => {
        if (!value || !value.trim()) {
          callback(new Error('員工化名不能只有空白'))
          return
        }
        callback()
      },
      trigger: 'blur',
    },
  ],
  installmentLabel: [
    {
      required: true,
      message: '請輸入期別說明（例如：第 1 期）',
      trigger: 'blur',
    },
  ],
  paidDate: [
    {
      required: true,
      message: '請選擇日期',
      trigger: 'change',
    },
  ],
  amount: [
    {
      required: true,
      message: '請輸入金額',
      trigger: 'blur',
    },
    {
      validator: (_rule, value: number, callback) => {
        if (typeof value !== 'number' || Number.isNaN(value) || value <= 0) {
          callback(new Error('金額必須大於 0'))
          return
        }
        callback()
      },
      trigger: ['blur', 'change'],
    },
  ],
  status: [
    {
      required: true,
      message: '請選擇付款狀態',
      trigger: 'change',
    },
  ],
}

function fillSampleData() {
  formModel.projectName = props.projectOptions[0] || 'Project Apollo'
  formModel.memberAlias = 'QA Lee'
  formModel.installmentLabel = '第 2 期（驗收款）'
  formModel.paidDate = getTodayDateString()
  formModel.amount = 15000
  formModel.status = 'paid'
  formRef.value?.clearValidate()
}

function resetFormFields() {
  formModel.projectName = ''
  formModel.memberAlias = ''
  formModel.installmentLabel = ''
  formModel.paidDate = getTodayDateString()
  formModel.amount = 10000
  formModel.status = 'paid'
  formRef.value?.clearValidate()
}

async function handleSubmit() {
  if (!formRef.value) return

  const isValid = await formRef.value.validate().catch(() => false)
  if (!isValid) {
    ElMessage.warning('請先修正表單驗證錯誤再送出')
    return
  }

  emit('submitPayment', {
    projectName: formModel.projectName.trim(),
    memberAlias: formModel.memberAlias.trim(),
    installmentLabel: formModel.installmentLabel.trim(),
    paidDate: formModel.paidDate,
    amount: Number(formModel.amount),
    status: formModel.status,
  })
}

defineExpose({
  resetFormFields,
})
</script>

<template>
  <el-card shadow="never" class="border border-gray-200 rounded-xl">
    <template #header>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-base font-semibold text-gray-800 m-0">
            新增分期款項紀錄
          </h2>
          <p class="text-xs text-gray-500 mt-1 mb-0">
            輸入單筆款項後即時更新專案與員工累計金額（僅使用虛構測試資料）
          </p>
        </div>

        <div class="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
          <span class="text-xs text-gray-600">模擬 API 失敗</span>
          <el-switch
            :model-value="simulateApiError"
            @update:model-value="emit('update:simulateApiError', Boolean($event))"
          />
        </div>
      </div>
    </template>

    <el-alert
      v-if="lastErrorMessage"
      type="error"
      show-icon
      :closable="false"
      class="mb-4"
      :title="lastErrorMessage"
      description="目前表單內容已保留。可關閉「模擬 API 失敗」後直接點擊「重新送出」進行錯誤復原。"
    />

    <el-form
      ref="formRef"
      :model="formModel"
      :rules="rules"
      label-position="top"
      @submit.prevent="handleSubmit"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4">
        <el-form-item label="專案名稱 (按 Enter 新增)" prop="projectName">
          <el-select
            v-model="formModel.projectName"
            filterable
            allow-create
            default-first-option
            placeholder="選擇既有專案或輸入新專案名稱"
            class="w-full"
          >
            <el-option
              v-for="project in projectOptions"
              :key="project"
              :label="project"
              :value="project"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="員工化名" prop="memberAlias">
          <el-input
            v-model="formModel.memberAlias"
            maxlength="40"
            show-word-limit
            placeholder="例如：Designer Lin、Dev Chen"
            clearable
          />
        </el-form-item>

        <el-form-item label="期別說明" prop="installmentLabel">
          <el-input
            v-model="formModel.installmentLabel"
            maxlength="50"
            show-word-limit
            placeholder="例如：第 1 期（簽約款）"
            clearable
          />
        </el-form-item>

        <el-form-item label="日期" prop="paidDate">
          <el-date-picker
            v-model="formModel.paidDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="選擇日期"
            class="!w-full"
          />
        </el-form-item>

        <el-form-item label="金額（需大於 0）" prop="amount">
          <el-input-number
            v-model="formModel.amount"
            :min="1"
            :step="1000"
            controls-position="right"
            class="!w-full"
          />
        </el-form-item>

        <el-form-item label="付款狀態" prop="status">
          <el-radio-group v-model="formModel.status">
            <el-radio-button value="paid">已付款</el-radio-button>
            <el-radio-button value="pending">待付款</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </div>

      <div class="flex flex-wrap items-center justify-end gap-2 pt-2">
        <el-button
          size="small"
          plain
          :disabled="isSubmitting"
          @click="fillSampleData"
        >
          填入範例資料
        </el-button>
        <el-button
          :disabled="isSubmitting"
          @click="resetFormFields"
        >
          清空欄位
        </el-button>
        <el-button
          type="primary"
          :loading="isSubmitting"
          @click="handleSubmit"
        >
          {{ lastErrorMessage ? '重新送出' : '送出款項' }}
        </el-button>
      </div>
    </el-form>
  </el-card>
</template>