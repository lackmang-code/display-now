---
title: "OLED의 광대역 반사방지를 위한 고종횡비 나노구조"
searchTitle: "OLED 반사방지 나노구조: 파릴렌-C 종횡비 2에서 200, 양극산화알루미늄 템플릿, 정반사율 0.98%, 모세관력 변형, 시야각 색이동 0.044에서 0.023"
summary: "나노구조를 더 뾰족하게 만들면 반사가 계속 줄 것 같은데 아니었다. 종횡비 20에서 가장 낮고 그 위에서 다시 올라간다. 굴절률 구배가 생기는 효과와 세척 중 모세관력으로 구조가 무너지는 효과가 경쟁한 결과다. 시야각 색이동은 절반으로 줄었다."
section: paper
reporter: PEER
publishedAt: 2026-12-01
collectWeekStart: '2026-11-23'
readingMinutes: 4
tags: [OLED, 반사방지, 나노구조, 파릴렌, 시야각색이동]
sources:
  - type: paper
    title: "High-Aspect-Ratio Nanostructured Parylene-C Films for Broadband Antireflection in OLEDs"
    url: https://doi.org/10.1002/aelm.70644
---

밝은 곳에서 화면이 뿌옇게 보이는 이유는 패널이 빛을 못 내서가 아니다. 바깥 빛이 표면에서
반사돼 돌아오기 때문이다. 명실 대비는 패널 밝기보다 표면 반사율이 더 많이 가른다.

반사를 줄이는 방법 가운데 나노구조가 있다. 표면에 공기보다 조금 촘촘하고 소재보다는
느슨한 층을 만들어, 굴절률이 갑자기 바뀌지 않고 완만하게 변하게 하는 것이다. 경계에서
굴절률이 완만하게 바뀌면 반사가 줄어든다.

그러면 구조를 더 뾰족하고 길게 만들수록 좋아질까. 한밭대학교 창의융합학과와 인쇄전자·3D
프린팅 산학협력연구소의 Juhwan Lee 외 10인이 그 질문을 종횡비 2에서 200까지 훑어 답했다.

## 종횡비를 바꾸면 형태가 세 단계로 변한다

연구진은 양극산화알루미늄 템플릿의 기공 지름과 깊이를 바꿔 종횡비가 다른 파릴렌-C
나노구조를 만들었다. 템플릿의 기공 안에 파릴렌-C를 화학기상증착으로 고르게 입히고,
템플릿을 화학적으로 녹여 없애는 순서다.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/fabrication.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="양극산화알루미늄 템플릿을 써서 나노구조 파릴렌-C 막을 만드는 공정을 단계별로 보여주는 모식도다" />
  <figcaption>그림 1. 양극산화알루미늄 템플릿을 쓴 나노구조 파릴렌-C 막 제작 공정. <span class="src">Advanced Electronic Materials (2026) Figure 1, CC BY 4.0</span></figcaption>
</figure>

나온 구조는 종횡비에 따라 세 단계로 갈렸다. 종횡비 2에서는 나노기둥이 하나하나 떨어져
수직으로 섰다. 종횡비 20에서는 기둥이 기울었지만 형태는 유지됐다. 종횡비 200에서는 기둥이
서로 뭉쳤다.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/sem-morphology.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="세 가지 종횡비로 만든 나노구조 파릴렌-C 막의 전계방출 주사전자현미경 상을 나란히 놓은 사진이다" />
  <figcaption>그림 2. 종횡비별 나노구조의 전계방출 주사전자현미경 상. <span class="src">Advanced Electronic Materials (2026) Figure 2, CC BY 4.0</span></figcaption>
</figure>

뭉치는 원인은 공정 뒤쪽에 있었다. 템플릿을 녹인 뒤 씻고 말리는 동안 모세관력이 작용해
가늘고 긴 기둥을 끌어당긴다. 기둥이 길수록 그 힘에 약하다. 종횡비를 키우는 일은 광학적으로
유리한 구조를 만드는 일이면서 동시에 그 구조가 버티기 어려워지는 일이다.

## 반사율이 종횡비에 단조롭지 않다

반사율은 종횡비가 커질수록 계속 줄지 않았다. 중간 종횡비에서 가장 낮고 그 위에서 다시
올라갔다. 두 가지가 반대 방향으로 작용한 결과다. 구조가 길어지면 굴절률 구배가 완만해져
반사가 줄지만, 동시에 형태가 무너져 그 구배가 흐트러진다.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/reflectance-gradient.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="나노구조 파릴렌-C 막들의 정반사 스펙트럼과, 종횡비 20 구조에서 유효 굴절률이 깊이에 따라 완만하게 변하는 것을 보여주는 모식도다" />
  <figcaption>그림 3. (a) 정반사 스펙트럼, (b) 종횡비 20 구조의 유효 굴절률 구배. <span class="src">Advanced Electronic Materials (2026) Figure 3, CC BY 4.0</span></figcaption>
