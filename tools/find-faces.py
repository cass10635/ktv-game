# /// script
# requires-python = ">=3.11"
# dependencies = [
#     # OpenCV 5 拿掉了 Haar 人臉偵測，所以固定用 4.x
#     "opencv-python-headless==4.14.0.94",
#     "numpy==2.5.5",
# ]
# ///
"""找出縮圖（從上方裁成正方形）會切到臉的成員圖，印出建議寫進 tools/thumb-crop.txt 的行。

用法：uv run tools/find-faces.py [檔名 ...]   不給檔名就檢查 images/ 全部
  已經寫在 thumb-crop.txt 的會跳過。
  偵測常抓錯（身體、背景、旁邊的人），印出來的只是建議：
  寫進 thumb-crop.txt、刪掉那張小圖、跑 bash tools/make-thumbs.sh，再親眼看新的小圖。
  偵測不到臉的也會列出來，要自己看。
"""
import os
import sys

import cv2

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
IMAGES = os.path.join(ROOT, "images")
CROPS = os.path.join(ROOT, "tools", "thumb-crop.txt")

done = set()
if os.path.exists(CROPS):
    done = {line.split()[0] for line in open(CROPS, encoding="utf-8") if line.strip()}

names = sys.argv[1:] or sorted(f for f in os.listdir(IMAGES) if f.endswith(".jpg"))
cascades = [cv2.CascadeClassifier(cv2.data.haarcascades + n) for n in (
    "haarcascade_frontalface_alt2.xml", "haarcascade_frontalface_default.xml", "haarcascade_profileface.xml")]

for f in names:
    f = os.path.basename(f)
    if f in done:
        continue
    im = cv2.imread(os.path.join(IMAGES, f))
    if im is None:
        print(f"# 讀不到 {f}")
        continue
    h, w = im.shape[:2]
    s = min(w, h)
    g = cv2.equalizeHist(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY))
    faces = []
    for c in cascades:
        faces = c.detectMultiScale(g, 1.1, 6, minSize=(int(s * 0.08),) * 2)
        if len(faces):
            break
    if not len(faces):
        print(f"# 偵測不到臉，自己看：{f}")
        continue
    x, y, fw, fh = max(faces, key=lambda r: r[2] * r[3])
    cut = w < h and y + fh * 1.2 > s          # 從上方裁的正方形裝不下臉（含下巴）
    tiny = fw < 0.15 * s                      # 全身照，臉太小：拉近
    if not (cut or tiny):
        continue
    side = 100 if not tiny else max(45, round(fw / 0.22 / s * 100))
    note = f"  # 偵測到 {len(faces)} 張臉，取最大的" if len(faces) > 1 else ""
    print(f"{f} {round((x + fw / 2) / w * 100)} {round((y + fh / 2) / h * 100)} {side}{note}")
