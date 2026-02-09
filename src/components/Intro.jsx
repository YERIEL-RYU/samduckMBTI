import styles from './Intro.module.css'

export default function Intro({ onStart }) {
  return (
    <div className={styles.container}>
      <div className={styles.floating}>✨</div>
      <div className={styles.floating2}>🌟</div>
      <div className={styles.floating3}>💫</div>
      <div className={styles.card}>
        <div className={styles.emoji}>✝️</div>
        <h1 className={styles.title}>연합 수련회<br />MBTI 테스트</h1>
        <p className={styles.subtitle}>중고등부를 위한 재미있는 성격 테스트 🎯</p>
        <p className={styles.desc}>
          교회와 신앙생활에 관한 20가지 질문으로<br />
          <strong>나의 MBTI</strong>를 알아보자!
        </p>
        <button className={styles.startBtn} onClick={onStart}>
          🚀 테스트 시작하기
        </button>
      </div>
    </div>
  )
}
