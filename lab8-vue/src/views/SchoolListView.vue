<script setup>
import { onMounted, ref } from "vue";
import { API_URL } from "../config";
import SchoolCard from "../components/SchoolCard.vue";
import { useRouter } from "vue-router";

const router = useRouter();

const schools = ref([]);
const loading = ref(false);
const errorMessage = ref("");
const searchText = ref("");
const total = ref(0);

const provinces = ref([]);
const districts = ref([]);
const subdistricts = ref([]);

const selectedProvinceId = ref("");
const selectedDistrictId = ref("");
const selectedSubdistrictId = ref("");


function openSchool(id) {
  router.push({
    name: "school-detail",
    params: { id }
  });
}

async function loadSchools() {
  loading.value = true;
  errorMessage.value = "";
  schools.value = [];   // never show stale results
  total.value = 0;

  try {
    const query = new URLSearchParams();
    if (searchText.value.trim()) {
      query.set("keyword", searchText.value.trim());
    }
    if (selectedProvinceId.value) {
      query.set("province_id", selectedProvinceId.value);
    }
    if (selectedDistrictId.value) {
      query.set("district_id", selectedDistrictId.value);
    }
    if (selectedSubdistrictId.value) {
      query.set("subdistrict_id", selectedSubdistrictId.value);
    }
    query.set("limit", "20");
    query.set("offset", "0");

    const response = await fetch(`${API_URL}/schools?${query.toString()}`);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    schools.value = data.items;
    total.value = data.total;
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    loading.value = false;
  }
}

async function fetchJson(path) {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
}

async function loadProvinces() {
  try {
    provinces.value = await fetchJson("/provinces");
  } catch (error) {
    errorMessage.value = error.message;
  }
}

async function onProvinceChanged() {
  selectedDistrictId.value = "";      // reset children
  selectedSubdistrictId.value = "";
  districts.value = [];
  subdistricts.value = [];
  if (!selectedProvinceId.value) return;   // "All provinces" chosen
  try {
    districts.value = await fetchJson(
      `/districts?province_id=${selectedProvinceId.value}`
    );
  } catch (error) {
    errorMessage.value = error.message;
  }
}

async function onDistrictChanged() {
  selectedSubdistrictId.value = "";   // reset child
  subdistricts.value = [];
  if (!selectedDistrictId.value) return;   // "All districts" chosen
  try {
    subdistricts.value = await fetchJson(
      `/subdistricts?district_id=${selectedDistrictId.value}`
    );
  } catch (error) {
    errorMessage.value = error.message;
  }
}

function clearSearch() {
  searchText.value = "";
  selectedProvinceId.value = "";
  selectedDistrictId.value = "";
  selectedSubdistrictId.value = "";
  districts.value = [];
  subdistricts.value = [];
  loadSchools();
}

onMounted(() => {
  loadProvinces();
  loadSchools();
});
</script>


<template>
  <main class="page">
    <h1>Schools</h1>

    <form class="controls" @submit.prevent="loadSchools">
      <input
        v-model="searchText"
        type="text"
        placeholder="Search school name"
      >

      <select v-model="selectedProvinceId" @change="onProvinceChanged">
        <option value="">All provinces</option>
        <option v-for="p in provinces" :key="p.id" :value="String(p.id)">
          {{ p.name_th }}
        </option>
      </select>

      <select
        v-model="selectedDistrictId"
        :disabled="!selectedProvinceId"
        @change="onDistrictChanged"
      >
        <option value="">All districts</option>
        <option v-for="d in districts" :key="d.id" :value="String(d.id)">
          {{ d.name_th }}
        </option>
      </select>

      <select v-model="selectedSubdistrictId" :disabled="!selectedDistrictId">
        <option value="">All subdistricts</option>
        <option v-for="s in subdistricts" :key="s.id" :value="String(s.id)">
          {{ s.name_th }}
        </option>
      </select>

      <button type="submit">Search</button>
      <button type="button" @click="clearSearch">Clear</button>
    </form>

    <p v-if="loading">Loading schools...</p>
    <p v-else-if="errorMessage" class="error">
      {{ errorMessage }}
    </p>
    <p v-else-if="schools.length === 0">
      No schools found.
    </p>
    <section v-else>
      <p>Showing {{ schools.length }} of {{ total }} school(s)</p>
      <SchoolCard
        v-for="school in schools"
        :key="school.id"
        :school="school"
        @select="openSchool"
      />
    </section>
  </main>
</template>