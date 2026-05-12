<template>

<div class="dashboard">

  <h1>Admin Dashboard</h1>

  <div class="pro-max">

    <div class="pro">
      <h3>Total Rooms</h3>
      <p>120</p>
    </div>

    <div class="pro">
      <h3>Booked Rooms</h3>
      <p>80</p>
    </div>

    <div class="pro">
      <h3>Available Rooms</h3>
      <p>40</p>
    </div>

  </div>

</div>

</template>

<style scoped>

.dashboard{
  padding:20px;
}

.pro-max{
  display:flex;
  gap:20px;
}

.pro{
  background:#eee;
  padding:20px;
  width:200px;
  border-radius:10px;
  text-align:center;
}

</style>