window.onload = function() {

    const inicio = document.querySelector("#inicio");

    inicio.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

};

const modal = document.getElementById("modal-pergunta");

const botaoFase = document.querySelector("#inicio");

const botaoFechar = document.querySelector("#fechar-modal");

botaoFase.addEventListener("click", () => {

    modal.style.display = "flex";

});

botaoFechar.addEventListener("click", () => {

    modal.style.display = "none";

});

const perguntas = [
    {
        pergunta: "Qual das alternativas representa uma fonte de energia renovável?",
        alternativas: ["Petróleo", "Carvão mineral", "Energia solar", "Gasolina"],
        correta: "Energia solar" 
    },

    {
        pergunta: "O principal objetivo da ODS 7 é:",
        alternativas: ["Incentivar o consumo exagerado", "Garantir acesso à energia limpa e acessível", "Produzir mais combustíveis fósseis", "Reduzir o uso de internet"],
        correta: "Garantir acesso à energia limpa e acessível"  
    },

    {
        pergunta: "Qual atitude ajuda a economizar energia elétrica?",
        alternativas: ["Deixar luzes acesas sem necessidade", "Usar aparelhos quebrados", "Desligar aparelhos da tomada quando não estiver usando", "Abrir a geladeira várias vezes"],
        correta: "Desligar aparelhos da tomada quando não estiver usando"  
    },

    {
        pergunta: "A energia eólica é gerada através:",
        alternativas: ["Da força da água", "Da luz solar", "Do calor do solo", "Da força dos ventos"],
        correta: "Da força dos ventos"  
    },

    {
        pergunta: "Quais destes equipamentos costuma consumir mais energia?",
        alternativas: ["Geladeira", "Celular", "Notebook", "Ventilador"],
        correta: "Geladeira"  
    },
]