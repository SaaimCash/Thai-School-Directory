<template>
  <div class="app-shell">
    <header>
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/schools">Schools</RouterLink>
      </nav>
    </header>
    <RouterView />
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
.app-shell {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 20px 40px;
}
nav {
  display: flex;
  gap: 16px;
  padding: 20px 0;
  border-bottom: 1px solid #ccc;
}
.page {
  padding-top: 20px;
}

/* Carried over from Lab 6: used by SchoolCard and the search form */
.school-card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 14px;
  margin-bottom: 12px;
}
.controls {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}
.controls input {
  flex: 1;
  padding: 10px;
}
button {
  padding: 8px 12px;
  cursor: pointer;
}
.error {
  color: #c00;
  font-weight: bold;
}
</style>