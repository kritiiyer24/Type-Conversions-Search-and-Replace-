var a=10 
document.getElementById("a1").innerHTML=typeof(a);

a=String(a); 
document.getElementById("a2").innerHTML=typeof(a); 

var b= "I love cats. Cats are home pets, and love their owners." 
document.getElementById("a3").innerHTML=b.search(/cats/gi); 
document.getElementById("a4").innerHTML=b.replace(/cats/gi,'dogs'); 