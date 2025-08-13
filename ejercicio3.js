import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingresa el código: ", (codigo)=>{
    const ultimos4 = codigo.slice(-4);

    console.log(`Los últimos 4 digitos son: ${ultimos4}`);
    rl.close();
})