# 구동사 학습 — Vercel 배포 가이드

## 🟢 가장 쉬운 방법: GitHub 웹 + Vercel 웹 (코드 한 줄 안 침)

### 1단계 — GitHub에 저장소 만들기

1. [github.com](https://github.com) 로그인
2. 우측 상단 `+` → **New repository**
3. 이름: `phrasal-verbs` (아무거나 OK)
4. **Public** 선택 (Private도 됨)
5. **Create repository** 클릭

### 2단계 — 파일 업로드

1. 방금 만든 저장소 화면에서 **uploading an existing file** 링크 클릭
2. 이 폴더 안의 **모든 파일과 폴더를 드래그해서 업로드**:
   - `package.json`
   - `vite.config.js`
   - `tailwind.config.js`
   - `postcss.config.js`
   - `index.html`
   - `src/` 폴더 전체 (main.jsx, PhrasalVerbs.jsx, index.css)
3. 페이지 하단 **Commit changes** 클릭

### 3단계 — Vercel 배포

1. [vercel.com](https://vercel.com) → **Sign Up with GitHub**
2. 로그인 후 **Add New... → Project** 클릭
3. 방금 만든 `phrasal-verbs` 저장소 옆 **Import** 클릭
4. 아무 설정도 건드리지 말고 그냥 **Deploy** 클릭
5. 1~2분 기다리면 끝

축하합니다 🎉 `https://phrasal-verbs-xxxx.vercel.app` 같은 URL이 생겼을 거예요. 이게 영구 URL이에요. 누나한테 공유하시면 됩니다.

---

## 🔵 더 빠른 방법: Vercel CLI (터미널 익숙하신 분만)

```bash
# 이 폴더에서 실행
npm install -g vercel
vercel
# 질문 답하면 끝 (전부 기본값 Enter)
```

---

## 사용법

- 처음 들어가면 **프로필 선택** 화면이 떠요
- "현욱" 입력하고 시작 → 현욱님 진도가 누적됨
- 누나가 같은 URL에 들어가서 "누나" 입력하고 시작 → 누나 진도 따로 누적
- 같은 사람이 폰/PC에서 모두 쓰려면 **각 기기에서 백업 파일을 옮기거나**, 같은 프로필 이름으로 시작 후 백업/복원 사용

---

## 나중에 코드 수정하고 싶을 때

GitHub 저장소에서 파일 수정만 하면 → Vercel이 자동으로 새로 배포해줍니다. 따로 할 거 없어요.

---

## 자주 묻는 것

**Q: 무료인가요?**
A: Vercel 개인 프로젝트는 무료. 트래픽 100GB/월까지 무료. 가족 단위로는 평생 무료라고 보면 됩니다.

**Q: 도메인을 내 거로 쓰고 싶어요**
A: Vercel 대시보드 → Settings → Domains 에서 가능. 도메인 따로 사야 함 (연 1만~2만 원).

**Q: 비밀번호 걸고 싶어요**
A: Vercel Pro($20/월)에서 가능. 무료 플랜은 누구나 URL 알면 접속 가능. 다만 URL이 추측 어려운 형태라 사실상 안전.
