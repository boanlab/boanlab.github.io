# boanlab.github.io

BoanLab (단국대학교 네트워크 시스템 및 보안 연구실) 홈페이지입니다. GitHub Pages가 Jekyll로 자동 빌드하므로, 파일을 수정해 `main`에 push하면 반영됩니다.

## 내용 수정

| 수정할 내용 | 파일 |
| --- | --- |
| 뉴스 | `_data/news.yml` |
| 국제 / 국내 논문 | `_data/publications_international.yml`, `_data/publications_domestic.yml` |
| 구성원 | `_data/members.yml`, 사진은 `assets/img/members/` |
| 과제 | `_data/projects.yml` |
| 수상 | `_data/awards.yml` |
| 갤러리 | `_data/gallery.yml`, 사진은 `assets/img/gallery/` |
| 연구 분야 | `_data/research.yml` |
| 교수 소개 | `supervisor.md` |
| KloudZone | `kloudzone/` (kloud.zone 사본에 BoanLab 버튼 추가) |
| SOLID Cloud | `solidcloud/`, 메뉴는 `_data/solid_nav.yml` |
| 모집 안내 | `contact.md` |
| 상단 메뉴 | `_data/nav.yml` |

홈 화면의 Recent publications에는 국제 논문 목록의 최신 4편이 자동으로 표시됩니다.

## 한국어/영어

두 언어를 한 페이지에 함께 넣고, 상단 버튼으로 전환합니다. 처음 방문하면 브라우저 언어를 따릅니다.

- 데이터 파일: `text`와 `text_en`, `title`과 `title_ko`처럼 짝을 이룬 항목을 함께 채웁니다. 한쪽이 비어 있으면 다른 언어가 대신 표시됩니다.
- 페이지: `{% include t.html ko="한국어" en="English" %}`를 쓰거나, `class="ko"`와 `class="en"` 블록으로 나눕니다.
- 논문 구분과 수상명 표기: `_data/labels.yml`

## 로컬 미리보기

Ruby 3 이상에서 실행합니다.

```
bundle install
bundle exec jekyll serve
```
