const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const fs = require("fs");

async function desafioClima() {
  // Configurações para o Chrome não ser detectado tão facilmente
  let options = new chrome.Options();
  //   options.addArguments("--headless"); // Roda em segundo plano
  options.addArguments("--no-sandbox");
  options.addArguments("--disable-blink-features=AutomationControlled");

  let driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();

  try {
    console.log("🌦️  Acessando o serviço meteorológico...");

    // Vamos usar o Google para buscar o clima diretamente (mais rápido e estável)
    await driver.get(
      "https://www.google.com/search?q=previsao+do+tempo+sao+paulo",
    );

    // Pequena pausa para evitar detecção
    await driver.sleep(5000);

    // 1. Aguarda o elemento da temperatura aparecer (ID comum no Google: 'wob_tm')
    const tempElement = await driver.wait(
      until.elementLocated(By.id("wob_tm")),
      10000,
    );
    const temperatura = await tempElement.getText();

    // 2. Pega a condição atual (Nublado, Chuva, Sol, etc.)
    const condicao = await driver.findElement(By.id("wob_dc")).getText();

    // 3. Pega a umidade
    const umidade = await driver.findElement(By.id("wob_hm")).getText();

    const dataHora = new Date().toLocaleString();

    const relatorio = `
===== RELATÓRIO CLIMÁTICO =====
Data/Hora: ${dataHora}
Cidade: São Paulo - SP
Temperatura: ${temperatura}°C
Condição: ${condicao}
Umidade: ${umidade}
===============================
`;

    // 4. Salva o resultado em um arquivo físico
    fs.appendFileSync("clima_log.txt", relatorio);

    // Também dispara o download automático no navegador
    // Cria um blob com os dados do relatório
    // Gera uma URL temporária para o blob
    // Cria um link invisível com atributo download
    // Simula clique para iniciar o download
    // Remove o link e libera a URL
    await driver.executeScript(
      `
      const data = arguments[0];  // Recebe o relatório do Node.js
      const blob = new Blob([data], {type: 'text/plain'});  // Cria blob de texto
      const url = URL.createObjectURL(blob);  // URL temporária
      const a = document.createElement('a');  // Link invisível
      a.href = url;
      a.download = 'relatorio_clima.txt';  // Nome do arquivo
      document.body.appendChild(a);
      a.click();  // Simula clique para download
      document.body.removeChild(a);  // Remove o link
      URL.revokeObjectURL(url);  // Libera memória
    `,
      relatorio,
    );

    console.log(
      "✅ Dados capturados com sucesso! Download automático iniciado!",
    );

    console.log(relatorio);
  } catch (error) {
    console.error("❌ Erro ao capturar dados:", error.message);
  } finally {
    await driver.quit();
    console.log("🔚 Sessão encerrada.");
  }
}

desafioClima();
