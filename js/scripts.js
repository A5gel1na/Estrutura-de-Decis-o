
function Ex00_CorFavorita() {
  let elCorFavorita = document.getElementById('cores'); // elemento com a cor favorita do usuário
  let corFavorita = elCorFavorita.value; // Recupera o nome do usuario
  let elCaixaVermelha = document.getElementById('Ex00-caixa-vermelha'); // recupera a caixa da cor vermelha
  let elCaixaAzul = document.getElementById('Ex00-caixa-azul'); // recupera a caixa da cor azul
  if (corFavorita == "VERMELHO") {
    elCaixaAzul.style.display = 'none'; // Faz a caixa azul sumir
    elCaixaVermelha.style.display = 'inline-block';  // Faz a caixa vermelha aparecer
  } else if (corFavorita == "AZUL") {
    elCaixaVermelha.style.display = 'none'; // Faz a caixa vermelha sumir
    elCaixaAzul.style.display = 'inline-block';  // Faz a caixa azul aparecer    
  }
}


function Ex01_AnalisaNumero() {
  const elNum1 = document.getElementById('Ex01-num1'); // Recupera o elemento com o número 1 
  const num1 = parseFloat(elNum1.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex01_Saida'); // Recupera o elemento que vai exibir o resultado
  if (num1 > 0) {// verifica se o número fornecido é positivo 
    elResultado.innerHTML = 'O número ' + num1 + ' é positivo!';
  } else if (num1 < 0) { // verifica se o número fornecido é negativo
    elResultado.innerHTML = 'O número ' + num1 + ' é negativo!';
  } else if (num1 == 0) { // verifica se o número fornecido é zero
    elResultado.innerHTML = 'Você forneceu o número ZERO!';
  }
}

function Ex02_MaiorNumero() {
  const elNum1 = document.getElementById('Ex02-num1'); // Recupera o elemento com o número 1 
  const num1 = parseFloat(elNum1.value); // Lê o primeiro valor e o transforma em número 
  const elNum2 = document.getElementById('Ex02-num2'); // Recupera o elemento com o número 2
  const num2 = parseFloat(elNum2.value); // Lê o segundo valor e o transforma em número 
  const elResultado = document.getElementById('Ex02_Saida'); // Recupera o elemento que vai exibir o resultado
  if (num1 > num2) {
    elResultado.innerHTML = 'O número ' + num1 + ' é o maior!';
  } else if (num2 > num1) {
    elResultado.innerHTML = 'O número ' + num2 + ' é o maior!';
  } else if (num1 == num2) {
    elResultado.innerHTML = 'Os números ' + num1 + ' e ' + num2 + ' são iguais!';
  }
}


function Ex03_Idade() {
  const elIdade = document.getElementById('Ex03Idade'); // Recupera o elemento com o número 1 
  const idade = parseInt(elIdade.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex03_Saida'); // Recupera o elemento que vai exibir o resultado

  if (idade >= 18) {
    elResultado.innerHTML = 'Você é maior de idade!';
  } else  {
    elResultado.innerHTML = 'Você é menor de idade!';
  }
}




function Ex03_Idade_mod1() {
  const elAnoNasc = document.getElementById('Ex03Idade_mod1'); // Recupera o elemento com o número 1 
  const anosNasc = parseInt(elAnoNasc.value); // Lê o primeiro valor e o transforma em número 
  let idade = 2025-anosNasc; // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex03_Saida_mod1'); // Recupera o elemento que vai exibir o resultado

  if (idade >= 18) {
    elResultado.innerHTML = 'Você é maior de idade!';
  } else  {
    elResultado.innerHTML = 'Você é menor de idade!';
  }
}

function Ex04_ImparPar() {
  const elNum = document.getElementById('Ex04-num'); // Recupera o elemento com o número 1 
  const num = parseFloat(elNum.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex04_Saida'); // Recupera o elemento que vai exibir o resultado
  if (num % 2 == 0) {//Situação em que o número é par
    elResultado.innerHTML = num + ' é um número par!';// Exibe "O número informado é par"
} else if (num % 2 != 0) {//Situação em que o número NÃO É par
  elResultado.innerHTML = num + ' é um número ímpar!';// Exibe "O número informado é ímpar"
}
}

function Ex05_Média() {
  const elNota1 = document.getElementById('nota1Ex05'); // Recupera o elemento com o número 1 
  const nota1 = parseFloat(elNota1.value); // Lê o primeiro valor e o transforma em número
  
  const elNota2 = document.getElementById('nota2Ex05'); // Recupera o elemento com o número 2
  const nota2 = parseFloat(elNota2.value); // Lê o primeiro valor e o transforma em número

  const elNota3 = document.getElementById('nota3Ex05'); // Recupera o elemento com o número 2
  const nota3 = parseFloat(elNota3.value); // Lê o primeiro valor e o transforma em número

  let media = (nota1 + nota2 + nota3)/3; // Lê o primeiro valor e o transforma em número 

  const elResultado = document.getElementById('Ex05_Saida'); // Recupera o elemento que vai exibir o resultado

  if (media >= 7) {//Situação em que a média for maior que 7
    elResultado.innerHTML = 'Sua média é '+ media+ '.'+' Aprovado!'
} else  
  elResultado.innerHTML = 'Sua média é '+ media+ '.'+' Reprovado!'
}


function Ex05_Média_mod() {
  const elNota1 = document.getElementById('nota1Ex05_mod'); // Recupera o elemento com o número 1 
  const nota1 = parseFloat(elNota1.value); // Lê o primeiro valor e o transforma em número
  
  const elNota2 = document.getElementById('nota2Ex05_mod'); // Recupera o elemento com o número 2
  const nota2 = parseFloat(elNota2.value); // Lê o primeiro valor e o transforma em número

  const elNota3 = document.getElementById('nota3Ex05_mod'); // Recupera o elemento com o número 2
  const nota3 = parseFloat(elNota3.value); // Lê o primeiro valor e o transforma em número

  let media = (nota1 + nota2 + nota3)/3; // Lê o primeiro valor e o transforma em número 

  const elResultado = document.getElementById('Ex05_Saida_mod'); // Recupera o elemento que vai exibir o resultado

  if (media >= 7) {//Situação em que a média for maior que 7
    elResultado.innerHTML = 'Sua média é '+ media+ '.'+' Aprovado!'
}  else if (media >= 5 && media < 7) {
    elResultado.innerHTML = 'Sua média é '+ media+ '.'+' Está de recuperação!'
 } else if (media < 7)
  elResultado.innerHTML = 'Sua média é '+ media+ '.'+' Reprovado!'
}

function Ex06_Senha() {
  const elSenha = document.getElementById('senhaEx06'); // elemento com o nome do usuário
  const senha  = elSenha.value.trim(); // Recupera o nome do usuario
  
  const elResultado = document.getElementById('Ex06_Saida');

  if (senha == 'ifpr123') {// se o nome digitado é válido, exibe a saudação
     elResultado.innerHTML = 'Acesso permitido';
  } else {// se o nome digitado NÃO é válido, exibe uma mensagem de erro e oculta a saudação 
    elResultado.innerHTML = 'Acesso negado';
    alert('Você não digitou um nome válido!');
  }
}


function Ex06_MostraSenha() {
  const elSenha = document.getElementById('senhaEx06'); // elemento com o nome do usuário  const elSenha = document.getElementById('senhaEx06'); // elemento com o nome do usuário
  const elBtnSenha = document.getElementById('btnSenha'); // elemento com o nome do usuário
  if (elSenha.type=='text'){
    elSenha.type='password';
    elBtnSenha.innerText='Mostrar Senha'
  } else{
    elSenha.type='text';
    elBtnSenha.innerText='Ocultar Senha'
  }


}
