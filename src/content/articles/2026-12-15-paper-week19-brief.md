---
title: "12월 7일~13일 공개 디스플레이 논문"
searchTitle: "주간 논문 브리핑: 심청색 TADF 혼합 호스트 EQE 27.5% 수명 103.4 h, 페로브스카이트 LED 33%, 니오븀 도핑 산화인듐 TFT 50cm2/Vs, 120도 ALD ZnO, 공진공동 마이크로LED, 은나노선 투명전극"
summary: "청색 OLED에서 호스트를 바꿔 효율과 수명을 함께 올린 논문이 12월 7일부터 13일까지 공개분에 두 편 올라왔다. 심청색에서 외부양자효율 27.5%와 1000 cd/m² 기준 수명 103.4 h이 함께 나왔고, 페로브스카이트 발광소자는 33%를 넘겼다. 산화물 TFT에서는 국내 연구진 두 팀이 이동도와 저온 공정을 각각 다뤘다."
section: paper
reporter: PEER
publishedAt: 2026-12-15
collectWeekStart: '2026-12-07'
readingMinutes: 11
tags: [OLED, 청색, 페로브스카이트, 산화물TFT, 마이크로LED, 투명전극]
sources:
  - type: paper
    title: "Non-Exciplex Thermally Activated Delayed Fluorescence Mixed Host Surpassing Exciplex Host for Practical Blue OLEDs"
    url: https://doi.org/10.1002/adma.76021
  - type: paper
    title: "Variations of Triple Donors of Cyanopyridine Derivatives Facilitating Electroluminescence With External Quantum Efficiency of OLED Over 30%"
    url: https://doi.org/10.1002/adom.72082
  - type: paper
    title: "Understanding Outcoupling in Plasmonic Organic Light-Emitting Diodes"
    url: https://doi.org/10.1021/acsphotonics.6c02113
  - type: paper
    title: "Hydrogen-Bonding-Assisted Molecular Engineering for Efficient Perovskite Light-Emitting Diodes With External Quantum Efficiency Exceeding 33%"
    url: https://doi.org/10.1002/adma.75959
  - type: paper
    title: "Bio-inspired molecular design enables high-stability perovskite quantum dots"
    url: https://doi.org/10.1038/s41467-026-80208-1
  - type: paper
    title: "Interfacial Niobium Doping-Induced In-Situ Crystallization for High-Performance Indium Oxide Thin-Film Transistors"
    url: https://doi.org/10.1021/acsami.6c22795
  - type: paper
    title: "Dual-step oxygen source pulse sequence for defect modification in low-temperature ALD ZnO thin-film transistors"
    url: https://doi.org/10.1063/5.0355993
  - type: paper
    title: "Ultrathin Flexible IGZO-TFT Platform Integrating Auxiliary-Transistor Bootstrap Amplification for Electrophysiological Monitoring"
    url: https://doi.org/10.1021/acsami.6c15841
  - type: paper
    title: "Low-crosstalk resonant-cavity structured micro-LED arrays for multi-core fiber-coupled optical interconnects"
    url: https://doi.org/10.1063/5.0361408
  - type: paper
    title: "Experimental demonstration of low-speckle computer-generated holography using fast optimal-transport initialization"
    url: https://doi.org/10.1364/oe.621056
  - type: paper
    title: "White-light-driven precise angle-controlled full-color holographic arrays via relief modulation of platinum-based hybrid media"
    url: https://doi.org/10.1364/oe.616547
  - type: paper
    title: "Pyridine-Modulated Silver Nanowire Transparent Electrodes for ITO-Free Thick-Film Organic Solar Cells"
    url: https://doi.org/10.1002/smll.77023
  - type: paper
    title: "Morphology-Regulated Interfacial Ion Accessibility in Polyaniline Electrochromic Zinc-Ion Batteries"
    url: https://doi.org/10.1002/smll.76830
  - type: paper
    title: "Micropillar-confined liquid crystals for real-time mapping of microscale airflow"
    url: https://doi.org/10.1038/s41467-026-79827-5
---

12월 7일부터 13일까지 공개된 논문을 주요 저널 29종에서 전수로 훑었다. 1,232편 가운데
디스플레이와 닿는 97편을 추렸고, 그중 14편을 아래에 정리한다.

