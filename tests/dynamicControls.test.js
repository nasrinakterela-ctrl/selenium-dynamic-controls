
const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Dynamic Controls Automation Tests', function () {

    this.timeout(30000);

    let driver;

    before(async function () {
        driver = await new Builder().forBrowser('chrome').build();
    });

    beforeEach(async function () {
        await driver.get('https://the-internet.herokuapp.com/dynamic_controls');
    });

    // Test 1: Remove Checkbox
    it('should remove the checkbox successfully', async function () {

        // Find checkbox
        const checkbox = await driver.findElement(
            By.css('#checkbox input')
        );

        // Verify checkbox is visible
        assert.strictEqual(await checkbox.isDisplayed(), true);

        // Click Remove button
        const removeButton = await driver.findElement(
            By.xpath("//button[text()='Remove']")
        );

        await removeButton.click();

       // Wait for success message
await driver.wait(
    async function () {
        const messages = await driver.findElements(
            By.id('message')
        );

        if (messages.length === 0) {
            return false;
        }

        return await messages[0].getText() === "It's gone!";
    },
    10000
);

        // Wait until checkbox is removed
        await driver.wait(
            until.stalenessOf(checkbox),
            10000
        );

        // Verify checkbox is no longer on the page
        const checkboxes = await driver.findElements(
            By.css('#checkbox input')
        );

        assert.strictEqual(checkboxes.length, 0);

        console.log('Test 1 Passed: Checkbox removed successfully');
    });
    // Test 2: Enable Text Field
it('should enable the text field successfully', async function () {
    const inputField = await driver.findElement(By.css('#input-example input'));

    // Verify input field is disabled
    assert.strictEqual(await inputField.isEnabled(), false);

    // Click Enable button
    const enableButton = await driver.findElement(
        By.xpath("//button[text()='Enable']")
    );
    await enableButton.click();

    // Wait until input field is enabled
    await driver.wait(until.elementIsEnabled(inputField), 10000);

    // Enter name
    await inputField.sendKeys('Nasrin Akter');

    // Verify entered value
    assert.strictEqual(await inputField.getAttribute('value'), 'Nasrin Akter');

    // Verify success message
    await driver.wait(
        async function () {
            const messages = await driver.findElements(By.id('message'));
            if (messages.length === 0) {
                return false;
            }
            return await messages[0].getText() === "It's enabled!";
        },
        10000
    );

    console.log('Test 2 Passed: Text field enabled successfully');
});

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

});
