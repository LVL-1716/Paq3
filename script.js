class Parquimetro {
    constructor(valor) {
        this.valor = valor;
    }

    calcular() {
        if (this.valor < 1.00) {
            return { mensagem: "Valor insuficiente", tempo: 0, troco: 0 };
        }

        let tempo = 0;
        let valorUsado = 0;

        if (this.valor >= 3.00) {
            tempo = 120;
            valorUsado = 3.00;
        } else if (this.valor >= 1.75) {
            tempo = 60;
            valorUsado = 1.75;
        } else if (this.valor >= 1.00) {
            tempo = 30;
            valorUsado = 1.00;
        }

        const troco = (this.valor - valorUsado).toFixed(2);
        return { mensagem: `Tempo: ${tempo} minutos`, tempo, troco };
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const btnCalcular = document.getElementById('btnCalcular');
    btnCalcular.addEventListener('click', () => {
        const valorInput = document.getElementById('valor').value;
        const valor = parseFloat(valorInput.replace(',', '.'));
        const parquimetro = new Parquimetro(valor);
        const resultado = parquimetro.calcular();

        const resultadoDiv = document.getElementById('resultado');
        if (resultado.tempo === 0) {
            resultadoDiv.textContent = resultado.mensagem;
        } else {
            resultadoDiv.textContent = `${resultado.mensagem} | Troco: R$${resultado.troco}`;

            intervalo = setInterval(() => {
                tempoRestante--;
                if (tempoRestante > 0) {
                    resultadoDiv.textContent = `Tempo restante: ${tempoRestante} minutos | Troco: R$${resultado.troco}`;
                } else {
                    resultadoDiv.textContent = "Tempo esgotado!";
                    clearInterval(intervalo);
                }
            }, 1000);
        }
    });
});