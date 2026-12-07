<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import { API_URL } from "../config";
import { fetchSchoolLocation } from "../services/schoolsApi";
import SchoolLocationMap from "../components/SchoolLocationMap.vue";

const route = useRoute();

// school details state
const school = ref(null);
const loading = ref(false);
const errorMessage = ref("");

// location state
const schoolLocation = ref(null);
const locationLoading = ref(false);
const locationError = ref("");

async function loadSchool() {
  loading.value = true;
  errorMessage.value = "";
  school.value = null;

  try {
    const response = await fetch(`${API_URL}/schools/${route.params.id}`);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    school.value = await response.json();
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    loading.value = false;
  }
}

async function loadLocation() {
  locationLoading.value = true;
  locationError.value = "";
  schoolLocation.value = null;

  try {
    schoolLocation.value = await fetchSchoolLocation(route.params.id);
  } catch (error) {
    locationError.value = error.message;
  } finally {
    locationLoading.value = false;
  }
}

// runs on first load AND whenever the :id in the URL changes
watch(
  () => route.params.id,
  (id) => {
    if (!id) return;   // ignore the moment we leave this route
    loadSchool();
    loadLocation();
  },
  { immediate: true }
);
</script>

<template>
  <main class="page">
    <RouterLink to="/schools">Back to schools</RouterLink>

    <p v-if="loading">Loading school...</p>
    <p v-else-if="errorMessage" class="error">{{ errorMessage }}</p>
    <section v-else-if="school" class="school-detail">
      <h1>{{ school.name_th }}</h1>
      <p>Province: {{ school.province_name_th }}</p>
      <p>District: {{ school.district_name_th }}</p>
      <p>Subdistrict: {{ school.subdistrict_name_th }}</p>
      <p>SMIS code: {{ school.smis_code }}</p>
      <p v-if="school.name_en">English name: {{ school.name_en }}</p>

      <h2>School Location</h2>
      <p v-if="locationLoading">Loading map...</p>
      <p v-else-if="locationError" class="error">{{ locationError }}</p>
      <SchoolLocationMap
        v-else-if="schoolLocation"
        :latitude="schoolLocation.latitude"
        :longitude="schoolLocation.longitude"
        :name="school.name_th"
      />
    </section>
  </main>
</template>