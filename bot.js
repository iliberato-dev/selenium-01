const { Builder, By, Key, until } = require('selenium-webdriver');

(async function exemplo() {
    // 1. Inicializa o Driver (Chrome)
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        // 2. Navega até a URL
        await driver.get('http://127.0.0.1:5500/index.html');

        // 3. Localiza o campo de busca e interage
        // 'q' é o seletor padrão do Google para a barra de pesquisa
        await driver.findElement(By.name('q')).sendKeys('Selenium WebDriver', Key.RETURN);

        // 4. Espera até que o título da página contenha a palavra buscada
        await driver.wait(until.titleContains('Selenium'), 10000);

        console.log("Automação concluída com sucesso!");

    } catch (error) {
        console.error("Ocorreu um erro:", error);
    } finally {
        // 5. Encerra a sessão
        await driver.quit();
    }
})();