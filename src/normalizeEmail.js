/**
 * 이메일 주소 문자열을 정규화한다 (앞뒤 공백 제거, 소문자 변환).
 * @param {string} email - 정규화할 이메일 주소
 * @returns {string} 정규화된 이메일. 유효하지 않은 입력이면 빈 문자열
 */
export function normalizeEmail(email) {
  if (typeof email !== 'string') {
    return '';
  }
  return email.trim().toLowerCase();
}
