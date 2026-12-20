/** Độ hiếm sự kiện */
export type EventGrade = 0 | 1 | 2 | 3

/** Hiệu ứng sự kiện */
export type EventEffect = {
    /** Thay đổi nhan sắc */
    readonly CHR?: number
    /** Thay đổi trí tuệ */
    readonly INT?: number
    /** Thay đổi thể chất */
    readonly STR?: number
    /** Thay đổi gia thế */
    readonly MNY?: number
    /** Thay đổi vui vẻ */
    readonly SPR?: number
    /** Thay đổi thọ mệnh */
    readonly LIF?: number
    /** Thay đổi tuổi */
    readonly AGE?: number
}

/** Nhánh sự kiện */
export type EventBranch = {
    /** Điều kiện nhánh */
    condition: string
    /** ID sự kiện nhánh */
    event: number
}

/** Sự kiện */
export type Event = {
    /** ID */
    readonly id: number
    /** Nội dung sự kiện */
    readonly event: string
    /** Độ hiếm sự kiện */
    readonly grade: EventGrade
    /** Nội dung sự kiện bổ sung */
    readonly postEvent?: string
    /** Hiệu ứng sự kiện */
    readonly effect?: EventEffect
    /** Sự kiện không ngẫu nhiên */
    readonly NoRandom?: boolean
    /** Chỉ random được khi đã có sự kiện nào đó */
    readonly include?: string
    /** Không random được khi đã có sự kiện nào đó */
    readonly exclude?: string
    /** Nhánh sự kiện */
    readonly branch?: EventBranch[]
    /** Có cần định dạng không */
    readonly format?: boolean
}
// @vt-types-end

export const transformers = {
    id: Number,
    // Độ hiếm mặc định là 0
    grade: (val: any) => Number(val) || 0,
    effect: (val: any) => {
        if (!val) return
        for (const key in val) {
            val[key] = Number(val[key])
            if (isNaN(val[key]))
                throw new Error(`Invalid property value: ${key}=${val[key]}`)
        }
        return val
    },
    branch: (val?: any[]) => {
        if (!val) return
        for (const key in val) {
            const [condition, eventId] = val[key]!.split(':')
            const event = Number(eventId)
            if (isNaN(event))
                throw new Error(`Invalid event ID in branch: ${eventId}`)
            val[key] = { condition, event }
        }
        return val
    },
}
