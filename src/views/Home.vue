<template>

<div class="home">

  <h1>WELCOME TO UBUMWE HOTEL</h1>

  <p>
    Enjoy luxury and comfort.
  </p>

  <h2>Available Rooms</h2>

  <div class="rooms">

    <RoomCard
      title="VIP ROOM"
      price="$100/Night"
      image="https://images.unsplash.com/photo-1611892440504-42a792e24d32"
    />

    <RoomCard
      title="STANDARD ROOM"
      price="$50/Night"
      image="https://images.unsplash.com/photo-1590490360182-c33d57733427"
    />

  </div>

  <h2>Hotel Gallery</h2>

  <Gallery />

</div>

</template>

<script>

import RoomCard from '../components/RoomCard.vue'
import Gallery from '../components/Gallery.vue'

export default{

  components:{
    RoomCard,
    Gallery
  }

}

</script>

<style scoped>

.home{
  padding:20px;
  text-align:center;
}

.rooms{
  display:flex;
  gap:20px;
  justify-content:center;
  flex-wrap:wrap;
}

</style>