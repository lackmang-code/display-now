---
title: "Y-OCTA의 적층 구조와 셀프캡·뮤추얼캡"
searchTitle: "Y-OCTA의 적층 구조와 셀프캡·뮤추얼캡: 박막봉지 위 온셀 터치(On-Cell TSP)의 금속층과 메탈 메쉬 전극, 자기 정전용량과 상호 정전용량 방식, 1층 구조와 2층 구조의 전극 배치와 인출선"
summary: "Y-OCTA는 플렉시블 OLED의 박막봉지 위에 터치 전극을 직접 만든 구조다. 같은 544곳을 읽는 데 뮤추얼캡은 전극 50개면 되지만, 패드형 셀프캡은 인출선 544개가 필요하다. 뮤추얼캡의 과제는 전극이 만나는 교차부이고, 셀프캡의 과제는 화면 안을 지나는 인출선이다. 두 과제를 어떻게 푸느냐에 따라 금속층이 하나 또는 둘이 된다."
section: tech-note
reporter: TEKER
publishedAt: 2026-12-22
collectWeekStart: '2026-12-14'
readingMinutes: 17
tags: [터치스크린, Y-OCTA, 온셀터치, 메탈메쉬, 셀프캡, 뮤추얼캡, 박막봉지, 브리지]
series:
  id: teker-deep
  part: 4
  episode: 1
featured: false
sources:
  - type: patent
    title: "US20210313401A1 Input sensing device and display device having the same (삼성디스플레이, 우선일 2020-04-02 · 적층 순서와 저온 금속)"
    url: "https://patents.google.com/patent/US20210313401A1/en"
  - type: patent
    title: "US11360628B2 Self-capacitive touch substrate and display device (CSOT, 우선일 2020-06-23 · 뮤추얼캡 5개 층과 셀프캡 1층의 비교)"
    url: "https://patents.google.com/patent/US11360628B2/en"
  - type: patent
    title: "US11609663B2 Self-capacitive touch display panel (CSOT, 우선일 2019-12-26 · 인출선층, 차폐층, 감지층)"
    url: "https://patents.google.com/patent/US11609663B2/en"
  - type: patent
    title: "US11561660B2 Display apparatuses and self-capacitance touch panels thereof (BOE, 우선일 2020-07-29 · 셀프캡 2층의 배선 배치)"
    url: "https://patents.google.com/patent/US11561660B2/en"
  - type: patent
    title: "US12260057B2 Touch substrate and touch display panel (BOE, 등록 2025-03-25 · 셀프캡 2층의 절단부 시인성)"
    url: "https://patents.google.com/patent/US12260057B2/en"
  - type: patent
    title: "US20140168536A1 Single-layer electrode mutual capacitive touch screen (FocalTech, 우선일 2012-08-31 · 일반 터치 패널)"
    url: "https://patents.google.com/patent/US20140168536A1/en"
  - type: patent
    title: "US20160291717A1 Mutual capacitance multi-touch control electrode structure using single layer metal mesh (선전 CSOT, 공개 2016-10-06 · 일반 터치 패널)"
    url: "https://patents.google.com/patent/US20160291717A1/en"
  - type: patent
    title: "US11703980B2 Touch display device (CSOT, 우선일 2020-07-27 · 노드 크기, 두 방식의 병용)"
    url: "https://patents.google.com/patent/US11703980B2/en"
  - type: patent
    title: "US11709567B2 Display device including an input sensing part (삼성디스플레이, 우선일 2021-06-29 · Fig. 6 메쉬 전극과 두 갈래 브리지)"
    url: "https://patents.google.com/patent/US11709567B2/en"
  - type: patent
    title: "US12105905B2 Touch display panel and electronic device (BOE, 등록 2024-10-01 · Fig. 5A~5E 브리지의 이중 통로)"
    url: "https://patents.google.com/patent/US12105905B2/en"
  - type: patent
    title: "US11592947B2 Touch structure and touch display panel (BOE, 등록 2023-02-28 · 온셀 터치 전극의 피치)"
    url: "https://patents.google.com/patent/US11592947B2/en"
  - type: patent
    title: "US11604551B2 Display device comprising display substrate and touch control substrate (BOE, 우선일 2020-12-24 · 저접지 상태의 리트랜스미션)"
    url: "https://patents.google.com/patent/US11604551B2/en"
  - type: patent
    title: "US11455064B2 Touch structure, touch display panel and touch display device (우한 CSOT · 금속층과 절연막의 두께)"
    url: "https://patents.google.com/patent/US11455064B2/en"
  - type: patent
    title: "US12356826B2 Display panel, manufacturing method thereof, and display device (청두 BOE, 등록 2025-07-08 · FMLOC와 FSLOC, 패드 크기)"
    url: "https://patents.google.com/patent/US12356826B2/en"
  - type: patent
    title: "US10901557B2 PCAP with enhanced immunity to water contaminants (Elo · 물에 대한 두 방식의 반응, 일반 터치 패널)"
    url: "https://patents.google.com/patent/US10901557B2/en"
  - type: paper
    title: "J. Lee 외, Robust Touch Screen Readout System to Display Noise Using Multireference Differential Sensing Scheme for Flexible AMOLED Display, Micromachines 13(6):942 (2022)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9227910/"
  - type: paper
    title: "Lu 외, Integrated Self-Capacitance Touch Panel for Flexible OLED Display, SID 2022 Digest 17-2 (초록 확인)"
    url: "https://doi.org/10.1002/sdtp.15448"
  - type: paper
    title: "Yoo·Choi, Readout Circuits for Capacitive Sensors, Micromachines 12(8):960 (2021, 리뷰)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8400189/"
  - type: article
    title: "Synaptics, Latest Advances in Touch and Display Integration for Smartphones and Tablets (2015 · SLOC)"
    url: "https://www.synaptics.com/sites/default/files/touch-display-integration-smartphones-tablet.pdf"
  - type: article
    title: "삼성디스플레이 연혁, 2010년대 (2016년 7월 Y-OCTA 양산)"
    url: "https://www.samsungdisplay.com/kor/intro/history/2010s.jsp"
  - type: article
    title: "삼성디스플레이 뉴스룸, 노트북용 터치 일체형 OLED 개발 (2023-01)"
    url: "https://news.samsungdisplay.com/33944"