이번 구간은 청색 OLED의 호스트가 몰렸다. 발광층에서 발광체가 아니라 그 발광체를 담는
호스트를 바꿔 효율과 수명을 움직인 결과들이다. 같은 축에서 중간층을 전부 걷어낸 단층 소자
논문은 이번 호 심층기사로 따로 실었고 이 목록에서는 뺐다.

국내 연구는 세 편이다. 6·7·13번이고, 그 가운데 6번은 한국공학대학교, 7번은 부산대학교와
한국표준과학연구원이 함께했다.

## 1. 엑시플렉스를 대체한 심청색 혼합 호스트

*Advanced Materials · 12.07 · Xue-Liang Wen, 중국 칭화대 외 7인*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/01-nonexciplex-mixed-host.webp" alt="엑시플렉스 호스트와 비엑시플렉스 TADF 혼합 호스트에서 엑시톤이 어떤 경로로 움직이는지 나란히 비교한 모식도와 에너지 준위도다" />
  <figcaption>그림 1. 엑시플렉스 호스트와 비엑시플렉스 TADF 혼합 호스트의 엑시톤 거동 비교. <span class="src">Advanced Materials (2026) Figure 1</span></figcaption>
</figure>


청색 OLED에서 지금 가장 널리 쓰이는 호스트는 엑시플렉스 호스트 SiCzCz:SiTrzCz2다. 두 분자
사이에서 만들어지는 들뜬 상태를 쓰는 방식인데, 광발광 양자수율이 낮고 삼중항에서 단중항으로
되돌아오는 속도가 느리다는 약점이 함께 따라왔다.

연구진은 엑시플렉스를 쓰지 않는 n형 열활성 지연형광 호스트 CzTrzCz2를 만들어 SiCzCz와
섞었다. 순수 박막에서 광발광 양자수율이 1에 가깝고 역계간전이 속도가
2.33 × 10<sup>5</sup> s<sup>-1</sup>로 나왔다. 기존 엑시플렉스 호스트와 견주면 양자수율 2.1배,
역계간전이 5.8배, 푀르스터 에너지 전달 2.2배, 덱스터 에너지 전달 7.0배다. 중간에 증감제를
끼우지 않고 발광체로 에너지를 넘기는 경로가 여러 갈래로 열린다.

발광체 ν-DABNA를 올린 심청색 소자는 최대 외부양자효율 27.5%, 1000 cd/m<sup>2</sup>에서 휘도가
절반으로 떨어질 때까지 103.4 h를 기록했다. 기존 호스트 대비 수명이 2.1배이고, 색좌표
CIE y 0.15 미만에서 증감제 없는 심청색 형광 소자로는 가장 긴 값이라고 밝혔다.

## 2. 외부양자효율 30.6%의 시아노피리딘 발광체

*Advanced Optical Materials · 12.07 · Oleksandr Bezvikonnyi, 라트비아대 고체물리연구소·카우나스공대 외 11인 · 브로츠와프공대 공동*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/02-cyanopyridine-oled.webp" alt="tBuPThPN을 mCBP에 도핑한 OLED의 에너지 준위도와 전압별 발광 스펙트럼, 발광의 각도 의존성, 과도 발광 감쇠를 함께 보여주는 그림이다" />
  <figcaption>그림 2. tBuPThPN을 mCBP에 15 wt% 도핑한 소자의 특성. <span class="src">Advanced Optical Materials (2026) Figure 5</span></figcaption>
</figure>


시아노피리딘에 페녹사진, 디메틸아크리딘, 삼차부틸페노티아진, 삼차부틸카바졸을 전자 주개로
붙여 구조와 물성의 관계를 정리했다. 정공 이동도는 최대 4.9 × 10<sup>-4</sup> cm<sup>2</sup>/Vs,
이온화에너지는 5.37 eV까지 낮췄다. 주개 가운데 가장 강한 삼차부틸페노티아진을 붙이면 발광
파장이 길어지고 분자 내 전하 이동이 커졌다.

