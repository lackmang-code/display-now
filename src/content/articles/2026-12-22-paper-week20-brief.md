---
title: "12월 14일~20일 공개 디스플레이 논문"
searchTitle: "2026년 12월 14일~20일 디스플레이 논문 정리: BT.2020 녹색 외부양자효율 58.7%, 탠덤 QLED 52.63%, 마이크로LED 1.88×10^5 cd/m2, 구리 메시 92.2% 투과, AR 도파관 색역, HMD 색진동 역치"
summary: "12월 14일~20일에 공개된 디스플레이 논문 1,406편 가운데 14편을 정리했다. 발광체 색순도와 탠덤 수명, 마이크로LED 집적, 양자점 패터닝, AR 도파관 색역이 이번 구간의 축이었다."
section: paper
reporter: PEER
publishedAt: 2026-12-22
collectWeekStart: '2026-12-14'
readingMinutes: 11
tags: [주간정리, OLED, 양자점, 마이크로LED, 페로브스카이트, AR, 투명전극]
sources:
  - type: paper
    title: "Room-temperature synthesis of B,N-multi-resonance emitters enabling high-performance, BT.2020-green narrowband electroluminescence"
    url: https://doi.org/10.1038/s41467-026-80344-8
  - type: paper
    title: "All-solution-processed tandem quantum-dot light-emitting diodes with exceptional efficiency and stability"
    url: https://doi.org/10.1038/s41467-026-81151-x
  - type: paper
    title: "Interface-directed charge regulation enables efficient quantum dots/organic hybrid tandem LEDs"
    url: https://doi.org/10.1038/s41467-026-80665-8
  - type: paper
    title: "Water-Mediated Halide-Selective Coupling in Zeolite-Confined Lead Halide Quantum Dots With Narrow Emission Bandwidths"
    url: https://doi.org/10.1002/adfm.80291
  - type: paper
    title: "Humidity-Assisted Large pi-Conjugated Molecular Assembly Enables Ambient-Air Fabrication of Sky-Blue Perovskite Light-Emitting Diodes"
    url: https://doi.org/10.1021/acsami.6c17665
  - type: paper
    title: "Integration of High-Brightness Micro-LED Displays via Ag Reflectors and Pre-Patterned Polymer Filling"
    url: https://doi.org/10.1002/lpor.72307
  - type: paper
    title: "Conjugate Electrospinning Enables Color-Tunable Stretchable ACEL Fibers with a Mitigated Luminance-Stretchability Trade-off for Multimodal Visual Sensing"
    url: https://doi.org/10.1002/adma.76135
  - type: paper
    title: "Synergistic Interface Engineering of Cu Mesh Electrodes With High Optical Transmittance and Mechanical Robustness for Flexible Optoelectronics"
    url: https://doi.org/10.1002/adom.72236
  - type: paper
    title: "Long-Term Storable Quantum Dot Photoresist Ink Based on a Dual Photo-Activated Crosslinker"
    url: https://doi.org/10.1002/smll.77249
  - type: paper
    title: "Learning-based optimization of multiplexed volume-grating recording angles for color-uniform waveguide-based AR glasses"
    url: https://doi.org/10.1364/oe.618186
  - type: paper
    title: "Waveguide exit-pupil brightness uniformization based on electro-optical effect of liquid crystal polarization volume gratings"
    url: https://doi.org/10.1364/oe.622900
  - type: paper
    title: "Wide-Color-Gamut Augmented Reality Vector Light-Field Display Enabled by a Full-Color Pixelated Volume Holographic Flat Lens"
    url: https://doi.org/10.1002/lpor.72366
  - type: paper
    title: "A Tri-Band Electrochromic and Mechanically Reconfigurable Smart Window for Visible-Near-Infrared-Mid-Infrared Regulation"
    url: https://doi.org/10.1002/adfm.80257
  - type: paper
    title: "Cone-opponent amplitude budget for imperceptible color vibration on head-mounted displays"
    url: https://doi.org/10.1364/oe.615597
---

