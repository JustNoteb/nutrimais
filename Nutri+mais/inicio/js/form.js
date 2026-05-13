function calcularPedido() {
  var nome = document.getElementById("nome").value.trim();
  var cpf = document.getElementById("cpf").value.trim();
  var email = document.getElementById("email").value.trim();
  var nascimento = document.getElementById("nascimento").value;
  var local = document.getElementById("localizacao").value.trim();
  var produto1 = document.getElementById("produto1").value;
  var produto2 = document.getElementById("produto2").value;
  var pagamento = document.querySelector('input[name="pagamento"]:checked');
  var termos = document.getElementById("termos").checked;

  if (
    !nome ||
    !cpf ||
    !email ||
    !nascimento ||
    !local ||
    !produto1 ||
    !pagamento ||
    !termos
  ) {
    alert(
      "Por favor, preencha todos os campos obrigatórios antes de continuar.",
    );
    return;
  }

  var preco1 = parseFloat(produto1);
  var preco2 = produto2 !== "" ? parseFloat(produto2) : 0;
  var subtotal = preco1 + preco2;
  var desconto = 0;
  var total = subtotal;

  if (produto2 !== "") {
    desconto = subtotal * 0.1;
    total = subtotal - desconto;
  }

  var caixaResultado = document.getElementById("resultado");

  caixaResultado.style.display = "block";

  if (produto2 !== "") {
    caixaResultado.innerHTML =
      "<h4>Resumo do Pedido</h4>" +
      "<p><strong>Nome:</strong> " +
      nome +
      "</p>" +
      "<p><strong>E-mail:</strong> " +
      email +
      "</p>" +
      "<p><strong>Localização:</strong> " +
      local +
      "</p>" +
      "<p><strong>Pagamento:</strong> " +
      pagamento.value +
      "</p>" +
      "<hr style='margin: 12px 0; border-color: #c3e6cb;'>" +
      "<p>Subtotal: R$ " +
      subtotal.toFixed(2).replace(".", ",") +
      "</p>" +
      "<p style='color:#e05c00;'>Desconto (10% por 2 produtos): – R$ " +
      desconto.toFixed(2).replace(".", ",") +
      "</p>" +
      "<p class='valor-final'>Total: R$ " +
      total.toFixed(2).replace(".", ",") +
      "</p>";
  } else {
    caixaResultado.innerHTML =
      "<h4>Resumo do Pedido</h4>" +
      "<p><strong>Nome:</strong> " +
      nome +
      "</p>" +
      "<p><strong>E-mail:</strong> " +
      email +
      "</p>" +
      "<p><strong>Localização:</strong> " +
      local +
      "</p>" +
      "<p><strong>Pagamento:</strong> " +
      pagamento.value +
      "</p>" +
      "<hr style='margin: 12px 0; border-color: #c3e6cb;'>" +
      "<p style='font-size:13px; color:#777;'>Dica: adicione um 2º produto e ganhe 10% de desconto!</p>" +
      "<p class='valor-final'>Total: R$ " +
      total.toFixed(2).replace(".", ",") +
      "</p>";
  }

  caixaResultado.scrollIntoView({ behavior: "smooth" });
}
