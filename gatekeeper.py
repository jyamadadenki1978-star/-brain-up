import os, sys, json, re

app_id = os.environ.get("APP_ID") or os.path.basename(os.getcwd()); MANIFEST = os.path.expanduser(f"./{('hugkids' if 'hug-kids' in app_id else app_id)}_manifest.json")
NG = ["TODO", "FIXME", "dummy", "ハリボテ", "SyncAuroraCanvas"]

def scan_files(d):
    res = {}
    for r, _, fs in os.walk(d):
        for f in fs:
            if f.endswith((".ts", ".tsx")):
                p = os.path.join(r, f)
                res[os.path.relpath(p, d)] = os.path.getsize(p)
    return res
def check_ng(d):
    errs = []
    for r, _, fs in os.walk(d):
        for f in fs:
            if f.endswith((".ts", ".tsx")):
                txt = open(os.path.join(r, f), errors="ignore").read()
                for w in NG:
                    if re.search(r"\b" + w + r"\b", txt):
                        errs.append(f"[手抜き/不正] {f}: {w}")
    return errs
d = sys.argv[1]
errs = check_ng(d)
cur = scan_files(d)
if "--sync" in sys.argv:
    if errs:
        print("🚨【台帳更新拒否】\n" + "\n".join(errs)); sys.exit(1)
    json.dump(cur, open(MANIFEST, "w"), indent=2)
    print("✅【正解台帳を更新完了】"); sys.exit(0)
base = json.load(open(MANIFEST))
for f, sz in base.items():
    if f not in cur: errs.append(f"[勝手な削除] {f}")
    elif cur[f] < sz * 0.8: errs.append(f"[大幅縮小] {f}")
if errs: print("🚨【鬼の門番：完全不合格】\n" + "\n".join(errs)); sys.exit(1)
print("✅【鬼の門番：全項目合格】")
