var randomnum1=Math.floor(Math.random()*6)+1;
var randomnum2=Math.floor(Math.random()*6)+1;


document.getElementsByClassName("img1")[0].setAttribute('src',"./images/dice"+randomnum1+".png");
document.getElementsByClassName("img2")[0].setAttribute('src',"./images/dice"+randomnum2+".png");

function winner(){
    if (randomnum1===randomnum2){
        document.querySelector("h1").textContent="Tie !";
    }
    else if (randomnum1<randomnum2){
        document.querySelector("h1").textContent="Player 2 Wins !";
    }
    else{
        document.querySelector("h1").textContent="Player 1 Wins !";

    }
}

winner();
