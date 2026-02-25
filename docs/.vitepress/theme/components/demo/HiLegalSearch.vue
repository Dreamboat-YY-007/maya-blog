<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  initialQuery?: string
  mockData?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  initialQuery: '',
  mockData: () => ['HiLegal v1.0', '合规性检查', '法律自动化', '合同分析', '风险评估']
})

const query = ref(props.initialQuery)
const filteredResults = computed(() => {
  if (!query.value) return []
  return props.mockData.filter(item => 
    item.toLowerCase().includes(query.value.toLowerCase())
  )
})
</script>

<template>
  <div class="hi-legal-search glass-card">
    <h3>HiLegal 交互式演示</h3>
    <div class="search-input-wrapper">
      <input 
        v-model="query" 
        type="text" 
        placeholder="尝试搜索 '法律' 或 '合规'..."
        class="search-input"
      />
    </div>
    <ul class="results-list">
      <li v-for="res in filteredResults" :key="res" class="result-item">
        {{ res }}
      </li>
      <li v-if="query && filteredResults.length === 0" class="no-results">
        未找到相关匹配。
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.hi-legal-search {
  max-width: 500px;
  margin: 20px 0;
  
  h3 {
    margin-top: 0;
    color: var(--vp-c-brand);
  }
}

.search-input-wrapper {
  margin-bottom: 15px;
}

.search-input {
  width: 100%;
  padding: 10px 15px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  outline: none;
  
  &:focus {
    border-color: var(--vp-c-brand);
  }
}

.results-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.result-item {
  padding: 8px 12px;
  border-bottom: 1px solid var(--vp-c-divider-light);
  
  &:last-child {
    border-bottom: none;
  }
}

.no-results {
  color: var(--vp-c-text-2);
  font-style: italic;
}
</style>
