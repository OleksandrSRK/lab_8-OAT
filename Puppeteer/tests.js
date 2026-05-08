const puppeteer = require('puppeteer');

async function runTests() {

  const browser = await puppeteer.launch({
    headless: false
  });

  const page = await browser.newPage();

  // TEST 1
  await page.goto('https://example.cypress.io');

  const title = await page.$eval('h1', el => el.textContent);

  if(title.includes('Kitchen Sink')) {
    console.log('TEST 1 PASSED');
  }

  // TEST 2
  await page.goto('https://example.cypress.io/commands/actions');

  await page.type('.action-email', 'student@test.com');

  const value = await page.$eval(
    '.action-email',
    el => el.value
  );

  if(value === 'student@test.com') {
    console.log('TEST 2 PASSED');
  }

  // TEST 3
  await page.click('.action-checkboxes [type="checkbox"]');

  const checked = await page.$eval(
    '.action-checkboxes [type="checkbox"]',
    el => el.checked
  );

  if(checked) {
    console.log('TEST 3 PASSED');
  }

  await browser.close();
}

runTests();