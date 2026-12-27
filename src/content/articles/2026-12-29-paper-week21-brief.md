---
title: "12월 21일~27일 공개 디스플레이 논문"
searchTitle: "2026년 12월 21일~27일 디스플레이 논문 정리: MR-TADF 외부양자효율 33.4%, 상온인광 수명 6.29 s·양자수율 65%, 마이크로LED 평균 점등률별 불균일, VR 메타렌즈 고스팅, SiPM 동적범위 260 dB, 유기 광검출기 크로스토크 없는 창 115 nm"
summary: "12월 21일~27일에 공개된 디스플레이 논문 874편 가운데 13편을 정리했다. 발광체 쪽은 호스트 설계와 열화 분석으로, 광학 쪽은 AR·VR 접안광학의 한계를 실제 조건에서 재는 쪽으로, 센서 쪽은 동적범위와 다중대역으로 모였다."
section: paper
reporter: PEER
publishedAt: 2026-12-29
collectWeekStart: '2026-12-21'
readingMinutes: 11
tags: [주간정리, OLED, MR-TADF, 마이크로LED, 메타렌즈, 광검출기, 상온인광]
sources:
  - type: paper
    title: "Efficient Low-Polar and Spatially Demanded Bipolar Host Materials for Multi-Resonance TADF OLEDs"
    url: https://doi.org/10.1002/adom.72238
  - type: paper
    title: "Unveiling Charge-Accumulation-Driven Degradation and Guest-Assisted Stabilization in Hot-Exciton Blue Fluorescent OLEDs through Capacitance Analysis and Aging-Dependent Exciton Dynamics"
    url: https://doi.org/10.1021/acsphotonics.6c02753
  - type: paper
    title: "Interfacial Charge-Transfer-Mediated Exciton-Flow Regulation for Nearly Constant Efficiency across a Broad Current Range in Nondoped Fluorescent OLEDs"
    url: https://doi.org/10.1021/acsphotonics.6c02768
  - type: paper
    title: "Aqueous Synthesis of 0D Hybrid Copper Halides: In Situ TPU Encapsulation Toward Stable Blue-Light-Pumped Single-Component WLED and X-Ray Imaging"
    url: https://doi.org/10.1002/adfm.80265
  - type: paper
    title: "Sensitization Strategy for Visible-Light-Excited Organic Room-Temperature Phosphorescence"
    url: https://doi.org/10.1002/adma.76212
  - type: paper
    title: "Near-Infrared Mechanoluminescent From LiGa5O8:Fe3+ for Dynamic Multimodal Anti-Counterfeiting"
    url: https://doi.org/10.1002/adom.72237
  - type: paper
    title: "Ultrasonic Spray-Coated Surfactant-Free (6,5) Carbon Nanotube Films from Aqueous Suspensions for Near-Infrared OLED Applications"
    url: https://doi.org/10.1021/acsami.6c22157
  - type: paper
    title: "Thermal effect-induced image nonuniformity of micro-LEDs for augmented reality displays"
    url: https://doi.org/10.1364/oe.622313
  - type: paper
    title: "Intrinsic limitations of single-layer polychromatic metalenses for virtual reality visors"
    url: https://doi.org/10.1364/optica.613697
  - type: paper
    title: "Planar Pixelated Near-Infrared Metasurface Filter Array for Multispectral Imaging Applications"
    url: https://doi.org/10.1021/acsphotonics.6c02610
  - type: paper
    title: "High-Dynamic-Range Full-Color In-Sensor Computing Enabled by Silicon Photomultipliers"
    url: https://doi.org/10.1021/acsphotonics.6c02307
  - type: paper
    title: "Co-Localized Crosstalk-Free Multiband Organic Photodetectors for Wearable Optoelectronics"
    url: https://doi.org/10.1002/adma.76172
  - type: paper
    title: "Dual-Band Biomimetic Optical Tactile Sensing System Based on Triboelectrification-Induced Electroluminescence for Material Recognition"
    url: https://doi.org/10.1021/acsami.6c14399
---

