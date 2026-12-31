"""Regenerate the 4 flagship 6-step lesson GIFs and contact sheets with Pillow.
Each step lasts 6.5 s (15 smooth motion frames x 140 ms + 4400 ms reading hold = 39 s total).
Run manually on Windows with Segoe UI installed. Deployment embeds the saved artwork.
"""
from functools import lru_cache
from math import dist, hypot
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).parent
BG, PANEL, GRID, WHITE, FADE = '#0b2333', '#123348', '#244a60', '#f4fbff', '#a9c7d8'
A, B, C, GOLD, RED = '#5ce6b8', '#78bcff', '#c99bff', '#ffd074', '#ff8777'
W, H = 840, 560
STEPS = 6
MOTION_FRAMES = 10
FRAME_MS = 200
HOLD_MS = 4500  # 10 * 200 + 4500 = 6500 ms per step, 39000 ms total


@lru_cache(None)
def font(size):
    return ImageFont.truetype('seguisb.ttf', size)


def ease(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)


def text(x, y, s, c=WHITE, size=24, anchor='mm'):
    d.text((x, y), str(s), font=font(size), fill=c, anchor=anchor)


def circle(x, y, r, c, line=None, w=2):
    d.ellipse((x - r, y - r, x + r, y + r), fill=c, outline=line, width=w)


def mark(x, y, cls, r=12):
    if cls == 0:
        circle(x, y, r, A)
    elif cls == 1:
        d.polygon([(x - r, y + r), (x + r, y + r), (x, y - r - 2)], fill=B)
    else:
        d.polygon([(x, y - r - 2), (x + r + 1, y), (x, y + r + 2), (x - r - 1, y)], fill=C)


def header(i, title, t):
    d.rounded_rectangle((28, 16, 126, 56), 10, PANEL, outline=GOLD, width=2)
    text(77, 36, f'{i + 1} / {STEPS}', GOLD, 22)
    text(144, 36, title, WHITE, 26, 'lm')
    d.line((28, 68, 812, 68), GRID, 2)
    # 6-segment progress bar along bottom edge
    seg_w = (784 - 5 * 8) / STEPS
    for s in range(STEPS):
        x0 = 28 + s * (seg_w + 8)
        d.rounded_rectangle((x0, 542, x0 + seg_w, 550), 4, GRID)
        if s < i:
            d.rounded_rectangle((x0, 542, x0 + seg_w, 550), 4, A)
        elif s == i:
            fill_w = max(8, seg_w * max(0.08, t))
            d.rounded_rectangle((x0, 542, x0 + fill_w, 550), 4, GOLD)


def footer(s, sub=''):
    d.line((28, 476, 812, 476), GRID, 2)
    if sub:
        text(420, 498, s, GOLD, 23)
        text(420, 524, sub, FADE, 18)
    else:
        text(420, 508, s, GOLD, 24)


def food(x, y, k):
    if k == 'M':  # Bánh mì
        d.rounded_rectangle((x - 24, y - 13, x + 24, y + 13), 12, '#e29244')
        d.rounded_rectangle((x - 23, y - 13, x + 22, y + 7), 10, GOLD)
        for a in (-11, 0, 11):
            d.line((x + a, y - 11, x + a - 4, y - 3), '#b4652e', 3)
    elif k == 'S':  # Sữa
        d.polygon([(x - 13, y - 9), (x - 7, y - 19), (x + 8, y - 19), (x + 14, y - 9)], B)
        d.rectangle((x - 13, y - 9, x + 14, y + 16), WHITE)
        d.rectangle((x + 7, y - 9, x + 14, y + 16), B)
        d.rectangle((x - 13, y + 10, x + 7, y + 16), '#4a90db')
    elif k == 'B':  # Bơ
        d.rounded_rectangle((x - 19, y - 11, x + 19, y + 11), 6, '#ffe58f', outline='#d4a029', width=2)
        text(x, y, 'Bơ', BG, 16)
    else:  # Táo
        circle(x - 5, y + 3, 11, RED)
        circle(x + 5, y + 3, 11, RED)
        d.ellipse((x, y - 17, x + 13, y - 9), A)
        d.line((x, y - 5, x - 2, y - 14), GOLD, 2)


