
    totalGeral = 0;
      listaProdutos = ""; 
         continuar = true;

        while (continuar) {
            nome = prompt("Nome do produto");
            if (nome === null || nome === "") {
                continuar = false;
            } else {
                 qtd = parseInt(prompt("Quantidade para " + nome + ":"));
                 preco = parseFloat(prompt("Preço unitário para " + nome + ":"));
                if (!isNaN(qtd) && !isNaN(preco)) {
                     subtotal = qtd * preco;
                    totalGeral = totalGeral + subtotal;
                    listaProdutos += "<tr><td>" + nome + "</td><td>" + qtd + "</td><td>" + preco + "€</td><td>" + subtotal + "€</td></tr>";
                } else {
                    alert("Dados inválidos, tente novamente este produto.");
                }

                continuar = confirm("Deseja inserir mais produtos?");
            }
        }

      
        document.write("<table>");
        document.write("<thead><tr><th>Produto</th><th>Qtd</th><th>Preço Unit.</th><th>Subtotal</th></tr></thead>");
        document.write("<tbody>" + listaProdutos + "</tbody>");
        document.write("</table>");
        document.write("<p class='total'>Total a Pagar: " + totalGeral.toFixed(2) + "€</p>");
        

