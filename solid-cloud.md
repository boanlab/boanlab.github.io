---
title: SOLID Cloud Platform @ DKU
eyebrow: Private cloud for students
permalink: /solid-cloud/
lang: ko
description: 단국대학교 학생들이 가상머신과 쿠버네티스 클러스터를 자유롭게 활용할 수 있는 사설 클라우드 플랫폼
---
<div class="wrap sec prose wide" markdown="1">

<p class="btns"><a class="btn" href="https://drive.google.com/file/d/19fAbmYU-Vs6se9yFEE_pA2JiZ4BysOwC/view?usp=sharing">사용자 설명서</a> <a class="btn line" href="https://drive.google.com/file/d/1qv3Lavs0K3WtwlWO-cl-qvHqwln2I2-V/view?usp=sharing">VSCode 매뉴얼</a> <a class="btn line" href="https://drive.google.com/file/d/1SRiBuiFDyWG8WBVU3NfYeuKvgz8vlk-o/view?usp=sharing">Jupyter 매뉴얼</a> <a class="btn line" href="https://drive.google.com/file/d/19s9Phj9kEMSzdTz2dxHGI0m-IBRxRjpl/view?usp=sharing">VPN 접속 가이드</a></p>

## 소개

- SOLID Cloud Center(전기, 공조, 방재, 시설, 보안 등이 갖춰진 물리적인 서버룸) 구축
- 서버·스토리지·네트워크 등 클라우드 인프라를 직접 구성하여 AWS, GCP, Azure와 유사한 환경 제공
- 학생들이 가상머신, 쿠버네티스 클러스터 등을 자유롭게 활용할 수 있는 사설 클라우드 플랫폼 운영

관련 서비스: [SOLID GPU (gShare)](https://boanlab.github.io/gShare/), [SOLID LLM (KloudChat)](https://boanlab.github.io/KloudChat/)

## 목표

### 사용자 친화적인 가상머신 관리 환경 제공
학생들이 개별적으로 다양한 개발 및 운영 환경을 구축하고 실습할 수 있는 웹 기반 관리 환경 제공

### 웹 기반 통합 개발 환경 제공
다양한 개발 도구와 컴파일러가 사전 설치된 환경을 제공하여 개발 환경 구축 부담 최소화

### 클라우드 인프라 운영 기회 제공
자체 클라우드 인프라를 통해 클라우드 시스템 전반에 걸친 운영 경험을 쌓을 수 있는 기회 제공

## 주요 기능

### 클라우드 리소스를 활용하여 자유롭게 가상머신 생성 및 관리
- 주어진 자원 (쿼터) 내에서 개별 가상머신에 대한 CPU, 메모리, 디스크 등 자원을 유연하게 할당 가능
- 개별 가상머신에 대해서 웹 기반 콘솔을 비롯하여 SSH 등의 원격 접속 가능

![가상머신 관리 대시보드와 콘솔 화면](/assets/img/solid/console.webp)

### 다양한 운영체제 및 스펙 제공
- 사용자별 할당된 리소스 범위 내에서 자율적인 가상머신 생성 및 관리
- 용도에 맞는 운영체제 이미지와 스펙을 선택하여 가상머신을 생성

![운영체제 이미지와 스펙 선택 화면](/assets/img/solid/template.webp)

### 다른 사용자의 가상머신과 통신 가능한 IP 주소 할당
- 캡스톤, 팀프로젝트 등에서 활용
- 물론, Private Network 구성 및 개별 IP 관리도 가능

![공유 네트워크의 IP 주소 할당 화면](/assets/img/solid/network-shared.webp)

![Private Network 구성 화면](/assets/img/solid/network-private.webp)

## 활용 예시

### C, C++, Python, Java 등의 프로그래밍 언어 실습 환경 제공
- 안전하게 격리된 시스템에서의 커널 프로그래밍 실습
- 웹, 소켓 프로그래밍 및 네트워크를 활용하는 애플리케이션 개발 실습

![터미널에서의 프로그래밍 실습과 웹 서버 실행 화면](/assets/img/solid/languages.webp)

### 자신의 개발 환경을 가상머신 내 구성
웹 브라우저를 통해 편리하게 가상머신에 접속하여 사용 가능

![브라우저에서 실행한 VSCode 화면](/assets/img/solid/vscode.webp)

### 가상머신 내 Jupyter Notebook을 구성
Pandas, matplotlib과 같은 데이터 분석 프로그래밍 가능

![브라우저에서 실행한 Jupyter Notebook 화면](/assets/img/solid/jupyter.webp)

## SOLID Cloud 운영지원센터

- Slack 채널: <https://bit.ly/solid-slack>
- 운영 서비스: 공지사항, 민원상담, 장애신고 등
</div>