12월 21일~27일에 색인된 논문 874편을 훑어 디스플레이에 닿는 13편을 골랐다. 발광체 쪽은
발광체 자체보다 그것을 담는 호스트와 소자가 열화하는 과정으로, 광학 쪽은 AR·VR 접안광학을
실제 조건에서 다시 재는 쪽으로, 센서 쪽은 동적범위와 여러 파장대를 한 소자에서 받는 쪽으로
모였다. 심층으로 따로 다룬 액정 편광격자 빔 조향은 여기서 뺐다.

## 1. 다중공명 발광체용 저극성 양극성 호스트

*Yujie Long 외 6인 · Advanced Optical Materials · 12월 24일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/01-mrtadf-host.webp" alt="두 호스트 분자 oDICz-SF와 pDICz-SF의 구조식, 최적화한 입체 구조, LUMO와 HOMO 분포를 나란히 비교한 도표." />
  <figcaption>그림 1. 두 호스트 oDICz-SF(왼쪽)와 pDICz-SF(오른쪽)의 분자 구조, 최적화 구조, LUMO·HOMO 분포. <span class="src">Advanced Optical Materials (2026) Figure 1</span></figcaption>
</figure>

다중공명 열활성 지연형광(MR-TADF) 발광체는 스펙트럼이 좁아 고해상도 디스플레이에 맞지만,
전기발광 스펙트럼이 주변 호스트에 크게 휘둘린다. 극성이 높은 호스트에 넣으면 스펙트럼이
넓어져 좁은 발광이라는 장점이 깎인다.

저자들은 극성을 낮추고 입체 부피를 키운 호스트 두 가지를 설계했다. 둘 다 열 안정성이 좋고
양극성 전하 수송을 보였으며, 기존 mCP 호스트를 쓸 때보다 전기발광 스펙트럼이 좁았다.
BN3 발광체를 oDICz-SF에 담은 소자는 최대 외부양자효율 33.4%를 냈다. 저자들은 이 차이를
oDICz-SF 쪽의 전하 수송 균형으로 설명한다.

## 2. 핫엑시톤 청색 형광 소자의 전하 축적 열화

*Yuheng Yan 외 8인 · ACS Photonics · 12월 22일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/02-hot-exciton-blue.webp" alt="두 안트라센계 발광체 PAF와 PAFN의 분자 구조식, 광발광 감쇠 곡선, 그리고 각 발광체의 단일항·삼중항 에너지 준위 다이어그램." />
  <figcaption>그림 2. 안트라센계 핫엑시톤 발광체 PAF·PAFN의 분자 구조(a), 광발광 감쇠(b), 에너지 준위와 역항간교차 경로(c·d). <span class="src">ACS Photonics (2026) Figure 1</span></figcaption>
</figure>

핫엑시톤 발광체는 높은 삼중항 준위에서 일어나는 역항간교차로 삼중항을 거둬들여, 들뜬 상태
수명이 짧고 효율 감소가 작은 청색 형광 소자를 만들 수 있다. 다만 전류를 계속 흘렸을 때
어떻게 나빠지는지는 덜 알려져 있었다.

저자들은 안트라센계 발광체 두 가지를 쓴 소자를 정전용량 분석과 노화 단계별 엑시톤 동역학으로
들여다봤다. 전자와 정공의 이동도가 어긋나 계면에 전하가 쌓이고, 노화가 진행될수록 트랩을 거친
캐리어 손실이 늘며 엑시톤과 폴라론 사이 소광도 커졌다. 발광층에 형광 게스트를 넣자 효율과
구동 안정성이 함께 올라갔다. 발광체를 바꾸는 대신 소자 안의 전하 분포를 손보는 쪽이다.

## 3. 넓은 전류 범위에서 효율이 거의 변하지 않는 비도핑 형광 소자

*Kuiyuan Gao 외 10인 · ACS Photonics · 12월 21일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/03-nondoped-fluorescent.webp" alt="소자 에너지 준위도, 전류밀도-전압-휘도 곡선, 휘도에 따른 외부양자효율 곡선, 과도 전기발광 파형과 엑시톤 흐름 경로 모식도." />
  <figcaption>그림 3. 계면 전하이동 상태를 포함한 에너지 준위(a)와 소자 특성(b·c), 과도 전기발광(d~f), 엑시톤 흐름 경로(g). <span class="src">ACS Photonics (2026) Figure 1</span></figcaption>
</figure>

