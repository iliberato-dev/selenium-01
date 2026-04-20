const { Builder, By, Key, until } = require('selenium-webdriver');
const fs = require('fs');

(
    async function exemplo() {
        // 1. Inicializa o Driver (Chrome)
        let driver = await new Builder().forBrowser('chrome').build();

        try {
            // 2. Navega até a URL
            await driver.get('http://127.0.0.1:5500/index.html');

            // Injetando JS para mudar a cor de fundo da página via Selenium!
            await driver.executeScript("document.body.style.backgroundColor = 'lightblue'");

            let image = await driver.takeScreenshot();
            fs.writeFileSync('screenshot.png', image, 'base64');

            console.log("screenshot.png foi salvo com sucesso!");


        } catch (error) {
            console.error("Ocorreu um erro:", error);
        } finally {
            // 5. Encerra a sessão
            // await driver.quit();
        }
    }
)();
