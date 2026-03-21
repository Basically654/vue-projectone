<script setup lang="ts">
</script>

<template>
    <div class="topnav">
        <a href="/home">
            <img src="./assets/images/icons8-account-96.png" alt="Account Image" width="36" height="36">
        </a>
    </div>
</template>

<style scoped>
/* Add a black background color to the top navigation */
.topnav {
  background-color: #333;
  overflow: hidden;
  margin-bottom: 100px;
}

/* Style the links inside the navigation bar */
.topnav img{
    filter:invert(100%);
    object-fit: contain
}

.topnav a {
  float: left;
  color: #f2f2f2;
  text-align: center;
  padding: 14px 16px;
  text-decoration: none;
  font-size: 17px;
}

.navbar {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #000;
  color: #fff;
}

/* Change the color of links on hover */
.topnav a:hover {
  background-color: #ddd;
  color: black;
}

/* Add a color to the active/current link */
.topnav a.active {
  background-color: #04AA6D;
  color: white;
}
</style>