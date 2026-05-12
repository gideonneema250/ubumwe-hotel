<template>

<header class="header">

  <div class="logo-section">

    <img
      src="../assets/Ubumwe-Logo.png"
      alt="UBUMWE HOTEL"
      class="logo"
    />

    <h2>UBUMWE HOTEL</h2>

  </div>

  <nav>

    <router-link to="/">Home</router-link>

    <router-link to="/about">About</router-link>

    <router-link to="/contact">Contact</router-link>

    <router-link to="/registration">
      Registration
    </router-link>

    <router-link to="/login">
      Login
    </router-link>

    <router-link to="/admin">
      Dashboard
    </router-link>

  </nav>

</header>

</template>

<style scoped>

.header{
  background: darkblue;
  color:white;
  padding:20px;
  display:flex;
  justify-content:space-between;
  align-items:center;
}

.logo-section{
  display:flex;
  align-items:center;
  gap:10px;
}

.logo{
  width:150px;
  height:120px;
  border-radius:50%;
  background-color:white;
}

nav a{
  color:white;
  margin:10px;
  text-decoration:none;
  font-weight:bold;
}

nav a.router-link-exact-active{
  color:yellow;
}

</style>