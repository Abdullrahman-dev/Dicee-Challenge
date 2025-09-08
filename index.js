var randomNum1 = Math.floor( Math.random() * 6 ) + 1 ; 
var randomDiceImg1 = "dice" + randomNum1 + ".png" ;

var randomImgSource1 = "images/" + randomDiceImg1 ;

var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src",randomImgSource1);

var randomNum2 = Math.floor( Math.random() * 6 ) + 1 ; 
var randomDiceImg2 = "images/dice" + randomNum2 + ".png" ;

document.querySelectorAll("img")[1].setAttribute("src",randomDiceImg2);


if(randomNum1 > randomNum2){
    document.querySelector("h1").innerHTML = "Player 1 Wins!";
}else if (randomNum2 > randomNum1){
    document.querySelector("h1").innerHTML = "Player 2 Wins!";
}else{
    document.querySelector("h1").innerHTML = "تعادل !";
}