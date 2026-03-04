console.log("Funcionando");

function realizarLogin() {
  var email = document.getElementById("email").value;
  var senha = document.getElementById("senha").value;

  //if para deixar o campo em vermelho se nao digitar nada
  if (!email) {
    document.getElementById("email").style.borderColor = "tomato";
    document.getElementById("error_email").innerText = "O email é obrigatório!";
    return;
  }

  //if para deixar o campo em vermelho se nao digitar nada
  if (!senha) {
    document.getElementById("email").style.borderColor = "tomato";
    return;
  }

  //if e else pra pegar o login e senha que estão aqui, alert pra aparecer um pop-up de crecenciais incorretas
  if (email === "senai@gmail.com" && senha === "senai") {
    window.location.href = "./home.html";
  } else {
    alert("Credenciais Incorretas");
  }
}

//função usada para trocar a senha de texto pra asterístico
function exibirSenha() {
  var tipo_atual = document.getElementById("senha").type;

  if (tipo_atual === "text") {
    document.getElementById("senha").type = "password";
  } else {
    document.getElementById("senha").type = "text";
  }
}
