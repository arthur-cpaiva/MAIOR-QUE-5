let numero;
alert("Querido usuário, digite um número entre 0 e 10");
numero = Number(window.prompt('Enter a value for numero'));
if (numero > 0 && numero < 10) {
   if (numero > 5) {
      window.alert("O número digitado é maior do que 5");
   } else {
      if (numero < 5) {
         window.alert("O número digitado é menor do que 5");
      } else {
         window.alert("O número digitado é igual do que 5");
      }
   }
} else {
   alert("Erro: Valor inválido");
}