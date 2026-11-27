<script setup>
import { computed, ref } from 'vue';
import { batchId, kindName, measure } from './ui';

const props = defineProps({ incidents: Array, busy: Boolean });
const emit = defineEmits(['inspect', 'acknowledge']);
const filter = ref('open');
const kind = ref('all');
const limit = ref(20);
const filtered = computed(() =>
  props.incidents.filter(
    (i) =>
      (filter.value === 'all' || (filter.value === 'open' ? !i.acknowledged : i.acknowledged)) &&
      (kind.value === 'all' || i.kind === kind.value),
  ),
);
</script>

<template>
  <section class="panel explorer">
    <div class="explorer-toolbar">
      <div class="segmented" aria-label="Incident status">
        <button
          v-for="s in ['open', 'acknowledged', 'all']"
          :key="s"
          :aria-pressed="filter === s"
          @click="
            filter = s;
            limit = 20;
          "
        >
          {{ s === 'open' ? 'Open' : s === 'all' ? 'All' : 'Acknowledged' }}
        </button>
      </div>
      <select aria-label="Incident type" v-model="kind" @change="limit = 20">
        <option value="all">All signal types</option>
        <option v-for="(name, id) in kindName" :key="id" :value="id">{{ name }}</option>
      </select>
    </div>
    <p class="explorer-count">
      {{ filtered.length }} {{ filtered.length === 1 ? 'incident' : 'incidents' }}
    </p>
    <article v-for="item in filtered.slice(0, limit)" :key="item.id" class="incident-row">
      <div>
        <div class="incident-meta">
          <span :class="['severity', item.severity]">{{ item.severity }}</span
          ><span>{{ kindName[item.kind] }}</span
          ><span>{{ batchId(item.seq) }}</span>
        </div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.detail }}</p>
        <p class="evidence-line">
          {{ item.measure }} <b>{{ measure(item, item.value) }}</b> · limit
          <b>{{ measure(item, item.limit) }}</b>
        </p>
      </div>
      <div class="incident-actions">
        <button class="btn small" @click="emit('inspect', item.seq)">View batch</button>
        <button
          v-if="!item.acknowledged"
          :disabled="busy"
          class="text-button"
          @click="emit('acknowledge', item.id)"
        >
          Acknowledge</button
        ><span v-else class="muted">Acknowledged</span>
      </div>
    </article>
    <div v-if="!filtered.length" class="empty">
      <h3>No matching incidents</h3>
      <p>Try a different filter or run more batches.</p>
    </div>
    <button v-if="filtered.length > limit" class="btn small" @click="limit += 20">Show more</button>
  </section>
</template>
