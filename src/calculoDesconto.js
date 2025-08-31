function calcularValorDeCompra( valor,desconto ){
    const resultado = valor * (desconto / 100);
    return resultado; 
}

function calcularDesconto ( valor,desconto) {
    const resultadoDoDesconto = calcularValorDeCompra(100,10)
    const calcularDesconto = resultadoDoDesconto = 10;
    return resultadoDoDesconto;
}
module.exports = {
    calcularValorDeCompra
}