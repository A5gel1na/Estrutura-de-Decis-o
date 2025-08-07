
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
  } else {
    elResultado.innerHTML = 'Você é menor de idade!';
  }
}




function Ex03_Idade_mod1() {
  const elAnoNasc = document.getElementById('Ex03Idade_mod1'); // Recupera o elemento com o número 1 
  const anosNasc = parseInt(elAnoNasc.value); // Lê o primeiro valor e o transforma em número 
  let idade = 2025 - anosNasc; // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex03_Saida_mod1'); // Recupera o elemento que vai exibir o resultado

  if (idade >= 18) {
    elResultado.innerHTML = 'Você é maior de idade!';
  } else {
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

  let media = (nota1 + nota2 + nota3) / 3; // Lê o primeiro valor e o transforma em número 

  const elResultado = document.getElementById('Ex05_Saida'); // Recupera o elemento que vai exibir o resultado

  if (media >= 7) {//Situação em que a média for maior que 7
    elResultado.innerHTML = 'Sua média é ' + media + '.' + ' Aprovado!'
  } else
    elResultado.innerHTML = 'Sua média é ' + media + '.' + ' Reprovado!'
}


function Ex05_Média_mod() {
  const elNota1 = document.getElementById('nota1Ex05_mod'); // Recupera o elemento com o número 1 
  const nota1 = parseFloat(elNota1.value); // Lê o primeiro valor e o transforma em número

  const elNota2 = document.getElementById('nota2Ex05_mod'); // Recupera o elemento com o número 2
  const nota2 = parseFloat(elNota2.value); // Lê o primeiro valor e o transforma em número

  const elNota3 = document.getElementById('nota3Ex05_mod'); // Recupera o elemento com o número 2
  const nota3 = parseFloat(elNota3.value); // Lê o primeiro valor e o transforma em número

  let media = (nota1 + nota2 + nota3) / 3; // Lê o primeiro valor e o transforma em número 

  const elResultado = document.getElementById('Ex05_Saida_mod'); // Recupera o elemento que vai exibir o resultado

  if (media >= 7) {//Situação em que a média for maior que 7
    elResultado.innerHTML = 'Sua média é ' + media + '.' + ' Aprovado!'
  } else if (media >= 5 && media < 7) {
    elResultado.innerHTML = 'Sua média é ' + media + '.' + ' Está de recuperação!'
  } else if (media < 7)
    elResultado.innerHTML = 'Sua média é ' + media + '.' + ' Reprovado!'
}

function Ex06_Senha() {
  const elSenha = document.getElementById('senhaEx06'); // elemento com o nome do usuário
  const senha = elSenha.value.trim(); // Recupera o nome do usuario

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
  if (elSenha.type == 'text') {
    elSenha.type = 'password';
    elBtnSenha.innerText = 'Mostrar Senha'
  } else {
    elSenha.type = 'text';
    elBtnSenha.innerText = 'Ocultar Senha'
  }
}

function Ex07_Desconto() {
  const elValor = document.getElementById('Valor_Ex07'); // Recupera o elemento com o número 1 
  const valor = parseFloat(elValor.value); // Lê o primeiro valor e o transforma em número
  let valorFinal;
  const elResultado = document.getElementById('Ex07_Saida'); // Recupera o elemento que vai exibir o resultado
  if (valor >= 100) {
    valorFinal = valor * 0.90;
    elResultado.innerHTML = 'Sua compra é de ' + valorFinal + '. Você possui 10% de desconto.'
  } else if (valor < 100) {
    valorFinal = valor;
    elResultado.innerHTML = 'Sua compra é de ' + valorFinal + '. Você não possui desconto.'
  }
}

function Ex07_Desconto_mod1() {
  const elValor = document.getElementById('Valor_Ex07_mod1'); // Recupera o elemento com o número 1 
  const valor = parseFloat(elValor.value); // Lê o primeiro valor e o transforma em número
  let valorFinal;
  const elResultado = document.getElementById('Ex07_Saida_mod1'); // Recupera o elemento que vai exibir o resultado
  if (valor >= 100) {
    valorFinal = valor * 0.90;
    elResultado.innerHTML = 'Sua compra é de ' + valorFinal + '. Você possui 10% de desconto.'
  } else if (valor < 100) {
    valorFinal = valor * 0.95;
    elResultado.innerHTML = 'Sua compra é de ' + valorFinal + '. Você possui 5% de desconto.'
  }
}

function Ex07_Desconto_mod2() {
  const elValor = document.getElementById('Valor_Ex07_mod2'); // Recupera o elemento com o número 1 
  const valor = parseFloat(elValor.value); // Lê o primeiro valor e o transforma em número
  let valorFinal;
  const elResultado = document.getElementById('Ex07_Saida_mod2'); // Recupera o elemento que vai exibir o resultado
  if (valor > 200) {
    valorFinal = valor * 0.85;
    elResultado.innerHTML = 'Sua compra é de ' + valorFinal + '. Você possui 15% de desconto.'
  } else if (valor >= 100 && valor <= 200) {
    valorFinal = valor * 0.90;
    elResultado.innerHTML = 'Sua compra é de ' + valorFinal + '. Você possui 10% de desconto'
  } else if (valor < 100) {
    valorFinal = valor;
    elResultado.innerHTML = 'Sua compra é de ' + valorFinal + '. Você não possui desconto.'
  }
}

function Ex08_Conceito() {
  const elNota = document.getElementById('nota_Ex08'); // Recupera o elemento com o número 1 
  const nota = parseFloat(elNota.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex08_Saida'); // Recupera o elemento que vai exibir o resultado
  if (nota >= 9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é A.'
  } else if (nota >= 7 && nota <= 8.9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é B.'
  } else if (nota >= 0 && nota <= 6.9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é C.'
  }
}

function Ex08_Conceito_mod1() {
  const elNota = document.getElementById('nota_Ex08_mod1'); // Recupera o elemento com o número 1 
  const nota = parseFloat(elNota.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex08_Saida_mod1'); // Recupera o elemento que vai exibir o resultado
  if (nota >= 9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é A.'
  } else if (nota >= 7 && nota <= 8.9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é B.'
  } else if (nota >= 5 && nota <= 6.9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é C.'
  } else if (nota >= 0 && nota <= 4.9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é D.'
  }
}

function Ex08_Conceito_mod2() {
  const elNota = document.getElementById('nota_Ex08_mod2'); // Recupera o elemento com o número 1 
  const nota = parseFloat(elNota.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex08_Saida_mod2'); // Recupera o elemento que vai exibir o resultado
  if (nota >= 9 && nota <= 10) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é A.'
  } else if (nota >= 7 && nota <= 8.9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é B.'
  } else if (nota >= 5 && nota <= 6.9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é C.'
  } else if (nota >= 0 && nota <= 4.9) {
    elResultado.innerHTML = 'Sua nota é ' + nota + ', seu conceito é D.'
  } else if(nota >10)
    alert('Você não digitou uma nota válida!');
}

function Ex08_Conceito_mod3() {
  let elConceitos = document.getElementById('conceitos_Ex08'); // elemento com a cor favorita do usuário
  let conceitos = elConceitos.value; // Recupera o nome do usuario
  let elCaixaA = document.getElementById('Ex08_ConceitoA'); // recupera a caixa da A
  let elCaixaB = document.getElementById('Ex08_ConceitoB'); // recupera a caixa da B
  let elCaixaC = document.getElementById('Ex08_ConceitoC'); // recupera a caixa da C
  let elCaixaD = document.getElementById('Ex08_ConceitoD'); // recupera a caixa da D
  if (conceitos == "conceito_A") {
    elCaixaB.style.display = 'none'; // Faz a caixa B sumir
    elCaixaC.style.display = 'none'; // Faz a caixa C sumir
    elCaixaD.style.display = 'none'; // Faz a caixa D sumir
    elCaixaA.style.display = 'inline-block';  // Faz a caixa A aparecer
  } else if (conceitos == "conceito_B") {
    elCaixaA.style.display = 'none'; // Faz a caixa A sumir
    elCaixaC.style.display = 'none'; // Faz a caixa C sumir
    elCaixaD.style.display = 'none'; // Faz a caixa D sumir
    elCaixaB.style.display = 'inline-block';  // Faz a caixa B aparecer    
  } else if (conceitos == "conceito_C") {
    elCaixaA.style.display = 'none'; // Faz a caixa A sumir
    elCaixaB.style.display = 'none'; // Faz a caixa B sumir
    elCaixaD.style.display = 'none'; // Faz a caixa D sumir
    elCaixaC.style.display = 'inline-block';  // Faz a caixa C aparecer
  } else if (conceitos == "conceito_D") {
    elCaixaA.style.display = 'none'; // Faz a caixa A sumir
    elCaixaB.style.display = 'none'; // Faz a caixa B sumir
    elCaixaC.style.display = 'none'; // Faz a caixa C sumir
    elCaixaD.style.display = 'inline-block';  // Faz a caixa D aparecer
  }
}

function Ex09_FaixaEtaria() {
  const elIdade = document.getElementById('Idade_Ex09'); // Recupera o elemento com o número 1 
  const idade = parseFloat(elIdade.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex09_Saida'); // Recupera o elemento que vai exibir o resultado
  if (idade >= 0 && idade <=12) {
    elResultado.innerHTML = 'Criança'
  } else if (idade >= 13 && idade <= 17) {
    elResultado.innerHTML = 'Adolescente'
  } else if (idade >= 18 && idade <= 59) {
    elResultado.innerHTML = 'Adulto'
  } else if (idade >= 60) {
    elResultado.innerHTML = 'Idoso'
  }
}

function Ex10_AnoBissexto() {
  const elAno = document.getElementById('ano_Ex10'); // Recupera o elemento com o número 1 
  const ano = parseFloat(elAno.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex10_Saida'); // Recupera o elemento que vai exibir o resultado
  if (ano % 4 == 0) {
    elResultado.innerHTML = ano + ' é um ano bissexto!';
  } else if (ano % 4 != 0) {
    elResultado.innerHTML = ano + ' não é um ano bissexto!';
  }
}

function Ex10_AnoBissexto_mod1() {
  const elAno = document.getElementById('ano_Ex10_mod1'); // Recupera o elemento com o número 1 
  const ano = parseFloat(elAno.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex10_Saida_mod1'); // Recupera o elemento que vai exibir o resultado
  if (ano % 4 == 0) {
    elResultado.innerHTML = ano + ' é um ano bissexto!';
  } else if (ano % 4 != 0) {
    elResultado.innerHTML = ano + ' não é um ano bissexto!';
  } else if(ano % 100 != 0) {
    elResultado.innerHTML = ano + ' não é um ano bissexto!';
  }
}

function Ex10_AnoBissexto_mod2() {
  const elAno = document.getElementById('ano_Ex10_mod2'); // Recupera o elemento com o número 1 
  const ano = parseFloat(elAno.value); // Lê o primeiro valor e o transforma em número 
  const elResultado = document.getElementById('Ex10_Saida_mod2'); // Recupera o elemento que vai exibir o resultado
  if (ano % 4 != 0) {
    elResultado.innerHTML = ano + ' não é um ano bissexto!';
  } else if (ano % 4 == 0 && ano % 400 == 0) {
    elResultado.innerHTML = ano + ' é um ano bissexto!';
  } else if(ano % 100 != 0 && ano % 400 != 0) {
    elResultado.innerHTML = ano + ' não é um ano bissexto!';
  } else if(ano % 100 == 0 && ano % 4 != 0 && ano % 400 !=0) {
    elResultado.innerHTML = ano + ' não é um ano bissexto!';
  }
}