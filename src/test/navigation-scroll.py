"""Regression: browser history restores reading positions in DE/EN, mobile/desktop."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright, expect
expect.set_options(timeout=15000)
BASE='http://localhost:8080'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  for width in [402,1280]:
   for lang in ['de','en']:
    page=await browser.new_page(viewport={'width':width,'height':874 if width==402 else 1800})
    page.on('pageerror',lambda e: print('PAGEERROR',e))
    home='/' if lang=='de' else '/en'
    de=lang=='de'
    cases=[(home,'Alle Unterschiede ansehen' if de else 'See all differences','/bewerbung-vergleich' if de else '/en/application-comparison'),
     (home,'Persönlichen CV-Check entdecken' if de else 'Explore our personal CV review','/lebenslauf-pruefen-lassen' if de else '/en/cv-review-switzerland'),
     ('/ratgeber' if de else '/en/guide','Lebenslauf Schweiz: 7 typische Fehler' if de else 'CV in Switzerland: 7 Common Mistakes','/ratgeber/lebenslauf-fehler-schweiz' if de else '/en/guide/cv-mistakes-switzerland')]
    try:
     for path,label,target in cases:
      await page.goto(BASE+path,wait_until='domcontentloaded')
      await page.wait_for_function('window.history.scrollRestoration === "manual"')
      link=page.get_by_role('link',name=label,exact=True)
      await link.evaluate("el => el.scrollIntoView({behavior: 'instant', block: 'center'})")
      await link.click(trial=True)
      before=await page.evaluate('window.scrollY')
      await page.evaluate("window.scrollCheck = {y: window.scrollY, stable: 0}")
      await page.wait_for_function("() => { const s = window.scrollCheck; s.stable = s.y === window.scrollY ? s.stable + 1 : 0; s.y = window.scrollY; return s.stable >= 10 }", polling="raf")
      await page.evaluate("document.addEventListener('click', () => { window.departureY = window.scrollY }, {once: true, capture: true})")
      await link.click()
      before=await page.evaluate('window.departureY')
      await expect(page).to_have_url(BASE+target)
      await expect(page.get_by_role('heading',level=1)).to_be_visible()
      await page.wait_for_function('window.scrollY === 0')
      await page.go_back(wait_until='domcontentloaded')
      await expect(page).to_have_url(BASE+path)
      await expect(link).to_be_in_viewport()
      await page.wait_for_function('(y)=>Math.abs(window.scrollY-y)<5',arg=before)
      print('OK',width,lang,path,'back',round(before),round(await page.evaluate('window.scrollY')),flush=True)
     # Contact links still target the form and Back restores the article position.
     await page.go_forward(wait_until='domcontentloaded')
     await expect(page.get_by_role('heading',level=1)).to_be_visible()
     cta=page.locator('aside.content-cta').get_by_role('link',name='Kontakt aufnehmen' if de else 'Get in touch',exact=True)
     await cta.evaluate("el => el.scrollIntoView({behavior: 'instant', block: 'center'})")
     await cta.evaluate("el => { el.focus({preventScroll: true}); window.scrollTo({top: window.scrollY, behavior: 'instant'}) }")
     before=await page.evaluate('window.scrollY')
     await page.evaluate("window.scrollCheck = {y: window.scrollY, stable: 0}")
     await page.wait_for_function("() => { const s = window.scrollCheck; s.stable = s.y === window.scrollY ? s.stable + 1 : 0; s.y = window.scrollY; return s.stable >= 10 }", polling="raf")
     await page.evaluate("document.addEventListener('click', () => { window.departureY = window.scrollY }, {once: true, capture: true})")
     await cta.press('Enter')
     before=await page.evaluate('window.departureY')
     await expect(page.get_by_role('textbox',name='Name',exact=True)).to_be_in_viewport()
     await page.go_back(wait_until='domcontentloaded')
     await expect(cta).to_be_in_viewport()
     print('OK',width,lang,'contact anchor and back',flush=True)
     await page.screenshot(path=str(Path('/tmp/browser/back-position')/f'{lang}-{width}.png'))
    except Exception:
     print('FAILED',page.url,await page.evaluate('window.scrollY'))
     print(await page.locator('body').aria_snapshot())
     await page.screenshot(path='/tmp/browser/back-position/failure.png')
     raise
    await page.close()
  await browser.close()
asyncio.run(main())