---

4부는 터치스크린을 다룬다. 커버윈도 아래로 내려가면 손가락의 위치를 측정하는 터치 전극이 있다. 이 전극을 별도 필름이 아니라 플렉시블 OLED의 박막봉지(thin-film encapsulation, TFE) 위에 직접 형성한 구조를 삼성디스플레이는 Y-OCTA(Youm On Cell Touch AMOLED)라고 부른다. 회사 연혁은 2016년 7월 5.7형 Y-OCTA를 세계 최초로 양산했다고 적었다.

이 편은 구조를 다룬다. 먼저 전극의 위치와 적층을 정리하고, 감지 방식을 셀프캡과 뮤추얼캡으로 나눈 뒤, 각 방식을 금속 한 층과 두 층으로 만들 때 전극과 배선이 어떻게 달라지는지 비교한다. Y-OCTA는 삼성디스플레이의 이름이므로 다른 회사의 구조는 박막봉지 위 온셀 터치로 적는다.

## 터치 전극의 위치에 따른 세 가지 구조

터치 구조는 전극을 어디에 만드느냐로 나뉜다. 애드온(add-on)은 필름이나 유리에 전극을 만들어 패널에 점착제로 붙인다. 온셀(on-cell)은 OLED 봉지층 위에 전극을 형성하고, 인셀(in-cell)은 봉지층 아래에 형성한다.

온셀도 봉지 방식에 따라 둘로 갈린다. 리지드 OLED는 봉지유리 위에, 플렉시블 OLED는 박막봉지 위에 전극을 둔다. 2022년 Micromachines 논문은 리지드 AMOLED의 봉지 두께를 100 μm로 들었고, 같은 논문이 시험한 6.7형 플렉시블 패널의 박막봉지는 15 μm였다. 삼성디스플레이 특허 US20210313401A1은 10 μm 이하를 예로 들었다. 두 구조는 모두 온셀이지만 봉지 두께는 약 7배에서 10배 이상 차이가 난다.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/three-structures.svg" alt="애드온, 리지드 온셀, Y-OCTA의 적층 비교. 애드온은 터치 필름을 점착제로 붙이고, 리지드 온셀은 봉지유리 위에, Y-OCTA는 박막봉지 위에 터치 전극을 직접 형성한다. Y-OCTA에서 전극과 캐소드의 간격이 가장 가깝다." />
  <figcaption>터치 전극의 위치 비교. 봉지 두께는 Micromachines 13:942(100 μm, 15 μm)와 US20210313401A1의 예시(10 μm 이하)다. 층 두께의 비율은 실제와 다르다.</figcaption>
