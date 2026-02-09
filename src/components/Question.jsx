import styles from './Question.module.css'

export default function Question({
  question,
  answers,
  totalQuestions,
  onAnswer,
  onBack,
  canGoBack,
}) {
  const progress = Object.keys(answers).length / totalQuestions
  const answeredCount = Object.keys(answers).length

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>✝️ 연합 수련회 MBTI</h1>

      <div className={styles.progressWrap}>
        <div className={styles.progressInfo}>
          <span className={styles.progressEmoji}>
            {answeredCount === totalQuestions ? '🎉' : answeredCount >= 10 ? '🔥' : '💪'}
          </span>
          <span className={styles.progressText}>
            {answeredCount} / {totalQuestions}
          </span>
        </div>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      <div className={styles.questionCard}>
        <span className={styles.questionLabel}>질문 {question.id}</span>
        <p className={styles.questionText}>{question.question}</p>

        <div className={styles.choices}>
          <button
            className={`${styles.choiceBtn} ${styles.choiceA}`}
            onClick={() => onAnswer(question.id, 'A')}
          >
            <span className={styles.choiceLetter}>A</span>
            {question.a}
          </button>
          <button
            className={`${styles.choiceBtn} ${styles.choiceB}`}
            onClick={() => onAnswer(question.id, 'B')}
          >
            <span className={styles.choiceLetter}>B</span>
            {question.b}
          </button>
        </div>
      </div>

      {canGoBack && (
        <button className={styles.backBtn} onClick={onBack}>
          ← 이전 질문
        </button>
      )}
    </div>
  )
}