12월 14일~20일에 색인된 논문 1,406편을 훑어 디스플레이에 닿는 14편을 골랐다. 발광체 쪽은
색순도와 탠덤 수명으로, 공정 쪽은 마이크로LED 집적과 양자점 패터닝으로, 광학 쪽은 AR 도파관의
색역과 휘도 균일도로 모였다. 심층으로 따로 다룬 폴더블 커버윈도 필름은 여기서 뺐다.

## 1. 상온에서 만든 BT.2020 녹색 다중공명 발광체

*Zheng-Guang Wu 외 12인 · Nature Communications · 12월 15일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/01-bn-mr-emitter.webp" alt="기존 붕소화 반응 세 가지와 이 논문의 상온 무리튬 경로를 비교한 반응식, 정전기 퍼텐셜 분포, 실제 반응 플라스크 사진." />
  <figcaption>그림 1. 기존 붕소화 경로(a~c)와 이 논문의 상온 경로(d). 아래는 정전기 퍼텐셜 분포와 실제 반응 모습이다. <span class="src">Nature Communications (2026) Figure 1 · CC BY-NC-ND 4.0</span></figcaption>
</figure>

붕소-질소 다중공명(MR) 발광체는 색순도가 높지만, 만들 때 반응성이 큰 리튬 시약과 높은 온도,
독성 용매가 필요했다. 저자들은 전자를 강하게 내주는 디인돌로카르바졸을 1,2-아자보린이 들어간
다중공명 골격에 붙여 특정 탄소-수소 결합을 미리 활성화했다. 그 결과 리튬 없이 상온에서
붕소화가 진행돼 수율이 90%를 넘었다. 나온 발광체 NB-ICzN-2는 515 nm에서 반치폭 17 nm로
빛났고, 상부발광 소자에서 외부양자효율 58.7%와 거의 없는 효율 감소를 보였다. 전기발광
스펙트럼의 반치폭은 17.7 nm, CIEy는 약 0.783으로 BT.2020 녹색 기준에 근접했다.

## 2. 용액공정만으로 만든 탠덤 양자점 소자

*Xuelian Pu 외 4인 · Nature Communications · 12월 18일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/02-tandem-qled.webp" alt="PEDOT:PSS를 PDMS 스탬프로 전사 인쇄하는 여섯 단계 공정도, 광발광 스펙트럼 비교, 단일 소자와 탠덤 소자의 적층 구조, 단면 전자현미경 사진." />
  <figcaption>그림 2. PEDOT:PSS 전사 인쇄 공정과 탠덤 소자 적층 구조, 단면 분석. <span class="src">Nature Communications (2026) Figure 1 · CC BY-NC-ND 4.0</span></figcaption>
</figure>

용액공정으로만 만든 탠덤 양자점 발광소자는 효율은 높아도 작동 수명이 짧았다. 저자들은
ZnMgO 위에 PEDOT:PSS를 직접 바르는 대신, 가열과 가압을 함께 쓰는 전사 인쇄로 옮겨
붙여 전하생성층을 만들었다. 전사할 때 걸린 압력이 PEDOT:PSS 분자를 더 촘촘히 쌓아
전하생성이 고르게 일어났다. 소자는 외부양자효율 52.63%와 1000 cd/m²에서 T95 수명
12,338 h를 기록했다. 전사 인쇄는 PEDOT:PSS 층을 45 µm 정밀도로 패터닝하는 것도
가능하게 해, 발광 패턴을 그려 넣은 탠덤 소자를 만들어 보였다.

## 3. 양자점과 유기 소자를 겹친 근적외 탠덤

*Ye Wang 외 10인 · Nature Communications · 12월 14일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/03-nir-hybrid-tandem.webp" alt="양자점 소자와 유기 소자를 겹친 탠덤 구조도, 두 전자수송 분자의 구조식과 장단점 비교, 전하 흐름 모식도, X선 산란과 광발광 스펙트럼." />
  <figcaption>그림 3. 하이브리드 탠덤 구조와 전자수송층 분자 교체에 따른 전하 전달 변화. <span class="src">Nature Communications (2026) Figure 1 · CC BY-NC-ND 4.0</span></figcaption>
</figure>