호스트에 도핑했을 때 전이 쌍극자 모멘트가 수평으로 눕는 비율이 78%로 나왔고, 소자
외부양자효율은 30.6%였다. 백색 OLED도 함께 만들었다. 용액 상태의 지연형광이 산소뿐 아니라
니트로방향족 폭발물로도 소광된다는 점을 함께 보고했다.

## 3. 플라스몬 OLED의 광추출 경로

*ACS Photonics · 12.09 · Claire E. Arneson, 미국 미시간대 외 5인*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/03-plasmonic-oled-outcoupling.webp" alt="산화지르코늄 위에 입힌 나노입자의 주사전자현미경 사진과 고분자 마이크로렌즈 배열의 광학현미경 사진이다" />
  <figcaption>그림 3. 나노입자 산란층과 마이크로렌즈 배열. <span class="src">ACS Photonics (2026) Figure 1</span></figcaption>
</figure>


유기물과 금속 계면에 만들어지는 플라스몬 모드는 수명과 효율, 색순도에서 이점이 있지만 소자
밖으로 잘 빠져나오지 않는다. 연구진은 나노입자 산란층을 플라스몬-엑시톤-폴라리톤이 형성되는
음극과 함께 썼다. 표면 플라스몬 폴라리톤 모드에 결합한 나노입자와 견주면 가시광 저각도
모드로 가는 산란이 1.2 ± 0.1배 늘었다.

효과는 색에 따라 갈렸다. 투명 녹색 소자에서 상부 발광 휘도가 1.4 ± 0.1배로 가장 컸고, 청색은
위아래 양극 표면 모두에서 플라스몬 모드가 생기는 탓에 0.9~1.1 ± 0.1배로 거의 변하지 않았다.
상부 표면에 마이크로렌즈 배열을 올린 쪽이 1.8 ± 0.1배로 더 나았다.

## 4. 외부양자효율 33%를 넘긴 페로브스카이트 발광소자

*Advanced Materials · 12.09 · Yan-Lin Xu, 마카오과기대·선전대 외 12인 · 홍콩대 공동*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/04-perovskite-led-strain.webp" alt="페로브스카이트 발광소자의 적층 구조와 전류밀도-전압-휘도 특성, 전류밀도에 따른 외부양자효율 곡선이다" />
  <figcaption>그림 4. 페로브스카이트 발광소자의 구조와 전류-전압-휘도, 외부양자효율. <span class="src">Advanced Materials (2026) Figure 5</span></figcaption>
</figure>


페로브스카이트 막에 남는 인장 변형은 이온이 움직이는 데 필요한 활성화에너지를 낮춰 결함을
만들고 비발광 재결합을 키운다. 연구진은 1,4-사이클로헥실디메틸암모늄 양이온을 썼다. 전자가
부족한 암모늄기 두 개가 할로겐 이온과 강한 수소결합을 만들어 골격에 단단히 붙는다.

이 양이온이 막의 잔류 변형을 인장에서 압축으로 돌려놓았다. 결정화가 늦춰져 막이 치밀하고
고르게 자랐고, 열소광 활성화에너지가 올라가면서 (100) 방향으로 정렬됐다. 외부양자효율은
33%를 넘겼다.

## 5. 생체 분자에서 따온 페로브스카이트 양자점 안정성

*Nature Communications · 12.11 · Yuhang Cui 외 17인*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/05-perovskite-qd-ligand.webp" alt="단백질의 프롤린이 만드는 베타턴 구조에서 따온 양쪽성 이온 리간드가 페로브스카이트 양자점 격자를 붙드는 방식을 보여주는 모식도와 계산 결과다" />
  <figcaption>그림 5. 생체 분자에서 따온 리간드 설계. 프롤린이 만드는 구조를 양자점 격자 안정화에 옮겼다. <span class="src">Nature Communications (2026) Figure 1, CC BY-NC-ND 4.0</span></figcaption>
</figure>


페로브스카이트 양자점은 색순도와 색조절에서 앞서지만 안정성이 약한 고리다. 생체 분자의
구조에서 착안한 리간드 설계로 그 안정성을 높인 연구다. 4번이 효율 쪽을 올렸다면 이 편은
같은 재료계의 다른 축을 다룬다.

## 6. 니오븀 계면 도핑으로 결정화한 산화인듐 TFT