</figure>

전극을 봉지막 위에 직접 만들면 터치 필름과 점착제가 빠진다. 삼성디스플레이는 2023년 노트북용 터치 일체형 OLED를 발표하면서 터치 필름이 전체 패널 두께에서 차지하는 비중이 일반적으로 6~11%라고 설명했다. 폴더블에서 이 두께가 왜 중요한지는 [폴더블 디스플레이용 터치·편광 일체화](/article/2026-11-24-foldable-touch-polarizer-integration)에서, 같은 구조를 둘러싼 특허 소송은 [제8호 기사](/article/2026-10-06-lgd-tianma-yocta-patent-lawsuit)에서 다뤘다.

## 박막봉지 위의 적층

삼성디스플레이 US20210313401A1의 실시예는 봉지막 위에 제1 도전층, 절연층, 제2 도전층, 상부 절연층을 차례로 쌓는다. 금속의 예로는 티타늄/알루미늄/티타늄(Ti/Al/Ti) 세 층을 들었다. CSOT의 US11360628B2도 종래의 뮤추얼캡 터치부를 무기막, 금속 브리지층, 콘택홀을 낸 무기막, 메탈 메쉬층, 유기 평탄화막의 다섯 층으로 설명하고, 여기에 포토 마스크 네 장이 든다고 적었다.

층의 두께는 CSOT US11455064B2가 자세하다. 아래 값은 이 특허가 제시한 범위이며 양산값은 아니다.

| 층 | 재료 | 두께 |
|---|---|---|
| 보호막 | 유기막 | 1.8~2.5 μm |
| 제2 금속층 | Ti/Al/Ti | 0.3~0.4 μm |
| 층간 절연막 | SiN, SiON 등 | 값을 확인하지 못함 |
| 제1 금속층 | Ti/Al/Ti | Ti 0.025~0.035 μm, Al 0.11~0.16 μm |
| 하부 절연막 | SiN, SiON 등 | 0.15~0.25 μm |

금속선의 폭은 1.5~3 μm다. 제2 금속층이 제1 금속층보다 두 배가량 두껍다. 두 금속층과 하부 절연막은 모두 1 μm보다 얇고, 두께가 가장 큰 층은 맨 위의 유기 보호막이다.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/yocta-cross-section.svg" alt="Y-OCTA 단면. 위에서부터 상부 절연막, Tx와 Rx 메쉬가 있는 제2 금속층, 터치 절연막, 브리지 선이 있는 제1 금속층, 무기막과 유기막과 무기막으로 된 박막봉지, 캐소드, OLED 발광층 순서다." />
  <figcaption>금속 두 층을 쓰는 온셀 터치의 단면 개념도. 두 금속층과 절연막의 순서는 US20210313401A1의 실시예를 따랐고, 아래 금속층을 브리지로 쓰는 배치를 교차부에서 자른 모습이다. 두께 비율은 실제와 다르다.</figcaption>
</figure>

이 적층에는 조건이 둘 있다. 첫째는 온도다. 아래에 유기 발광층이 이미 형성돼 있어 금속과 절연막을 저온에서 올려야 한다. 둘째는 광학이다. 금속은 빛을 가리므로 전극을 판 모양이 아니라 부화소(sub-pixel) 사이를 지나는 가는 선, 곧 메탈 메쉬(metal mesh)로 만든다.

여기서 금속을 꼭 두 층 써야 하는지는 감지 방식과 전극 배치에 달려 있다. 층이 줄면 마스크와 공정이 줄지만 배선이 지나갈 자리도 줄어든다.

## 셀프캡과 뮤추얼캡의 감지 원리

정전용량 터치는 무엇을 측정하느냐에 따라 두 방식으로 나뉜다. 셀프캡은 자기 정전용량(self-capacitance) 방식의 줄임말로, 전극 하나와 접지 사이의 정전용량을 측정한다. 손가락이 닿으면 손가락과 전극 사이의 정전용량이 더해져 측정값이 커진다. 구동과 감지는 같은 전극에서 이뤄진다.