def draw_apriori(i, t):
    # 6 baskets with 4 items: M (Bánh mì), S (Sữa), B (Bơ), T (Táo)
    # Counts: M=4, S=5, B=3, T=2; minsup = 50% (3/6); minconf = 70%
    # Pairs from {M,S,B}: MS=3 (50%), MB=3 (50%), SB=2 (33% < 50% pruned!)
    # Rule M -> S: sup=3/6=50%, conf=3/4=75% (>=70%), Lift = 0.75 / (5/6) = 0.90 (< 1! Trap!)
    # Rule M -> B: sup=3/6=50%, conf=3/4=75% (>=70%), Lift = 0.75 / (3/6) = 1.50 (> 1! Positive!)
    rows = ['MSB', 'MS', 'MBT', 'MSB', 'ST', 'S']
    et = ease(t)
    titles = [
        'Quét CSDL 6 hóa đơn & đếm ứng viên L₁',
        'Cắt tỉa Apriori: loại Táo (2/6 < 50%)',
        'Nối L₁ → C₂ và đếm hỗ trợ các cặp ứng viên',
        'Sinh luật mạnh từ cặp đạt ngưỡng (minconf 70%)',
        'So sánh hai chiều luật: M → B vs B → M',
        'Kiểm định Lift: Luật mạnh ≠ Luật thú vị',
    ]
    header(i, titles[i], t)

    # Left table: 6 baskets
    cols = ((60, 'Giỏ'), (142, 'Bánh mì'), (232, 'Sữa'), (316, 'Bơ'), (398, 'Táo'))
    for x, lbl in cols:
        text(x, 96, lbl, FADE, 19)
    shown = 6 if i > 0 else max(1, int(et * 6.01))
    for j, row in enumerate(rows):
        y = 142 + j * 54
        if i == 0 and j >= shown:
            d.rounded_rectangle((32, y - 22, 444, y + 22), 10, '#0f2c3f')
            text(60, y, j + 1, GRID, 20)
            continue
        bg = PANEL
        if i == 2:
            if 'MB' in row:
                bg = '#14534d'
            elif 'MS' in row:
                bg = '#194569'
        elif i == 3:
            bg = '#14534d' if 'MS' in row else ('#5a4224' if 'M' in row else '#0f2c3f')
        elif i == 4:
            bg = '#14534d' if 'MB' in row else ('#5a4224' if 'M' in row else '#0f2c3f')
        elif i == 5:
            bg = '#14534d' if 'MB' in row else ('#194569' if 'MS' in row else '#0f2c3f')
        d.rounded_rectangle((32, y - 22, 444, y + 22), 10, bg)
        text(60, y, j + 1, WHITE, 20)
        for (x, _), k in zip(cols[1:], 'MSBT'):
            if k in row:
                if i == 1 and k == 'T' and et > 0.45:
                    food(x, y, k)
                    d.line((x - 16, y - 14, x + 16, y + 14), RED, 3)
                    d.line((x + 16, y - 14, x - 16, y + 14), RED, 3)
                else:
                    food(x, y, k)
            else:
                circle(x, y, 3, GRID)

    # Right panel
    d.rounded_rectangle((468, 86, 812, 460), 14, PANEL, outline=GRID, width=2)
    if i <= 1:
        text(640, 114, 'Tần suất từng món (L₁)', WHITE, 22)
        items = [('M', 'Bánh mì', 4), ('S', 'Sữa', 5), ('B', 'Bơ', 3), ('T', 'Táo', 2)]
        for idx, (k, lbl, _) in enumerate(items):
            y = 166 + idx * 72
            cnt = sum(k in r for r in rows[:shown]) if i == 0 else sum(k in r for r in rows)
            ok = cnt >= 3
            bar_c = A if (ok or i == 0) else RED
            text(490, y, lbl, WHITE if ok or i == 0 else RED, 21, 'lm')
            text(790, y, f'{cnt}/6', bar_c, 22, 'rm')
            d.rounded_rectangle((490, y + 18, 790, y + 34), 7, BG)
            frac = (cnt / 6) * (et if i == 1 else 1.0)
            if cnt > 0:
                d.rounded_rectangle((490, y + 18, 490 + int(300 * max(0.05, frac)), y + 34), 7, bar_c)
            if i == 1:
                d.line((640, y + 12, 640, y + 40), GOLD, 3)
        if i == 0:
            footer('Đếm số hóa đơn chứa mỗi món (mỗi giỏ tính tối đa 1 lần)',
                   'Cần minsup = 50% (≥ 3/6 giỏ) để giữ lại vào tập phổ biến L₁')
        else:
            footer('Loại Táo (2/6) → Mọi tập chứa Táo (MT, ST, BT…) bị cắt tỉa luôn!',
                   'Tính chất Apriori: tập con không phổ biến thì siêu tập không thể phổ biến')
    elif i == 2:
        text(640, 114, 'Cặp ứng viên C₂ từ L₁={M, S, B}', WHITE, 21)
        pairs = [('MS', 'Bánh mì & Sữa', 3, A), ('MB', 'Bánh mì & Bơ', 3, A), ('SB', 'Sữa & Bơ', 2, RED)]
        for idx, (_, lbl, cnt, col) in enumerate(pairs):
            y = 178 + idx * 92
            reveal = min(1.0, max(0.0, et * 3.0 - idx * 0.7))
            d.rounded_rectangle((488, y - 28, 792, y + 38), 10, BG, outline=col if reveal > 0.5 else GRID, width=2)
            text(504, y - 4, lbl, WHITE, 20, 'lm')
            badge = f'{cnt}/6 ({cnt * 100 // 6}%)' if reveal > 0.3 else '...'
            text(776, y - 4, badge, col if reveal > 0.3 else FADE, 20, 'rm')
            d.rounded_rectangle((504, y + 16, 776, y + 28), 6, PANEL)
            if reveal > 0:
                d.rounded_rectangle((504, y + 16, 504 + int(272 * (cnt / 6) * reveal), y + 28), 6, col)
            d.line((640, y + 12, 640, y + 32), GOLD, 2)
        footer('Giữ L₂ = {M,S} (50%) và {M,B} (50%) · Loại {S,B} (33%)',
               'Vì {S,B} bị loại nên bộ ba {M,S,B} cũng bị tỉa ngay, không cần quét C₃')
    elif i == 3:
        text(640, 114, 'Xét luật: Bánh mì → Sữa', WHITE, 22)
        circle(640, 244, 82, None, BG, 16)
        d.arc((558, 162, 722, 326), -90, -90 + 360 * 0.75 * et, A, 16)
        text(640, 236, '3 / 4', WHITE, 36)
        text(640, 272, '75%', A, 22)
        text(640, 368, 'Support = 3/6 = 50% (đạt)', A, 20)
        text(640, 404, 'Conf(M→S) = 3/4 = 75% (đạt)', GOLD, 20)
        footer('Confidence chia cho số giỏ chứa vế trái (4 giỏ có Bánh mì)',
               'Giỏ 3 có Bánh mì nhưng không có Sữa → 3/4 = 75% đạt luật mạnh')
    elif i == 4:
        text(640, 114, 'Đảo chiều luật: M → B vs B → M', WHITE, 21)
        boxes = [
            ('Bánh mì → Bơ', '3 / 4 = 75%', 0.75, B, 194),
            ('Bơ → Bánh mì', '3 / 3 = 100%', 1.00, A, 314),
        ]
        for lbl, val, frac, col, y in boxes:
            d.rounded_rectangle((488, y - 42, 792, y + 44), 12, BG, outline=col, width=2)
            text(504, y - 16, lbl, WHITE, 21, 'lm')
            text(776, y - 16, val, col, 21, 'rm')
            d.rounded_rectangle((504, y + 12, 776, y + 28), 7, PANEL)
            d.rounded_rectangle((504, y + 12, 504 + int(272 * frac * et), y + 28), 7, col)
        text(640, 412, 'Cùng Support 50%, khác Confidence!', GOLD, 18)
        footer('Confidence KHÔNG đối xứng khi hai món có tần suất khác nhau',
               'Mua Bơ chắc chắn có Bánh mì (100%), chiều ngược lại chỉ 75%')
    else:
        text(640, 114, 'So sánh Lift = Conf(X→Y) / P(Y)', WHITE, 20)
        cards = [
            ('Bánh mì → Sữa', '0,75 ÷ (5/6) = 0,90', 'Lift < 1 · Tương quan âm!', RED, 200),
            ('Bánh mì → Bơ', '0,75 ÷ (3/6) = 1,50', 'Lift > 1 · Cộng hưởng tốt (đạt)', A, 336),
        ]
        for idx, (lbl, formula, verdict, col, y) in enumerate(cards):
            show = min(1.0, max(0.0, et * 2.2 - idx * 0.45))
            d.rounded_rectangle((486, y - 48, 794, y + 52), 12, BG, outline=col if show > 0.3 else GRID, width=2)
            text(640, y - 24, lbl, WHITE, 21)
            if show > 0.2:
                text(640, y + 4, formula, GOLD, 20)
                text(640, y + 32, verdict, col, 18)
        footer('Cả hai đều có Conf = 75%, nhưng M→S có Lift = 0,90 (< 1) vì Sữa quá phổ biến!',
               'Luôn kiểm tra Lift để tránh bẫy “luật mạnh nhưng không thú vị”')


