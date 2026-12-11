#!/usr/bin/env python3
# VOICEVOX(Mac で起動中のアプリ)を使って、字幕の読み(captions_*.json の yomi)を音声ファイルにする。
# 使い方:  VOICEVOX を起動したまま、ターミナルで
#   python3 gen_tts.py captions_r11.json
# できるもの: out/<id>.m4a(AAC 32kbps モノラル)と out/durations.json(各音声の秒数)
import json, os, sys, subprocess, urllib.request, urllib.parse, wave

ENGINE = "http://127.0.0.1:50021"
SPEAKER_NAME = "夜語トバリ"
STYLE_NAME = os.environ.get("STYLE", "")   # 空なら最初のスタイル。例: STYLE=明るい python3 gen_tts.py ...
SPEED = float(os.environ.get("SPEED", "1.1"))  # 話す速さ(1.0 が標準)

def get(path):
    with urllib.request.urlopen(ENGINE + path) as r: return json.load(r)

def post(path, body=None, raw=False):
    data = json.dumps(body).encode() if body is not None else b""
    req = urllib.request.Request(ENGINE + path, data=data, method="POST", headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req) as r: return r.read() if raw else json.load(r)

def find_speaker():
    sp = [s for s in get("/speakers") if s["name"] == SPEAKER_NAME]
    if not sp: sys.exit(SPEAKER_NAME + " が見つかりません。VOICEVOX でこの声を一度選んで、ダウンロードしてください。")
    styles = sp[0]["styles"]
    print("スタイル:", ", ".join(s["name"] for s in styles))
    st = next((s for s in styles if s["name"] == STYLE_NAME), styles[0])
    print("使うスタイル:", st["name"], "(id", st["id"], ")")
    return st["id"]

def main():
    caps = json.load(open(sys.argv[1], encoding="utf-8"))
    try: sid = find_speaker()
    except OSError: sys.exit("VOICEVOX に接続できません。VOICEVOX を起動してから、もう一度実行してください。")
    os.makedirs("out", exist_ok=True)
    dur = {}
    for i, c in enumerate(caps):
        q = post("/audio_query?" + urllib.parse.urlencode({"text": c["yomi"], "speaker": sid}))
        q["speedScale"] = SPEED
        q["outputSamplingRate"] = 24000
        wav = post("/synthesis?speaker=%d" % sid, q, raw=True)
        wp = "out/%s.wav" % c["id"]
        open(wp, "wb").write(wav)
        with wave.open(wp) as w: dur[c["id"]] = round(w.getnframes() / w.getframerate(), 2)
        subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "32000", "-c", "1", wp, "out/%s.m4a" % c["id"]], check=True)
        os.remove(wp)
        print("%d/%d %s %.1f秒" % (i + 1, len(caps), c["id"], dur[c["id"]]))
    json.dump(dur, open("out/durations.json", "w"), ensure_ascii=False, indent=1)
    print("できました: out フォルダを zip にして送ってください。")

main()