양자점 소자와 유기 소자를 직렬로 겹치면 근적외 발광 효율을 30% 위로 올릴 수 있지만, 두
소자의 전하수송 특성과 효율 감소 거동이 달라 전압과 효율이 그대로 더해지지 않는다. 저자들은
성능을 제약하는 쪽인 양자점 소자에 주입과 수송을 집중해 손봤다. 전자수송층 분자를 바꾸고
전하생성 계면을 다시 설계해 양쪽이 같은 전류에서 균형을 이루게 했다. 결과는 전압이 거의
그대로 더해지는 탠덤 소자였고, 780 nm에서 외부양자효율 35%가 나왔다.

## 4. 물이 다리를 놓는 제올라이트 속 양자점

*Joon Young Kim 외 12인 · Advanced Functional Materials · 12월 16일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/04-zeolite-qd.webp" alt="제올라이트 FAU의 골격 구조와 양이온 자리, 할로젠 종류별 양자점 구조 모형, 조성별 X선 회절 패턴." />
  <figcaption>그림 4. 제올라이트 FAU 골격과 할로젠 종류별 양자점 구조, 조성별 X선 회절 패턴. <span class="src">Advanced Functional Materials (2026) Figure 1</span></figcaption>
</figure>

세슘 납 할로젠화물 나노결정은 좁고 색을 조절하기 쉬운 발광을 내지만 습기에 약하다. 제올라이트
구멍 안에 가두면 안정해지는데, 갇힌 것이 정확히 무엇이고 물을 먹었을 때 왜 발광이 달라지는지는
밝혀져 있지 않았다. 전남연구원이 참여한 이 연구는 FAU 제올라이트에 가둔 사면체 양자점이 물에
반응하는 방식이 할로젠마다 다르다는 것을 보였다. 완전히 수화되면 브로민과 아이오딘 양자점은
물이 다리를 놓아 서로 전자적으로 이어진 큰 영역을 이루는 반면, 염소 양자점은 떨어진 채
남는다. 브로민 양자점의 광발광 양자수율은 최대 66.5%였다. 물이 분해를 일으키는 것이 아니라
할로젠에 따라 결합을 여닫는 매개로 작동한다는 것이 이 논문의 결론이다.

## 5. 글로브박스 없이 대기 중에서 만든 청록색 페로브스카이트 소자

*Chenhua Wang 외 11인 · ACS Applied Materials & Interfaces · 12월 15일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/05-skyblue-peled.webp" alt="PyMA-HCl 분자 구조와 질소 분위기 대 대기 중 조립 거동 비교 모식도, 광발광 스펙트럼, 원자력현미경 표면 거칠기, 주사전자현미경 사진, 접촉각 비교." />
  <figcaption>그림 5. 질소 분위기와 대기(상대습도 30%)에서 PyMA-HCl이 달리 조립되는 모습과 그에 따른 표면 거칠기·접촉각 변화. <span class="src">ACS Applied Materials &amp; Interfaces (2026) Figure 1</span></figcaption>
</figure>

청색 페로브스카이트 소자를 대기 중에서 만들 수 있으면 비용이 내려가지만, 습기가 결정화를
흐트러뜨리고 묻힌 계면에 결함을 만든다. 저자들은 습기를 막는 대신 이용했다. 습기가
1-피렌메틸아민 염산염의 이온쌍을 떼어 내 분자끼리 쌓이는 것을 막고, 아미노기가 위를 향한
고른 조립 계면을 만든다. 그 친수성 표면이 전구체를 잘 적시고 결정 생성 자리를 제공한다.
상대습도 30% 대기에서 만든 막의 표면 거칠기는 질소 분위기의 8.77 nm에서 3.04 nm로
내려갔고, 광발광 양자수율은 약 61.4%였다. 소자는 최대 외부양자효율 약 3.14%, 최대 휘도
1848.97 cd/m²를 냈다.

## 6. 접합 전에 고분자를 미리 채운 마이크로LED

*Haojie Zhou 외 6인 · Laser &amp; Photonics Reviews · 12월 16일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/06-microled-ppf.webp" alt="은 반사판과 미리 채운 고분자가 들어간 마이크로LED 화소의 단면 구조도와 주사전자현미경 사진, CMOS 기판에 접합된 단면." />
  <figcaption>그림 6. 은 반사판과 미리 채운 고분자(PPF)가 들어간 화소 구조와 CMOS 접합 단면. <span class="src">Laser &amp; Photonics Reviews (2026) Figure 1</span></figcaption>
