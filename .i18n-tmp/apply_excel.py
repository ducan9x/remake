#!/usr/bin/env python3
import json
from pathlib import Path
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1]
TMP = Path(__file__).resolve().parent

maps = {}
for p in sorted(TMP.glob("vi_*.json")):
    if p.name.startswith("vi_part"):
        continue
    maps.update(json.loads(p.read_text(encoding="utf-8")))

# Keep donor nicknames inside thanks comments.
maps["我是嘉然小姐的狗"] = "Tôi là chó của tiểu thư 嘉然"
maps["人活着就是为了小忍！！"] = "Người ta sống là vì 小忍!!"
maps["“愿和憨憨的一生可以“白头偕老”最后可以在“睡梦中牵着手安祥的离开这个世界”！并在下辈子保留“白头偕老”这个特性！"] = (
    "“Mong cả đời cùng 憨憨 có thể “bách niên giai lão”, cuối cùng có thể “trong giấc ngủ nắm tay thanh thản rời khỏi thế giới này”! Và kiếp sau vẫn giữ đặc tính “bách niên giai lão”!"
)
maps["姬子，不论重生多长次，我都等你回来。"] = "姬子, dù trùng sinh bao nhiêu lần, tôi vẫn đợi bạn trở về."
maps["加拿大刘亦菲Regina"] = "加拿大刘亦菲Regina"
maps["加油呀小德，期待你的游戏大放异彩的那一天"] = "Cố lên 小德, mong ngày trò chơi của bạn tỏa sáng rực rỡ"
maps["我喜欢吉林大学生命科学学院的袁嘉蔚！"] = "Tôi thích 袁嘉蔚 khoa Khoa học Sự sống Đại học Cát Lâm!"
maps["杨咩咩同学，重生千百万次，只为与你重逢"] = "Bạn 杨咩咩, trùng sinh nghìn vạn lần, chỉ để gặp lại bạn"
maps["十年了，王新慧，别来无恙？"] = "Mười năm rồi, 王新慧, vẫn bình an chứ?"

HEADER_VI = {
    "序号": "Số thứ tự",
    "事件内容": "Nội dung sự kiện",
    "稀有度": "Độ hiếm",
    "追加事件内容": "Nội dung sự kiện bổ sung",
    "颜值\n变化": "Nhan sắc\nthay đổi",
    "智力\n变化": "Trí tuệ\nthay đổi",
    "体质\n变化": "Thể chất\nthay đổi",
    "家境\n变化": "Gia thế\nthay đổi",
    "快乐\n变化": "Vui vẻ\nthay đổi",
    "生命\n变化": "Sinh mệnh\nthay đổi",
    "年龄变化": "Tuổi thay đổi",
    "非随机事件": "Sự kiện không ngẫu nhiên",
    "有某事件时\n才能被随机到": "Chỉ random được\nkhi đã có sự kiện nào đó",
    "有某事件时\n一定随机不到": "Không random được\nkhi đã có sự kiện nào đó",
    "优先分支": "Nhánh ưu tiên",
    "次优先分支": "Nhánh ưu tiên phụ",
    "分支": "Nhánh",
    "天赋名": "Tên thiên phú",
    "括号中的内容": "Nội dung trong ngoặc",
    "触发条件": "Điều kiện kích hoạt",
    "最大触发次数，默认1": "Số lần kích hoạt tối đa, mặc định 1",
    "专属天赋": "Thiên phú độc quyền",
    "初始可用属性点": "Điểm thuộc tính khả dụng ban đầu",
    "额外快乐": "Vui vẻ thêm",
    "额外家境": "Gia thế thêm",
    "额外颜值": "Nhan sắc thêm",
    "额外体质": "Thể chất thêm",
    "额外智力": "Trí tuệ thêm",
    "随机属性": "Thuộc tính ngẫu nhiên",
    "替换天赋": "Thiên phú thay thế",
    "替换成某稀有度的天赋": "Thay bằng thiên phú độ hiếm nào đó",
    "替换成某天赋": "Thay bằng thiên phú nào đó",
    "互斥天赋": "Thiên phú loại trừ",
    "成就名": "Tên thành tựu",
    "成就文案": "Mô tả thành tựu",
    "是否隐藏成就": "Có ẩn thành tựu không",
    "触发时机\nSTART: 分配完成点数，点击开始新人生后\nTRAJECTORY: 每一年的人生经历中\nSUMMARY: 人生结束，点击人生总结后\nEND: 游戏完成，点击重开 重开次数在这之后才会+1":
        "Thời điểm kích hoạt\nSTART: Sau khi phân điểm xong và bấm bắt đầu cuộc đời mới\nTRAJECTORY: Trong từng năm trải nghiệm cuộc đời\nSUMMARY: Khi cuộc đời kết thúc, sau khi bấm tổng kết\nEND: Khi hoàn thành game, bấm chơi lại; số lần chơi lại tăng sau đó",
    "人名": "Tên người",
    "颜值": "Nhan sắc",
    "智力": "Trí tuệ",
    "体质": "Thể chất",
    "家境": "Gia thế",
    "天赋1": "Thiên phú 1",
    "天赋2": "Thiên phú 2",
    "天赋3": "Thiên phú 3",
    "天赋4": "Thiên phú 4",
    "天赋5": "Thiên phú 5",
    "年龄": "Tuổi",
    "对应的事件池": "Bể sự kiện tương ứng",
}

JOBS = [
    ("event.xlsx", ["event", "postEvent"], 3),
    ("talent.xlsx", ["name", "description"], 3),
    ("achievement.xlsx", ["name", "description"], 3),
    ("character.xlsx", ["name"], 3),
    ("specialthanks-afd.xlsx", ["comment"], 2),
    ("specialthanks-dun.xlsx", ["comment"], 2),
    ("age.xlsx", [], 3),
]


def translate_headers(ws):
    for cell in ws[2]:
        if isinstance(cell.value, str) and cell.value in HEADER_VI:
            cell.value = HEADER_VI[cell.value]


def apply_file(name, cols, start_row):
    path = ROOT / "packages/data/src" / name
    wb = load_workbook(path)
    ws = wb.active
    headers = [c.value for c in ws[1]]
    changed = 0
    missing = []
    for row in ws.iter_rows(min_row=start_row):
        rec = {headers[i]: row[i] for i in range(len(headers)) if i < len(row)}
        for col in cols:
            cell = rec.get(col)
            if cell is None:
                continue
            val = cell.value
            if not isinstance(val, str) or not val.strip():
                continue
            if val in maps:
                if maps[val] != val:
                    cell.value = maps[val]
                    changed += 1
            else:
                missing.append((col, val))
    translate_headers(ws)
    wb.save(path)
    return changed, missing


def main():
    (TMP / "vi_all.json").write_text(
        json.dumps(maps, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    for name, cols, start in JOBS:
        changed, missing = apply_file(name, cols, start)
        print(f"{name}: changed={changed} missing={len(missing)}")
        for item in missing[:8]:
            print("  MISSING", item)


if __name__ == "__main__":
    main()
