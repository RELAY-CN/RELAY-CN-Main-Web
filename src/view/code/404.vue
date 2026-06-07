<template>
  <main class="not-found" aria-labelledby="not-found-title">
    <div class="not-found-title-line">
      <h1 id="not-found-title">404.</h1>
      <ins>That’s an error.</ins>
    </div>
    <p>The requested URL not found on this server. <ins>That’s all we know.</ins></p>
  </main>
</template>

<style scoped>
.not-found {
  max-width: 390px;
  min-height: 180px;
  margin: 7% auto 0;
  padding: 30px 15px 15px;
  color: #222;
  font: 15px/22px arial, sans-serif;
}

.not-found p {
  margin: 11px 0 22px;
  overflow: hidden;
}

.not-found-title-line {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin: 11px 0 22px;
  overflow: hidden;
}

.not-found h1 {
  display: inline;
  margin: 0;
  color: inherit;
  font: inherit;
  font-weight: 700;
}

.not-found ins {
  color: #777;
  text-decoration: none;
}

@media screen and (max-width: 772px) {
  .not-found {
    max-width: none;
    margin-top: 0;
    padding-right: 15px;
  }
}
</style>
