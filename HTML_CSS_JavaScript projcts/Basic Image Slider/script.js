let slider_img = document.querySelector(".slider-img");
let img = document.querySelector(".slider img");
let Next = document.querySelector(".Next");
let Previous = document.querySelector(".Previous");

let images = ['img/img1.jfif','img/img2.jfif','img/img3.jfif'];
let count = 0;

function showImage() {
  img.src =  images[count];
    img.style.opacity = 1;
}


  Next.addEventListener('click',function(){
    if(count< images.length -1){
      count++;
      showImage();
    }
  });
    Previous.addEventListener('click',function(){
      if(count>0){
      count--;
      showImage();
    }
  });
setInterval(function(){
  if(count < images.length - 1){
    count++;
  } else {
    count = 0;
  }
  showImage();
}, 100000);


