let title = document.querySelector(".title");
let reload = document.querySelector(".reload");


window.onload = function (){
    if(window.navigation.onLine){
        onLine();
    }else{
       ofLine();
    }
}

window.addEventListener('online', function(){
    onLine();
});

window.addEventListener('offline', function(){
    ofLine();
});

reload.addEventListener('click', function(){
   window.location.reload();
});

function onLine(){
    title.innerHTML = 'onLine Now';
    title.style.color = 'green';
};
function ofLine(){
    title.innerHTML = 'Offline Now';
    title.style.color = '#666';
}