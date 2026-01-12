function comprar() {
    let tipo = document.getElementById('tipo-ingresso').value;
    let tipoIngresso = document.getElementById(`qtd-${tipo}`);
    let vagasDisponiveis = Number(tipoIngresso.textContent);
    let quantidade = Number(document.getElementById('qtd').value);
    let novoTotal = vagasDisponiveis - quantidade;
    tipoIngresso.textContent = novoTotal;
} 