뮤추얼캡은 상호 정전용량(mutual capacitance) 방식이다. 구동 전극 Tx에 신호를 넣고 감지 전극 Rx에서 읽어 두 전극 사이의 정전용량을 측정한다. 손가락이 닿으면 전기력선의 일부가 손가락으로 빠져 측정값이 작아진다.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/self-vs-mutual.svg" alt="왼쪽은 전극 하나와 손가락 사이의 정전용량이 더해지는 셀프캡, 오른쪽은 Tx와 Rx 사이 전기장의 일부가 손가락으로 빠지는 뮤추얼캡이다." />
  <figcaption>두 감지 방식의 원리. 셀프캡은 손가락이 닿을 때 측정값이 커지고 뮤추얼캡은 작아진다.</figcaption>
</figure>

두 방식의 차이는 손가락이 둘일 때 드러난다. 행과 열로 된 전극을 셀프캡으로 읽으면 반응한 행 두 개와 열 두 개만 알 수 있다. 이 행과 열이 만나는 점은 네 곳이므로 실제 위치 둘과 허상(ghost) 둘이 섞인다. 뮤추얼캡은 Tx와 Rx가 교차하는 점을 하나씩 읽으므로 두 위치가 구분된다. 셀프캡도 전극을 바둑판 모양의 패드로 나누고 패드마다 따로 읽으면 허상이 생기지 않는다. 박막봉지 위에 만드는 셀프캡 특허들이 다루는 것이 이 패드 배열이다.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/two-finger.svg" alt="5행 5열의 예. 행과 열을 셀프캡으로 읽으면 허상 두 개가 생기고, 교차점을 읽는 뮤추얼캡과 패드를 따로 읽는 셀프캡은 실제 위치 두 개만 찾는다." />
  <figcaption>두 손가락을 동시에 댔을 때 전극 배치별로 구분되는 위치. 원리를 보이기 위한 5×5 예시다.</figcaption>
</figure>

대신 배선 수가 달라진다. Micromachines 논문이 시험한 패널은 16×34 채널이다. 뮤추얼캡은 전극 50개로 교차점 544개를 읽는다. 같은 수의 위치를 패드형 셀프캡으로 하나씩 읽으려면 인출선도 544개가 필요하다. 뮤추얼캡의 과제는 교차부이고, 패드형 셀프캡의 과제는 인출선이다. 금속층 수의 선택은 이 두 과제를 어떻게 푸느냐의 문제다.

<div class="sim-embed" data-sim="touch-two-finger-demo">
  <template data-sim-note>두 손가락의 간격과 전극 피치를 움직여 세 가지 감지 방식이 찾아내는 위치와 필요한 인출선 수를 봅니다. 화면은 6.7형이며 비율은 20:9로 가정했습니다. 피치 4.5 mm에서 Micromachines 논문의 시험 패널과 같은 16×34가 되고, 3.7 mm와 5 mm는 BOE US11592947B2가 제시한 범위의 양 끝입니다. 손가락 신호는 실측이 아니라 표준편차 4 mm의 가우스 분포로 가정했습니다. 가까운 두 손가락은 한 점으로 합쳐질 수 있으며, 합쳐지는 거리는 이 가정에 따라 달라집니다. 실제 터치 IC의 허상 제거 처리는 넣지 않았습니다.</template>
</div>

행·열 셀프캡에서 짧은 변 방향의 간격을 0으로 줄여 두 손가락을 같은 행에 놓으면 허상이 사라진다. 반응한 행이 하나뿐이어서 열 두 개와 만나는 점도 둘이기 때문이다.

물에 대한 반응도 다르다. 일반 정전용량 터치 패널을 다룬 Elo의 US10901557B2는 손이 닿지 않은 물방울이 셀프캡의 기준값을 거의 바꾸지 않아 물이 튀어도 오인식이 일어나기 어렵다고 설명한다. 뮤추얼캡은 물만으로도 신호가 생길 수 있다. 같은 특허는 물이 없을 때의 멀티터치 성능은 교차점마다 값을 얻는 뮤추얼캡이 앞선다고 적었다.

| 항목 | 뮤추얼캡 | 셀프캡(행·열) | 셀프캡(패드) |
|---|---|---|---|
| 측정 대상 | Tx와 Rx 사이 | 전극과 접지 사이 | 전극과 접지 사이 |
| 손가락이 닿을 때 | 감소 | 증가 | 증가 |
| 두 손가락의 구분 | 가능 | 허상 발생 | 가능 |
| 16×34 위치를 읽는 전극 수 | 50개 | 50개 | 544개 |
| 손이 닿지 않은 물방울 | 신호가 생길 수 있음 | 영향이 작음 | 이번 자료로는 확인하지 못함 |

