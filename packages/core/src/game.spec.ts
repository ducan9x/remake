import { expect, test, describe } from 'bun:test'
import { createState, propsEffect, summary as stateSummary } from './state'
import { pick, start, next, summary, end } from './game'
import { produce } from 'immer'
import { enableMapSet } from 'immer'
enableMapSet()

describe('Achievement', () => {
    const profile = {
        times: 0,
        talents: new Set([]),
        achievements: new Set([]),
        events: new Set([]),
    }
    const allocation = {
        charm: 5,
        intelligence: 5,
        strength: 5,
        money: 5,
        spirit: 5,
    }

    test('talentsPicked', () => {
        // Người thách đấu, túi phúc âm phủ, roulette
        const result = pick([1122, 1145, 1146])
        expect(result.talents.chains.size).toBeGreaterThan(1)
        expect(result.additionalPoints.source).toContainEqual({
            talent: 1122,
            points: -20,
        })
    })

    test('start', () => {
        const result = start(profile, allocation, [1001, 1111, 1130])
        expect(result.state.achievements).toContain(228) // Chỉ thông một khiếu
    })

    test('next', () => {
        // Viên nang trắng
        const state = produce(
            createState(allocation, [1001, 1002, 1103]),
            draft => {
                draft.props = propsEffect(draft.props, { age: 10 })
            },
        )
        const result = next(state, profile)
        expect(result.state.props.current.age).toBe(10) // Mười tuổi
        expect(result.state.events).toContain(10588) // Không có chuyện gì
    })

    test('summary', () => {
        const state = produce(
            createState(allocation, [1001, 1111, 1130]),
            draft => {
                draft.props = propsEffect(draft.props, {
                    charm: 1000,
                    intelligence: 1000,
                    strength: 1000,
                    money: 1000,
                    spirit: 1000,
                    age: 501,
                })
            },
        )
        const result = summary(state, profile)
        const s = stateSummary(state)
        expect(s).toBeGreaterThan(10000) // Tổng kết lớn hơn 10000
        expect(result.state.achievements).toContain(245) // Nhân vật huyền thoại
        expect(result.state.achievements).toContain(246) // Không thể tin nổi
        expect(result.state.achievements).toContain(247) // Đại năng giả
        expect(result.state.achievements).toContain(248) // Đấng vô thượng
    })

    test('end', () => {
        const p = { ...profile, times: 500, talents: new Set([1002, 1003]) }
        const state = produce(
            createState(allocation, [1001, 1111, 1130]),
            draft => {
                draft.props = propsEffect(draft.props, {
                    charm: 1000,
                    intelligence: 1000,
                    strength: 1000,
                    money: 1000,
                    spirit: 1000,
                    age: 501,
                })
            },
        )
        const result = end(state, p)
        expect(result.profile.achievements).toContain(101) // Cảm giác đã từng thấy
        expect(result.profile.achievements).toContain(102) // Nỗi sầu Mạnh Bà
        expect(result.profile.achievements).toContain(103) // Ai cũng là tôi
        expect(result.profile.achievements).toContain(104) // Rewrite
        expect(result.achievements).toContain(101)
        expect(result.achievements).toContain(102)
        expect(result.achievements).toContain(103)
        expect(result.achievements).toContain(104)
        expect(result.profile.talents).toContain(1001)
        expect(result.profile.talents).toContain(1002)
        expect(result.profile.talents).toContain(1003)
        expect(result.profile.talents).toContain(1111)
        expect(result.profile.talents).toContain(1130)
    })
})
