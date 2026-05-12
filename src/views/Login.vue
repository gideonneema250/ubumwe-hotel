<template>

<div class="login">

  <h2>Admin Login</h2>

  <form @submit.prevent="login">

    <input
      type="email"
      placeholder="Enter Email"
      v-model="email"
      required
    />

    <input
      type="password"
      placeholder="Enter Password"
      v-model="password"
      required
    />

    <button type="submit">
      Login
    </button>

  </form>

</div>

</template>

<script>

export default{

  data(){
    return{
      email:'',
      password:''
    }
  },

  methods:{

    login(){

      if(
        this.email === 'admin@gmail.com'
        &&
        this.password === '1234'
      ){

        alert("Login Successful")

        this.$router.push('/admin')

      }else{

        alert("Invalid Credentials")

      }

    }

  }

}

</script>

<style scoped>

.login{
  padding:20px;
}

form{
  width:300px;
  display:flex;
  flex-direction:column;
}

input{
  padding:10px;
  margin:10px 0;
}

button{
  padding:10px;
  background:darkblue;
  color:white;
  border:none;
}

</style>