박막봉지 위 터치에서는 이 구분이 층 구조의 이름으로 이어진다. 청두 BOE의 US12356826B2는 박막봉지 위 터치를 FMLOC(Flexible Multi Layer On Cell)와 FSLOC(Flexible Single Layer On Cell)로 나눈다. FMLOC는 보통 금속 두 층으로 Tx와 Rx를 만드는 뮤추얼캡이고, FSLOC는 금속 한 층으로 전극을 만드는 셀프캡이다. 다만 두 이름이 모든 구조를 담지는 못한다. 셀프캡을 금속 두 층으로 만들기도 하고, 뮤추얼캡을 한 층으로 만드는 설계도 있다.

## 뮤추얼캡 2층과 교차부의 브리지

Tx와 Rx는 서로 직교하므로 한 금속층만으로 그대로 이으면 교차하는 곳에서 단락된다. 그래서 두 전극의 메쉬를 한 층에 두고, 교차부에서 한쪽 전극을 다른 층의 브리지(bridge)로 넘긴다. 두 층은 절연막의 콘택홀(contact hole)로 이어진다. 전극 메쉬 자체를 두 층에 겹쳐 놓고 콘택홀로 연결하는 설계도 있으며, US20210313401A1의 실시예가 여기에 해당한다.

메쉬로 보면 전극과 브리지의 모양이 더 분명해진다. 전극은 따로 그린 도형이 아니다. 화면 전체에 이어진 메쉬를 두고, 전극의 경계가 되는 자리에서 금속선을 끊으면 Tx와 Rx가 나뉜다. 어느 전극에도 연결하지 않고 남긴 부분은 더미(dummy)가 된다.

브리지도 판이나 막대가 아니라 메쉬를 따라가는 금속선이다. 삼성디스플레이 US11709567B2의 실시예에서 브리지는 좌우 대칭인 두 갈래로 나뉜다. 각 갈래는 위쪽 전극에서 나와 옆 전극의 메쉬와 겹치는 자리를 비스듬히 지나고, 방향을 꺾어 아래쪽 전극으로 들어간다. 한 갈래는 나란한 금속선 두 줄이며 양 끝은 콘택홀로 이어진다. 브리지를 화소 사이로만 지나가게 하면서 교차부의 가운데는 상대 전극이 이어지도록 비워 두는 배치다.

갈래를 둘로 나누는 데는 수율의 이유도 있다. BOE US12105905B2는 두 전극이 겹치는 곳이 정전기로 단락되기 쉽다고 설명한다. 한쪽 갈래가 단락되면 그 갈래를 레이저로 끊어도 나머지 갈래로 신호가 흐른다.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/mesh-crossing.svg" alt="교차부의 메탈 메쉬 확대도. 파란 Tx 메쉬는 가운데로 이어지고 주황 Rx 메쉬는 위아래로 나뉜다. 경계에서는 금속선이 끊겨 있다. 검은 브리지 선이 좌우 두 갈래로 꺾여 Tx 메쉬를 따라 지나며 위아래 Rx를 콘택홀로 잇는다." />
  <figcaption>뮤추얼캡 2층의 교차부. US11709567B2 Fig. 6과 US12105905B2 Fig. 5A를 바탕으로 격자 수를 줄여 다시 그렸다. 어느 전극을 브리지로 잇는지와 브리지의 갈래 수는 설계마다 다르다.</figcaption>
</figure>

교차점 하나가 담당하는 단위가 노드(node)다. 노드의 크기는 손가락에 맞춘다. BOE의 US11592947B2는 손가락이 패널에 닿는 영역의 지름이 약 4 mm라는 이유로 피치 3.7~5 mm를 제시했다. CSOT US11703980B2가 계산한 노드도 한 변이 약 3.98 mm다.

## 뮤추얼캡 1층과 화면 안의 배선

뮤추얼캡을 금속 한 층으로 만들려면 교차부를 없애야 한다. FocalTech의 US20140168536A1은 종래의 단층 ITO 뮤추얼캡도 교차부를 브리지로 잇기 때문에 진짜 단층은 아니라고 지적한다. 이 특허는 Tx와 Rx를 겹치지 않게 같은 면에 놓고, 터치 영역 안에서 연결선이 서로 교차하지 않게 배치한다. 한쪽 전극은 길게 잇고 다른 쪽은 조각으로 나눈 뒤, 조각마다 연결선을 하나씩 빼는 방식이다.

