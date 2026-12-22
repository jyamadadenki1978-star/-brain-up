import sys, glob

errors = []
app = open('src/App.tsx', encoding='utf-8').read()
if app.count('<SafetyAndUniversalHub') > 1:
    errors.append('ERROR: SafetyAndUniversalHub is duplicated in App.tsx!')

for path in glob.glob('src/*.tsx') + glob.glob('src/*.ts'):
    txt = open(path, encoding='utf-8').read()
    if 'https://' + 'github.io"' in txt or "https://" + "github.io'" in txt:
        errors.append(f'ERROR: Placeholder github.io URL found in {path}')
    if '>🔧 Edit<' in txt or '📅 Daily Stamps' in txt:
        errors.append(f'ERROR: Untranslated English label found in {path}')


mc_txt = open('src/MamaChat.tsx', encoding='utf-8').read()
if 'ref={chatScrollRef} className="chat-window"' not in mc_txt:
    errors.append('ERROR: chat-window is missing chatScrollRef in MamaChat.tsx!')


if app.count('<AngerAndSocialDojo') != 2:
    errors.append(f'ERROR: Expected 2 AngerAndSocialDojo instances in App.tsx, found {app.count("<AngerAndSocialDojo")}')

if errors:
    for e in errors:
        print(e)
    sys.exit(1)
print('AUTO_QUALITY_GUARD_PASSED: 0 duplicates, 0 placeholder URLs, 0 untranslated labels.')
