import sys, os, re

errors = []
warnings = []

app = open('src/App.tsx', encoding='utf-8').read()
if app.count('<SafetyAndUniversalHub') > 1:
    errors.append('ERROR: SafetyAndUniversalHub is duplicated in App.tsx!')

if app.count('<AngerAndSocialDojo') != 2:
    errors.append(f'ERROR: Expected 2 AngerAndSocialDojo instances in App.tsx, found {app.count("<AngerAndSocialDojo")}')

mc_txt = open('src/MamaChat.tsx', encoding='utf-8').read()
if 'ref={chatScrollRef} className="chat-window"' not in mc_txt:
    errors.append('ERROR: chat-window is missing chatScrollRef in MamaChat.tsx!')

ng_medical = ['治ります', '治す', '治療する', '治療でき', '診断します', '診断でき', '完治']
bad_links = ['https://github.io"', "https://github.io'", 'href="#"', "href='#'", 'example.com']

for root, _, files in os.walk('src'):
    for file in files:
        if not (file.endswith('.tsx') or file.endswith('.ts')):
            continue
        path = os.path.join(root, file)
        txt = open(path, encoding='utf-8').read()

        for link in bad_links:
            if link in txt:
                errors.append(f'ERROR: Placeholder/Dead link ({link}) found in {path}')

        if '>🔧 Edit<' in txt or '📅 Daily Stamps' in txt:
            errors.append(f'ERROR: Untranslated English label found in {path}')

        for word in ng_medical:
            if word in txt:
                errors.append(f'ERROR: Medical claim NG word ("{word}") found in {path}')

        for i, line in enumerate(txt.splitlines(), 1):
            if 'console.log(' in line and not line.strip().startswith('//'):
                warnings.append(f'WARN: console.log found in {path} (line {i})')
            if 'TODO' in line or 'FIXME' in line:
                warnings.append(f'WARN: TODO/FIXME found in {path} (line {i})')

if warnings:
    print('--- WARNINGS (確認おすすめ) ---')
    for w in warnings:
        print(w)

if errors:
    print('--- ERRORS (修正必須) ---')
    for e in errors:
        print(e)
    sys.exit(1)

print('AUTO_QUALITY_GUARD_PASSED: All checks passed!')
