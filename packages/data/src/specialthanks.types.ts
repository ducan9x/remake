/** Nhóm cảm ơn đặc biệt */
export enum SpecialThanksGroup {
    G1 = 1,
    G2 = 2,
}

/** Cảm ơn đặc biệt */
export type SpecialThanks = {
    /** Nhóm cảm ơn đặc biệt */
    readonly group: SpecialThanksGroup
    /** Tên */
    readonly name: string
    /** Lời nhắn */
    readonly comment?: string
    /** Màu */
    readonly color?: string
}
// @vt-types-end

export const transformers = {
    group: Number,
}
