/** Độ hiếm thành tựu */
export enum AchievementGrade {
    White = 0,
    Blue = 1,
    Purple = 2,
    Orange = 3,
}

/** Thời điểm kích hoạt thành tựu */
export enum AchievementOpportunity {
    Start = 'START', // Sau khi phân điểm xong và bấm bắt đầu cuộc đời mới
    Trajectory = 'TRAJECTORY', // Trong từng năm trải nghiệm cuộc đời
    Summary = 'SUMMARY', // Khi cuộc đời kết thúc, sau khi bấm tổng kết
    End = 'END', // Khi hoàn thành game, bấm chơi lại; số lần chơi lại tăng sau đó
}

/** Thành tựu */
export type Achievement = {
    /** Số thứ tự */
    readonly id: number
    /** Tên thành tựu */
    readonly name: string
    /** Mô tả thành tựu */
    readonly description: string
    /** Độ hiếm */
    readonly grade: AchievementGrade
    /** Điều kiện kích hoạt */
    readonly condition: string
    /** Có ẩn thành tựu không */
    readonly hide: boolean
    /** Thời điểm kích hoạt */
    readonly opportunity: AchievementOpportunity
}
// @vt-types-end

export const transformers = {
    id: Number,
    grade: (val: any) => Number(val) || 0,
}
