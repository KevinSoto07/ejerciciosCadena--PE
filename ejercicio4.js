import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingrese el mensaje de error: ", (mensaje) =>{
    const ubicacionError = mensaje.indexOf('error')

    console.log(`El mensaje da el error en: ${ubicacionError}`);
    rl.close();
})