
const nombre = prompt("Ingrese su nombre");

let continuar = true;
let capital = null;
let tasaI = null;
let plazo = null;
let valid = true;
let montoFinal = null;
let ganancia = null;

function calcularMontoTotal(capital, tasaAnual , plazoMensual) {

    return parseFloat(capital * (1 + tasaAnual/100/12)**plazoMensual);
  
    
}

function validarDatos(){
     
     if(capital == null && tasaI == null  && plazo == null){

        alert("Debe ingresar el capital, la tasa de interes anual y el plazo mensual para continuar");

        valid = false;
    
     }

     else if(capital == null && tasaI != null  && plazo != null){


        alert("Debe ingresar el capital para continuar");

        valid = false;

       
      }

     else if(capital != null && tasaI == null  && plazo == null){

        alert("Debe ingresar la tasa de interes anual y el plazo mensual para continuar");

        valid = false;

      }

     else if(capital != null && tasaI != null  && plazo == null){

        alert("Debe ingresar el plazo mensual para continuar");

        valid = false;

    
      }

      else if(capital == null && tasaI == null  && plazo != null){

        alert("Debe ingresar el capital y la tasa de interes Anual para continuar");

        valid = false;

    
      }

       else if(capital != null && tasaI == null  && plazo != null){

        alert("Debe ingresar la tasa de interes Anual para continuar");

        valid = false;

    
      }

       else if(capital == null && tasaI != null  && plazo == null){

        alert("Debe ingresar el capital y el plazo mensual para continuar");

        valid = false;

    
      }

       if(capital != null && tasaI != null  && plazo != null){

        valid = true;
    
     }
    
    
}

let gananciaT = (capital, montofinal) =>  montofinal - capital;

function verInforme(nombre,capital,tasaAnual,plazoMensual,montofinal,ganancia) {

    console.log("//INFORME//\n" + "Nombre: " + nombre + "\nCapital Invertido: " + capital +"$" + "\nTasa de interes anual: " + tasaAnual +"%" + "\nMonto final: " + montofinal.toFixed(2) + "$" + "\nGanancia total: " + ganancia.toFixed(2) + "$");
}


 alert("Hola , " + nombre + " bienvenido al simulador de plazo fijo\n");

while(continuar){
   
    let select = parseInt(prompt( " // Seleccione segun su necesidad //\n" + "1) Ingresar capital a invertir \n" + "2) Ingresar tasa de interes anual \n" + "3) Ingrese el plazo mensual\n"+ "4) Ver monto final\n" + "5) Ver ganancia total\n" + "6) Ver informe\n" + "7) Salir " ));
    
    if(select == 1){

      alert("Se a ingresado la opcion de ( Ingresar Capital )");

      capital = parseInt(prompt("Ingrese el capital a invertir : "));

      alert("Se a ingresado el capital con exito...");

      alert("Presione enter para volver");

    }
    
    else if(select == 2){

      alert("Se a ingresado la opcion de ( Ingresar tasa de interes anual )");

      tasaI = parseFloat(prompt("Ingrese la tasa de interes anual al que va a invertir su monto : "));

      alert("Se a ingresado la tasa de interes anual con exito...");

      alert("Presione enter para volver");
    }

     else if(select == 3){

      alert("Se a ingresado la opcion de ( Ingrese el plazo mensual )");

      plazo = parseInt(prompt("Ingrese el plazo mensual de su inversion : "));

      montoFinal = calcularMontoTotal(capital, tasaI, plazo);

      ganancia = gananciaT(capital, montoFinal);

      alert("Se a ingresado el plazo mensual con exito...");

      alert("Presione enter para volver");

    }

      
    
    else if(select == 4){

         alert("Se a ingresado la opcion de ( Ver monto final )");

        validarDatos();

      if(valid == false){

        continue;

      }else{

           montoFinal = calcularMontoTotal(capital, tasaI , plazo);

        alert("El monto final es de: " + montoFinal.toFixed(2) + "$");

      }
     
    }

     else if(select == 5){
        alert("Se a ingresado la opcion de ( Ver ganancia total )");

      if(montoFinal == null){

        alert("Debe de tener el monto final para hacer el calculo");

        continue;

      }else{

      alert("Tiene una ganancia total de : " + ganancia.toFixed(2) + "$");

    }
     
    }

     else if(select == 6){

       if(montoFinal == null){

        alert("Debe de tener el monto final para ver el informe");

        continue;

      }else{

      alert("Vea el informe por consola");

      verInforme(nombre, capital, tasaI, plazo, montoFinal, ganancia);

      break;

    }
    }
      

    else if(select == 7){

        alert("Saliendo del programa...");
        alert("Se cerro el programa con exito.");
        continuar = false;
    }

    
}