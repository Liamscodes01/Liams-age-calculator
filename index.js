let CY;
let birthYear;
let age;


document.getElementById("mySubmit").onclick = function(){
    birthYear = document.getElementById("myText").value;
    CY = document.getElementById("myText2").value;
    birthYear = Number(birthYear);
    CY = Number(CY);
    age = CY - birthYear;
    document.getElementById("myH3").textContent = age + "years old."



}





