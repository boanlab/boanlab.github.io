---
title: SOLID Cloud Platform @ DKU
eyebrow: SOLID Cloud
headline_ko: "이미 현장에서 돌아가고 있습니다."
headline: "Already Running in the Field."
lead_ko: "SOLID Cloud Platform @ DKU. 단국대학교 학생들을 위한 사설 클라우드입니다."
lead: "SOLID Cloud Platform @ DKU, a private cloud for Dankook University students."
permalink: /solid-cloud/
description: 단국대학교 학생들이 가상머신과 쿠버네티스 클러스터를 자유롭게 활용할 수 있는 사설 클라우드 플랫폼
---
<div class="wrap sec prose wide" markdown="1">

<p class="btns"><a class="btn" href="https://drive.google.com/file/d/19fAbmYU-Vs6se9yFEE_pA2JiZ4BysOwC/view?usp=sharing">{% include t.html ko="사용자 설명서" en="User Guide" %}</a> <a class="btn line" href="https://drive.google.com/file/d/1qv3Lavs0K3WtwlWO-cl-qvHqwln2I2-V/view?usp=sharing">{% include t.html ko="VSCode 매뉴얼" en="VSCode Manual" %}</a> <a class="btn line" href="https://drive.google.com/file/d/1SRiBuiFDyWG8WBVU3NfYeuKvgz8vlk-o/view?usp=sharing">{% include t.html ko="Jupyter 매뉴얼" en="Jupyter Manual" %}</a> <a class="btn line" href="https://drive.google.com/file/d/19s9Phj9kEMSzdTz2dxHGI0m-IBRxRjpl/view?usp=sharing">{% include t.html ko="VPN 접속 가이드" en="VPN Access Guide" %}</a></p>

## {% include t.html ko="소개" en="Overview" %}

- {% include t.html ko="SOLID Cloud Center(전기, 공조, 방재, 시설, 보안 등이 갖춰진 물리적인 서버룸) 구축" en="Built the SOLID Cloud Center, a physical server room with power, cooling, disaster prevention, facilities, and security" %}
- {% include t.html ko="서버·스토리지·네트워크 등 클라우드 인프라를 직접 구성하여 AWS, GCP, Azure와 유사한 환경 제공" en="Provides an environment similar to AWS, GCP, and Azure on our own servers, storage, and network" %}
- {% include t.html ko="학생들이 가상머신, 쿠버네티스 클러스터 등을 자유롭게 활용할 수 있는 사설 클라우드 플랫폼 운영" en="Operates a private cloud platform where students can freely use virtual machines, Kubernetes clusters, and more" %}

