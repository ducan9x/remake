import { PullCount } from '@/config'
import { useModeChoose } from '@remake/hooks'
import './Mode.css'

export function Mode() {
    const [Mode, choose] = useModeChoose()
    return (
        <div className="screen mode">
            <button onClick={() => choose(Mode.Classic)}>
                <div className="name">Chế độ cổ điển</div>
                <div className="description">
                    <span>Rút {PullCount} thiên phú</span>
                    <span>Tự do phân bổ thuộc tính</span>
                </div>
            </button>
            <button onClick={() => choose(Mode.Celebrity)}>
                <div className="name">Chế độ danh nhân</div>
                <div className="description">
                    <span>Tiền kiếp là danh nhân cổ đại, tái sinh về hiện đại</span>
                </div>
            </button>
        </div>
    )
}

export default Mode
