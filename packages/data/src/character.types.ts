/** Thuộc tính nhân vật */
export type CharacterProperty = {
    /** Nhan sắc */
    readonly CHR: number
    /** Trí tuệ */
    readonly INT: number
    /** Thể chất */
    readonly STR: number
    /** Gia thế */
    readonly MNY: number
}

/** Nhân vật */
export type Character = {
    /** Số thứ tự */
    readonly id: number
    /** Tên người */
    readonly name: string
    /** Thuộc tính */
    readonly property: CharacterProperty
    /** Thiên phú */
    readonly talent: number[]
}
// @vt-types-end

export const transformers = {
    id: Number,
    talent: (val: (string | number)[]) => val.map(Number),
    property: (val: any) => {
        if (val === null || val === undefined)
            throw new Error(`Invalid property value: ${JSON.stringify(val)}`)
        for (const key of ['CHR', 'INT', 'STR', 'MNY']) {
            val[key] = Number(val[key])
            if (isNaN(val[key]))
                throw new Error(`Invalid property value: ${key}=${val[key]}`)
        }
        return val
    },
}
