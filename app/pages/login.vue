<template>
  <div class="max-w-[400px] mx-auto my-12 p-8 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6 text-gray-800 text-center">Account Login</h2>
    
    <el-form :model="form" :rules="rules" ref="formRef" label-position="top">
      <el-form-item label="Username" prop="username">
        <el-input v-model="form.username" placeholder="Enter username (e.g. admin)" />
      </el-form-item>
      
      <el-form-item label="Password" prop="password">
        <el-input v-model="form.password" type="password" placeholder="Enter password (e.g. password)" show-password @keyup.enter="handleLogin" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" class="w-full" :loading="loading" @click="handleLogin">
          Login
        </el-button>
      </el-form-item>
    </el-form>

    <div v-if="errorMessage" class="mt-4 p-3 bg-red-50 text-red-600 rounded text-sm text-center">
      {{ errorMessage }}
    </div>

    <div v-if="successMessage" class="mt-4 p-3 bg-green-50 text-green-600 rounded text-sm text-center">
      {{ successMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

const formRef = ref<FormInstance>()
const form = reactive({
  username: '',
  password: '',
})

const rules = reactive<FormRules>({
  username: [{ required: true, message: 'Please input username', trigger: 'blur' }],
  password: [{ required: true, message: 'Please input password', trigger: 'blur' }],
})

const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const handleLogin = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return

    loading.value = true
    errorMessage.value = ''
    successMessage.value = ''

    try {
      const res = await $fetch('/api/login', {
        method: 'POST',
        body: {
          username: form.username,
          password: form.password,
        },
      })
      successMessage.value = `Login successful! Welcome, ${(res as any).user.username}.`
    } catch (err: any) {
      errorMessage.value = err.data?.statusMessage || err.message || 'Login failed'
    } finally {
      loading.value = false
    }
  })
}
</script>
