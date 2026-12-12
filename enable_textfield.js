//**********************TEST 2 , ENABLE TEXTFIELD********************* */


const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

async function testEnableTextField() {

    // Open a fresh Chrome browser
    const driver = await new Builder()
        .forBrowser('chrome')
        .build();

    try {
        // Step 1: Open website
        await driver.get(
            'https://the-internet.herokuapp.com/dynamic_controls'
        );

        // Step 2: Locate text field
        const textField = await driver.wait(
            until.elementLocated(
                By.css("#input-example input[type='text']")
            ),
            20000
        );

        // Step 3: Verify text field is initially disabled
        const initialStatus = await textField.isEnabled();

        assert.strictEqual(
            initialStatus,
            false,
            "Text field should be disabled initially"
        );

        console.log("PASS: Text field is initially disabled.");

        // Step 4: Locate and click Enable button
        const enableButton = await driver.findElement(
            By.xpath("//button[text()='Enable']")
        );

        await enableButton.click();

        // Step 5: Wait until text field becomes enabled
        await driver.wait(
            until.elementIsEnabled(textField),
            20000
        );

        console.log("PASS: Text field is enabled.");

        // Step 6: Type your name
        const name = "Mithila";

        await textField.sendKeys(name);

        // Step 7: Verify entered name
        const enteredName = await textField.getAttribute('value');

        assert.strictEqual(
            enteredName,
            name,
            "Entered name does not match"
        );

        console.log("PASS: Name entered successfully.");

        // Step 8: Verify success message
        const message = await driver.wait(
            until.elementLocated(By.id('message')),
            20000
        );

        await driver.wait(
            until.elementTextIs(message, "It's enabled!"),
            20000
        );

        assert.strictEqual(
            await message.getText(),
            "It's enabled!"
        );

        console.log("PASS: It's enabled! message displayed.");

        console.log("TEST 2 PASSED!");

    } catch (error) {
        console.error("TEST 2 FAILED:", error.message);
    }

    // Browser remains open after test
}
testEnableTextField();
