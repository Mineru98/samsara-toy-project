## 작업 요약

카드 하단 컬럼 선택 select의 드롭다운 화살표가 오른쪽 테두리에 붙어 보이던 문제를 고쳤습니다.
브라우저 기본 화살표는 `padding-right` 만으로는 움직이지 않아서, `.column-select` 에만 `appearance: none` 과 배경 SVG 화살표를 적용하고 화살표를 테두리에서 10px 안쪽으로 띄웠습니다.
공통 `select`, `input`, `textarea` 규칙과 `.kanban-card__footer` 는 바꾸지 않았습니다.

## 변경 전후

### 1440x900

| 전 | 후 |
| --- | --- |
| ![보드 1440px - 전](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/2/evidence/before/board-1440.webp) | ![보드 1440px - 후](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/2/evidence/after/board-1440.webp) |

<details>
<summary>390x844 · 긴 컬럼 이름 390x844</summary>

| 전 (390px) | 후 (390px) |
| --- | --- |
| ![보드 390px - 전](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/2/evidence/before/board-390.webp) | ![보드 390px - 후](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/2/evidence/after/board-390.webp) |

| 전 (390px, 긴 컬럼 이름) | 후 (390px, 긴 컬럼 이름) |
| --- | --- |
| ![보드 390px 긴 컬럼 이름 - 전](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/2/evidence/before/board-390-long.webp) | ![보드 390px 긴 컬럼 이름 - 후](https://raw.githubusercontent.com/Mineru98/samsara-toy-project/main/.issue/2/evidence/after/board-390-long.webp) |

</details>

빨간 박스가 변경 구간(첫 번째 카드의 푸터)입니다. 화살표가 오른쪽 테두리에서 왼쪽으로 옮겨졌습니다.

## 변경 파일

- `apps/frontend/src/styles.css` — `.column-select` 의 padding, appearance, 배경 화살표 지정 (+5 -1)

## 검증

- `npm run typecheck` / `npm test`(14개 통과) / `npm run build` 통과
- 1440x900, 390x844, 긴 컬럼 이름("출시 이후 고객 피드백 반영 여부 검토 및 우선순위 재조정 대기")을 추가한 390x844에서 확인했습니다.
- 브라우저에서 측정한 결과 390px, 1440px 모두 select·수정·삭제가 한 줄에 있고 겹치지 않으며 카드 안에 들어갑니다.
- `input[type=text]` 의 padding 은 변경 전과 같은 `8px 10px` 입니다.
- 독립 코드 리뷰(최종 커밋 기준): critical 0 / high 0 / medium 1 / low 2

## 남은 이슈

- (medium, `.gitignore`) 도구가 넣는 `.issue` 무시 블록의 `!.issue/*/evidence/**` 가 증거 폴더 안의 모든 파일을 다시 커밋 대상으로 만듭니다. `.auth.json` 과 `storage-state.json` 두 이름만 따로 막혀 있어, 증거 폴더에 `.env` 같은 파일을 두면 무시되지 않습니다. 이번 증거 폴더에는 이미지와 `comment.md`, `review.json` 만 있습니다. 이 블록은 이 이슈의 변경이 아니라 issue-start/issue-end 도구의 표준 블록입니다.
- (low) 화살표 색이 `#172b4d`(`--text-primary` 와 같은 값)로 고정되어 있어 Windows 고대비 같은 강제 색상 모드에서 화살표가 보이지 않을 수 있습니다. 실제 고대비 모드에서 렌더링해 확인하지는 않았습니다. `mask-image` 와 `currentColor` 방식이나 `forced-colors` 분기가 필요합니다.
- (low) `appearance: none` 이후 `disabled`(카드 이동 중 `busy`) 상태의 흐림 표시가 사라졌습니다. `.column-select:disabled` 규칙이 필요합니다.
- select 높이가 27px에서 29px로 2px 커졌습니다.
