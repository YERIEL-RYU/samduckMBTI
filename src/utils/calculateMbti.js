import { QUESTIONS } from '../data/questions';

/**
 * 답변을 기반으로 MBTI 유형 계산
 * @param {Object} answers - { questionId: 'A' | 'B' } 형태의 답변 객체
 * @returns {string} 소문자 MBTI 유형 (예: 'intj')
 */
export function calculateMbti(answers) {
  const scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0,
  };

  for (const [qId, answer] of Object.entries(answers)) {
    const question = QUESTIONS.find((q) => q.id === parseInt(qId, 10));
    if (!question) continue;

    if (answer === 'A') {
      scores[question.a_type] += 1;
    } else {
      scores[question.b_type] += 1;
    }
  }

  // 동점일 경우 I, N, F, P 선택
  const mbti =
    (scores.E > scores.I ? 'E' : 'I') +
    (scores.S > scores.N ? 'S' : 'N') +
    (scores.T > scores.F ? 'T' : 'F') +
    (scores.J > scores.P ? 'J' : 'P');

  return mbti.toLowerCase();
}
