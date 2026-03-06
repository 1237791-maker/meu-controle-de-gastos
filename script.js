const inputDescricao = document.getElementById('descricao');
const inputValor = document.getElementById('valor');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaDespesas = document.getElementById('lista-despesas');
const displayTotal = document.getElementById('total');

// MUDANÇA 1: Ao invés de começar vazio, tentamos buscar na "gaveta" do navegador.
// Se não tiver nada lá (quando o usuário abre pela primeira vez), aí sim começamos com uma lista vazia [].
let despesas = JSON.parse(localStorage.getItem('minhasDespesas')) || [];

// MUDANÇA 2: Criamos uma função exclusiva para salvar os dados na gaveta.
function salvarNoLocalStorage() {
    // O JSON.stringify transforma nossa lista em texto para o navegador conseguir guardar!
    localStorage.setItem('minhasDespesas', JSON.stringify(despesas));
}

function adicionarDespesa() {
    const descricao = inputDescricao.value;
    const valor = parseFloat(inputValor.value);

    if (descricao === '' || isNaN(valor) || valor <= 0) {
        alert('Opa! Por favor, preencha uma descrição válida e um valor maior que zero.');
        return;
    }

    const novaDespesa = {
        id: Math.random(),
        descricao: descricao,
        valor: valor
    };

    despesas.push(novaDespesa);

    inputDescricao.value = '';
    inputValor.value = '';

    // MUDANÇA 3: Toda vez que adicionamos um gasto, nós salvamos na gaveta e atualizamos a tela.
    salvarNoLocalStorage();
    atualizarTela();
}

function atualizarTela() {
    listaDespesas.innerHTML = '';
    let somaTotal = 0;

    despesas.forEach(despesa => {
        somaTotal = somaTotal + despesa.valor;

        const li = document.createElement('li');
        li.classList.add('item-despesa');

        // MUDANÇA AQUI: Trocamos o R$ e o .toFixed(2) pelo toLocaleString
        const valorFormatado = despesa.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        li.innerHTML = `
            <span>${despesa.descricao} - ${valorFormatado}</span>
            <button class="btn-deletar" onclick="deletarDespesa(${despesa.id})">X</button>
        `;

        listaDespesas.appendChild(li);
    });

    // MUDANÇA AQUI TAMBÉM: Formatando o Total Gasto
    const totalFormatado = somaTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    displayTotal.innerText = totalFormatado;
}

function deletarDespesa(id) {
    despesas = despesas.filter(despesa => despesa.id !== id);
    
    // MUDANÇA 4: Toda vez que apagamos um gasto, também precisamos salvar a lista atualizada na gaveta.
    salvarNoLocalStorage();
    atualizarTela();
}

btnAdicionar.addEventListener('click', adicionarDespesa);

// MUDANÇA 5: Assim que a página carrega pela primeira vez, mandamos desenhar a tela com o que já estava salvo na gaveta.
atualizarTela();