</figure>

가장 좋은 지점은 종횡비 20이었다. 400 nm에서 700 nm 전역에서 정반사율이 2% 아래였고
550 nm에서 0.98%였다. 가시광 전역 2% 아래, 중심 파장 1% 아래면 반사방지막으로는 충분히 낮은 값이다.

연구진은 이 구조를 골라 파장별 시간영역 유한차분 계산으로 들여다봤다. 소자에서 나온 빛이
어느 모드로 갈라지는지를 보는 계산이다.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/fdtd-modes.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="종횡비 20 나노구조 파릴렌-C 막의 광추출 기전을 보여주는 시간영역 유한차분 계산 결과로, 기준 소자와 코팅 소자의 각도별 전기장 세기 분포를 비교한다" />
  <figcaption>그림 4. 종횡비 20 막의 광추출 기전에 대한 시간영역 유한차분 계산. <span class="src">Advanced Electronic Materials (2026) Figure 4, CC BY 4.0</span></figcaption>
</figure>

공기 중으로 나가는 모드의 비중이 18.8%에서 19.6%로 올라가고, 기판 안에 갇히는 모드가
24.0%에서 23.2%로 내려갔다. 도파 모드와 표면 플라스몬 폴라리톤 모드는 거의 변하지 않았다.
막이 바꾼 것은 소자 내부가 아니라 맨 위 경계에서 빛이 나가는 조건이라는 뜻이다.

## 효율은 거의 그대로, 색이동은 절반

소자로 만들어 재 보면 이득은 작았다. 기준 소자와 비교해 수직 방향 전류효율이 5%에서 6%
높았고, 반구 전체로 모은 외부양자효율은 비슷했다. 저자들도 효율 이득이 작다고 적었다.

<figure class="fig-single">
  <img src="/articles/2026-12-01-parylene-antireflection-aspect-ratio/oled-performance.webp" style="max-width:500px;width:100%;margin:0 auto;" alt="종횡비 20 나노구조 파릴렌-C 막을 덮은 OLED와 덮지 않은 기준 OLED의 전류밀도-전압-휘도 특성과 광학 특성을 비교한 그래프 패널이다" />
  <figcaption>그림 5. 막이 있는 OLED와 없는 OLED의 광전·광학 특성. <span class="src">Advanced Electronic Materials (2026) Figure 5, CC BY 4.0</span></figcaption>
</figure>

그런데 다른 자리에서 값이 나왔다. 보는 각도를 0도에서 80도까지 돌릴 때 생기는 색이동이
Δ(x, y) 기준 0.044에서 0.023으로 줄었다. 거의 절반이다. 반사율 0.98%와 이 색이동 개선이
이 막의 실제 이득이다.

저자들은 효율 이득이 작은 이유로 제작한 종횡비 20 막에 남은 젖음과 뭉침, 구조 불규칙성을
들었다. 계산이 예측한 만큼 구조가 고르게 나오지 않았다는 것이다.

## 산업까지의 거리

이 연구가 주는 것은 최적값 하나보다 그 최적값이 중간에 있다는 사실이다. 반사방지 나노구조를
설계할 때 종횡비를 키우는 방향으로만 밀면 어느 지점을 지나 되돌아온다. 그 지점을 정하는 것은
광학이 아니라 공정이다. 세척과 건조에서 모세관력이 구조를 무너뜨리기 때문이다.

파릴렌-C는 이미 화학기상증착으로 쓰는 재료이고 양극산화알루미늄 템플릿도 새로운 것이
아니다. 그래서 재료 개발보다 공정 창을 찾는 일에 가깝다. 다만 템플릿을 녹여 없애는 공정이
대면적 패널 라인에 들어가려면 그 자체가 따로 검증돼야 한다.

수치를 읽을 때 조건을 좁혀야 한다. 색이동 0.044에서 0.023은 소자 한 벌을 재서 나온 값이고,
저자들도 여러 소자로 더 봐야 한다고 적었다. 효율 이득 5%에서 6%도 수직 방향 한 조건이다.

그래도 방향은 분명하다. 명실 대비와 시야각 색이동은 패널 사양서에 들어가는 항목이고,
이 막은 그 둘을 함께 건드리면서 발광 효율은 거의 손대지 않는다. 광추출막처럼 소자 안쪽을
바꾸는 접근과는 다른 자리에서 쓰는 수단이다.
