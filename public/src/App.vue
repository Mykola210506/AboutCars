<template>
 <AppHeader />
 <main class="carItems">
 
  <!-- All cars -->
  <template v-if="!selectedCar">
      <div 
        v-for="el in items" 
        :key="el._id" 
        class="carCard"
      >
        <img :src="el.img" alt="carphoto">
        <h3>{{ el.title }}</h3>
        <p>{{ el.anons }}</p>
        <button @click="showFullDesc(el)">Read more</button>
      </div>
    </template>

 <!-- Selected Car -->

  <div v-if="selectedCar" class="Selected">
  <div class="fullDescription">
      <img :src="selectedCar.img" alt="carphoto" />
      <div v-html="selectedCar.full_text"></div>
      <img :src="selectedCar.gif" alt="gif" class="gif"><br>
      <button @click="goBack" class="back">Back</button>
    </div>
    <h4>Comments <span>({{ comments.length }})</span></h4>
<div class="commentsBlock">
  <div v-for="c in comments" :key="c._id" class="oneCom">
    <h5>{{ c.author }}</h5>
    <p>{{ c.text }}</p>
  </div>
</div>
<div class="commentsForm">
  <h4>Leave a comment</h4>
  <input type="text" v-model="commentAuthor" placeholder="Enter name"><br>
  <input type="text" v-model="commentText" placeholder="Enter text"><br>
  <button type="button" @click="submitComment">Send</button>
</div>
</div>
</main>
<AppFooter />
</template>
<script>
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import axios from 'axios';
export default {
  name: "App",
    data() {
    return {
       items: [],
       selectedCar: null,
       comments: [],
       commentAuthor: '',
       commentText: ''
    }
   },
   components: {
    AppHeader,
    AppFooter
   },

   async mounted() {
    const result = await axios.get('http://localhost:3000/api/list-items');
    this.items = result.data;
},
  methods: {
  async  showFullDesc(car) {
      this.selectedCar = car;
      const res = await axios.get(`http://localhost:3000/comments/${car._id}`)
      this.comments = res.data
    },
    goBack() {
    this.selectedCar = null;
  },
  async submitComment() {
    if(!this.commentAuthor || !this.commentText || !this.selectedCar) return

    const res = await axios.post(`http://localhost:3000/comments/${this.selectedCar._id}`,
     {
    author: this.commentAuthor,
      text: this.commentText
     })
     this.comments.unshift(res.data)
     this.commentAuthor = ''
     this.commentText = ''
  }
 }
}
</script>

<style>
*{
    margin: 0;
    padding: 0;
    outline: none;
}

body {
  background-color: #121212;
  color: #E0E0E0;
  font-family: 'Segoe UI', sans-serif;
}
.carItems {
  margin-top: 30px;
  display: flex;
  justify-content: space-around;
  align-items: start;
  flex-wrap: wrap;
  width: 100%;
}
.carItems .carCard{
 background-color: #1e1e1e;
  width: 27%;
  margin-top: 30px;
  transition: transform .5s ease-in-out;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
  padding: 5px;
}

.carItems .carCard:hover {
  transform: scale(1.05);
}

.carItems .carCard img {
  width: 100%;
  height: 250px;
}
.carItems .carCard button {
  background-color: #403f3f;
  color: #ffffff;
  border: none;
  font-size: 18px;
  font-weight: bold;
  padding: 3px 5px;
  margin: 5px;
  border-radius: 5px;
  cursor: pointer;
  transition: all .2s ease-in-out;
}

.carItems .carCard button:hover {
  color: #FFD700;
  transform: scale(1.05);
}

.carItems .carCard h3{
  color: #FFD700;
  margin-top: 5px;
}

.carItems .carCard p{
  margin: 5px;
}

.selected {
  text-align: center;
  display: flex;
  flex-direction: column;
}

.fullDescription {
  width: 60%;
  margin: 30px auto;
  background-color: #1e1e1e;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
  text-align: center;
  display: flex;
  flex-direction: column;
  border: 1px solid #FFD700;
}

.fullDescription img {
  width: 100%;
  max-height: 400px;
  object-fit: cover;
}

.fullDescription h3 {
  color: #FFD700;
  margin: 15px 0;
  font-weight: bold;
  font-size: 24px;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.7);
}

.fullDescription p {
  font-size: 18px;
  margin: 10px 0;
}

.fullDescription button.back {
  background-color: #121212;
  color: #ffffff;
  border: none;
  font-size: 18px;
  font-weight: bold;
  padding: 10px 15px;
  margin-top: 15px;
  border-radius: 5%;
  cursor: pointer;
  transition: all .5s ease-in-out;
  width: 75px;
}

.fullDescription button:hover {
  color: #FFD700;
  transform: scale(1.05);
}

.fullDescription .gif {
  width: 70%;
  margin: 5px 15%;
}


.commentsBlock h5{
  font-size: 18px;
}

.commentsBlock p {
  font-size: 14px;
}

.commentsForm {
  text-align: center;
  margin-top: 50px;
}
.commentsForm input{
  width: 250px;
  border: none;
  outline: none;
  border-radius: 5px;
  padding: 10px 12px;
  background-color: #dedede;
  color: #000000;
  margin: 15px 0;
}

.commentsForm button{
  width: 75px;
  padding: 5px 7px;
  background-color: #dedede;
  color: #000000;
  cursor: pointer;
  border: none;
  outline: none;
  border-radius: 5px;
  transition: all .2s ease;
}

.commentsForm button:hover{
  background-color: #403f3f
}

.oneCom{
  background-color: #1e1e1e;
  color: #f0f0f0;
  text-align: start;
  width: 300px;
  padding: 20px;
  margin-left: 50px;
  margin-top: 20px;
  border-radius: 10px;
  border: 1px solid #333;
}
</style>
