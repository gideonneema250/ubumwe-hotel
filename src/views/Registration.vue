<template>

  <div class="register">

    <h1>Room Registration</h1>

    <form @submit.prevent="submitForm">

      <input
        type="text"
        placeholder="Enter Full Name"
        v-model="name"
        required
      />

      <input
        type="email"
        placeholder="Enter Email"
        v-model="email"
        required
      />

      <input
        type="text"
        placeholder="Room Type"
        v-model="room"
        required
      />

      <button type="submit">
        Register Room
      </button>

    </form>

  </div>

</template>

<script>

export default {

  data() {
    return {
      name: "",
      email: "",
      room: "",
    };
  },

  methods: {

    submitForm() {

      alert(
        "Room Registered Successfully"
      );

      console.log(this.name);
      console.log(this.email);
      console.log(this.room);

    },

  },

};

</script>

<style scoped>

.register{
  text-align: center;
  padding: 40px;
}

form{
  width: 300px;
  margin: auto;
}

input{
  width: 100%;
  padding: 12px;
  margin: 10px 0;
}

button{
  padding: 12px;
  width: 100%;
  background-color: darkblue;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover{
  background-color: green;
}

</style>