*ACS Applied Materials & Interfaces · 12.09 · Su-Jin Sim, 한양대 외 4인 · 한국공학대 공동*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/06-nb-doped-in2o3-tft.webp" alt="하부 게이트 상부 접촉 박막트랜지스터의 구조와 제작 공정 순서, 니오븀을 넣은 산화인듐 박막의 두께와 니오븀 농도를 함께 보여주는 그림이다" />
  <figcaption>그림 6. 하부 게이트 상부 접촉 TFT 구조와 제작 공정, 박막 두께와 니오븀 농도. <span class="src">ACS Applied Materials &amp; Interfaces (2026) Figure 1</span></figcaption>
</figure>


산화물 반도체 TFT에서 결정성과 결함 제어, 저온 공정은 그동안 서로를 깎아먹는 관계였다.
연구진은 원자층증착으로 올린 산화인듐 박막의 채널과 게이트 절연막 계면에 니오븀을 넣었다.

니오븀 농도를 조절하면 막이 비정질에서 입방정 빅스바이트 상으로 바뀐다. 최적 농도에서
결정화가 촉진되면서 산소 공공과 관련된 결함이 함께 줄었다. 전계효과 이동도는 약
50 cm<sup>2</sup>/Vs, 동작 안정성도 함께 확보했다고 밝혔다. 니오븀이 모자라면 결정화가 제대로
일어나지 않았다.

## 7. 물과 오존을 차례로 넣는 120 °C 산화아연 증착

*Applied Physics Letters · 12.09 · Seung-Hun Lee, 한밭대 신소재공학과 외 7인 · 부산대·한국표준과학연구원 공동*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/07-dual-step-ald-zno.webp" alt="산소 공급원을 한 번만 넣었을 때와 두 단계로 나눠 넣었을 때 원자층증착으로 자란 산화아연 박막의 성장 속도와 구조 특성을 비교한 그림이다" />
  <figcaption>그림 7. 단일 펄스와 이중 펄스 산소 공급원으로 증착한 산화아연 박막의 성장·구조 특성. <span class="src">Applied Physics Letters (2026) Figure 1</span></figcaption>
</figure>


저온 원자층증착에서 산소 공급원을 하나만 쓰면 막이 자라는 속도와 결함을 누르는 일이 서로
걸린다. 연구진은 한 주기 안에서 물과 오존을 차례로 펄스해 그 교환 관계를 풀었다.

물만 쓰면 성장 속도는 빠르지만 산소 관련 결함이 많이 남고, 오존만 쓰면 결함은 줄지만 탄소
잔류물이 소자 특성을 깎는다. 물 다음 오존 순서가 표면 반응과 잔류 리간드·탄소 부산물 제거를
함께 얻어, 120 °C에서 성장과 치밀화와 결함 조절 사이에 가장 나은 균형을 냈다.

## 8. 증폭단을 더하지 않고 이득을 올린 유연 IGZO-TFT

*ACS Applied Materials & Interfaces · 12.10 · Boyi Xing, 중국 상하이대 외 5인*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/08-flexible-igzo-amplifier.webp" alt="피부에 붙이는 유연 아날로그 전단부의 구성과 기계적 유연성, 신호 증폭 경로를 함께 정리한 개념도다" />
  <figcaption>그림 8. 유연 아날로그 전단부의 개념도. <span class="src">ACS Applied Materials &amp; Interfaces (2026) Figure 1</span></figcaption>
</figure>


두께 약 5 µm 폴리이미드 위에 30 nm IGZO 활성층을 올린 유연 TFT 플랫폼이다. 다이오드로
연결한 보조 트랜지스터가 부트스트랩 부하의 내부 노드 결합을 바꿔 출력 저항을 올리는데,
증폭단을 하나 더 붙이지 않고 전압 이득을 약 17에서 37 V/V로 올렸다.

TFT 40개에서 소자 간 균일도를 확인했고, 게이트 절연막과 IGZO 계면을 전기용량-전압과
저주파 잡음으로 평가했다. 바이어스 스트레스와 온도 의존, 굽힘, 보관 시험을 함께 실었다.

## 9. 광섬유 다발에 결합하는 공진공동 마이크로LED 배열

