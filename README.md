# tartelettie.dev

백엔드 개발자 히수의 기술 블로그. [Astro](https://astro.build) + GitHub Pages.

- 주소: https://tartelettie.github.io
- 소스: `main` 브랜치 · 배포본: `gh-pages` 브랜치 (Pages 소스: `gh-pages` / `/ (root)`)

## 새 글 쓰기

1. `src/content/blog/` 에 마크다운 파일을 만듭니다. 파일명이 곧 주소가 됩니다.
   `src/content/blog/transaction-boundary.md` → `/posts/transaction-boundary/`
2. 맨 위에 머리말(frontmatter)을 적습니다.

```markdown
---
title: "트랜잭션 경계는 어디에 두어야 할까"
description: "목록과 검색 결과에 보일 한 줄 요약"
pubDate: 2026-12-15
updatedDate: 2026-12-18   # 선택
tags: ["트랜잭션", "Spring"]
draft: false              # true면 빌드에서 빠집니다
---

본문...
```

3. 커밋하고 `main`에 푸시한 뒤, 배포 스크립트를 돌립니다.

```bash
git add .
git commit -m "post: 트랜잭션 경계"
git push                  # 1) 소스(main) 푸시
./scripts/deploy.sh       # 2) 빌드 → gh-pages 푸시
```

1분 안에 사이트에 반영됩니다.

## 배포 방식

`main`은 글과 소스만 담고, 빌드 결과는 `scripts/deploy.sh`가 `gh-pages` 브랜치로 올립니다.
스크립트는 빌드 → `dist/` 복사 → `.nojekyll` 추가 → `gh-pages`에 force push 순서로 동작합니다
(`.nojekyll`이 없으면 Jekyll이 `_astro/` 폴더를 무시해 CSS가 깨집니다).

```bash
./scripts/deploy.sh
```

> 나중에 **GitHub Actions 자동 배포**로 바꾸고 싶다면:
> Pickle GitHub 앱에 `Workflows: Read and write` 권한을 준 뒤 `docs/github-actions-deploy.yml`을
> `.github/workflows/deploy.yml`로 옮겨 `main`에 올리고, 저장소 Settings → Pages → Source를
> **GitHub Actions**로 바꾸면 됩니다. 그때부터는 `main`에 푸시만 하면 자동 배포됩니다.
> (`docs/github-actions-deploy.yml`은 아직 비활성 상태의 초안입니다.)

## 로컬에서 미리 보기

Node.js 22 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 정적 파일 생성
npm run preview  # 빌드 결과 확인
```

## 구조

```
src/
  components/      Header, Footer, PostItem
  content/blog/    글(마크다운) — 여기에만 추가하면 됩니다
  layouts/         BaseLayout, PostLayout
  lib/posts.ts     글 정렬·태그·읽기 시간 유틸
  pages/           index, posts/[...slug], tags/, about, 404, rss.xml
  styles/global.css   전체 디자인(라이트/다크, 반응형)
public/            favicon, robots.txt
scripts/deploy.sh  빌드 후 gh-pages 배포
docs/              Actions 자동 배포용 워크플로 초안
```

## 설정

- 사이트 주소·코드 하이라이트 테마: `astro.config.mjs`
- 글 머리말 스키마(필수 항목): `src/content.config.ts`
- 색·글꼴·간격: `src/styles/global.css` 상단의 CSS 변수
