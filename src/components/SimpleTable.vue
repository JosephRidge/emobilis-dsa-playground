<template>
  <div class="overflow-x-auto rounded-xl border border-gray-200">
    <table class="w-full text-sm">
      <thead class="bg-gray-100 text-gray-700">
        <tr>
          <th v-for="h in head" :key="h" class="text-left p-3">{{ h }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="i" class="border-t border-gray-200">
          <td
            v-for="(cell, j) in row"
            :key="j"
            class="p-3 text-gray-700"
            :class="{
              'font-bold text-gray-900': j === 0,
              'font-mono text-xs text-red-700': monoLast && j === row.length - 1,
            }"
          >
            {{ cell }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  head: { type: Array, required: true },
  rows: { type: Array, required: true },
  monoLast: { type: Boolean, default: false },
})
</script>
