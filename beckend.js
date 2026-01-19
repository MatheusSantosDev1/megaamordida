// lógica parte do input tela inicial
const recebeasInfo = document.getElementById("pesquisa");
const botaoEnviar = document.getElementById("enviarP");
const derma = document.querySelector("#Derma");
const cardio = document.querySelector("#Cardio");
const neuro = document.querySelector("#Neuro");
const pediatra = document.querySelector("#Pediatra");



botaoEnviar.addEventListener("click", () => {
  const input = recebeasInfo.value.trim().toLowerCase();

  if (input === "") {
    alert("O campo de pesquisa não pode estar vazio!");
    return;
  }
  // grupos de palavras-chave
  const palavrasDerma = ["cabelo", "unha", "pele", "acne", "tratamento", "manchas",
    "remoção", "remocao", "Psoríase", "Rosácea","cancer","botox","capilar","skincare","Teledermatologia"];
  const palavrasCardio = [
    "circulação", "circulacao", "sistema circulatorio",
    "sistema", "coração", "coraçao", "coracao", "corasao", "corassao"
  ];
  const palavrasNeuro = ["Neurônio", "Sinapse","Neurotransmissor","Axônio","Dendrito",
    "Potencial de ação","Neuroplasticidade", "nervoso","avc","epelepsia"," Enxaqueca","Alzheimer","cognitiva","Punção lombar","cabeça"];

const palavrasPediatra = ["infantil", "pediatra", "vacina"];





  // tudo volta ao normal antes de aplicar o filtro

  /*.forEach()
É um método de array que percorre cada item e executa uma função para cada um.
Essa função recebe um parâmetro, que é o item atual do loop (nesse caso, cada elemento HTML
*/

  //elemento => { ... }
  // arrow function( função de seta)
  //Aqui, "elemento" representa um elemento de cada vez: primeiro o derma, depois cardio, depois neuro e por fim pediatra.
  [derma, cardio, neuro, pediatra].forEach(elemento => {
    elemento.style.filter = "brightness(1)";
    elemento.style.opacity = "1";
  });
  // aqui eu economizo uma extensa linha de código, ao inves de declarar varias vezes os mesmos
  //parâmetros 


  /*
.some(palavra =>input.includes(palavra))
.some() percorre cada palavra do array
palavra => input.includes(palavra) verifica se o texto digitado contém aquela palavra
se encontrar pelo menos uma, o resultado é verdadeiro


  */
  if (palavrasDerma.some(palavra => input.includes(palavra))) {
    {
      cardio.style.filter = "grayscale(100%)";
      cardio.style.opacity = "0.1";
      neuro.style.filter = "grayscale(100%)";
      neuro.style.opacity = "0.1";
      pediatra.style.filter = "grayscale(100%)";
      pediatra.style.opacity = "0.1";
    }
  }else if (palavrasCardio.some(palavra => input.includes(palavra))) {
    neuro.style.filter = "grayscale(100%)";
    neuro.style.opacity = "0.1";
    pediatra.style.filter = "grayscale(100%)";
    pediatra.style.opacity = "0.1";
    derma.style.filter = "grayscale(100%)";
    derma.style.opacity = "0.1";
  }else if(palavrasNeuro.some(palavra =>input.includes(palavra))){
    cardio.style.filter = "grayscale(100%)";
    cardio.style.opacity = "0.1";
    pediatra.style.filter = "grayscale(100%)";
    pediatra.style.opacity = "0.1";
    derma.style.filter = "grayscale(100%)";
    derma.style.opacity = "0.1";

  }else if(palavrasPediatra.some(palavra =>input.includes(palavra))){
    neuro.style.filter = "grayscale(100%)";
    neuro.style.opacity = "0.1";
    cardio.style.filter = "grayscale(100%)";
    cardio.style.opacity = "0.1";
    derma.style.filter = "grayscale(100%)";
    derma.style.opacity = "0.1";
  }
});

// quando clicar fora, tudo volta ao normal
document.addEventListener("click", (event) => {
  if (!recebeasInfo.contains(event.target) && !botaoEnviar.contains(event.target)) {
    [derma, cardio, neuro, pediatra].forEach(el => {
      el.style.filter = "brightness(1)";
      el.style.opacity = "1";
    });
  }
});
const EnviarCadastro = document.querySelector("#sub");

if (EnviarCadastro) {
  EnviarCadastro.addEventListener("click", (event) => {
    event.preventDefault();

    const senhaUm = document.querySelector("#senha");
    const senhaDois = document.querySelector("#repetirSenha");

    if (!senhaUm || !senhaDois) return;

    if (senhaUm.value === "" || senhaDois.value === "") {
      alert("Por favor, preencha as duas senhas!");
      return;
    }

    if (senhaUm.value === senhaDois.value) {
      alert("Login realizado com sucesso!");
      window.location.href = "index.html";
    } else {
      alert("As senhas não coincidem!");
    }
  });
}


