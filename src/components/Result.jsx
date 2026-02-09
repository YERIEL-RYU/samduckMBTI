import { MBTI_RESULTS } from '../data/mbtiResults'
import styles from './Result.module.css'

export default function Result({ mbtiType, onRestart }) {
  const type = mbtiType.toUpperCase()
  const result = MBTI_RESULTS[type]
  const resultUrl = `https://ivf.or.kr/mbti/images/mbti_type_${mbtiType.toUpperCase()}.jpg`

  if (!result) {
    return (
      <div className={styles.container}>
        <div className={styles.resultCard}>
          <div className={styles.mbtiType}>{type}</div>
          <p className={styles.resultSub}>결과를 찾을 수 없습니다.</p>
        </div>
        <button className={styles.restartBtn} onClick={onRestart}>
          🔄 다시 해보기
        </button>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.resultCard}>
        <h2 className={styles.resultTitle}>나의 MBTI는</h2>
        <div className={styles.mbtiType}>{type}</div>
        <p className={styles.character}>성경 속 부캐 {result.character}</p>
        <p className={styles.title}>{result.title}</p>
      </div>

      <div className={styles.imageWrap}>
        <img src={resultUrl} alt="MBTI 결과 이미지" className={styles.resultImage} />
      </div>

      <div className={styles.detailCard}>
        <p className={styles.description}>{result.description}</p>

        <div className={styles.section}>
          <span className={styles.sectionLabel}>은사</span>
          <p className={styles.sectionContent}>{result.gift}</p>
        </div>

        <div className={styles.section}>
          <span className={styles.sectionLabel}>기도문</span>
          <p className={styles.sectionContent}>{result.prayer}</p>
        </div>

        {/* <div className={styles.section}>
          <span className={styles.sectionLabel}>성경 구절</span>
          <p className={styles.bibleVerse}>{result.bibleVerse}</p>
        </div> */}
      </div>

      <p className={styles.source}>출처: 한국기독학생회 IVF (ivf.or.kr/mbti)</p>

      <button className={styles.restartBtn} onClick={onRestart}>
        🔄 다시 해보기
      </button>
    </div>
  )
}
