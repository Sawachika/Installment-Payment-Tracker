<template>
  <header class="sticky z-1 top-0 left-0 w-full bg-black p-4">
    <div class="flex justify-between items-center max-w-[1200px] mx-auto">
      <NuxtLink to="/" class="text-white hover:text-gray-300">Home</NuxtLink>
      <nav class="flex gap-4">
        <NuxtLink to="/login" class="text-white hover:text-gray-300">Login</NuxtLink>
      </nav>
    </div>
  </header>
</template>