비도핑 형광 소자는 구조가 단순하고 만들기 쉽지만, 전류 밀도가 넓게 변하는 동안 효율을 그대로
유지하기가 어렵다. 저자들은 계면 전하이동 상태를 매개로 삼중항 엑시톤의 흐름을 조절하는 틀을
제안했다. NPB와 Alq3 사이에 얇은 ADN 층을 끼워 활성층으로 썼다.

이 층은 계면 전하이동 상태를 만드는 데 참여하면서, 삼중항-삼중항 소멸을 통해 삼중항을 되돌려
쓰는 경로를 하나 더 연다. 온도를 바꿔가며 잰 과도 전기발광과 유기 자기장 효과는 계면에서의
삼중항 분배가 전류·온도·전하이동 에너지에 따라 단조롭지 않게 변한다는 것을 보여준다. 이렇게
만든 소자는 작동 범위 전체에서 효율이 거의 일정했고, 기준 소자보다 상대 외부양자효율이 30%
넘게 높았다.

## 4. 수계 합성 0차원 구리 할라이드 단일성분 백색 LED

*Lin Yang 외 6인 · Advanced Functional Materials · 12월 21일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/04-copper-halide-wled.webp" alt="물을 쓰는 혼합·분쇄 합성 과정 모식도, 햇빛과 자외선 아래 분말 사진, 그리고 두 구리 할라이드 화합물의 결정 구조." />
  <figcaption>그림 4. 수계 합성 과정(a)과 합성한 분말(b), 두 구리 할라이드의 분자·결정 구조(c~f). <span class="src">Advanced Functional Materials (2026) Figure 1</span></figcaption>
</figure>

금속 할라이드 혼성 재료는 구조를 바꿔가며 광학 특성을 맞출 수 있지만, 구조를 정밀하게 조절하는
일과 독성 용매를 쓰지 않고 양을 늘리는 일이 함께 어려웠다. 저자들은 트리페닐포스핀 옥사이드가
나트륨 이온과 그 자리에서 배위해 만든 양이온이 구리-할로젠 클러스터의 조립을 조절하도록 했다.

이렇게 얻은 0차원 화합물 가운데 요오드계는 청색 여기에서 광대역 황색을 내, 형광체를 따로 넣지
않는 단일성분 백색 LED가 됐다. 칩을 열가소성 폴리우레탄으로 그 자리에서 봉지해 안정성을
끌어올렸다. 같은 재료는 X선 신틸레이터로도 쓰여, 유연 필름에서 10.05 lp mm⁻¹ 해상도의 X선
영상을 얻었고 물속에서도 영상이 유지됐다.

## 5. 가시광으로 켜는 유기 상온인광의 삼중항 증감

*Yiling Miao 외 13인 · Advanced Materials · 12월 23일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/05-rtp-sensitization.webp" alt="기존 분자 설계와 증감제를 쓰는 전략을 비교한 모식도, 다섯 축 레이더 차트, 그리고 인광 수명 대 양자수율 산점도." />
  <figcaption>그림 5. 기존 분자 설계(A)와 삼중항 증감 전략(B)의 비교, 다섯 가지 지표 비교(C), 기존 보고와의 수명·양자수율 비교(D). <span class="src">Advanced Materials (2026) Figure 1</span></figcaption>
</figure>

유기 상온인광을 자외선 대신 가시광으로 켜면 재료 손상과 생체 독성을 피할 수 있지만, 지금까지는
그 대가로 인광 성능이 떨어졌다. 저자들은 단일항과 삼중항 에너지 차이가 좁은 가시광 흡수 형광
염료를 증감제로 함께 넣는 방법을 썼다.

증감제가 만든 삼중항이 덱스터형 삼중항-삼중항 에너지 전달로 인광 분자에 넘어가면서, 가시광
여기와 인광 성능이 함께 올라갔다. 한 조합에서는 수명 6.29 s를, 다른 조합에서는 양자수율 65%를
얻었다. 저자들은 분광 측정과 모델로 전달과 역전달의 속도가 적당한 선에 있을 때 길고 밝은
인광이 나온다는 것을 보였다.

## 6. LiGa₅O₈:Fe³⁺의 근적외 기계발광

