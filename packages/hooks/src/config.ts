import { useCallback } from 'react'
import { atom, useSetAtom, useAtomValue } from 'jotai'
import type { PullOptions, PullCharaOpt, UniqueGenCfg } from '@remake/core'
export interface Config {
    /** Khóa tính năng */
    features: number
    /** Số thiên phú bị khóa */
    lock: number
    /** Số thiên phú được chọn */
    max: number
    /** Số thiên phú tối thiểu */
    min: number
    /** Điểm thuộc tính ban đầu */
    points: number
    /** Giới hạn điểm tối đa mỗi thuộc tính */
    allocate: number
    /** Vui vẻ ban đầu */
    spirit: number
    /** Giới hạn chọn chế độ */
    mode: number
    /** Số thiên phú rút ra */
    pull: PullOptions
    /** Cấu hình chế độ danh nhân */
    chara: PullCharaOpt
    /** Giới hạn nhân vật độc nhất */
    unique: {
        limit: number
        config: UniqueGenCfg
    }
}

export const configAtom = atom<Config | null>(null)

export const useConfigInject = () => {
    const setConfig = useSetAtom(configAtom)
    return useCallback((config: Config) => setConfig(config), [setConfig])
}

export const useConfig = () => {
    const config = useAtomValue(configAtom)
    if (!config) throw new Error('Game config is not set')
    return config
}
