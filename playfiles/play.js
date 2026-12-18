document.addEventListener("DOMContentLoaded", function () {
    const img = document.getElementById("cannon");

    if (img) {
        function mouse(evt) {
            const rect = img.getBoundingClientRect();

            const center_x = rect.left + rect.width / 2;
            const center_y = rect.top + rect.height / 2;

            const mouse_x = evt.clientX;
            const mouse_y = evt.clientY;

            const radians = Math.atan2(
                mouse_x - center_x,
                mouse_y - center_y
            );

            const degree = radians * (180 / Math.PI) * -1 + 180;

            img.style.transform = `rotate(${degree}deg)`;
        }

        document.addEventListener("mousemove", mouse);
    }
});

var timeleft = 30;
var s = 0;
document.getElementById("score").innerHTML = s;
var gameWon = document.getElementById("gameWon");
var gameLost = document.getElementById("gameLost");
        var downloadTimer = setInterval(function(){
                if(timeleft <= 0){
                        clearInterval(downloadTimer);
                        document.getElementById("countdown").innerHTML = "GAME OVER";
                        if(s < 17){
                                document.getElementById("gameLost").style.visibility = "visible";
                                gameLost.style.visibility='visible';
                        }
                        if(s >= 17){
                                document.getElementById("gameWon").style.visibility = "visible";
                                gameWon.style.visibility='visible';
                        
                        }
                } else {
                        document.getElementById("countdown").innerHTML = "TIME: " + timeleft;
                        if(s >= 17){
                                document.getElementById("gameWon").style.visibility = "visible";
                                gameWon.style.visibility='visible';
                        }

                }
        timeleft -=1;
}, 1000);
function score(){
        s = s+1;;
        document.getElementById("score").innerHTML = s;
        return s;
}
if((s == 17) && (timeleft <= 0)){
        document.getElementById("gameWon").style.visibility = "visible";
}
if((s < 17) && (timeleft == 0)){
        document.getElementById("gameLost").style.visibility = "visible";
}
