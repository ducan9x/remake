import type { Config } from '@remake/hooks'
export const dev = {
    // locked: [
    //     1142, 1143, 1144, 1145, 1146, 1086, 1122, 1111, 1130, 1048, 1033, 1085,
    // ],
    // max: 10,
} as Record<string, any>
// if (import.meta.env.MODE === 'development') {
//     new URLSearchParams(window.location.search)
//         .entries()
//         .forEach(([key, value]) => {
//             if (key !== 'locked') return (dev[key] = Number(value))
//             dev[key] = value.split(',').map(v => Number(v))
//         })
// }
//
export const Features = dev.features ?? 1
// Khoảng cách tự bấm ở chế độ tự động
export const AutoInterval = dev.interval ?? 500
// Số thiên phú có thể khóa
export const LockLimit = dev.lock ?? 1
// Giới hạn số lần chơi lại chế độ danh nhân
export const ModeLimit = dev.mode ?? 10
// Giới hạn số thiên phú được chọn
export const PickMax = dev.max ?? 3
// Số thiên phú tối thiểu phải chọn
export const PickMin = dev.min ?? 3
// Điểm thuộc tính cơ bản
export const BasePoints = dev.points ?? 20
// Giới hạn điểm tối đa mỗi thuộc tính
export const AllocLimit = dev.allocate ?? 10
// Vui vẻ khởi đầu mặc định
export const DefaultSpirit = dev.spirit ?? 5
// Số thiên phú rút ra
export const PullCount = dev.pull ?? 10
// Số danh nhân rút ra
export const CharacterPullCount = dev.chara ?? 3
// Ngưỡng trọng số rút danh nhân
export const CharacterWeightKnife = dev.knife ?? 10
// Giới hạn số lần tạo nhân vật độc nhất
export const UniqueLimit = dev.unique ?? 10

// Xác suất cơ bản khi rút thiên phú
export const PullRateBase: Config['pull']['rate']['base'] = new Map([
    [0, 889],
    [1, 100],
    [2, 10],
    [3, 1],
])
// Ngưỡng xếp hạng thuộc tính
export const JudgeLineMap = {
    age: [0, 1, 10, 18, 40, 60, 70, 80, 90, 95, 100, 500],
    summary: [0, 41, 50, 60, 80, 100, 110, 120],
    times: [0, 10, 30, 50, 70, 100],
    achievements: [0, 10, 30, 50, 70, 100],
    charm: [0, 1, 2, 4, 7, 9, 11],
    money: [0, 1, 2, 4, 7, 9, 11],
    spirit: [0, 1, 2, 4, 7, 9, 11],
    intelligence: [0, 1, 2, 4, 7, 9, 11, 21, 131, 501],
    strength: [0, 1, 2, 4, 7, 9, 11, 21, 101, 401, 1001, 2001],
    talent: [0, 30, 60, 90],
    event: [0, 20, 40, 60],
}
// Thuộc tính có thể xếp hạng
export type Judges = keyof typeof JudgeLineMap
// Lấy xếp hạng thuộc tính
export function judge(key: Judges, value: number) {
    const arr = JudgeLineMap[key]
    for (let i = arr.length - 1; i >= 0; i--) {
        if (value >= arr[i]!) return i
    }
    return 0
}
// Ngưỡng độ hiếm thuộc tính
export const JudgeGradeMap = {
    age: [0, 5, 7, 9],
    summary: [0, 4, 5, 6],
    times: [0, 1, 3, 5],
    achievements: [0, 1, 3, 5],
    charm: [0, 4, 5, 6],
    money: [0, 4, 5, 6],
    spirit: [0, 4, 5, 6],
    intelligence: [0, 4, 5, 6],
    strength: [0, 4, 5, 6],
    talent: [0, 1, 2, 3],
    event: [0, 1, 2, 3],
}
// Lấy độ hiếm thuộc tính
export function judgeGrade(key: Judges, level: number) {
    const arr = JudgeGradeMap[key]
    for (let i = arr.length - 1; i >= 0; i--) {
        if (level >= arr[i]!) return i
    }
    return 0
}
// Lấy độ hiếm theo giá trị thuộc tính
export function judgeGradeByValue(key: Judges, value: number) {
    const level = judge(key, value)
    return judgeGrade(key, level)
}

// Cộng xác suất rút thiên phú
export const PullRateAdditions: Config['pull']['rate']['additions'] = {
    times: value => {
        const level = judge('times', value)
        return new Map([[2, { mode: 'multiply', value: level + 1 } as const]])
    },
    achievements: value => {
        const level = judge('achievements', value.size)
        return new Map([[3, { mode: 'multiply', value: level + 1 } as const]])
    },
}

// Bộ sinh trọng số
function wg(s: number, e: number) {
    const length = e - s + 1
    return Array.from(
        { length },
        (_, i) => [s + i, Math.min(i + 1, length - i)] as const,
    )
}
// Trọng số phân bổ thuộc tính nhân vật độc nhất
export const UniquePropWeight = wg(0, 10)
// Trọng số số thiên phú nhân vật độc nhất
export const UniqueTalentWeight = wg(1, 5)

export const config: Config = {
    features: Features,
    lock: LockLimit,
    mode: ModeLimit,
    max: PickMax,
    min: PickMin,
    points: BasePoints,
    allocate: AllocLimit,
    spirit: DefaultSpirit,
    pull: {
        count: PullCount,
        rate: {
            base: PullRateBase,
            additions: PullRateAdditions,
        },
    },
    chara: {
        count: CharacterPullCount,
        knife: CharacterWeightKnife,
    },
    unique: {
        limit: UniqueLimit,
        config: {
            prop: UniquePropWeight,
            talent: UniqueTalentWeight,
        },
    },
}

export default config
