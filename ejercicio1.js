import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingrese su nombre completo: ",(nombre)=>{
    const nombreTrim = nombre.trim();
    const nombreSinEspacio = nombre.replaceAll(" "," ");
    const numCaracter = nombreSinEspacio.length();

    console.log(`Nombre limpio: ${nombreTrim}`);
    console.log(`Nombre sin espacios: ${nombreSinEspacio}`);
    console.log(`Cantidad de caracteres sin espacios: ${numCaracter}`);
    rl.close();
})