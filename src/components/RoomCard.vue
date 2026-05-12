<template>

<div class="room-card">

  <img :src="image" width="250"/>

  <h3>{{ title }}</h3>

  <p>{{ price }}</p>

  <button>
    Book Now
  </button>

</div>

</template>

<script>

export default{

  props:[
    'title',
    'price',
    'image'
  ]

}

</script>

<style scoped>

.room-card{
  border:1px solid #ddd;
  padding:20px;
  width:250px;
  border-radius:10px;
}

button{
  background:darkblue;
  color:white;
  padding:10px;
  border:none;
}

</style>