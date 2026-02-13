let secreto = Math.floor(Math.random()*10)+1;
let intento = 0;

while (true){
    intento = parseFloat(prompt("adivina el numero de 1 a 10"))
    
    if (intento === secreto){

        alert ("ganaste");
        breack;
    }

    if (intento > secreto){

        alert ("muy caliente");

    }else{

        alert("muy frio");
    }
}