</figure>

마이크로LED를 CMOS에 붙이려면 빛을 잘 끌어내면서 레이저 리프트오프를 버티는 기계적 지지가
함께 필요하다. 저자들은 플립칩 접합 전에 화소 사이를 고분자로 미리 채웠다. 이 구조가 화소
사이를 보강하면서 접합 후 언더필 공정 자체를 없앴다. 은 반사판을 더한 소자는 최대 휘도
1.88 × 10⁵ cd/m², 최대 외부양자효율 42.71%로 기준 소자보다 각각 59.32%, 33.34%
높았다. 85°C·상대습도 85%에서 336 h 가속시험을 거친 뒤 모델로 외삽한 1000 h 화소
수율은 98.59%였다.

## 7. 늘어나도 밝기를 덜 잃는 교류 전계발광 섬유

*Yi Chen 외 9인 · Advanced Materials · 12월 16일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/07-acel-fiber.webp" alt="재활 장갑 응용 개념도, 전계발광 섬유의 다층 구조, 액체금속 전극 제작 공정, 두 바늘 전기방사 공정, 색변환층에 따른 발광색 사진." />
  <figcaption>그림 7. 색을 바꿀 수 있는 교류 전계발광 섬유의 구조와 제작 공정, 색변환층에 따른 발광. <span class="src">Advanced Materials (2026) Figure 1</span></figcaption>
</figure>

실에 스스로 빛나는 기능을 넣으려면 늘어날 때 전극이 끊기는 것과 밝기가 떨어지는 것을 함께
풀어야 한다. 저자들은 다공성 열가소성 폴리우레탄에 구리를 섞은 액체금속을 올려 큰 변형에서도
전기적으로 이어지는 안쪽 전극을 만들고, 바늘 두 개를 쓰는 전기방사로 서로 얽힌 발광층을 한
번에 뽑았다. 섬유는 최대 변형률 300%를 견디며 850 V·6 kHz에서 최대 휘도
260.93 cd/m²를 냈다. 양이온 염료 두 가지로 색변환을 단계적으로 걸어 색역을 넓혔고, 따로
제어되는 두 전극으로 위치마다 다른 색을 냈다.

## 8. 인듐을 쓰지 않는 구리 메시 투명전극

*Xiao Lu 외 8인 · Advanced Optical Materials · 12월 18일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/08-cu-mesh-electrode.webp" alt="육각 구리 합금 메시 전극의 제작 공정도와 반사방지막 적층 구조, 투과율과 반사율 표시." />
  <figcaption>그림 8. 육각 구리 합금 메시 전극의 제작 공정과 양면 반사방지막 구조. <span class="src">Advanced Optical Materials (2026) Figure 1</span></figcaption>
</figure>

인듐주석산화물은 잘 깨지고 자원이 한정돼 있다. 저자들은 아르곤 플라스마로 표면을 활성화하고
NiCr 시드층을 깐 뒤 사진식각으로 육각 메시를 만들고, 양면에 Nb₂O₅/SiO₂ 반사방지막을
올렸다. 계면에 생긴 Ni-O·Cr-O 결합이 PET 기판 위에서 5B 등급 밀착력을 냈다. 선폭 10 µm,
피치 1000 µm 메시는 550 nm에서 투과율 92.2%, 400~800 nm 평균 91.6%, 면저항
12.4 Ω/sq를 보였다. 곡률반경 3 mm로 1만 회 굽힌 뒤 저항 변동은 10% 이하였고,
85°C·상대습도 85% 가속시험과 −40~85°C 열주기도 견뎠다.

## 9. 12일을 두고 써도 되는 양자점 포토레지스트 잉크

*Runtong Zhang 외 6인 · Small · 12월 18일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/09-qd-photoresist.webp" alt="1 µm 양자점 점 배열 형광 사진과 높이 단면, 나비 모양 패턴, 7일·12일·21일·28일 보관 후 패턴 형광과 신호대잡음비 그래프." />
  <figcaption>그림 9. 직접 노광으로 만든 1 µm 양자점 패턴과 잉크 보관 기간에 따른 패턴 품질 변화. <span class="src">Small (2026) Figure 4</span></figcaption>
