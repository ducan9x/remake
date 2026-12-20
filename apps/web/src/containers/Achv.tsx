import { useAchv, useGoHome } from '@remake/hooks'
import { judge, judgeGrade, judgeGradeByValue } from '@/config'
import { rates } from '@remake/data/etc/display'
import { achievements, type Achievement } from '@remake/data'
import { toastMsg } from '@/toast'
import './Achv.css'

interface AchievementProps {
    id: Achievement['id']
    colled: boolean
}
export function AchievementItem({ id, colled }: AchievementProps) {
    const { name, grade, description, hide } = achievements.get(id)!
    return (
        <li className={`achievement grade-${grade} ${colled ? 'colled' : ''}`}>
            <span className="name">{hide && !colled ? '???' : name}</span>
            <span className="description">
                {hide && !colled ? '???' : description}
            </span>
        </li>
    )
}

export function Achv() {
    const goHome = useGoHome()
    const showRank = () => toastMsg('Đừng đua nữa, không có bảng xếp hạng', 'achv-rank')
    const [stats, sorted] = useAchv()
    const jtimes = judge('times', stats.times)
    const gtimes = judgeGrade('times', jtimes)
    const jachv = judge('achievements', stats.achv)
    const gachv = judgeGrade('achievements', jachv)
    const gevent = judgeGradeByValue('event', stats.event)
    const revent = stats.event.toFixed(2) + '%'
    const gtalent = judgeGradeByValue('talent', stats.talent)
    const rtalent = stats.talent.toFixed(2) + '%'
    return (
        <div className="screen achv">
            <div className="controls">
                <button className="secondary" onClick={showRank}>
                    Bảng xếp hạng
                </button>
                <button className="primary" onClick={goHome}>
                    Quay lại
                </button>
            </div>
            <div className="section stats">
                <div className="title">Thống kê</div>
                <div className="details">
                    <div className={`grade-${gtimes}`}>
                        <span className="title">Đã chơi lại {stats.times} lần</span>
                        <span className="value">{rates.times[jtimes]}</span>
                    </div>
                    <div className={`grade-${gachv}`}>
                        <span className="title">Đã sưu tầm {stats.achv} thành tựu</span>
                        <span className="value">
                            {rates.achievement[jachv]}
                        </span>
                    </div>
                    <div
                        className={`prg grade-${gevent}`}
                        style={{ '--progress': revent } as React.CSSProperties}
                    >
                        <span className="title">Tỷ lệ sưu tầm sự kiện</span>
                        <span className="value">{revent}</span>
                    </div>
                    <div
                        className={`prg grade-${gtalent}`}
                        style={{ '--progress': rtalent } as React.CSSProperties}
                    >
                        <span className="title">Tỷ lệ sưu tầm thiên phú</span>
                        <span className="value">{rtalent}</span>
                    </div>
                </div>
            </div>
            <div className="section achievement-list hide-scrollbar">
                <div className="title">Thành tựu</div>
                <ul className="details hide-scrollbar">
                    {sorted.map(({ id, colled }) => (
                        <AchievementItem key={id} id={id} colled={colled} />
                    ))}
                </ul>
            </div>
        </div>
    )
}
export default Achv
