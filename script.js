//TRAEMOS LOS ELEMENTOS HTML AL JS: boton de cambiar color y el texto en codigo hex
const boton = document.getElementById('BtnCambiarColor');
const codTexto = document.getElementById('codHex');

//FUNCION QUE GENERA UN CODIGO HEXADECIMAL RANDOM
function generarColorHexRandom(){
    //LOS POSIBLES CARACTERES HEXADECIMALES 0-9 Y A-F
    let caracteres = '0123456789ABCDEF';
    //CUANDO SE CREA EL CODIGO HEX SE COLOCA ACA EN ESTA VAR
    let colorHex = '#'

    //CICLO FOR QUE ITERA 6 VECES PARA FORMAR EL CODIGO HEX
    for(let i = 0; i<6;i++){
        //VAR QUE GENERA UN NUMERO RANDOM DE 0-15
        let caracterRandom = Math.floor(Math.random() * 16);
        //EL NUMERO RANDOM SE BUSCA EN LOS POSIBLES CARACTERES Y SE ALMACENA EN LA VAR
        colorHex += caracteres[caracterRandom]; 
    }
    //CUANDO ACABA DE ITERAR RETORNA ESA VARIABLE
    return colorHex;
}

//AL BOTON SE LE AGREGA UN ESCUCHADOR DE TIPO CLICK
boton.addEventListener('click', function(){
    // SE CREA OTRA FUNCION DONDE SE CREA UNA VAR PARA LA FUNCION DE ARRIBA
    let colorRandom = generarColorHexRandom();
    //AL TEXTO DEL HTML SE CAMBIA A LO QUE TENGA LA VAR QUE GENERO LA FUNCION RANDOM
    codTexto.textContent = colorRandom;
    //SE CAMBIA EL COLOR DEL BODY DESDE EL DOM, EL COLOR VA A SER EL MISMO QUE GENERO LA FUNCION RANDOM
    document.body.style.backgroundColor = colorRandom
});