</figure>

양자점을 포토레지스트 없이 직접 노광해 패턴을 만드는 방식은 간단하지만, 공정 중에 양자점이
상하고 계면 화학을 제어하기 어려웠다. 저자들은 빛에 두 번 반응하는 가교제를 만들었다. 공액된
테트라페닐에틸렌 다리가 빛을 더 많이 모아 365 nm 사전 활성화 선량을 18 mJ/cm²로 낮췄고,
이황화물기와 아자이드기가 파장에 따라 차례로 반응해 표면 부동태화와 광가교를 나눠 맡는다.
패턴된 막의 광발광 양자수율은 원래의 142%로 오히려 올라갔고, 엑시톤 수명은
10.12~11.85 ns로 늘었다. 잉크는 12일을 보관한 뒤에도 패턴이 됐고, 1 µm 패턴은 12,700 PPI에
해당한다. 이 양자점으로 만든 소자의 외부양자효율 유지율은 103.5%였다.

## 10. 기록 각도를 학습으로 맞춘 AR 도파관

*Zih Fan Chen 외 7인 · Optics Express · 12월 16일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/10-vhoe-color-gamut.webp" alt="입사각에 따른 회절 효율 분포, 마이크로 OLED의 적록청 분광 분포, 화소마다 다른 색역 삼각형이 겹친 CIE 색도도." />
  <figcaption>그림 10. 입사각에 따라 달라지는 회절 효율과, 화소마다 다른 색역 삼각형이 겹치는 정도. <span class="src">Optics Express (2026) Figure 2 · Optica 오픈액세스</span></figcaption>
</figure>

부피 홀로그램 소자를 결합기로 쓰는 AR 도파관은 화소 위치마다 색이 달라진다. 저자들은 결합파
이론과 색채과학을 묶고 Adam 최적화기로 여러 반사 격자의 기록 각도를 되풀이해 조정했다.
화소마다 다른 색역 삼각형이 겹치는 넓이를 최대로 만드는 것이 목표 함수였다. 시뮬레이션에서
겹치는 색역은 sRGB 기준 11.32%에서 71.15%로 6.29배 늘었고, 시야 안의 고스트를 없애기 위해
각도를 다시 조정한 뒤에는 59.34%였다. 실측 값은 22.22%였다.

## 11. 전압으로 맞추는 도파관 출사동 밝기

*Chenwen Ma 외 4인 · Optics Express · 12월 14일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/11-pvg-waveguide.webp" alt="도파관 안에서 빛이 반사되며 나아가다 출사 격자에서 빠져나오는 경로를 그린 두 가지 구성도." />
  <figcaption>그림 11. 출사 격자를 나눠 배치해 출사동을 넓히는 도파관 구성. <span class="src">Optics Express (2026) Figure 3 · Optica 오픈액세스</span></figcaption>
</figure>

편광 부피격자는 편광과 파장을 함께 가려 받아 도파관의 결합 소자로 쓰인다. 저자들은 광배향과
편광 이축 홀로그래피 광학계로 이 격자를 만들고 전기광학 응답을 쟀다. 두 갈래 도파관에서
출사 격자마다 구동 전압을 따로 걸어 전송 손실을 보상하고 두 빔의 밝기를 맞출 수 있음을
확인했다. 이어 여러 갈래 모델을 세우고 입자군집 최적화로 구간별 최적 전압을 찾았다. 조도의
변동계수는 0.31에서 0.022로 내려가 균일도 97.8%에 해당했다.

## 12. 색역을 넓힌 AR 벡터 광필드 표시

*Jianyu Hua 외 8인 · Laser &amp; Photonics Reviews · 12월 16일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/12-ar-light-field.webp" alt="네 개 시점에서 본 심장과 간의 3차원 재생 영상을 어두운 배경과 증강현실 모드로 각각 찍은 사진." />
  <figcaption>그림 12. 네 시점에서 재생한 3차원 영상을 어두운 배경과 증강현실 모드로 촬영한 결과. <span class="src">Laser &amp; Photonics Reviews (2026) Figure 6</span></figcaption>
