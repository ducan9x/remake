export const properties = {
    charm: 'Nhan sắc',
    intelligence: 'Trí tuệ',
    strength: 'Thể chất',
    money: 'Gia thế',
    spirit: 'Vui vẻ',
    age: 'Tuổi thọ',
    summary: 'Tổng kết',
}

const s = (str: string) => str.split('|')
const p = (prefix: string, arr: string[]) => arr.map(v => prefix + v)
const jbase = 'Địa ngục|Giày vò|Kém|Bình thường|Xuất sắc|Hiếm|Nghịch thiên|Huyền thoại'
export const judges = {
    summary: s(jbase),
    charm: s(jbase),
    money: s(jbase),
    spirit: s('Địa ngục|Giày vò|Bất hạnh|Bình thường|Hạnh phúc|Cực lạc|Thiên mệnh'),
    intelligence: s(jbase + '|Thức Hải|Nguyên Thần|Tiên Hồn'),
    strength: s(jbase + '|Ngưng Khí|Trúc Cơ|Kim Đan|Nguyên Anh|Tiên Thể'),
    age: s('Chết từ trong bụng mẹ|Yểu|Thiếu niên|Thịnh niên|Trung niên|Hoa giáp|Cổ lai hy|Trượng triều|Nam Sơn|Bất lão|Tu tiên|Tiên thọ'),
}

export const rates = {
    times: p('Xác suất ra tím ', s('không đổi|gấp đôi|gấp ba|gấp bốn|gấp năm|gấp sáu')),
    achievement: p('Xác suất ra cam ', s('không đổi|gấp đôi|gấp ba|gấp bốn|gấp năm|gấp sáu')),
}

export function judgeDisplay(key: keyof typeof judges, level: number) {
    return judges[key][level]
}