*Shitong Liu 외 9인 · Advanced Optical Materials · 12월 24일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/06-nir-mechanoluminescence.webp" alt="철 농도별 X선 회절 패턴, 리트벨트 정밀화 결과, 호스트 결정 구조와 치환 자리, 주사전자현미경 사진과 원소 분포도." />
  <figcaption>그림 6. 철 농도에 따른 X선 회절(a)과 리트벨트 정밀화(b), 결정 구조와 Fe³⁺ 치환 자리(c), 입자 형상과 원소 분포(d). <span class="src">Advanced Optical Materials (2026) Figure 1</span></figcaption>
</figure>

기계발광은 힘을 빛으로 바꾸는 성질이라 응력 센싱과 동적 위변조 방지에 쓰이지만, 보고된 근적외
재료 대부분은 발광이 약하고 빛을 내기 시작하는 힘의 문턱이 높았다. 저자들은 리튬 갈륨 산화물에
철을 미량 넣은 형광체를 만들어 650~850 nm 발광을 얻었다.

714 nm의 날카로운 발광은 호스트 격자의 결함에서 나온 것이고, 689 nm를 중심으로 한 광대역
발광은 Fe³⁺의 스핀 금지 전이에서 나왔다. 이 분말을 폴리디메틸실록산에 섞은 유연 필름은
광발광과 지속발광, 기계발광을 함께 읽어 정보를 꺼내는 방식으로 쓰였다.

## 7. 계면활성제를 씻어낸 탄소나노튜브 막과 근적외 소자

*Shabnam Ahadzadeh 외 12인 · ACS Applied Materials & Interfaces · 12월 22일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/07-cnt-nir-oled.webp" alt="분산·분무 코팅·용매 처리 세 단계 공정 모식도와 그에 따른 광흡수, 광발광, 표면 형상, 면저항 변화." />
  <figcaption>그림 7. 계면활성제 분산과 분무 코팅, 용매 처리 공정(위)과 처리 전후의 광학·전기 특성(아래). <span class="src">ACS Applied Materials &amp; Interfaces (2026) Figure 1 · CC BY 4.0</span></figcaption>
</figure>

단일벽 탄소나노튜브를 전자 구조나 카이랄 구조별로 골라내려면 계면활성제로 분산해야 하는데, 막을
만들고 나면 그 계면활성제가 절연체로 남아 전하 수송을 막는다. 저자들은 초음파 분무 코팅으로 넓은
면적에 고른 막을 만든 뒤 용매로 계면활성제를 씻어내는 공정을 제안했다.

현미경과 분광 분석을 함께 쓴 결과 에탄올이나 메탄올 처리로 계면활성제의 70% 이상이 제거됐고,
분급한 (6,5) 막의 발광 특성은 그대로 남았다. 저자들은 이 막으로 1020 nm에서 빛나는 근적외
유기발광 소자를 만들어 공정의 쓰임새를 보였다.

## 8. 증강현실용 마이크로LED의 열에 따른 화면 불균일

*Po-Sheng Chiu 외 6인 · Optics Express · 12월 21일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/08-microled-thermal.webp" alt="평균 점등률을 바꾼 중앙 사각형·수평 줄무늬·2차원 주기 사각형 시험 패턴과, 측정에 쓴 휘도계·ND 필터·분광복사계 사진." />
  <figcaption>그림 8. 평균 점등률을 바꾼 시험 패턴(a~c)과 측정 장비(d~g). <span class="src">Optics Express (2026) Figure 1</span></figcaption>
</figure>

마이크로LED는 증강현실 디스플레이의 광원으로 유력하지만, 열 때문에 화면이 고르지 않게 보이는
문제가 남아 있다. 특히 화면에서 켜진 화소의 비율이 높을 때 두드러진다. 저자들은 녹색 마이크로LED
패널을 계조, 평균 점등률, 영상 패턴을 바꿔가며 쟀고, 패널 전체를 백분위로 보는 불균일 지표를
새로 썼다.

평균 점등률이 37%, 50%, 100%인 사각 패턴에서는 계조가 올라갈수록 불균일이 커졌지만, 7%와
20%에서는 계조와 거의 무관했다. 반대로 평균 점등률이 커질수록 평균 휘도와 중심파장 이동 폭은
줄었다. 영상 패턴, 옴 강하, 화소 사이 크로스토크도 불균일에 함께 작용했다.

