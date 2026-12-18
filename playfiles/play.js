var img =  jQuery('#cannon');
if(img.length > 0){
        var offset = img.offset();
        function mouse(evt){
                var center_x = (offset.left) + (img.width()/2);
                var center_y = (offset.top) + (img.height()/2);
                var mouse_x = evt.pageX; var mouse_y = evt.pageY;
                var radians = Math.atan2(mouse_x - center_x, mouse_y - center_y);
                var degree = (radians * (180 / Math.PI) * -1 + 180);     
                img.css('-moz-transform', ' rotate('+degree+'deg)');
                img.css('-webkit-transform', 'rotate('+degree+'deg)');
                img.css('-o-transform', 'rotate('+degree+'deg)');
                img.css('-ms-transform', 'rotate('+degree+'deg)');
        }
        jQuery(document).mousemove(mouse);
}

var timeleft = 30;
var s = 0;
document.getElementById("scoreee").innerHTML = s;
var gameWon = document.getElementById("gameWon");
var gameLost = document.getElementById("gameLost");
        var downloadTimer = setInterval(function(){
                if(timeleft <= 0){
                        clearInterval(downloadTimer);
                        document.getElementById("countdown").innerHTML = "GAME OVER";
                        if(s < 17){
                                document.getElementById("gameLost").style.visibility = "visable";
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
        document.getElementById("scoreee").innerHTML = s;
        return s;
}
if((s == 17) && (timeleft <= 0)){
        document.getElementById("gameWon").style.visability = "visible";
}
if((s < 17) && (timeleft == 0)){
        document.getElementById("gameLost").style.visibility = "visable";
}
