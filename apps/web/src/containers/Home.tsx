import { useRemake, useFeatures, useGoAchv, useGoThanks } from '@remake/hooks'
import { TextSvg } from '@/components/TextSvg'
import ThemeToggle from '@/components/ThemeToggle'
import Github from '@/components/Github'
import './Home.css'

export default function Home() {
    const remake = useRemake()
    const features = useFeatures()
    const goAchv = useGoAchv()
    const goThanks = useGoThanks()
    return (
        <div className="screen home">
            <div className="title">
                <TextSvg text="Nhân sinh trùng khai mô phỏng khí" className="main" />
                <TextSvg text="Cuộc đời rác rưởi này một giây cũng không muốn ở" className="sub" />
            </div>
            <div className="controls">
                <div>
                    <button className="primary focus" onClick={remake}>
                        Chơi lại ngay
                    </button>
                </div>
                {features && (
                    <div>
                        <button className="secondary" onClick={goAchv}>
                            Thành tựu
                        </button>
                        <button className="secondary" onClick={goThanks}>
                            Cảm ơn
                        </button>
                    </div>
                )}
            </div>
            <div className="actions">
                {features && <Github />}
                <ThemeToggle />
            </div>
        </div>
    )
}
