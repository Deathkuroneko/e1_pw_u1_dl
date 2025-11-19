function ingresarValor() {

    let nombre = document.getElementById("input_name").value;
    let apellido = document.getElementById("input_apellido").value;

    console.log(nombre)

    let tabla = document.getElementById("nombre");

    tabla.innerText('');

    document.getElementById("input_name").value = "";
    document.getElementById("input_apellido").value = "";

}