def draw_knn(i, t):
    # 3 classes in 2D: A (circle, mint), B (triangle, blue), C (diamond, purple)
    # Test point X at (0, 0). Equal Euclidean scale: 52 px/unit.
    # Nearest distances from (0,0):
    # 1: (-1, 0) cls B -> d = 1.00
    # 2: (1, 1)  cls A -> d = 1.41 (sqrt 2)
    # 3: (0, -2) cls A -> d = 2.00
    # 4: (2, -1) cls C -> d = 2.24 (sqrt 5)
    # 5: (2, 1)  cls C -> d = 2.24 (sqrt 5)
    # -> k=1: B (1 phiếu)
    # -> k=2: hòa 1 B – 1 A → chọn gần hơn (B, d=1)
    # -> k=3: 2 A, 1 B, 0 C → chọn A!
    # -> k=5: 2 A, 1 B, 2 C → hòa A và C! Khoảng cách tổng A (3,41) < C (4,47) → chọn A!
    et = ease(t)
    titles = [
        'Không gian 3 lớp A, B, C & điểm mới X',
        'Đo khoảng cách Euclid d = √(Δx² + Δy²) tới mọi điểm',
        'Với k = 1: chỉ 1 láng giềng gần nhất → Lớp B',
        'Với k = 3: mở rộng vòng tròn lấy 3 điểm → Lớp A',
        'Với k = 5: xuất hiện lớp C, hòa 2 A – 2 C!',
        'Tổng kết: vai trò chọn k & phá hòa theo khoảng cách',
    ]
    header(i, titles[i], t)

    cx, cy, sc = 310, 274, 48
    def pos(x, y):
        return cx + sc * x, cy - sc * y

    pts = [
        (-1, 0, 1),   # d = 1.00 B
        (1, 1, 0),    # d = 1.41 A
        (0, -2, 0),   # d = 2.00 A
        (2, -1, 2),   # d = 2.24 C
        (2, 1, 2),    # d = 2.24 C
        (-3, 1, 1),   # d = 3.16 B
        (-2, -2, 1),  # d = 2.83 B
        (3, 2, 0),    # d = 3.61 A
        (4, -1, 2),   # d = 4.12 C
        (-4, -1, 1),  # d = 4.12 B
        (1, 3, 0),    # d = 3.16 A
        (3, -3, 2),   # d = 4.24 C
        (-3, 3, 1),   # d = 4.24 B
        (-1, -3, 0),  # d = 3.16 A
    ]
    pts.sort(key=lambda p: hypot(p[0], p[1]))
    assert [p[2] for p in pts[:5]] == [1, 0, 0, 2, 2]

    # Grid panel on left
    d.rounded_rectangle((28, 84, 578, 462), 14, '#091d2b', outline=GRID, width=2)
    for gx in range(-5, 6):
        for gy in range(-3, 4):
            circle(*pos(gx, gy), 2, GRID)
    d.line((cx - 5 * sc, cy, cx + 5 * sc, cy), '#1a384c', 1)
    d.line((cx, cy - 3 * sc, cx, cy + 3 * sc), '#1a384c', 1)

    # Search radius circle for k=1, k=3, k=5
    if i == 2:
        r = 1.08 * sc * et
        circle(cx, cy, r, '#133749', B, 3)
    elif i == 3:
        r = (1.08 + (2.06 - 1.08) * et) * sc
        circle(cx, cy, r, '#133749', A, 3)
    elif i >= 4:
        r = (2.06 + (2.34 - 2.06) * (et if i == 4 else 1.0)) * sc
        circle(cx, cy, r, '#133749', GOLD, 3)

    active_k = {0: 0, 1: len(pts), 2: 1, 3: 3, 4: 5, 5: 5}[i]
    for idx, (x, y, cls) in enumerate(pts):
        u, v = pos(x, y)
        if i == 1:
            f = et
            d.line((cx, cy, cx + (u - cx) * f, cy + (v - cy) * f), FADE if idx < 5 else GRID, 2 if idx < 5 else 1)
        elif i >= 2 and idx < active_k:
            d.line((cx, cy, u, v), [A, B, C][cls], 2)
            circle(u, v, 19, BG, WHITE, 2)
        mark(u, v, cls, 11)

    # Draw test point X
    x_col = GOLD
    x_lbl = 'X'
    if i == 2 and et > 0.6:
        x_col, x_lbl = B, 'B'
    elif i == 3 and et > 0.6:
        x_col, x_lbl = A, 'A'
    elif i == 5 and et > 0.5:
        x_col, x_lbl = A, 'A'
    circle(cx, cy, 20, x_col, WHITE, 2)
    text(cx, cy - 1, x_lbl, BG, 23)

    # Right side scoreboard panel
    d.rounded_rectangle((596, 84, 812, 462), 14, PANEL, outline=GRID, width=2)
    text(704, 112, 'Bảng theo dõi', WHITE, 21)
    # Legend
    for idx, (lbl, col) in enumerate([('Lớp A', A), ('Lớp B', B), ('Lớp C', C)]):
        y = 148 + idx * 32
        mark(626, y, idx, 8)
        text(648, y, lbl, col, 18, 'lm')

    d.line((612, 240, 796, 240), GRID, 2)
    if i == 0:
        text(704, 278, '14 mẫu đã nhãn', WHITE, 19)
        text(704, 310, '3 lớp: A, B, C', GOLD, 19)
        text(704, 352, 'Cần dự đoán X', FADE, 18)
        text(704, 382, '(học lười: không', FADE, 17)
        text(704, 408, 'tạo hàm trước)', FADE, 17)
        footer('k-NN là phân lớp đa lớp tự nhiên (mọi số lớp A, B, C…)',
               'Không có bước huấn luyện phức tạp — lưu dữ liệu và đo khoảng cách khi dự đoán')
    elif i == 1:
        text(704, 268, '5 điểm gần nhất:', GOLD, 18)
        top5 = [('1. B', 'd = 1,00', B), ('2. A', 'd = 1,41', A), ('3. A', 'd = 2,00', A),
                ('4. C', 'd = 2,24', C), ('5. C', 'd = 2,24', C)]
        for idx, (nm, dv, col) in enumerate(top5):
            if et * 5.2 > idx:
                y = 300 + idx * 29
                text(622, y, nm, col, 18, 'lm')
                text(786, y, dv, WHITE, 18, 'rm')
        footer('Sắp xếp toàn bộ mẫu theo khoảng cách tăng dần từ X',
               'Nhớ chuẩn hóa đặc trưng trước để thang đo lớn không lấn át thang đo nhỏ')
    elif i == 2:
        text(704, 282, 'k = 1', GOLD, 26)
        text(704, 326, 'A: 0   B: 1   C: 0', WHITE, 19)
        text(704, 372, 'Kết quả: Lớp B', B, 22)
        text(704, 412, '(Nhạy với nhiễu!)', RED, 17)
        footer('k = 1 chỉ tin đúng 1 điểm gần nhất (d = 1,00) → gán nhãn B',
               'k quá nhỏ dễ bị nhiễu cục bộ làm đổi nhãn')
    elif i == 3:
        text(704, 282, 'k = 3', GOLD, 26)
        text(704, 326, 'A: 2   B: 1   C: 0', WHITE, 19)
        text(704, 372, 'Kết quả: Lớp A', A, 22)
        text(704, 412, 'Đa số 2/3 phiếu', FADE, 17)
        footer('Tăng k = 3: gom thêm hai điểm A (1,41 & 2,00) → A thắng 2–1',
               'Nhãn của X đổi từ B sang A khi thay đổi k!')
    elif i == 4:
        text(704, 276, 'k = 5', GOLD, 26)
        text(704, 316, 'A: 2 · B: 1 · C: 2', WHITE, 19)
        text(704, 356, 'Hòa 2 phiếu A & C!', GOLD, 19)
        text(704, 392, 'Σd(A) = 3,41', A, 18)
        text(704, 420, 'Σd(C) = 4,47', C, 18)
        footer('Với 3 lớp, ngay cả k lẻ (k = 5) vẫn có thể xảy ra hòa phiếu (2–2–1)!',
               'Slide cô Quỳnh (tr. 66): khi hòa, ưu tiên lớp có tổng khoảng cách nhỏ hơn')
    else:
        text(704, 274, 'So sánh theo k:', GOLD, 19)
        text(704, 312, 'k = 1  →  B', B, 20)
        text(704, 348, 'k = 3  →  A (2–1)', A, 20)
        text(704, 384, 'k = 5  →  A (gần hơn)', A, 19)
        text(704, 424, 'k nhỏ: nhiễu · lớn: mờ', FADE, 16)
        footer('Tổng kết k-NN: k là số láng giềng (không phải số lớp)',
               'Chọn k hợp lý qua tập xác thực; dùng tổng khoảng cách để phá hòa')


