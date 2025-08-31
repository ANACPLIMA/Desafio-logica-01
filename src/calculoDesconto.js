function calcularValorDeCompra( valor,desconto ){
    const resultado = valor * (desconto / 100);
    return resultado; 
}


module.exports = {
    calcularValorDeCompra
}