## 9. 가상현실 바이저용 단층 다색 메타렌즈의 한계

*Myunghoo Lee 외 9인 · Optica · 12월 22일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/09-vr-metalens.webp" alt="팬케이크 렌즈 기반 구성과 메타렌즈 기반 구성을 비교한 광학계 모식도, 굴절 접안렌즈와 메타렌즈 실물 사진, 광학현미경과 주사전자현미경 사진." />
  <figcaption>그림 9. 팬케이크 렌즈와 메타렌즈를 쓴 VR 광학계 구성(a·c)과 제작한 메타렌즈(b). <span class="src">Optica (2026) Figure 1</span></figcaption>
</figure>

메타렌즈는 부피가 큰 굴절 접안렌즈를 대신할 얇은 광학소자로 꼽혀 왔다. 색수차 문제를 풀었다고
주장하는 설계가 여럿 나왔고, 성능은 대개 점퍼짐함수와 변조전달함수로 평가됐다. 저자들은 이
지표들이 실제 가상현실 시스템의 성능을 제대로 예고하는지 물었다.

RGB OLED의 세 발광 피크에 맞춘 단층 질화규소 메타렌즈를 만들어 굴절 접안렌즈·프레넬 렌즈와
견줬다. 간섭성 조명에서는 점퍼짐함수가 조밀하고 변조전달함수도 같은 F수의 굴절렌즈에 뒤지지
않았다. 그러나 비간섭성 OLED 조명과 동공이 움직이는 눈 모형, 근안에 맞는 초점거리를 갖춘
시스템에서 재자 고스팅과 배경 흐림이 뚜렷하게 나타났다. 저자들은 그 원인을 다색 회절 집속이
본래 여러 초점을 갖는 데서 찾았다.

## 10. 평면 16채널 근적외 메타표면 필터 어레이

*Chenchen Ding 외 2인 · ACS Photonics · 12월 21일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/10-metasurface-filter.webp" alt="두 분산 브래그 반사기 사이 공동에 실리콘 나노기둥을 심은 화소 구조 모식도, 반사율 곡선, 16채널 투과 스펙트럼, 화소 크기별 전기장 분포." />
  <figcaption>그림 10. 화소 구조와 재료 구성(a), 반사기 반사율(b), 16채널 투과 스펙트럼(c), 화소 크기별 전기장 분포(d). <span class="src">ACS Photonics (2026) Figure 1</span></figcaption>
</figure>

다중분광 필터 어레이는 파장을 고르는 작은 화소를 상면에 번갈아 배치해 분광 센싱을 작게 만든다.
기존 간섭 필터 어레이는 채널마다 두께를 달리해야 해서 리소그래피와 증착을 여러 번 반복하거나
3차원 단차를 정밀하게 다뤄야 했다.

저자들은 모든 채널이 같은 다층 적층을 공유하고, 두 분산 브래그 반사기 사이 패브리-페로 공동에
심은 실리콘 나노기둥의 폭만 가로 방향으로 바꿔 채널을 나누는 구조를 만들었다. 4×4 모자이크를
반복 배치했고 화소는 5.2, 10, 20 µm로 제작했다. 20 µm 배열에서 16채널 투과 스펙트럼을 모두
쟀으며, 에탄올 농도를 예측하는 부분최소제곱 모델에서 결정계수 0.981, 평균제곱근오차 4.31
퍼센트포인트를 얻었다.

## 11. 실리콘 광증배기로 넓힌 풀컬러 인센서 컴퓨팅

*Bo Wang 외 3인 · ACS Photonics · 12월 21일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/11-hdr-insensor.webp" alt="야간 주행 장면에서 생기는 노출 실패와 색 손실을 보여주는 사진, 그리고 차동쌍 광증배기와 이중분기 신경망으로 이를 푸는 구조 모식도." />
  <figcaption>그림 11. 기존 센서의 동적범위 한계와 그에 따른 정보 손실(a), 차동쌍 광증배기를 쓴 인센서 컴퓨팅 구조(b). <span class="src">ACS Photonics (2026) Figure 1</span></figcaption>
</figure>

