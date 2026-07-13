let card = document.querySelectorAll(".card");


card.forEach(item =>{
    item.addEventListener('click', function(){
        card.forEach(cards =>{
          cards.classList.remove('active');
        });
        item.classList.add('active');
    
    })
   
})