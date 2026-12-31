# 온담웰 데모

의료·바이오 기업 국문·영문 홈페이지 데모입니다. 회사, 제품, 수치는 모두 가상입니다.

- 사이트: https://ruraeru.github.io/bio-demo/
- 관리자: https://ruraeru.github.io/bio-demo/admin/

문의와 제품 수정 내용은 서버로 보내지 않고 방문자의 브라우저(`localStorage`)에만 저장합니다.

## 개발

Node.js 22 이상이 필요하고 설치할 패키지는 없습니다.

```
npm run build   # src/ 를 읽어 docs/ 생성
npm test        # 빌드 후 테스트
```

`docs/`는 생성 결과물이므로 직접 수정하지 않습니다. GitHub Pages가 `main` 브랜치의 `docs/`를 배포합니다.