*Applied Physics Letters · 12.09 · Xiaolong Liu, 중국과학원 반도체연구소 외 10인*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/09-rcled-microled-interconnect.webp" alt="광연결 구성과 공진공동 마이크로LED 배열의 단면 구조, 그리고 제작한 소자의 주사전자현미경 사진이다" />
  <figcaption>그림 9. 광연결 구성과 공진공동 마이크로LED 배열, 주사전자현미경 사진. <span class="src">Applied Physics Letters (2026) Figure 1</span></figcaption>
</figure>


마이크로LED를 표시장치가 아니라 광연결에 쓴 연구다. 일반 LED는 램버시안 방사라 퍼지는
각도가 커서 채널 사이 간섭이 심하고 집적 밀도가 제한된다.

발광 지름 50 µm 공진공동 LED 7채널 배열을 만들고, 위아래 분포브래그반사기로 이중 패브리-페로
공동을 구성했다. 반사율과 공동 길이를 맞추면 축 방향 수직 모드가 커지고 축에서 벗어난
자발방출이 눌린다. 전류 밀도 30~50 A/cm<sup>2</sup>에서 원거리장 발산각이 135° 이상에서
110° 미만으로 좁아졌고, 30 A/cm<sup>2</sup>에서 발광 피크 450.4 nm, 반치폭 14.34 nm였다.
7코어 광섬유 다발과 결합해 측정했다.

증강현실용 마이크로LED의 열에 의한 화면 불균일을 다룬 Optics Express 논문도 이번 구간에
올라왔다. 지난 호 도파관 기사에서 남은 병목으로 광원을 짚었던 자리와 맞닿는 주제인데, 게재
승인 상태로 본문이 아직 공개되지 않아 목록에 넣지 않았다.

## 10. 최적수송 초기화로 줄인 홀로그램 스페클

*Optics Express · 12.09 · Lorenzo Perot 외 9인*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/10-optimal-transport-cgh.webp" alt="무작위 위상에서 출발한 경로와 최적수송 초기화를 쓴 경로의 재구성 결과를 같은 목표 영상에 대해 비교한 그림이다" />
  <figcaption>그림 10. 위상 복원 경로별 모의 비교. 같은 목표 영상을 푸리에 변환 전파로 재구성했다. <span class="src">Optics Express (2026) Figure 2</span></figcaption>
</figure>


위상 변조만 쓰는 컴퓨터 생성 홀로그래피는 반복 푸리에 변환 알고리즘에 기대는데, 무작위
위상에서 출발하기 때문에 스페클 잡음과 소용돌이에 의한 정체가 생긴다. 최적수송 초기화는 빛
에너지를 미리 결정론적으로 배분해 그 문제를 피하지만 그동안 시뮬레이션에 머물러 있었다.

연구진은 앤더슨 가속을 건 합성곱 싱크혼 풀이로 매끄럽고 소용돌이가 없는 위상 씨앗을 만들어
액정온실리콘 공간광변조기에 올렸다. 무작위 초기화를 쓴 최신 알고리즘과 견줘 재구성 오차와
스페클 대비가 둘 다 절반 이상 줄었고 계산 시간은 비슷했다. 3차원 다평면 홀로그래피와 RGB,
증강현실 재구성도 함께 보였다.

## 11. 각도로 색을 가르는 백금 혼합매질 홀로그램 배열

*Optics Express · 12.07 · Zhihao Zhang 외 7인*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/11-platinum-color-hologram.webp" alt="주기가 다른 격자가 보는 각도에 따라 서로 다른 구조색을 내는 사진과, 푸리에 변환 홀로그램의 원거리장 재구성 결과다" />
  <figcaption>그림 11. 각도에 따라 달라지는 격자의 구조색과 홀로그램 재구성. <span class="src">Optics Express (2026) Figure 6</span></figcaption>
</figure>


백색광 조명에서 구조색을 내는 표면 요철 격자는 변조 높이가 성능을 제한한다. 백금 기반 혼합
매질에 산화세륨을 넣어 회절 효율을 15.4%에서 26.3%로 올렸다. 청자색 레이저를 쬐면 산화세륨의
격자 산소가 풀리면서 이산화백금이 만들어지고, 그 반응으로 표면 변형이 최대 297.8 nm까지
생긴다.