def draw_kmeans(i, t):
    # 3 clusters (A, B, C) in 2D space (18 points).
    # Initial centroids intentionally slightly shifted so points move between clusters in iter 2!
    # Step 1: 18 unlabeled points + pick k=3 initial centroids
    # Step 2: Assignment 1 (points colored by nearest initial centroid)
    # Step 3: Update centroids to cluster means (arrows from old -> new)
    # Step 4: Assignment 2 (boundary points switch clusters!)
    # Step 5: Update centroids 2 & verify convergence (no point changes -> STOP)
    # Step 6: Choosing k with Elbow curve (SSE vs k=1..5)
    et = ease(t)
    titles = [
        'Khởi tạo k = 3 tâm cụm trên 18 điểm dữ liệu',
        'Vòng 1 · Gán mỗi điểm về tâm gần nhất (Euclid)',
        'Vòng 1 · Dời 3 tâm về trung bình tọa độ cụm',
        'Vòng 2 · Gán lại cụm: các điểm biên đổi cụm!',
        'Vòng 2 · Cập nhật tâm & hội tụ (không đổi cụm)',
        'Chọn số cụm k bằng phương pháp khuỷu tay (Elbow)',
    ]
    header(i, titles[i], t)

    points = [
        # Cluster A (bottom-left)
        (1, 1), (1, 3), (2, 2), (2, 4), (3, 1), (3, 3),
        # Cluster B (top-right)
        (6, 5), (7, 6), (8, 5), (8, 7), (9, 6), (7, 4),
        # Cluster C (bottom-right)
        (6, 1), (7, 2), (8, 1), (8, 3), (9, 2), (5, 2),
    ]
    def assign(cs):
        return [min(range(3), key=lambda k: dist(p, cs[k])) for p in points]
    def update(asgn):
        return [
            tuple(sum(p[ax] for p, g in zip(points, asgn) if g == k) / asgn.count(k) for ax in (0, 1))
            for k in range(3)
        ]

    c0 = [(1.0, 1.0), (5.0, 2.0), (9.0, 6.0)]
    a0 = assign(c0)
    c1 = update(a0)
    a1 = assign(c1)
    c2 = update(a1)
    a2 = assign(c2)
    # Verify genuine reassignment happened between round 1 and round 2, then converges
    switched = [idx for idx, (u, v) in enumerate(zip(a0, a1)) if u != v]
    assert len(switched) >= 2 and a2 == a1, (switched, a1, a2)

    cols = [A, B, C]
    if i < 5:
        d.rounded_rectangle((28, 84, 594, 462), 14, '#091d2b', outline=GRID, width=2)
        def pos(p):
            return 74 + (p[0] - 0.5) * 54, 434 - (p[1] - 0.5) * 48

        for gx in range(1, 10):
            for gy in range(1, 8):
                circle(*pos((gx, gy)), 2, GRID)

        if i == 0:
            cur_c = c0
            cur_a = None
        elif i == 1:
            cur_c = c0
            cur_a = a0
        elif i == 2:
            cur_c = [(c0[k][0] + (c1[k][0] - c0[k][0]) * et, c0[k][1] + (c1[k][1] - c0[k][1]) * et) for k in range(3)]
            cur_a = a0
        elif i == 3:
            cur_c = c1
            cur_a = a1
        else:
            cur_c = [(c1[k][0] + (c2[k][0] - c1[k][0]) * et, c1[k][1] + (c2[k][1] - c1[k][1]) * et) for k in range(3)]
            cur_a = a1

        # Draw edges and points
        for idx, p in enumerate(points):
            x, y = pos(p)
            if i == 0:
                circle(x, y, 9, FADE)
            else:
                g = cur_a[idx]
                if i == 1 and et * len(points) < idx:
                    circle(x, y, 9, FADE)
                    continue
                if i == 3 and idx in switched and et < 0.45:
                    g = a0[idx]
                cx_p, cy_p = pos(cur_c[g])
                d.line((x, y, cx_p, cy_p), '#2a5a6e' if i != 3 or idx not in switched else GOLD, 2)
                if i == 3 and idx in switched and et >= 0.45:
                    circle(x, y, 16, BG, GOLD, 2)
                mark(x, y, g, 9)

        # Draw centroids & trails
        for k in range(3):
            x, y = pos(cur_c[k])
            if i in (2, 4):
                ox, oy = pos(c0[k] if i == 2 else c1[k])
                d.line((ox, oy, x, y), GOLD, 3)
                circle(ox, oy, 5, BG, GOLD, 2)
            r = 16 if i > 0 else 16 + int(8 * (1 - et))
            circle(x, y, r, BG, cols[k], 3)
            d.line((x - 7, y - 7, x + 7, y + 7), WHITE, 3)
            d.line((x - 7, y + 7, x + 7, y - 7), WHITE, 3)

        # Right status panel
        d.rounded_rectangle((610, 84, 812, 462), 14, PANEL, outline=GRID, width=2)
        text(711, 112, 'Trạng thái 3 cụm', WHITE, 20)
        counts = [0, 0, 0] if cur_a is None else [cur_a.count(k) for k in range(3)]
        for k, nm in enumerate(['Cụm A', 'Cụm B', 'Cụm C']):
            y = 166 + k * 78
            d.rounded_rectangle((626, y - 24, 796, y + 36), 10, BG, outline=cols[k], width=2)
            mark(646, y - 4, k, 8)
            text(666, y - 4, nm, cols[k], 19, 'lm')
            cnt_txt = f'{counts[k]} điểm' if cur_a is not None else '—'
            text(784, y - 4, cnt_txt, WHITE, 17, 'rm')
            cx_v, cy_v = cur_c[k]
            text(711, y + 20, f'tâm ({cx_v:.1f}; {cy_v:.1f})', FADE, 15)

        sse = sum(dist(p, cur_c[g]) ** 2 for p, g in zip(points, cur_a)) if cur_a is not None else 0
        if i > 0:
            text(711, 412, f'SSE ≈ {sse:.1f}', GOLD, 22)
            text(711, 440, 'tổng bình phương', FADE, 15)

        footers = [
            ('18 điểm chưa nhãn · Đặt k = 3 tâm ban đầu (dấu ×)', 'Khởi tạo tốt (xa nhau) giúp tránh rơi vào cực tiểu cục bộ'),
            (f'Vòng 1: Cụm A={a0.count(0)}, B={a0.count(1)}, C={a0.count(2)} điểm', 'Điểm dữ liệu đứng yên; mỗi điểm nối về tâm gần nhất'),
            ('Tính trung bình tọa độ (x̄, ȳ) từng cụm → dời 3 dấu ×', 'SSE giảm sau mỗi bước cập nhật tâm'),
            (f'{len(switched)} điểm (vòng vàng) đổi cụm sang tâm mới gần hơn!', 'Cập nhật lại phân hoạch: A={0}, B={1}, C={2}'.format(a1.count(0), a1.count(1), a1.count(2))),
            ('Cập nhật tâm lần 2 → gán lại không còn điểm đổi cụm: DỪNG!', f'K-means hội tụ ổn định: A={a1.count(0)}, B={a1.count(1)}, C={a1.count(2)} điểm'),
        ]
        footer(*footers[i])
    else:
        # Step 6: Elbow plot comparing SSE for k=1..5
        d.rounded_rectangle((46, 88, 530, 456), 14, '#091d2b', outline=GRID, width=2)
        d.line((108, 124, 108, 404), FADE, 2)
        d.line((108, 404, 496, 404), FADE, 2)
        text(76, 134, 'SSE', FADE, 18)
        text(294, 444, 'Số cụm k', FADE, 17)
        # Real-like SSE values for this 3-cluster dataset
        ks = [(1, 218), (2, 86), (3, 28), (4, 21), (5, 16)]
        def epos(k, val):
            return 102 + k * 74, 396 - int(val / 240 * 244)
        pts_e = [epos(k, v) for k, v in ks]
        n_show = max(1, int(et * len(ks) + 0.99))
        for j in range(n_show - 1):
            d.line((*pts_e[j], *pts_e[j + 1]), A, 4)
        for j in range(n_show):
            kx, ky = pts_e[j]
            k_val, sse_val = ks[j]
            is_elbow = k_val == 3
            circle(kx, ky, 11 if is_elbow else 8, GOLD if is_elbow else B, WHITE, 2)
            text(kx, 420, f'k={k_val}', GOLD if is_elbow else FADE, 17)
            text(kx, ky - 22, str(sse_val), GOLD if is_elbow else WHITE, 18)
        if et > 0.65:
            kx, ky = pts_e[2]
            circle(kx, ky, 22, None, GOLD, 3)
            d.line((kx + 18, ky - 18, kx + 48, ky - 62), GOLD, 2)
            text(kx + 82, ky - 80, 'Khuỷu tay k = 3', GOLD, 20)

        d.rounded_rectangle((554, 88, 812, 456), 14, PANEL, outline=GRID, width=2)
        text(683, 122, 'Vì sao chọn k = 3?', GOLD, 21)
        notes = [
            ('k = 1 → 2', 'SSE giảm mạnh 132'),
            ('k = 2 → 3', 'SSE giảm mạnh 58'),
            ('k = 3 → 4', 'Chỉ giảm thêm 7'),
            ('k = 4 → 5', 'Chỉ giảm thêm 5'),
        ]
        for idx, (a_txt, b_txt) in enumerate(notes):
            y = 180 + idx * 66
            col = A if idx < 2 else FADE
            d.rounded_rectangle((572, y - 22, 794, y + 32), 9, BG, outline=col if idx == 1 else GRID, width=2)
            text(683, y - 5, a_txt, col, 18)
            text(683, y + 17, b_txt, WHITE if idx < 2 else FADE, 16)
        footer('Khi tăng k, SSE luôn giảm — tìm điểm “khuỷu tay” nơi độ giảm chậm hẳn lại',
               'Kết hợp Elbow và hệ số Silhouette để chọn số cụm k tin cậy')


