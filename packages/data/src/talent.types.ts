/** Độ hiếm thiên phú */
export enum TalentGrade {
    White = 0,
    Blue = 1,
    Purple = 2,
    Orange = 3,
}

/** Hiệu ứng thiên phú */
export type TalentEffect = {
    /** Gia thế thêm */
    readonly MNY?: number
    /** Thể chất thêm */
    readonly STR?: number
    /** Trí tuệ thêm */
    readonly INT?: number
    /** Nhan sắc thêm */
    readonly CHR?: number
    /** Vui vẻ thêm */
    readonly SPR?: number
    /** Thuộc tính ngẫu nhiên thêm */
    readonly RND?: number
}

/** Thiên phú có trọng số */
export type TalentWithWeight = [number, number]

/** Hộp mù danh sách chỉ định */
export type TalentReplacementTalent = {
    talent: TalentWithWeight[]
    grade?: never
}

/** Hộp mù độ hiếm chỉ định */
export type TalentReplacementGrade = {
    grade: TalentGrade
    talent?: never
}

/** Hộp mù thiên phú */
export type TalentReplacement = TalentReplacementTalent | TalentReplacementGrade

/** Thiên phú */
export type Talent = {
    /** Số thứ tự */
    readonly id: number
    /** Tên thiên phú */
    readonly name: string
    /** Mô tả thiên phú */
    readonly description: string
    /** Điều kiện kích hoạt thiên phú */
    readonly condition?: string
    /** Độ hiếm thiên phú */
    readonly grade: TalentGrade
    /** Hiệu ứng thiên phú */
    readonly effect?: TalentEffect
    /** Thiên phú độc quyền */
    readonly exclusive?: boolean
    /** Điều chỉnh điểm thuộc tính ban đầu */
    readonly points?: number
    /** Thiên phú loại trừ */
    readonly exclude?: number[]
    /** Hộp mù thiên phú */
    readonly replacement?: TalentReplacement
    /** Giới hạn kích hoạt thiên phú */
    readonly max: number
}
// @vt-types-end

export const transformers = {
    id: Number,
    grade: (val: any) => Number(val) || 0,
    exclude: (val: (string | number)[] | undefined) => val?.map(Number),
    effect: (val: any) => {
        if (!val) return
        for (const key in val) {
            val[key] = Number(val[key])
            if (isNaN(val[key]))
                throw new Error(`Invalid property value: ${key}=${val[key]}`)
        }
        return val
    },
    replacement: (val: any) => {
        if (!val) return
        if (val.talent)
            val.talent = val.talent.map((v: string | number) => {
                if (typeof v === 'number') return [v, 1]
                const [talent, weight] = v.split('*').map(Number)
                if (talent == null || isNaN(talent))
                    throw new Error(`Invalid talent value: ${v}`)
                if (weight != null && isNaN(weight))
                    throw new Error(
                        `Invalid weight value: ${v} ${JSON.stringify({ talent, weight })}`,
                    )
                return [talent, weight ?? 1]
            })
        if (val.grade) val.grade = Number(val.grade)
        return val
    },
    max: (val: any) => Number(val) || 1,
}
