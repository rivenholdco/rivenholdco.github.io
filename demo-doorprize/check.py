import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else "file:///" + str(Path(__file__).parent / "index.html").replace("\\", "/")
out = Path(__file__).parent / "check"
out.mkdir(exist_ok=True)
errors = []

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, name in [(375, "mobile"), (1366, "proyektor")]:
        page = browser.new_page(viewport={"width": width, "height": 800 if width == 375 else 900})
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url, wait_until="networkidle")
        page.wait_for_timeout(800)

        scroll_w = page.evaluate("document.documentElement.scrollWidth")
        client_w = page.evaluate("document.documentElement.clientWidth")
        if scroll_w > client_w + 2:
            errors.append(f"[{name}] horizontal scroll: scrollWidth={scroll_w} clientWidth={client_w}")

        page.screenshot(path=str(out / f"peserta-{name}.png"))

        # go to undian tab, run a draw 3x, check anti-double logic
        page.click("text=Undian")
        page.screenshot(path=str(out / f"undian-{name}.png"))

        if width == 375:
            for i in range(3):
                page.click("#btnUndi")
                page.wait_for_timeout(3200)
                roller_text = page.inner_text("#stageRoller")
                if "No." not in roller_text:
                    errors.append(f"draw {i}: no winner shown: {roller_text}")
                page.screenshot(path=str(out / f"undian-hasil-{i}.png"))
                # confirm win
                page.click("text=Sah, Menang!")
                page.wait_for_timeout(300)

            # check rekap has 3 winners and no duplicate winner (anti-dobel) across those draws
            page.click("text=Rekap")
            page.wait_for_timeout(300)
            rows = page.locator("#tbodyRekap tr").count()
            names = [page.locator("#tbodyRekap tr").nth(i).inner_text() for i in range(rows)]
            page.screenshot(path=str(out / "rekap.png"))
            nomors = [n.split("\t")[2] for n in names if len(n.split("\t")) > 2]
            if len(nomors) != len(set(nomors)):
                errors.append(f"anti-dobel gagal: ada nomor menang berulang: {nomors}")
            if rows < 3:
                errors.append(f"rekap pemenang kurang dari 3 baris: {rows}")

            # check that a winner can no longer be drawn (peserta tab shows pill win)
            page.click("text=Peserta")
            page.wait_for_timeout(300)
            win_pills = page.locator(".pill.win").count()
            if win_pills < 3:
                errors.append(f"pill menang di tabel peserta kurang dari 3: {win_pills}")

        page.close()
    browser.close()

if errors:
    print("ERRORS:")
    for e in errors:
        print(" -", e)
    sys.exit(1)
else:
    print("OK: tidak ada error console, tidak ada scroll samping, undian + anti-dobel + rekap berjalan.")