def draw_self(i, t):
    # 2D Semi-supervised Self-Training with 3 classes (A, B, C)
    # 1 labeled anchor per class (3 real labels L) + 10 unlabeled samples (U)
    # Step 1: Small labeled set L (3 samples: A, B, C) & large unlabeled pool U (10 samples)
    # Step 2: Train initial classifier on L -> initial decision boundaries
    # Step 3: Score confidence on U -> highlight high-confidence points (>= 80%)
    # Step 4: Round 1 pseudo-labeling (add 3 confident samples with double rings) & retrain
    # Step 5: Round 2 pseudo-labeling (add 4 more samples) -> boundaries settle around true clusters
    # Step 6: Hold out ambiguous border samples & warn about confirmation bias (lan sai!)
    et = ease(t)
    titles = [
        'Tập nhãn thật L nhỏ (3 lớp A, B, C) & tập U chưa nhãn',
        'Huấn luyện bộ phân lớp ban đầu chỉ từ tập nhãn thật L',
        'Chấm độ tin cậy trên U · Lọc mẫu vượt ngưỡng 80%',
        'Vòng 1 · Gán nhãn giả (vòng kép) & huấn luyện lại',
        'Vòng 2 · Mở rộng nhãn giả, biên phân tách ổn định hơn',
        'Dừng & giữ mẫu mơ hồ · Cảnh báo lỗi lan truyền',
    ]
    header(i, titles[i], t)

    # Coordinate frame on left
    d.rounded_rectangle((28, 84, 578, 462), 14, '#091d2b', outline=GRID, width=2)
    def pos(x, y):
        return 66 + x * 48, 428 - y * 44

    # 3 real labeled anchors (well spaced)
    labeled = [
        (1.2, 6.1, 0),  # A top-left
        (9.0, 6.1, 1),  # B top-right
        (5.1, 1.2, 2),  # C bottom-center
    ]
    # Unlabeled points: (x, y, true_cls, round_added, conf_txt)  round_added: 1, 2, or 0 (held out)
    unlabeled = [
        (2.6, 6.2, 0, 1, '91%'),
        (1.3, 4.4, 0, 2, '85%'),
        (3.4, 5.0, 0, 2, '82%'),
        (7.6, 6.2, 1, 1, '90%'),
        (8.9, 4.4, 1, 2, '86%'),
        (6.8, 5.0, 1, 2, '81%'),
        (3.9, 1.8, 2, 1, '89%'),
        (6.3, 1.8, 2, 2, '84%'),
        (5.1, 4.1, 0, 0, '52%'),  # Ambiguous center!
        (3.8, 3.3, 2, 0, '56%'),  # Ambiguous border!
    ]
    cols = [A, B, C]

    # Decision boundary lines (Voronoi-like 3-way split meeting at center)
    if i >= 1:
        # Center shifts slightly as pseudo-labels pull class prototypes toward true densities
        cx0, cy0 = (5.15, 4.35)
        cx1, cy1 = (5.05, 4.05)
        cx2, cy2 = (4.95, 3.85)
        if i <= 2:
            mx, my = cx0, cy0
        elif i == 3:
            mx, my = cx0 + (cx1 - cx0) * et, cy0 + (cy1 - cy0) * et
        else:
            mx, my = cx1 + (cx2 - cx1) * (et if i == 4 else 1.0), cy1 + (cy2 - cy1) * (et if i == 4 else 1.0)
        pm = pos(mx, my)
        p_top = pos(mx, 7.6)
        p_bl = pos(0.2, my - 2.3)
        p_br = pos(9.9, my - 2.2)
        if i == 1:
            for end in (p_top, p_bl, p_br):
                d.line((pm[0], pm[1], pm[0] + (end[0] - pm[0]) * et, pm[1] + (end[1] - pm[1]) * et), GOLD, 2)
        else:
            for end in (p_top, p_bl, p_br):
                d.line((*pm, *end), '#4f7a91', 2)

    # Draw unlabeled points
    for x, y, cls, rnd, conf in unlabeled:
        u, v = pos(x, y)
        accepted = (rnd == 1 and i >= 3) or (rnd == 2 and i >= 4)
        scoring_now = (i == 2 and rnd == 1) or (i == 3 and rnd == 2)
        if accepted:
            circle(u, v, 17, BG, cols[cls], 2)
            circle(u, v, 22, None, cols[cls], 2)  # Double ring = pseudo-label
            mark(u, v, cls, 8)
            if (i == 3 and rnd == 1) or (i == 4 and rnd == 2):
                text(u, v - 30, conf, GOLD, 15)
        else:
            is_amb = (rnd == 0 and i == 5)
            outline = RED if is_amb else (GOLD if scoring_now and et > 0.35 else FADE)
            circle(u, v, 15, PANEL, outline, 3 if is_amb or scoring_now else 2)
            text(u, v - 1, '?', RED if is_amb else WHITE, 19)
            if i == 2 and et > 0.35:
                text(u, v - 25, conf, GOLD if rnd == 1 else FADE, 15)
            elif is_amb:
                text(u, v - 25, conf, RED, 16)

    # Draw real labeled anchors (solid bright ring)
    for x, y, cls in labeled:
        u, v = pos(x, y)
        circle(u, v, 19, BG, cols[cls], 3)
        mark(u, v, cls, 10)
        ly = v - 32 if cls < 2 else v + 30
        text(u, ly, ['Nhãn A', 'Nhãn B', 'Nhãn C'][cls], cols[cls], 15)

    # Right info panel
    d.rounded_rectangle((596, 84, 812, 462), 14, PANEL, outline=GRID, width=2)
    text(704, 112, 'Chu trình lặp', WHITE, 20)
    l_cnt = 3
    p_cnt = 0 if i < 3 else (3 if i == 3 else 8)
    u_cnt = 10 - p_cnt
    stats = [
        ('Nhãn thật (L)', f'{l_cnt} mẫu', A),
        ('Nhãn giả (vòng kép)', f'{p_cnt} mẫu', GOLD),
        ('Chưa nhãn (U)', f'{u_cnt} mẫu', FADE),
    ]
    for idx, (lbl, val, col) in enumerate(stats):
        y = 160 + idx * 60
        d.rounded_rectangle((612, y - 20, 796, y + 26), 9, BG, outline=GRID, width=1)
        text(624, y - 4, lbl, FADE, 14, 'lm')
        text(624, y + 14, val, col, 18, 'lm')

    d.line((612, 336, 796, 336), GRID, 2)
    tips = [
        ('Bước 1', 'Gán nhãn thủ công\nrất tốn chi phí'),
        ('Bước 2', 'Học mô hình θ₀\ntừ 3 mẫu thật'),
        ('Bước 3', 'Chọn mẫu đạt\nđộ tin cậy ≥ 80%'),
        ('Bước 4', 'Nạp 3 nhãn giả\n→ cập nhật biên'),
        ('Bước 5', 'Thêm 5 nhãn giả\n→ biên khớp cụm'),
        ('Cảnh báo', 'Nhãn giả sai sẽ\nlan sang vòng sau!'),
    ]
    t_head, t_body = tips[i]
    text(704, 360, t_head, RED if i == 5 else GOLD, 19)
    for idx, line in enumerate(t_body.split('\n')):
        text(704, 392 + idx * 24, line, WHITE, 16)

    footers = [
        ('Học bán giám sát kết hợp ít nhãn thật (L) + nhiều dữ liệu chưa nhãn (U)',
         'Minh họa đa lớp A, B, C trong không gian 2 chiều'),
        ('Dựng bộ phân lớp ban đầu từ L → tạo 3 vùng quyết định sơ khởi',
         'Chỉ có 3 mẫu nên biên ban đầu còn rất thô'),
        ('Chấm xác suất dự đoán trên U: 3 điểm gần tâm vượt ngưỡng ≥ 80%',
         'Hai điểm ở vùng giao biên chỉ đạt 52%–56% nên chưa gán nhãn'),
        ('Vòng 1: Thêm 3 mẫu tự tin nhất (vòng kép) vào tập huấn luyện và học lại',
         'Vòng kép phân biệt nhãn giả với nhãn thật (vòng đơn)'),
        ('Vòng 2: Mô hình mới tự tin hơn → tiếp tục gán thêm 5 mẫu vùng trong',
         'Biên quyết định dịch chuyển sát cấu trúc tự nhiên của 3 cụm'),
        ('Dừng khi không còn mẫu ≥ 80%: giữ 2 điểm đỏ mơ hồ để chuyên gia kiểm tra',
         'Lưu ý: không dùng nhãn giả làm tập test; nhãn giả sai sớm dễ gây lan sai'),
    ]
    footer(*footers[i])