주기가 다른 격자 배열 두 벌을 같은 영역 안에 만들었다. 같은 각도에서 한 벌은 기준 RGB
반사색을, 다른 한 벌은 다른 색을 낸다. 관찰 각도를 투과형 홀로그램 회절로 끌어내 각도에 따라
다른 정보를 보이게 했다.

## 12. ITO보다 품질지수가 높은 은나노선 투명전극

*Small · 12.08 · Asif Parwaz, 프랑스 리모주대·CNRS XLIM 외 7인*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/12-agnw-transparent-electrode.webp" alt="ITO 전극과 산화아연·은나노선·산화아연 전극의 파장별 투과율과 면저항, 성능지수, 그리고 표면 분석 결과를 함께 보여주는 그림이다" />
  <figcaption>그림 12. ITO와 ZnO/AgNW/ZnO 전극의 투과율·면저항과 성능지수, 표면 분석. <span class="src">Small (2026) Figure 1, CC BY 4.0</span></figcaption>
</figure>


산화아연/은나노선/산화아연 구조 전극에 피리딘 중간층을 전자 선택층으로 넣었다. 550 nm에서
투과율 88.27%, 면저항 13.24 Ω/sq가 나와 품질지수가 21.69 × 10<sup>-3</sup> Ω<sup>-1</sup>로
ITO보다 높았다. 은나노선 표면 거칠기도 함께 낮아졌다.

계면의 피리딘 쌍극자가 일함수를 어떻게 바꾸는지 분석했고, 상온에서 3개월, 90 °C에서 3주
안정성을 보고했다. 유기 태양전지를 대상으로 한 연구지만 용액공정 ITO 대체 전극이라는 점에서
표시장치 쪽과 조건을 공유한다.

## 13. 형태로 이온 접근성을 조절한 폴리아닐린 전기변색 전극

*Small · 12.10 · Hyun Jung Kwon, 아주대 외 12인 · 성균관대 공동*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/13-pani-electrochromic.webp" alt="막대형, 다공성, 중공 폴리아닐린 전극의 착색 효율과 전기변색 성능을 비교한 그림이다" />
  <figcaption>그림 13. 막대형·다공성·중공 폴리아닐린 전극의 전기변색 성능. <span class="src">Small (2026) Figure 6</span></figcaption>
</figure>


전도성 고분자 전극에서 형태가 이온 수송과 계면 전하 보상에 영향을 준다는 것은 알려져
있었지만, 계면 이온의 에너지 지형을 어떻게 바꾸는지는 덜 밝혀져 있었다. 연구진은 기공 구조와
표면 형상을 달리한 폴리아닐린 전극을 만들어 아연 이온 전해질에서 비교했다.

최적화한 다공성 전극이 용량 149.3 mAh/g, 4 A/g에서 97.3% 유지율, 1,400회 순환 안정성을 냈다.
아연-폴리아닐린 파우치 셀에서는 약 100 mAh/g으로 800회에서 93.9%가 남았다. 분자동역학 계산은
전극 형태가 이온 흡착 에너지 우물의 깊이와 분포를 바꾸고, 그것이 안정화와 이동도 사이의 교환
관계를 만든다는 것을 보였다.

## 14. 미세 기류를 실시간으로 읽는 마이크로기둥 액정

*Nature Communications · 12.09 · Ufuoma I. Kara 외 15인*

<figure class="fig-single">
  <img src="/articles/2026-12-15-paper-week19-brief/14-micropillar-lc-airflow.webp" alt="공기와 액정이 만나는 계면의 배향 방식에 따라 액정 분자가 기류에 어떻게 반응하는지 나눠 보여주는 모식도다" />
  <figcaption>그림 14. 계면 배향이 액정의 기류 반응을 가른다. <span class="src">Nature Communications (2026) Figure 1, CC BY-NC-ND 4.0</span></figcaption>
</figure>


마이크로기둥 안에 액정을 가둬 미세한 기류를 실시간으로 지도화했다. 표시장치용 연구는
아니지만, 액정 배향이 외력에 어떻게 반응하는지를 공간 분해능을 가지고 읽어내는 방법이라는
점에서 배향 제어 쪽과 닿는다.
