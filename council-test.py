"""Run against the local static server. No real model calls or credentials."""
import json
from os import getenv
from playwright.sync_api import sync_playwright

def test(page):
    calls = []
    def mock(route):
        if route.request.method == 'GET':
            return route.fulfill(json={'data': []})
        body = route.request.post_data_json
        assert body['provider']['max_price']['completion'] == 0
        calls.append(body)
        route.fulfill(json={'choices': [{'message': {'content': 'Test claim '+str(len(calls))}}]})
    page.route('https://openrouter.ai/**', mock)
    page.goto('http://localhost:8080/project-council.html')
    page.click('#audio')
    page.click('#examples button:nth-child(3)')
    assert page.inner_text('#scoreA') == '7.50'
    page.click('#run')
    page.wait_for_selector('#replay')
    assert page.locator('#results article').count() == 8
    page.locator('.pin8').first.click()
    page.click('#pinned')
    assert page.locator('#results article:visible').count() == 1
    with page.expect_download() as saved:
        page.click('#json')
    data = json.loads(saved.value.path().read_text())
    assert data['turns'][0]['pinned'] and len(data['turns']) == 8
    page.click('#setup')
    page.fill('#key', 'mock-key-only')
    page.select_option('#length', 'full')
    page.click('#enable')
    page.fill('#q', 'Should we launch?')
    page.click('#run')
    page.wait_for_selector('#replay')
    assert len(calls) == 7
    page.click('#type')
    page.fill('#point', 'What about cost?')
    page.click('#send')
    page.wait_for_selector('#replay')
    assert len(calls) == 10 and 'Test claim 1' in str(calls[-1])
    page.click('#remember')
    assert not page.evaluate("JSON.stringify(localStorage).includes('mock-key-only')")
    page.reload()
    page.wait_for_selector('#archive summary')

if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=getenv('CHROME_BIN'))
        test(browser.new_page(viewport={'width': 390, 'height': 844}))
        browser.close()
        print('COUNCIL smoke test passed')