</figure>

AR 3차원 표시는 화질과 색역, 주변광 투과율을 한꺼번에 만족시키기 어렵다. 저자들은 화소 단위로
위상을 조절하는 완전컬러 부피 홀로그램 평면 렌즈를 제안했다. 적록청 세 채널이 같은 평면에
모이면서 시점 네 개를 만든다. 1.6인치 결합기에서 639·532·457 nm 최대 회절 효율은 각각
45.02%, 33.97%, 44.24%였고 광투과율은 86.6%였다. 시제품은 sRGB 색역 면적의 137.28%를
덮었고, 모든 시점에서 구조적 유사도 평균 0.94를 넘겼다.

## 13. 가시광과 적외선을 따로 조절하는 창

*Xinyu Zhao 외 9인 · Advanced Functional Materials · 12월 18일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/13-tri-band-electrochromic.webp" alt="태양 복사와 대기 투과 스펙트럼, 산화텅스텐 막 제작 공정과 소자 구조, 세 가지 작동 모드에서 건물 창의 모습과 적층 구성." />
  <figcaption>그림 13. 세 대역을 나눠 조절하는 스마트 윈도의 구조와 세 가지 작동 모드. <span class="src">Advanced Functional Materials (2026) Figure 1</span></figcaption>
</figure>

디스플레이 소자는 아니지만 전기변색과 적외 방사율을 함께 다룬다는 점에서 적어 둔다. 산화텅스텐
착색과 가역적인 은 전착을 단계별 전압으로 나눠 걸고 기판을 뒤집는 동작을 더해 세 가지 모드를
만들었다. 투명한 가열 모드의 가시광 투과율은 70.1%, −1 V를 건 파란 냉방 모드는 가시광
42.0%·근적외 12.7%, −2.5 V의 검은 차폐 모드는 각각 약 0.3%·0.4%였다. 비대칭 구조를
뒤집어 방사율 0.92인 유리 면이나 0.12인 ITO 면을 바깥으로 돌린다. 야외 측정에서 더운
계절 낮에 일반 유리보다 각각 6.9°C, 12.3°C 낮았다.

## 14. 사람이 못 보는 색 떨림의 진폭 한계

*Shingo Hattori 외 3인 · Optics Express · 12월 16일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-22-paper-week20-brief/14-hmd-color-vibration.webp" alt="두 색을 90 Hz로 번갈아 띄워 22.5 Hz 색 떨림을 만드는 방식의 모식도와, CIE 1931 색도도 위에 검출 확률을 표시한 두 그래프." />
  <figcaption>그림 14. 두 색을 번갈아 띄워 만드는 색 떨림과, 색도도 위에서 방향에 따라 달라지는 검출 확률. <span class="src">Optics Express (2026) Figure 1 · Optica 오픈액세스</span></figcaption>
</figure>

두 색을 빠르게 번갈아 띄우면 사람 눈에는 하나로 섞여 보이지만 광센서는 둘을 구분한다. 화면에
사람이 못 보는 신호를 싣는 기법인데, 지금까지는 색조와 상관없이 하나의 규칙으로 진폭을
정했다. 저자들은 원추세포 대립 방향마다 융합되는 주파수가 다르고 검출 민감도가 최대 4.4배까지
벌어진다는 점에 주목했다. 22.5 Hz에서 관찰자 22명으로 4,818회를 시행해 검출 역치를 재고
모형을 맞췄다. 무채색 기준에서 적-녹 방향 역치는 휘도 역치의 1.23배였다. 휘도와 S추체
진폭에 적-녹 진폭을 더한 세 방향 모형이 검출 결과를 더 잘 설명했다.

## 이번 구간에서 빠진 것

액정 편광격자를 겹쳐 만든 빔 스티어링과 부화소 단위로 광대역폭을 재사용하는 고밀도 광필드
표시는 DOI만 등록된 게재 승인 상태였다. 본문과 그림이 아직 공개되지 않아 이번 호에서는 뺐고,
출판되면 다음 호에서 다룬다.
