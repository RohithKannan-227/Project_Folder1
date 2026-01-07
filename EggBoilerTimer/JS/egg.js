function clickme() {
    document.getElementById("omlet").style.display="block"
    document.getElementById("division").style.display="none"


    function timer(){
        let time = 3
        let timer = setInterval(function() {
            let min = Math.floor(time/60)
            let sec = time%60

            if(min<10) min= '0'+min;
            if(sec < 10) sec= "0"+sec;

             document.getElementById("timeone").textContent = min + ":" + sec;
             time--;

             if(time<0){
                clearInterval(timer);
                document.getElementById("timeone").textContent="The Omlet Is Ready"
                const audio = document.getElementById("mine");
                audio.play();
             }
        },1000);

    }
    timer();
}
function klike() {
    document.getElementById("omlet").style.display="none"
    document.getElementById("division").style.display="block"
    const audio = document.getElementById("mine");
    audio.currentTime = 0; // rewind to the beginning  
    audio.pause();
}
function meme(){
    document.getElementById("division").style.display="block"
}
function pus(){
    const audio = document.getElementById("mine");
    audio.currentTime = 0;
    audio.pause();
}




function clickhalf() {
    document.getElementById("Half-Boiled").style.display="block"
    document.getElementById("division").style.display="none"
    function timerr(){
        
        let time = 3
        let timer = setInterval(function() {
            let min = Math.floor(time/60)
            let sec = time%60

            if(min<10) min= '0'+min;
            if(sec < 10) sec= "0"+sec;

             document.getElementById("timetwo").textContent = min + ":" + sec;
             time--;

             if(time<0){
                clearInterval(timer);
                document.getElementById("timetwo").textContent="The Omlet Is Ready"
                const audio = document.getElementById("minee");
                audio.play();
             }
        },1000);

    }
    timerr();
}
function klikee() {
    document.getElementById("Half-Boiled").style.display="none"
    document.getElementById("division").style.display="block"
    const audio = document.getElementById("minee");
    audio.currentTime = 0; // rewind to the beginning
    audio.pause();
    
}
function memee(){
    document.getElementById("division").style.display="block"
}
function puss(){
        const audio = document.getElementById("minee");
        audio.currentTime = 0;
        audio.pause();
}




function clickfull(){
    document.getElementById("Full-Boiled").style.display="block"
    document.getElementById("division").style.display="none"
    function timeer(){
        
        let time = 3
        
        let timer = setInterval(function() {
            let min = Math.floor(time/60)
            let sec = time%60

            if(min<10) min= '0'+min;
            if(sec < 10) sec= "0"+sec;

             document.getElementById("timethree").textContent = min + ":" + sec;
             time--;

             if(time<0){
                clearInterval(timer);
                document.getElementById("timethree").textContent="The Omlet Is Ready"
                const audio = document.getElementById("mineee");
                audio.play();
             }
        },1000);

    }
    timeer();
     
}
function klikeee() {
    document.getElementById("Full-Boiled").style.display="none"
    document.getElementById("division").style.display="block"
    const audio = document.getElementById("mineee");
        audio.currentTime = 0; // rewind to the beginning
        audio.pause();
        
}
function memeee(){
    document.getElementById("division").style.display="block"
}
function pusss(){
        const audio = document.getElementById("mineee");
        audio.currentTime = 0;
        audio.pause();
}
