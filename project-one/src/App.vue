<script setup lang="ts">
import { reactive, ref } from "vue";
import AppData from "./assests/components/apps.json";
import Navbar from "./assests/components/NavBar.vue";
import "./assests/css/styles.css"
const apps = reactive(AppData.apps)
const selectedAppId = ref<number | null>(null)

function goToDetails(id:number){
    selectedAppId.value = id;
}
</script>

<template>
  <div>
    <Navbar/>
    <div v-if="selectedAppId === null">
      <div class="header-container">
        <div class="app-header">
            <h1>BRK</h1>
        </div>
      </div>
      <div class="app-grid">
        <div
          v-for ="app in apps"
          :key="app.id"
          class="app-card"
          @click="goToDetails(app.id)"
        >
          <img :class="{ 'zoom-icon': app.hasPadding }" :src="app['image-url']">
        </div>
      </div>
      <p class="instructions">
      Need A Break? Select an app from the list
      </p>
    </div>
    <div v-else class="app-details-page">
      <div class="phone-frame">
        <div class="popup-card">
          <h2>
            {{ apps.find(a => a.id === selectedAppId)?.['app-name'] }} Blocked!
          </h2>

          <div class="popup-actions">
            <button class="undo-btn">Undo</button>
            <button class="stats-btn">View Stats</button>
          </div>
        </div>
      </div>

      <button class="back-btn" @click="selectedAppId = null">
        Back to Grid
      </button>
    </div>
  </div>
</template>

<style scoped>
  .header-container{
    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    text-align: center;
    margin: auto;
    height: 70px;
    width: 310px;
    margin-bottom: 30px;
    background-color: #000000;
    border-radius: 10px;
  }

  .app-header{
    display: flex;
    position: absolute;
    justify-content: center;
    text-align: center;
    align-items: center;
    color: #ffffff;
  }

  .app-header h1{
    font-family: 'Holtwood One SC', serif;
  }

  .instructions{
    font-family: 'Holtwood One SC', serif;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding-top: 50px;
    margin:auto;
  }

  .app-grid{
    display:flex;
    flex-wrap:wrap;
    width: 310px;
    margin: auto;
    gap:20px;
    justify-content:center;
  }

  .app-card{
    width:90px;
    height:90px;
    background-color: rgb(232, 232, 232);
    border-radius: 23%;
    perspective:1000px;
    overflow: hidden;
    object-position: center;
    cursor:pointer;
  }

  .app-card img{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .zoom-icon{
    transform: scale(1.7);
  }

/* Popup card */
.popup-card {
  border: 2px solid black;
  padding: 20px;
  text-align: center;
  background: #fafafa;
  width: 80%;
}

.popup-card h2 {
  font-size: 18px;
  margin-bottom: 15px;
}

/* Buttons */
.popup-actions {
  display: flex;
  justify-content: space-between;
}

.popup-actions button {
  border: 2px solid black;
  background: white;
  padding: 5px 10px;
  cursor: pointer;
}

.popup-actions button:hover {
  background: #ddd;
}

/* Back button */
.back-btn {
  margin-top: 20px;
  padding: 8px 12px;
}
</style>
