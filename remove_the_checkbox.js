//**********************TEST 1 , REMOVE CHECKBOX********************* */


const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

async function testRemoveCheckbox() {

    // Open a fresh Chrome browser for this test
    const driver = await new Builder()
        .forBrowser('chrome')
        .build();

    try {
        // Step 1: Open website
        await driver.get(
            'https://the-internet.herokuapp.com/dynamic_controls'
        );

        // Step 2: Wait for Remove button
        const removeButton = await driver.wait(
            until.elementLocated(
                By.xpath("//button[text()='Remove']")
            ),
            10000
        );

        await driver.wait(
            until.elementIsVisible(removeButton),
            10000
        );

        // Step 3: Click Remove
        await removeButton.click();

        // Step 4: Wait for success message
        const message = await driver.wait(
            until.elementLocated(By.id('message')),
            10000
        );

        await driver.wait(
            until.elementTextIs(message, "It's gone!"),
            10000
        );

        // Step 5: Verify success message
        const messageText = await message.getText();

        assert.strictEqual(messageText, "It's gone!");

        console.log("PASS: Success message displayed.");

        // Step 6: Verify checkbox is removed
        await driver.wait(async () => {
            const checkboxes = await driver.findElements(
                By.css("#checkbox input[type='checkbox']")
            );

            return checkboxes.length === 0;
        }, 10000);

        console.log("PASS: Checkbox is no longer on the page.");

        console.log("TEST 1 PASSED!");

    } catch (error) {
        console.error("TEST 1 FAILED:", error.message);
    }

    // Browser intentionally remains open
}

testRemoveCheckbox();