연결선이 늘어난 자리는 터치를 읽지 못하는 영역이 된다. 선전 CSOT의 US20160291717A1은 기존 단층 구조에서 구동 전극의 배선이 모두 화면 안을 지나기 때문에 터치 사각 영역이 생기고, 손가락이 이 영역을 지날 때 좌표가 앞쪽 노드로 치우친다고 설명한다. 이 특허는 저항이 큰 ITO로는 배선을 가늘게 하기 어렵다는 점을 들어 메탈 메쉬 단층을 제안했다.

디스플레이에 직접 만드는 온셀에도 이 방식이 있다. Synaptics는 2015년 자료에서 Tx와 Rx를 특수하게 배치해 교차부의 점퍼(jumper)를 없앤 구조를 SLOC(Single-Layer-On-Cell)라고 부르고, 비용이 낮고 수율이 높다고 설명했다. 이 자료가 그린 온셀은 유리 위에 센서를 올린 구조다.

이번에 확인한 자료에서는 OLED의 박막봉지 위에 브리지 없이 한 층으로 만든 뮤추얼캡의 양산 사례나 시제품을 찾지 못했다.

## 셀프캡 1층과 인출선

패드형 셀프캡에는 교차부가 없다. CSOT US11360628B2의 실시예는 박막봉지 위 절연막에 단층 메탈 메쉬를 올리고 평탄화막으로 덮는다. 앞에서 본 다섯 층 구조와 달리 금속층이 하나이고 콘택홀도 없다.

패드의 크기는 뮤추얼캡의 노드와 비슷하다. BOE US12356826B2는 약 4×4 mm에서 5×5 mm를 예로 들었다. 이 특허는 화면을 세로로 긴 전극 영역과 배선 영역으로 번갈아 나누고, 한 줄에 패드가 M개면 옆의 배선 영역에 인출선 M개를 나란히 둔다.

문제는 이 인출선이다. 패드마다 선이 하나씩 나오고, 선은 화면 안에서 패드 사이를 지나 연성회로기판(flexible printed circuit, FPC)이 붙는 쪽으로 모인다. FPC에 가까울수록 지나가는 선이 많아지므로, 특허가 종래 구조로 든 배치는 FPC 쪽으로 갈수록 패드를 작게 만든다. 특허는 화면이 길어져 패드 수가 늘면 먼 쪽과 가까운 쪽의 정전용량 차이가 커져 터치 성능에 영향을 준다고 적었다. 해결책으로는 인출선을 화면의 짧은 방향으로 빼고, 화면 가장자리의 박막 트랜지스터 스위치로 묶어 FPC로 가는 선을 4분의 1로 줄이는 구성을 제시했다.

시제품도 보고됐다. 2022년 SID 논문은 초록에서 6.2형 폴더블 OLED에 단층 패턴의 셀프캡 온셀 터치를 만들었고, 뮤추얼캡보다 리트랜스미션(retransmission)의 영향이 약하다고 밝혔다. BOE US11604551B2는 이 현상을 기기와 인체의 접지가 이어지지 않은 상태에서 설명한다. 손가락으로 간 전하가 접지로 빠지기 어려워 측정되는 상호 정전용량의 변화가 작아진다.

## 셀프캡 2층과 패드 아래의 배선

인출선을 다른 금속층으로 옮기면 패드 크기를 같게 할 수 있다. CSOT US11609663B2는 아래층에 인출선, 위층에 감지 패드를 두고 콘택홀로 잇는다. 이 특허는 FPC 쪽에 선이 몰려 생기던 터치 사각 영역이 없어지고, 화면의 먼 쪽과 가까운 쪽이 같은 성능을 낸다고 설명한다. 인출선이 다른 패드 아래를 지나며 주는 간섭은 두 층 사이에 접지된 차폐층을 넣어 막는다. 차폐층까지 세면 도전층은 세 층이다.

BOE US11561660B2는 차폐층 대신 배치를 바꾼다. 인출선이 연결되지 않은 패드를 지나는 구간에서 위아래 메쉬 선이 겹치지 않도록 어긋나게 놓아 둘 사이의 기생 정전용량(parasitic capacitance)을 줄인다.

패드를 나누는 절단부는 눈에 띌 수 있다. BOE US12260057B2는 두 금속층의 반사율이 달라 패드 경계의 끊긴 금속선이 얼룩(mura)으로 보인다고 설명하고, 절단부 자리에 전기적으로 연결되지 않은 금속선을 두는 실시예를 제시했다.

