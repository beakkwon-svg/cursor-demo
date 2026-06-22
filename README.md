# cursor-demo

사용자 이메일 추출·검증·정규화를 위한 JavaScript 유틸리티 모듈입니다.

## 릴리스 노트

### v1.0.0

> 사용자 이메일 추출·검증·정규화 유틸리티 추가 및 ES Modules·테스트 환경 구성

#### ✨ 기능

- **`extractEmails`** — 사용자 객체 배열에서 이메일 주소만 추출
- **`isValidEmail`** — RFC 5322 정규식 기반 이메일 형식 검증 (빈 값·null·비문자열 입력 거부)
- **`getValidEmails`** — 사용자 목록에서 유효한 이메일만 필터링해 반환
- **`normalizeEmail`** — 이메일 앞뒤 공백 제거 및 소문자 변환

#### 🐛 버그 수정

- `src/index.js`에서 `console.log` 호출이 문자열 리터럴로 감싸져 실행되지 않던 문제 수정

#### 🧹 기타

- 패키지 모듈 시스템을 CommonJS에서 **ES Modules**로 전환
- Node.js 내장 test runner 기반 테스트 추가 (`npm test`, 3개 테스트 통과)
- `package.json` test 스크립트를 실제 테스트 실행으로 변경

## 테스트

```bash
npm test
```
