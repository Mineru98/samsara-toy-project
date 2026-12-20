## 작업 요약

카드를 끌어서 같은 컬럼 안의 순서를 바꾸거나 다른 컬럼의 놓은 위치로 옮길 수 있게 했습니다.
브라우저 기본 드래그 앤 드롭 API를 사용했고, 새 의존성과 백엔드 변경은 없습니다.
기존 이동 버튼과 select는 그대로 두었습니다.

## 변경 전후

전후 모두 같은 마우스 동작을 실행한 화면입니다. 변경 전에는 끌어도 텍스트만 선택됩니다.
빨간 박스가 변경 구간입니다. 캡처 도구의 한계로 포인터를 따라다니는 카드 이미지는 보이지 않습니다.

<details open>
<summary>1440px: 다른 컬럼의 두 카드 사이로 이동</summary>

| 전 | 후 |
| --- | --- |
| ![1440px 끄는 중 - 전](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/1/evidence/before/drag-1440.webp) | ![1440px 끄는 중 - 후](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/1/evidence/after/drag-1440.webp) |
| ![1440px 놓은 뒤 - 전](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/1/evidence/before/drop-1440.webp) | ![1440px 놓은 뒤 - 후](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/1/evidence/after/drop-1440.webp) |

</details>

<details>
<summary>390px: 같은 컬럼 안에서 순서 변경</summary>

| 전 | 후 |
| --- | --- |
| ![390px 끄는 중 - 전](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/1/evidence/before/drag-390.webp) | ![390px 끄는 중 - 후](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/1/evidence/after/drag-390.webp) |
| ![390px 놓은 뒤 - 전](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/1/evidence/before/drop-390.webp) | ![390px 놓은 뒤 - 후](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/1/evidence/after/drop-390.webp) |

</details>

## 변경 파일

- `apps/frontend/src/utils/cardDrop.ts`, `cardDrop.test.ts`: 놓을 위치와 position 계산, 단위 테스트
- `apps/frontend/src/components/BoardView.tsx`: 드래그 상태와 드롭 처리
- `apps/frontend/src/components/ColumnCardList.tsx`: 놓을 위치 표시선과 컬럼 강조
- `apps/frontend/src/components/CardItem.tsx`: 카드를 드래그 대상으로 지정(편집 중이거나 요청 중이면 제외)
- `apps/frontend/src/App.tsx`: 이동이 실패하면 서버의 보드를 다시 읽어 화면을 복구
- `apps/frontend/src/styles.css`: 드래그 중인 카드, 표시선, 컬럼 강조 스타일
- `.gitignore`: 이슈 작업 폴더 무시 규칙(별도 커밋)

## 검증

- `npm run typecheck`, `npm test`(21개), `npm run build` 통과
- Chromium 실제 화면에서 30개 항목 통과: 같은 컬럼 위·아래, 다른 컬럼, 빈 컬럼, 새로고침 유지, 중복 드롭 차단, 실패 알림과 복구, 편집 카드 제외, 버튼·select 이동, 390px 터치에서 버튼으로 같은 결과. 원본은 `.issue/1/evidence/after/browser-check.txt`입니다.
- 코드 리뷰: critical 0, high 0, medium 0, low 2. 앞선 리뷰에서 나온 low 2건은 수정했습니다.
- 미측정: 실제 터치 기기에서 길게 눌러 끄는 동작, Firefox와 Safari.

## 남은 이슈

- (low) 다른 탭에서 보드 자체를 삭제한 뒤 카드를 옮기면 오류 알림은 뜨지만, 삭제된 보드가 새로고침 전까지 화면에 남습니다.
- (low) 스크롤된 상태에서 카드를 고정 상단바나 알림 위로 끌면 놓을 위치 표시가 남을 수 있습니다. 그 자리에 놓아도 카드는 이동하지 않습니다.
