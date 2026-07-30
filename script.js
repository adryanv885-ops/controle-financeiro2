// ===============================
// CONTROLE FINANCEIRO - PARTE 1
// ===============================

let lancamentos = JSON.parse(localStorage.getItem("lancamentos")) || [];

const lista = document.getElementById("listaLancamentos");
const totalEntradas = document.getElementById("totalEntradas");
const totalSaidas = document.getElementById("totalSaidas");
const saldoTotal = document.getElementById("saldoTotal");

function salvarDados() {
    localStorage.setItem("lancamentos", JSON.stringify(lancamentos));
}

function adicionarLancamento() {

    const tipo = document.getElementById("tipo").value;
    const valor = parseFloat(document.getElementById("valor").value);
    const descricao = document.getElementById("descricao").value;
    const data = document.getElementById("data").value;

    if (!valor || !descricao || !data) {
        alert("Preencha todos os campos.");
        return;
    }

    lancamentos.push({
        tipo,
        valor,
        descricao,
        data
    });

    salvarDados();

    document.getElementById("valor").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("data").value = "";

    atualizarTela();
}

function excluirLancamento(indice){

    if(confirm("Deseja excluir este lançamento?")){

        lancamentos.splice(indice,1);

        salvarDados();

        atualizarTela();

    }

}// ===============================
// CONTROLE FINANCEIRO - PARTE 2
// ===============================

function atualizarTela() {

    lista.innerHTML = "";

    let entradas = 0;
    let saidas = 0;

    lancamentos.forEach((item, indice) => {

        if(item.tipo === "entrada"){
            entradas += item.valor;
        }else{
            saidas += item.valor;
        }

        lista.innerHTML += `
        <tr>

            <td>${item.data}</td>

            <td>${item.tipo}</td>

            <td>${item.descricao}</td>

            <td>
                R$ ${item.valor.toFixed(2)}
            </td>

            <td>

                <button
                class="excluir"
                onclick="excluirLancamento(${indice})">

                Excluir

                </button>

            </td>

        </tr>
        `;

    });

    totalEntradas.innerHTML =
        "R$ " + entradas.toFixed(2);

    totalSaidas.innerHTML =
        "R$ " + saidas.toFixed(2);

    saldoTotal.innerHTML =
        "R$ " + (entradas - saidas).toFixed(2);

}

atualizarTela();// ===============================
// CONTROLE FINANCEIRO - PARTE 3
// ===============================

// Coloca a data de hoje automaticamente
window.onload = function () {

    const hoje = new Date().toISOString().split("T")[0];

    document.getElementById("data").value = hoje;

    atualizarGrafico();

}

// Atualiza o gráfico
function atualizarGrafico(){

    let entradas = 0;
    let saidas = 0;

    lancamentos.forEach(item=>{

        if(item.tipo==="entrada"){
            entradas += item.valor;
        }else{
            saidas += item.valor;
        }

    });

    const ctx = document
        .getElementById("graficoFinanceiro")
        .getContext("2d");

    if(window.meuGrafico){
        window.meuGrafico.destroy();
    }

    window.meuGrafico = new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:["Entradas","Saídas"],

            datasets:[{

                data:[entradas,saidas],

                backgroundColor:[
                    "#2ecc71",
                    "#e74c3c"
                ]

            }]

        },

        options:{
            responsive:true
        }

    });

}

// Atualiza gráfico sempre que atualizar a tela
const atualizarTelaOriginal = atualizarTela;

atualizarTela = function(){

    atualizarTelaOriginal();

    atualizarGrafico();

}

// Atualiza tudo ao abrir
atualizarTela();