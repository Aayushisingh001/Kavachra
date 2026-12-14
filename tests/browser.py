from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page()
    page.goto('http://localhost:8000')
    page.locator('#source').fill('a@example.com')
    page.locator('#scan').click()
    assert page.locator('#result').input_value() == '[EMAIL REDACTED]'
    page.locator('#clear').click()
    assert page.locator('#result').input_value() == ''
    browser.close()