<figure class="fig-single">
  <img src="/articles/2026-12-22-yocta-structure/four-layouts.svg" alt="네 가지 전극 배치와 단면. 뮤추얼캡 1층은 전극 옆으로 배선이 지나고, 뮤추얼캡 2층은 교차부를 브리지로 잇는다. 셀프캡 1층은 패드 사이로 인출선이 지나 커넥터 쪽 패드가 작아지고, 셀프캡 2층은 패드 아래로 인출선이 지나 패드 크기가 같다." />
  <figcaption>감지 방식과 금속층 수에 따른 네 가지 배치. US20160291717A1, US11703980B2, US11360628B2, US11609663B2를 참고해 단순화했다. 뮤추얼캡 1층은 일반 터치 패널의 특허를 바탕으로 했고, 셀프캡 2층의 차폐층은 생략했다.</figcaption>
</figure>

## 네 구조의 비교

| 구조 | 금속층의 역할 | 얻는 것 | 부담 |
|---|---|---|---|
| 뮤추얼캡 2층 | 전극 메쉬 + 브리지 | 적은 채널로 많은 노드 측정 | 콘택홀 공정, 교차부의 단락과 저항 |
| 뮤추얼캡 1층 | 전극과 배선이 한 층 | 브리지와 콘택홀 생략 | 화면 안 배선과 터치 사각 영역 |
| 셀프캡 1층 | 패드와 인출선이 한 층 | 금속 한 층, 콘택홀 없음 | 인출선 수, 위치별 패드 크기 차이 |
| 셀프캡 2층 | 패드 + 인출선 | 같은 크기의 패드 | 콘택홀 공정, 인출선과 패드의 간섭 |

박막봉지 위에서는 전극과 OLED 캐소드(cathode) 사이가 가깝다는 조건이 네 구조 모두에 걸린다. 앞의 2022년 Micromachines 논문은 터치 전극과 캐소드 사이의 기생 정전용량이 리지드 AMOLED에서는 수십 pF이지만 플렉시블에서는 Rx 전극 하나에 약 1 nF까지 커진다고 적었다. 시험 패널에서 잰 값은 470~549 pF였다. 손가락이 바꾸는 정전용량은 수십 fF이므로 기생 정전용량이 약 1만 배 크다.

이 조건에서 어느 방식이 유리한지는 자료마다 말이 다르다. 정전용량 센서 회로를 정리한 2021년 리뷰 논문은 셀프캡이 전극 한 점에 걸리는 정전용량을 모두 측정하므로 대형 패널에서 기생 정전용량이 매우 커지고, 뮤추얼캡은 같은 방식의 신호 손실을 겪지 않는다고 설명한다. 반대로 BOE US11561660B2는 뮤추얼캡 온셀에서 패널이 커지고 커버가 얇아지면 기생 정전용량이 커져 신호 대 잡음비가 낮아질 수 있다며, 대형 패널에서는 셀프캡을 쓰는 경향이 있다고 적었다.

폴더블의 얇은 커버도 변수다. CSOT US11609663B2는 50~200 μm의 얇은 커버를 쓰는 폴더블에서 뮤추얼캡은 여러 손가락을 댈 때 기기의 접지가 떠서 생기는 문제가 있고, 셀프캡이 이를 해결한다고 설명했다. BOE와 CSOT의 두 문서는 셀프캡을 발명으로 내세운 특허이고, 리뷰 논문의 설명은 온셀에 한정한 것이 아니다. 같은 플렉시블 패널에서 두 방식의 신호 대 잡음비를 나란히 잰 공개 자료는 찾지 못했다.

두 방식이 한 패널에서 배타적인 것도 아니다. CSOT US11703980B2의 실시예는 Tx와 Rx가 있는 뮤추얼캡 전극에서 한 프레임 안에 뮤추얼캡 스캔과 셀프캡 스캔을 모두 수행한다. 이때의 셀프캡은 패드가 아니라 행과 열의 전극을 읽는다. 따라서 셀프캡이라는 이름만으로 구조를 알 수는 없으며, 전극이 행과 열인지 패드인지, 금속층이 몇 개인지를 함께 확인해야 한다.

이 편의 구조는 대부분 특허의 실시예이며, 특정 제품에 쓰인 구조를 뜻하지는 않는다.