{% include t.html ko="관련 서비스" en="Related services" %}: [SOLID GPU (gShare)](https://boanlab.github.io/gShare/), [SOLID LLM (KloudChat)](https://boanlab.github.io/KloudChat/)

## {% include t.html ko="목표" en="Goals" %}

### {% include t.html ko="사용자 친화적인 가상머신 관리 환경 제공" en="User-Friendly Virtual Machine Management" %}
{% include t.html ko="학생들이 개별적으로 다양한 개발 및 운영 환경을 구축하고 실습할 수 있는 웹 기반 관리 환경 제공" en="A web-based environment where each student can build and practice with a variety of development and operations setups" %}

### {% include t.html ko="웹 기반 통합 개발 환경 제공" en="Web-Based Integrated Development Environment" %}
{% include t.html ko="다양한 개발 도구와 컴파일러가 사전 설치된 환경을 제공하여 개발 환경 구축 부담 최소화" en="Development tools and compilers come preinstalled, minimizing setup work" %}

### {% include t.html ko="클라우드 인프라 운영 기회 제공" en="Hands-On Cloud Infrastructure Operations" %}
{% include t.html ko="자체 클라우드 인프라를 통해 클라우드 시스템 전반에 걸친 운영 경험을 쌓을 수 있는 기회 제공" en="Our own cloud infrastructure gives students operational experience across the whole cloud system" %}

## {% include t.html ko="주요 기능" en="Key Features" %}

<details class="fold" markdown="1">
<summary>{% include t.html ko="클라우드 리소스를 활용하여 자유롭게 가상머신 생성 및 관리" en="Create and Manage Virtual Machines Freely" %}</summary>

- {% include t.html ko="주어진 자원 (쿼터) 내에서 개별 가상머신에 대한 CPU, 메모리, 디스크 등 자원을 유연하게 할당 가능" en="Flexibly assign CPU, memory, and disk to each virtual machine within your quota" %}
- {% include t.html ko="개별 가상머신에 대해서 웹 기반 콘솔을 비롯하여 SSH 등의 원격 접속 가능" en="Connect to each virtual machine through a web console or remotely over SSH" %}

![가상머신 관리 대시보드와 콘솔 화면](/assets/img/solid/console.webp)

</details>

<details class="fold" markdown="1">
<summary>{% include t.html ko="다양한 운영체제 및 스펙 제공" en="Choice of Operating Systems and Specs" %}</summary>

- {% include t.html ko="사용자별 할당된 리소스 범위 내에서 자율적인 가상머신 생성 및 관리" en="Create and manage virtual machines on your own within your assigned resources" %}
- {% include t.html ko="용도에 맞는 운영체제 이미지와 스펙을 선택하여 가상머신을 생성" en="Pick the operating system image and spec that suit your purpose" %}

![운영체제 이미지와 스펙 선택 화면](/assets/img/solid/template.webp)

</details>

<details class="fold" markdown="1">
<summary>{% include t.html ko="다른 사용자의 가상머신과 통신 가능한 IP 주소 할당" en="IP Addresses Reachable from Other Users' Virtual Machines" %}</summary>

- {% include t.html ko="캡스톤, 팀프로젝트 등에서 활용" en="Useful for capstone and team projects" %}
- {% include t.html ko="물론, Private Network 구성 및 개별 IP 관리도 가능" en="Private networks and individual IP management are also supported" %}

![공유 네트워크의 IP 주소 할당 화면](/assets/img/solid/network-shared.webp)

![Private Network 구성 화면](/assets/img/solid/network-private.webp)

</details>

## {% include t.html ko="활용 예시" en="Use Cases" %}

<details class="fold" markdown="1">
<summary>{% include t.html ko="C, C++, Python, Java 등의 프로그래밍 언어 실습 환경 제공" en="Practice Programming in C, C++, Python, Java, and More" %}</summary>

- {% include t.html ko="안전하게 격리된 시스템에서의 커널 프로그래밍 실습" en="Kernel programming on a safely isolated system" %}
- {% include t.html ko="웹, 소켓 프로그래밍 및 네트워크를 활용하는 애플리케이션 개발 실습" en="Web, socket, and networked application development" %}

![터미널에서의 프로그래밍 실습과 웹 서버 실행 화면](/assets/img/solid/languages.webp)

</details>

<details class="fold" markdown="1">
<summary>{% include t.html ko="자신의 개발 환경을 가상머신 내 구성" en="Your Own Development Environment in a Virtual Machine" %}</summary>

{% include t.html ko="웹 브라우저를 통해 편리하게 가상머신에 접속하여 사용 가능" en="Access your virtual machine conveniently from a web browser" %}

![브라우저에서 실행한 VSCode 화면](/assets/img/solid/vscode.webp)

</details>

<details class="fold" markdown="1">
<summary>{% include t.html ko="가상머신 내 Jupyter Notebook을 구성" en="Jupyter Notebook in a Virtual Machine" %}</summary>

{% include t.html ko="Pandas, matplotlib과 같은 데이터 분석 프로그래밍 가능" en="Data analysis with tools such as Pandas and matplotlib" %}

![브라우저에서 실행한 Jupyter Notebook 화면](/assets/img/solid/jupyter.webp)

</details>

## {% include t.html ko="SOLID Cloud 운영지원센터" en="SOLID Cloud Support Center" %}

- {% include t.html ko="Slack 채널" en="Slack channel" %}: <https://bit.ly/solid-slack>
- {% include t.html ko="운영 서비스: 공지사항, 민원상담, 장애신고 등" en="Services: announcements, inquiries, and incident reports" %}
</div>
