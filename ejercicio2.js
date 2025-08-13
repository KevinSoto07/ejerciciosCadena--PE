import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingrese su correo eléctronico: ", (correo)=>{
    const correoMinus = correo.toLowerCase();
    const verificarDom = correo.includes('@gmail.com')

    console.log(`Correo normalizado en minúsculas: ${correoMinus}`);
    console.log(`El dominio es valido: ${verificarDom}`);
    rl.close()
})