if __name__ == '__main__':
    for key, fn in [('apriori', draw_apriori), ('knn', draw_knn), ('kmeans', draw_kmeans), ('self', draw_self)]:
        frames = []
        sheet = Image.new('RGB', (W, STEPS * H))
        for step in range(STEPS):
            for n in range(MOTION_FRAMES + 1):
                im = Image.new('RGB', (W, H), BG)
                d = ImageDraw.Draw(im)
                fn(step, n / MOTION_FRAMES)
                frames.append(im)
            sheet.paste(im, (0, H * step))
        palette = sheet.quantize(160, dither=Image.Dither.NONE)
        frames = [im.quantize(palette=palette, dither=Image.Dither.NONE) for im in frames]
        for step in range(STEPS):
            sheet.paste(frames[(MOTION_FRAMES + 1) * step + MOTION_FRAMES].convert('RGB'), (0, H * step))
        sheet.quantize(256, dither=Image.Dither.NONE).save(ROOT / (key + '.png'), optimize=True)
        durations = ([FRAME_MS] * MOTION_FRAMES + [HOLD_MS]) * STEPS
        frames[0].save(
            ROOT / (key + '.gif'),
            save_all=True,
            append_images=frames[1:],
            duration=durations,
            loop=0,
            disposal=1,
            optimize=True,
        )
        print(f'Rendered {key}.gif ({len(frames)} frames, {sum(durations)/1000:.1f}s) + {key}.png')
