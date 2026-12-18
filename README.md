# 지방을 쓰다

휴대폰에서 제사 지방을 작성해 A4 PDF 또는 PNG로 저장하는 정적 웹 앱입니다. 입력 내용은 브라우저에서 처리합니다.

## 실행

저장소 루트에서 `python -m http.server 8080 --directory docs`를 실행하고 http://localhost:8080 에 접속합니다.

## GitHub Pages

Settings → Pages에서 Deploy from a branch를 선택하고 main 브랜치의 /docs 폴더를 저장합니다.

## 테스트

```sh
node tests/p0.cjs
node tests/p1.cjs
```

## 글꼴

서체별 라이선스는 docs/noto.txt, docs/pen.txt, docs/yuji.txt에 있습니다.
