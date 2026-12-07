<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const props = defineProps({
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  name: { type: String, default: "School location" }
});

const mapElement = ref(null);
let map = null;      // plain variables, not refs: Leaflet objects shouldn't be reactive
let marker = null;

function popupContent() {
  const el = document.createElement("span");
  el.textContent = props.name;   // textContent keeps names from being read as HTML
  return el;
}

onMounted(() => {
  const position = [props.latitude, props.longitude];
  map = L.map(mapElement.value).setView(position, 15);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  }).addTo(map);

  marker = L.circleMarker(position, { radius: 8 })
    .addTo(map)
    .bindPopup(popupContent())
    .openPopup();
});

// when the props change, move the existing map and marker (no second map)
watch(
  () => [props.latitude, props.longitude],
  ([lat, lng]) => {
    if (!map) return;
    const position = [lat, lng];
    map.setView(position, 15);
    marker.setLatLng(position);
    marker.setPopupContent(popupContent());
  }
);

onBeforeUnmount(() => {
  if (map) {
    map.remove();   // cleanup avoids "Map container is already initialized"
    map = null;
    marker = null;
  }
});
</script>

<template>
  <div ref="mapElement" class="school-map"></div>
</template>

<style scoped>
.school-map {
  height: 300px;
  width: 100%;
  margin-top: 10px;
}
</style>