//CÓDIGO EM PROGRAMAÇÃO IMPERATIVA ABAIXO(resumido mas difícil manutenção)

function comprar () {
    let select = document.getElementById('tipo-ingresso');
    let tipoDoSelect = select.value;
    let qtdNum = parseInt(document.getElementById('qtd').value);
    let fraseIngresso = select.options[select.selectedIndex].text;
    let qtdIngressoId = document.getElementById(`qtd-${tipoDoSelect}`);
    let qtdIngressoIdNum = parseInt(qtdIngressoId.textContent);
    if(qtdNum > qtdIngressoIdNum) {
        alert(`Existem ${qtdIngressoIdNum} ingressos do tipo [${fraseIngresso}].`)
        return;
    }

    let novoTotal = qtdIngressoIdNum - qtdNum;
    qtdIngressoId.textContent = novoTotal
     
}

//CÓDIGO FUNCIONAL MODULAR ABAIXO(maior más de fácil manutenção)

/*function comprar() {
    tipo = document.getElementById('tipo-ingresso');
    qtd = parseInt(document.getElementById('qtd').value);

    if(tipo.value == 'pista') {
        comprarPista(qtd);
    } else if (tipo.value == 'inferior') {
        comprarInferior(qtd);
    } else {
        comprarSuperior(qtd);
    }
}
function comprarPista(qtd) {
    qtdPista = document.getElementById('qtd-pista').textContent;
    if (qtd > qtdPista) {
        alert('Quantidade indisponível para o tipo pista.');
    }else if (qtd >= 0) {
        alert('A quantidade deve ser maior que 0.');
    }else{
    qtdPista = qtdPista - qtd
    document.getElementById('qtd-pista').textContent = qtdPista;
    }
}
function comprarInferior(qtd) {
    qtdInferior = document.getElementById('qtd-inferior').textContent;
    if (qtd > qtdInferior) {
        alert('Quantidade indisponível para o tipo pista.');
    }else if (qtd >= 0) {
        alert('A quantidade deve ser maior que 0.');
    }else{
    qtdInferior = qtdInferior - qtd
    document.getElementById('qtd-inferior').textContent = qtdInferior;
    }
}
function comprarSuperior(qtd) {
    qtdSuperior = document.getElementById('qtd-superior').textContent;
    if (qtd > qtdSuperior) {
        alert('Quantidade indisponível para o tipo pista.');
    }else if (qtd >= 0) {
        alert('A quantidade deve ser maior que 0.');
    }else{
    qtdSuperior = qtdSuperior - qtd
    document.getElementById('qtd-superior').textContent = qtdSuperior;
    }
}*/

/*function converterParaInteiro(string) {
    return parseInt(string);
}

let numeroEmString = '42'
//alert(converterParaInteiro(numeroEmString));
alert(numeroEmString);*/


//PROGRAMA DE CALCULADORA
/*let x = Number(prompt('Digite o primeiro número.'));
let y = Number(prompt('Digite o segundo número.'));

let operacao = prompt(
    'Escolha a operação:\n' +
    '+ para adição.\n' +
    '- para subtração.\n' +
    '* para multiplicação.\n' +
    '/ para divisão.'
);

let resultado;

function adicao(a, b) {
    return a + b;
}

function subtracao(a, b) {
    return a - b;
}

function multiplicacao(a, b) {
    return a * b;
}

function divisao(a, b) {
    return a / b;
}

if (operacao === '+') {
    resultado = adicao(x, y);
} else if (operacao === '-') {
    resultado = subtracao(x, y);
} else if (operacao === '*') {
    resultado = multiplicacao(x, y);
} else {
    resultado = divisao(x, y);
}

alert('O resultado é: '+ resultado);*/

/*function imparOuPar() {
    let numero = Number(prompt('Digite um número.'));
    if (numero % 2 === 0) {
        alert('O número é par.');
    } else {
        alert('O número é ímpar.');
    }
}
imparOuPar();*/

//CONVERSOR DE GRAUS PARA FAHRENHEITS E VICE-VERSA
/*let opcao = prompt(
    'Escolha a conversão:\n' +
    '1 - Celsius para Fahrenheit\n' +
    '2 - Fahrenheit para Celsius'
);


function celsiusParaFah(x) {
    return (x * 9) / 5 + 32;
}

function fahParaCelsius(x) {
  return (x - 32) * 5 / 9;
}

if(opcao == '1') {
  let celsiusRecebido = Number(prompt('Digite a temperatura em celsius.'));
  alert(celsiusParaFah(celsiusRecebido));
}else if(opcao == '2') {
  let fahRecebido = Number(prompt('Digite a temperatura em fahrenheit.'));
  alert(fahParaCelsius(fahRecebido));
}else{
  alert('Opçao inválida.');
}*/