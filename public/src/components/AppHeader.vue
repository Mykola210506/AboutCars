<template>
   <div class="mainHeader">
      <span class="logo">PrestigeCars</span>
      <div class="textHeader"><h3>This page about cars</h3>
         <p>Everyone likes to look at cool cars</p></div>
   </div>
</template>
   
   <script>
   
   export default {
    name: 'AppHeader',
      data() {
        return {

        };
      },
   };
   </script>
   
   <style scoped>
   .mainHeader {
      background-image: url('https://4kwallpapers.com/images/wallpapers/lamborghini-aventador-black-cars-cgi-1920x1080-3458.jpg');
      background-size: cover;       
      background-position: center;  
      background-repeat: no-repeat; 
      width: 100%;                  
      height: 400px;                
      color: white;   
      text-align: center; 
      position: relative;
      border-bottom: 1px solid #FFD700;
   }
   .mainHeader .logo{
      float: left;
      font-size: 28px;
      font-weight: bold;
      margin: 5px;
      color: #FFD700;
    text-shadow: 0 0 10px rgba(255, 215, 0, 0.7);
   }

.textHeader {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); 
  text-align: center;
  background-color: rgba(0, 0, 0, 0.4); 
  padding: 20px;
  border-radius: 10px;
  width: 400px;
  font-size: 24px;
   }
   .textHeader h3{
     color: #FFFFFF
   }
   .textHeader p{
      font-size: 20px;
   }
      </style>
   