밝은 눈부심과 어두운 그늘이 한 화면에 함께 있는 장면에서 기존 이미지 센서는 이득과 읽기 잡음에
막혀 노출이 실패하거나 색이 무너진다. 저자들은 사람 시각을 본떠, 차동쌍으로 묶은 실리콘
광증배기로 부호가 있는 신호를 만드는 구조를 제안했다.

가이거 계수, 가이거 적분, 선형 세 가지 모드에서 따로 잰 광검출 응답을 하나로 묶어 검출기 수준
동적범위 약 260 dB를 얻었다. 단일광자 수준까지 파장에 따라 달라지는 광자검출효율을 이용해,
사람의 암소시가 색을 거의 구별하지 못하는 밝기에서도 색을 살렸다. 차동쌍의 응답을 가중치로 쓴
이중분기 신경망은 4,500장 데이터셋에서 차종과 색을 함께 95.8% 맞혔다.

## 12. 크로스토크 없는 다중대역 유기 광검출기

*Jaebin Jeong 외 13인 · Advanced Materials · 12월 21일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/12-multiband-opd.webp" alt="손가락에 감긴 초박막 소자 사진, 가시광과 근적외 부소자를 쌓은 적층 구조, 전하 생성 분포 계산 결과, 전류-전압 특성과 외부양자효율 스펙트럼." />
  <figcaption>그림 12. 제작한 초유연 소자(a)와 적층 구조(b·c), 파장별 전하 생성 분포(d), 소자 특성과 분광 응답(e~g). <span class="src">Advanced Materials (2026) Figure 1 · CC BY-NC-ND 4.0</span></figcaption>
</figure>

여러 파장대를 한 소자에서 받는 유기 광검출기는 착용형 센싱을 작게 만들 수 있지만, 유연한 적층
구조에서 채널 사이 간섭을 없애려면 분광 선택성과 효율 가운데 하나를 포기해야 했다. 저자들은
분광 선택성과 캐리어 추출을 서로 떼어내고 조성을 맞춘 광증배 효과를 써서 이 상충 관계를 줄였다.

간섭이 없는 분광 창은 115 nm였고, 응답도는 하부 가시광 부소자가 680 nm에서 0.23 A/W, 상부
근적외 부소자가 920 nm에서 0.44 A/W였다. 소자를 얇게 만들어 66% 압축 변형과 7 µm 굽힘
반경에서도 동작했고 1000회 반복에도 열화가 거의 없었다. 검출도는 최대 1.12×10¹¹ Jones,
대역폭은 38.0 kHz로, 움직임에 강한 혈중 산소포화도 측정과 100 m 거리의 이중채널 광통신에
쓰였다.

## 13. 마찰전기 전계발광을 쓴 이중대역 촉각 센싱

*Hui Yu 외 3인 · ACS Applied Materials & Interfaces · 12월 21일 공개*

<figure class="fig-single">
  <img src="/articles/2026-12-29-paper-week21-brief/13-tactile-el.webp" alt="로봇 손가락에 붙인 3채널 촉각 센싱 시스템 모식도, 재료별 밝기 분포, 전계발광과 광발광의 에너지 준위 관계와 색좌표." />
  <figcaption>그림 13. 3채널 촉각 센싱 시스템과 재료 식별 개념(a~c), 전계발광·광발광 기구와 소자 구성(d). <span class="src">ACS Applied Materials &amp; Interfaces (2026) Figure 1</span></figcaption>
</figure>

촉각으로 재료를 알아보는 일은 로봇 손과 사람-기계 상호작용에 필요하지만, 기존 광학 촉각 센서는
재료에 따른 차이를 직접 가려내기 어려웠다. 저자들은 마찰 대전으로 유도되는 전계발광을 써서
재료 감지 두 채널과 압력 기준 한 채널을 묶은 이중대역 시스템을 만들었다.

미끄러지며 닿을 때 재료마다 달라지는 마찰전기 차이가 두 파장대의 광학 응답으로 바뀐다. 정지
영상과 영상 구간에서 압력을 보정해 특징을 뽑고 분류기로 판정한 결과, 12종 재료를 영상 단위
93.27% 정확도로 구분했다. 소자는 2.7×10⁵회를 넘는 반복에도 응답이 유지됐다.
