import { getAllArticles, baseSlug, type Article, type Lang } from './articles';
import { publishGateDate } from './publishGate';

/**
 * 주간 호(號) 메타데이터.
 *
 * 발행일은 매주 화요일이고, 한 호에 담기는 기사는 "직전 화요일 ~ 그 주 월요일"에
 * 발행된 기사 전체다. 기자가 프론트매터에 아무것도 적지 않아도 자동으로 편성된다.
 * 편집상 다르게 묶어야 하면 slugs로 직접 지정한다.
 */
export interface IssueMeta {
  no: number;
  /** 발행일(화요일). 'YYYY-MM-DD' */
  publishedAt: string;
  /** 표지 헤드라인. 그 주 가장 센 기사에서 뽑는다 */
  headline: string;
  /** 표지 부제 */
  deck?: string;
  /** 편집장 노트. 이번 호를 어떻게 읽으면 되는지 3~5문장 */
  /**
   * 표지에 올릴 시뮬레이션 id (`src/lib/simulations/<id>.js`).
   *
   * 이 매체의 표지는 그림이 아니라 **동작하는 시뮬레이션**이다. 종이 잡지가 할 수 없는
   * 것을 표지에서 먼저 보여준다는 뜻이고, 테커가 매주 시뮬레이터를 한 종 이상 만들기
   * 때문에 표지는 별도 제작 없이 매주 저절로 바뀐다.
   */
  coverSim?: string;
  /** 표지 시뮬레이션에 넘길 초기값 */
  coverSimParams?: Record<string, unknown>;
  /**
   * 시뮬레이션 대신 **우리 유튜브 영상의 한 구간**을 표지로 올릴 때(2026-11-01 대표, 제12호 듀오).
   *
   * 롱폼 한 편에서 `start`~`end`(초)만 재생한다 — 같은 내용의 짧은 판을 또 올리면 채널에
   * 같은 영상이 두 편 뜬다. 세로 쇼츠는 808px 표지에서 양옆이 비어 쓰지 않는다(`portrait`는 예외용).
   * 한글 호에만 쓴다 — 나레이션이 한국어라 영문 호는 `coverSim`을 그대로 둔다.
   * mp4를 저장소에 넣지 않는다(PUBLIC 히스토리에 영구히 남는다). `youtubeId`가 비면(공개 전) `coverSim`으로 떨어진다.
   * `poster`는 그 구간 첫머리 장면 webp(`public/videos/`) — 누르기 전엔 이것만 받는다.
   */
  coverVideo?: { youtubeId?: string; start?: number; end?: number; portrait?: boolean; poster: string; title: string };
  /**
   * 표지 시뮬레이션이 무엇을 보여주는지 한 줄 설명(초간단, 15~40자 안팎).
   *
   * 표지 시뮬=헤드 기사일 때는 바로 밑 헤드라인·부제가 그 역할을 겸했지만,
   * 표지를 다른 기사(대개 시각 완성도가 더 높은 시뮬)에서 빌려 오면 표지 그림과
   * 헤드 기사가 서로 다른 소재가 되어 이 설명이 따로 필요하다(2026-09-28 대표 지적).
   * 표지 카드 안, 시뮬 바로 아래에 실린다 — 헤드기사 소개(cover-bottom)와는 분리된 자리다.
   */
  coverNote?: string;
  coverNoteEn?: string;
  /** 시뮬레이션이 없는 주에만 쓰는 표지 이미지. 비우면 헤드 기사의 첫 이미지 */
  coverImage?: string;
  /** 표지를 대표할 기사. 비우면 수록 기사 중 첫 번째 */
  headSlug?: string;
  /** 표지에 쓴 자료의 출처 (원발행사·특허번호 등) */
  coverCredit?: string;
  /**
   * **이 호를 정의하는 주간의 월요일.** 'YYYY-MM-DD' (필수에 준함)
   *
   * 제1호 2026-08-10, 제2호 2026-08-17 … 매주 7일씩 이어진다.
   * 기사 프론트매터의 `collectWeekStart`가 이 값과 같으면 그 호에 실린다.
   * **발행일은 호 편성에 쓰지 않는다.** 늦게 내보내도, 늦게 보강해도 내용이 바뀌지 않는다.
   * 발행일에서 역산하는 방식(발행일 -7 ~ -1 같은)은 쓰지 않는다.
   */
  weekStart: string;
  /** 자동 편성 대신 수록 기사를 직접 지정할 때만 사용 */
  slugs?: string[];

  /**
   * 영문판 표지 문구. **번역이 아니라 다시 쓴다.**
   *
   * 편성(`slugs`·`weekStart`)은 한글로 한 번만 정의하고, 영문 호는 짝이 있는 기사만
   * 끌어온다 — 편성을 두 벌 관리하면 반드시 어긋난다.
   * 비워 두면 영문 호 페이지를 만들지 않는다.
   */
  headlineEn?: string;
  deckEn?: string;
}

/**
 * 표지와 호 페이지에 **발행일을 표기할지** 여부.
 *
 * 인터넷신문으로 정식 등록하기 전까지는 표기하지 않는다.
 * 인력이 부족해 화요일을 놓치면 소급 발행하는데, 그때 발행일을 박아 두면
 * 실제와 어긋나 보인다. 대신 **자료수집기간**을 표시한다. 그 값은 고정이라
 * 언제 내보내도 참이다.
 *
 * 정식 직원이 생기고 정기간행물 등록이 끝나면 true로 바꾼다.
 */
export const SHOW_PUBLISH_DATE = false;

export const ISSUES: IssueMeta[] = [
  {
    no: 20,
    publishedAt: '2026-12-29',
    weekStart: '2026-12-21',
    // 헤드는 데스크 나노갭 편. 표지는 디플 롱폼(J_wc-D_2nA0, 7:23, 12/27 공개) — 헤드 기사 내용 전체라 전편을 건다.
    headline: '삼성 QD-OLED 나노갭, 5,200니트 TV의 조건',
    deck: '삼성디스플레이가 CES 2027에서 최대 밝기 5,200니트의 TV용 QD-OLED를 공개합니다. 청색 OLED와 퀀텀닷 사이의 간격을 줄인 나노갭이 어떻게 화면을 밝게 하는지, 발표 자료와 특허로 풀었습니다.',
    coverVideo: {
      youtubeId: 'J_wc-D_2nA0',
      poster: '/videos/qd-oled-nano-gap.webp',
      title: '세계에서 가장 밝은 OLED TV CES 2027 공개, 삼성은 어떻게 만들었나',
    },
    coverNote: '나노갭의 원리를 그림으로 푼 DISPLAY NOW 영상입니다(7분 23초, 디플 편). 나레이션은 AI 합성 음성이고, 썸네일 배경은 AI로 만든 그림입니다.',
    headSlug: '2026-12-29-qd-oled-nano-gap',
    // 영문 호 표지는 같은 배경에 영어 문구를 얹은 썸네일.
    coverImage: '/videos/qd-oled-nano-gap-cover-en.webp',
    headlineEn: 'Samsung QD-OLED Nano Gap: What a 5,200-Nit TV Requires',
    deckEn: 'Samsung Display is bringing a QD-OLED for TVs with a peak brightness of 5,200 nits to CES 2027. Using the company\'s announcement and its patents, we explain how Nano Gap, a smaller distance between the blue OLED and the quantum dots, makes the screen brighter.',
    coverNoteEn: 'From our DISPLAY NOW video explaining how Nano Gap works (7:23, DEEPLE\'s piece; Korean narration with English subtitles). The narration is an AI-synthesized voice and the thumbnail background is AI-generated.',
    // 맨 위는 데스크 두 편 → 테커 → 클레임 → 피어 심층 → 브리핑.
    slugs: [
      '2026-12-29-qd-oled-nano-gap',
      '2026-12-29-desk-weekly-roundup',
      '2026-12-29-touch-mesh-pattern',
      '2026-12-29-oledos-grayscale-driving',
      '2026-12-29-tunable-cascaded-lcpg-beam-steering',
      '2026-12-29-paper-week21-brief',
    ],
  },
  {
    no: 19,
    publishedAt: '2026-12-22',
    weekStart: '2026-12-14',
    // 헤드는 데스크 노트북 OLED 편(12/21 데스크 인계). 표지는 디플 롱폼(dfo_r7rfRQs, 7:26, 12/20 공개) — 헤드 기사 내용 전체.
    // 포스터는 12/21 대표 지시로 실사 썸네일(유튜브 A/B 테스트의 B안). 제목도 B안을 쓴다.
    headline: '삼성 노트북 OLED를 추격하는 중국의 8.6세대 공정',
    deck: '12월 20일 비전옥스가 마스크 없는 8.6세대 OLED 라인을 점등했습니다. 마스크 증착, 포토 패터닝, 잉크젯으로 갈린 한국·중국 다섯 회사의 투자와 생산능력, 추정 원가와 수율을 공개 자료로 비교했습니다.',
    coverVideo: {
      youtubeId: 'dfo_r7rfRQs',
      poster: '/videos/laptop-oled-china.webp',
      title: '노트북 OLED마저? 중국 디스플레이 3사의 대반격, 삼성은 버틸까',
    },
    coverNote: '노트북 OLED를 만드는 다섯 회사의 세 가지 공정을 그림으로 푼 DISPLAY NOW 영상입니다(7분 26초, 디플 편). 나레이션은 AI 합성 음성이고, 썸네일 배경은 AI로 만든 그림입니다.',
    headSlug: '2026-12-22-it-oled-mask-routes',
    // 영문 호 표지는 실사 썸네일의 영어판(12/21, 같은 배경에 영어 문구).
    coverImage: '/videos/laptop-oled-cover-en.webp',
    headlineEn: 'China\'s Gen 8.6 Processes Chasing Samsung\'s Laptop OLED',
    deckEn: 'On December 20, Visionox lit up a maskless Gen 8.6 OLED line. Using public sources, we compare how five Korean and Chinese panel makers, split across mask evaporation, photo patterning and inkjet printing, stand on investment, capacity, estimated cost and yield.',
    coverNoteEn: 'From our DISPLAY NOW video explaining the three processes the five laptop OLED makers use (7:26, DEEPLE\'s piece; Korean narration with English subtitles). The narration is an AI-synthesized voice and the thumbnail background is AI-generated.',
    // 맨 위는 데스크 두 편 → 테커 → 클레임 → 피어 심층 → 브리핑.
    slugs: [
      '2026-12-22-it-oled-mask-routes',
      '2026-12-22-desk-weekly-roundup',
      '2026-12-22-yocta-structure',
      '2026-12-22-foldable-reliability-test',
      '2026-12-22-foldable-film-macrocyclic-buffering',
      '2026-12-22-paper-week20-brief',
    ],
  },
  {
    no: 18,
    publishedAt: '2026-12-15',
    weekStart: '2026-12-07',
    // 헤드는 데스크 휴머노이드 얼굴 편(12/13 데스크 인계). 표지는 우리 롱폼 전편(jBJJWFL1vxo, 6:45, 12/12 공개) — 헤드 기사 내용 전체라 전편을 건다.
    // UDC 기사(2026-12-08-udc-tcl-csot-phosphorescent)는 여전히 「키핑」이라 수록 기사를 직접 지정한다.
    headline: '삼성·LG 휴머노이드 얼굴 디스플레이의 설계 조건',
    deck: '삼성은 파란 원, LG는 하트 눈을 로봇 얼굴 화면에 올렸습니다. 두 회사가 공개한 화면과 로봇 얼굴 연구가 말하는 눈·입·시선·형상의 조건을 공개 자료로 정리했습니다.',
    coverVideo: {
      youtubeId: 'jBJJWFL1vxo',
      poster: '/videos/humanoid-robot-face.webp',
      title: '삼성·LG 로봇 얼굴, 지금 어디까지 왔나?',
    },
    coverNote: '삼성·LG의 휴머노이드 얼굴 화면과 로봇 얼굴 연구를 그림으로 푼 DISPLAY NOW 영상입니다(6분 45초, 데스크 편). 일부 장면은 AI로 만든 영상이며 화면에 표시해 두었습니다.',
    headSlug: '2026-12-15-samsung-humanoid-oled-face',
    // 영문 호 표지는 유튜브 썸네일의 영어판(디플영상/롱폼_편/휴머노이드_얼굴/썸네일_en.html).
    coverImage: '/videos/humanoid-cover-en.webp',
    headlineEn: 'Design Requirements for Samsung and LG Humanoid Face Displays',
    deckEn: 'Samsung put a blue circle and LG put heart eyes on the face screens of humanoid robots. Using public sources, we set out what the two companies have shown and what robot-face research says about eyes, mouth, gaze and form.',
    coverNoteEn: 'From our DISPLAY NOW video on the humanoid face screens of Samsung and LG and on robot-face research (6:45, Desk\'s piece; Korean narration with English subtitles). Some scenes are AI-generated and are labeled on screen.',
    // 맨 위는 데스크 두 편(12/14 대표 「특별한 지시가 없으면 항상」) → 테커 → 클레임 → 피어 심층 → 브리핑.
    slugs: [
      '2026-12-15-samsung-humanoid-oled-face',
      '2026-12-15-desk-weekly-roundup',
      '2026-12-15-holographic-hud-window',
      '2026-12-15-foldable-cover-window',
      '2026-12-15-blue-single-layer-oled-barrier-free',
      '2026-12-15-paper-week19-brief',
    ],
  },
  {
    no: 17,
    publishedAt: '2026-12-08',
    weekStart: '2026-11-30',
    // 헤드는 데스크 삼성 AI 안경 편이다(12/5 대표 「AI안경을 주요기사로」). 표지는 우리 AI 안경 롱폼 전편(OP6wGFPJqWg, 5:35, 12/6 공개).
    // 헤드라인 = 대표가 정한 기사 제목(12/6 「디스플레이 없는 삼성 AI 안경 출시」).
    // UDC 기사(2026-12-08-udc-tcl-csot-phosphorescent)는 대표 「일단 키핑」(12/6) — 같은 수집 구간이라 자동 편성에 끼지 않게 수록 기사를 직접 지정한다.
    headline: '디스플레이 없는 삼성 AI 안경 출시',
    deck: '12월 10일 출시를 앞둔 삼성의 첫 AI 안경에는 렌즈 디스플레이가 없습니다. 메타의 두 안경이 보여 준 무게, 배터리, 값의 차이와 삼성이 찾는 것으로 보도된 0.2인치 패널을 공개 자료로 정리했습니다.',
    coverVideo: {
      youtubeId: 'OP6wGFPJqWg',
      poster: '/videos/ai-glasses-no-display.webp',
      title: '디스플레이 없는 삼성 AI 안경, 왜? | 12월 10일 출시, 화면은 언제 들어갈까',
    },
    coverNote: '삼성 AI 안경 속 부품과 화면을 넣으면 생기는 일, 렌즈에 글자가 뜨는 원리를 그림으로 푼 DISPLAY NOW 영상입니다(5분 35초, 데스크 편). 수치는 삼성·메타 발표와 언론 보도, 계산값이며 부품 배치는 개념도입니다.',
    headSlug: '2026-12-08-samsung-ai-glasses-no-display',
    // 영문 호 표지는 유튜브 썸네일 J의 영어판(16호와 같은 방식).
    coverImage: '/videos/ai-glasses-cover-en.webp',
    headlineEn: "Samsung's First AI Glasses Launch Without a Display",
    deckEn: "Samsung's first AI glasses, due on December 10, have no display in the lens. Using public sources, we compare the weight, battery and price gap between Meta's two glasses and look at the 0.2-inch panel Samsung is reportedly seeking.",
    coverNoteEn: "From our DISPLAY NOW video on the parts inside Samsung's AI glasses, what changes when a display is added, and how text appears on a lens (5:35, Desk's piece; Korean narration with English subtitles). Figures come from Samsung and Meta announcements, press reports and our own calculations; the part layout is a concept drawing.",
    // 헤드 다음은 증강현실 줄기(도파관 논문 → HUD 윈도) → 다중 접기 → 메타표면, 브리핑은 맨 뒤(관례).
    // 도파관 기사 끝이 브리핑 머리(적색 InGaN 마이크로디스플레이)를 가리킨다(피어 12/6).
    slugs: [
      '2026-12-08-samsung-ai-glasses-no-display',
      '2026-12-08-ar-waveguide-pupil-expansion',
      '2026-12-08-hud-window',
      '2026-12-08-foldable-multi-fold',
      '2026-12-08-dimer-metasurface-color-gamut',
      '2026-12-08-paper-week18-brief',
    ],
  },
  {
    no: 16,
    publishedAt: '2026-12-01',
    weekStart: '2026-11-23',
    // 헤드는 데스크 ams OSRAM 편이다. 표지는 우리 ams 롱폼 전편(33zdSIN3BOY, 7:38, 11/26 공개).
    // 헤드라인은 유튜브 제목에서 따온다(11/30 대표 「응 진행해」 — 15호와 같은 규칙). 기사 제목은 대표가 정한 질문형 그대로.
    headline: '전구 회사 오스람에 삼성디스플레이가 투자하는 이유',
    deck: '삼성디스플레이가 약 2억 1,000만 유로에 ams OSRAM 신주를 인수하기로 했고, 거래가 끝나면 최대주주가 된다고 발표했습니다. 마무리는 2027년 초 예정입니다. 전구 상표로 시작한 이 회사가 무엇을 만들고, 왜 마이크로LED 공장을 함께 쓰게 됐는지 공시로 정리했습니다.',
    coverVideo: {
      youtubeId: '33zdSIN3BOY',
      poster: '/videos/ams-osram-samsung.webp',
      title: '전구 회사 오스람에 삼성디스플레이가 투자하는 이유',
    },
    coverNote: 'ams OSRAM의 내력과 이번 계약, 마이크로LED 두 방식을 그림으로 푼 DISPLAY NOW 영상입니다(7분 38초, 데스크 편). 수치는 ams OSRAM 공시와 삼성디스플레이 발표에서 가져왔습니다.',
    headSlug: '2026-12-01-ams-osram-samsung-display',
    // 영문 호 표지는 유튜브 썸네일(ams_D)의 영어판이다(11/30 대표 「그걸로 바꿔」 — 15호와 같은 방식).
    coverImage: '/videos/ams-osram-cover-en.webp',
    headlineEn: 'Why Samsung Display Is Investing in Bulb Maker OSRAM',
    deckEn: 'Samsung Display has agreed to buy about EUR 210 million of new ams OSRAM shares and says it will become the largest shareholder once the deal closes, expected in early 2027. We used company filings to trace what this former light bulb brand makes today and why it will share its microLED fab with Samsung Display.',
    coverNoteEn: "A frame from our DISPLAY NOW video on ams OSRAM, the deal and two kinds of microLED (7:38, Desk's piece; Korean narration with English subtitles). Figures are from ams OSRAM filings and Samsung Display's announcement.",
  },
  {
    no: 15,
    publishedAt: '2026-11-24',
    weekStart: '2026-11-16',
    // 헤드는 테커 커버윈도 5편(UTG)이다. 표지는 우리 UTG 롱폼 전편 — 대표 결정(11/23 「표지는 동영상」「롱폼」).
    // 대표가 이 편을 「깨지지 않는 유리」로 부른다. 영상은 11/23 공개(oVXr5k49XIU, 8:47).
    // 헤드라인은 유튜브 썸네일 제목에서 따온다(11/23 대표).
    headline: '깨지는 유리가 어떻게 접히지?',
    deck: 'UTG가 몇 mm까지 접히는지는 두께보다 겉면 변형률이 정합니다. 20만 회 접힘 한계 반경은 두께에 비례해 커지고, 강화는 두꺼운 유리와 반대로 얕게 들어갑니다. 특허 실시예의 수치로 원판 성형부터 펜 낙하까지 따라갔습니다.',
    coverVideo: {
      youtubeId: 'oVXr5k49XIU',
      poster: '/videos/utg-cover.webp',
      title: '유리가 어떻게 접히지? 접는 폰 유리의 원리',
    },
    coverNote: '초박막유리(UTG)가 접히는 원리와 깨지는 조건을 그림으로 푼 DISPLAY NOW 영상입니다(8분 47초, 테커 편). 수치는 기사 근거 목록의 특허·발표에서 가져왔습니다.',
    headSlug: '2026-11-24-utg-window',
    // 영문 호 표지는 유튜브 썸네일(확정B)의 영어판 그림이다(11/23 대표 「영문표지 이상해」 — 시뮬 화면에서 교체). 한글 호는 coverVideo 가 먼저라 영향 없다.
    coverImage: '/videos/utg-cover-en.webp',
    headlineEn: 'How Does Glass Fold?',
    deckEn: 'How tightly ultra-thin glass (UTG) can fold is set less by its thickness than by the strain on its outer surface. The limiting radius for 200,000 folds grows in proportion to thickness, and chemical strengthening goes in shallow, the opposite of thick glass. We followed the numbers in patent examples from sheet forming to pen drop.',
    coverNoteEn: "From our DISPLAY NOW video on how ultra-thin glass (UTG) folds and when it breaks (8:47, Teker's piece; Korean narration with English subtitles). The article adds a simulator you can fold yourself.",
  },
  {
    no: 14,
    publishedAt: '2026-11-17',
    weekStart: '2026-11-09',
    // 헤드는 데스크 맥북 프로 PWM 편이다. 표지는 우리 롱폼(xJ9qIbUoVA4) — 대표 결정(11/16)으로 구간을 자르지 않고 전편(5:44)을 건다.
    // 첫 화면은 0:08 장면(맥북 + 240 Hz 파형).
    headline: '맥북 프로 OLED 두통 논란과 PWM 디밍',
    deck: '새 OLED 맥북 프로의 화면은 밝기 99% 이하에서 1초에 240번, 진폭 56%로 깜빡인다고 측정됐고, 일부 구매자가 눈 피로와 두통을 보고했습니다. 플리커의 주파수와 깊이가 불편감과 어떤 관계로 연구돼 왔는지, 이 측정값이 어디에 놓이는지 정리했습니다.',
    coverVideo: {
      youtubeId: 'xJ9qIbUoVA4',
      poster: '/videos/pwm-flicker-0m08.webp',
      title: 'OLED 맥북 프로 두통 논란, PWM 디밍이 뭐길래?',
    },
    coverNote: 'PWM 디밍의 원리와 플리커가 불편감과 연관된다고 보는 이유를 그림으로 푼 DISPLAY NOW 영상입니다(5분 44초, 데스크 편). 240 Hz·56%는 Notebookcheck 측정값이고, 이 수준에서 두통을 직접 잰 연구는 아직 없습니다.',
    headSlug: '2026-11-17-prolled-macbook-pwm-flicker',
    // 영문 호 표지는 영상 0:08 장면 그림(글자가 전부 영어)으로 세운다. 한글 호는 coverVideo 가 먼저라 영향 없다.
    coverImage: '/videos/pwm-flicker-0m08.webp',
    headlineEn: 'PWM Dimming and the Headache Reports on the OLED MacBook Pro',
    deckEn: "The new OLED MacBook Pro's screen was measured flickering 240 times a second at 56% amplitude at brightness of 99% or below, and some buyers have reported eye strain and headaches. We set out how the frequency and depth of flicker have been studied in relation to discomfort, and where this measurement sits.",
    coverNoteEn: "A frame from our DISPLAY NOW video on PWM dimming (5:44, Desk's piece; Korean narration with English subtitles). 240 Hz and 56% are Notebookcheck's measurements, and no study has yet measured headaches directly at this level.",
  },
  {
    no: 13,
    publishedAt: '2026-11-10',
    weekStart: '2026-11-02',
    // 헤드는 클레임 폴더블 3편(점착층)이다. 표지는 그 기사의 중립면 시뮬을 3D로 다시 그린 판(대표 2026-11-09).
    // 계산은 기사 안 시뮬(adhesive-neutral-plane-demo)의 solve 를 그대로 불러 쓴다.
    headline: '폴더블 디스플레이용 점착제',
    coverSim: 'adhesive-neutral-plane-3d-demo',
    coverNote: '같은 세 판을 단단한 점착층과 무른 점착층으로 접어 중립면과 변형률을 비교한 3D 모델입니다(클레임 편). 층 두께와 끝 어긋남은 보이도록 키웠습니다.',
    headSlug: '2026-11-10-foldable-adhesive-low-temperature-modulus',
    headlineEn: 'Adhesives for Foldable Displays',
    coverNoteEn: "A 3D model folding the same three plates with a stiff and a soft adhesive to compare neutral planes and strain (Claim's piece). Layer thickness and end slip are enlarged for visibility.",
  },
  {
    no: 12,
    publishedAt: '2026-11-03',
    weekStart: '2026-10-26',
    // 헤드는 데스크 아이폰 듀오 편이다. 표지는 시뮬 대신 우리 롱폼의 한 구간(대표 2026-11-01) —
    // 힌지 구조 → 가설 A(iFixit) → 가설 B(ColorScale), 1:44~4:44. 첫 화면은 1:46 장면(대표 A안).
    headline: '애플 아이폰 듀오 폴더블 OLED 라인 불량',
    deck: '애플은 아이폰 듀오 안쪽 화면 문제를 출시 사흘 만에 인정하고 교체를 시작했지만, 몇 대에서 왜 생겼는지는 지금도 밝히지 않았습니다. 공개된 가설 둘은 모두 힌지 가운데를 가리키지만 어느 쪽도 확정이 아닙니다.',
    coverVideo: {
      youtubeId: 'fX3DIFYgt3k',
      start: 105,
      end: 284,
      poster: '/videos/duo-hinge-1m46.webp',
      title: '아이폰 듀오 힌지, 지지대 셋과 두 가설',
    },
    coverNote: '아이폰 듀오 힌지의 구조와 공개된 가설 둘을 그림으로 푼 DISPLAY NOW 영상의 한 구간입니다(3분, 데스크 편). 그림은 iFixit 분해·CT와 ColorScale 3D 분석을 보고 다시 그렸고, 어느 가설도 확정이 아닙니다.',
    headSlug: '2026-11-03-iphone-duo-line-defect',
    // 영문 호 표지는 영상 1:46 장면에서 한글 자막·장 표시를 지운 그림(issue-12-cover-en.png)으로 세운다.
    coverImage: '/issues/issue-12-cover-en.png',
    headlineEn: 'iPhone Duo Foldable OLED Line Defects',
    deckEn: "Apple acknowledged the problem with the iPhone Duo's inner screen three days after launch and began replacing units, but it still has not said how many were affected or why. Both public hypotheses point to the middle of the hinge, and neither is confirmed.",
    coverNoteEn: "A frame from our DISPLAY NOW video on the iPhone Duo hinge (Desk's piece). It was redrawn from iFixit's teardown and CT images and ColorScale's 3D analysis, and neither hypothesis is confirmed.",
  },
  {
    no: 11,
    publishedAt: '2026-10-27',
    weekStart: '2026-10-19',
    // 헤드는 클레임 물방울 힌지 편(「특허로 보는 폴더블 디스플레이」 첫 편)이다. 표지 시뮬이 이 편이라
    // 표지와 헤드를 일치시킨다. 표지 시뮬은 대표가 「역대 최고」로 꼽은 판(2026-10-26).
    // 표지값은 물방울·닫힘(fold 100, 기본값) — 접은 두께 9.0 mm와 같은 R의 U자 15.0 mm가 한 화면에 보인다.
    headline: '물방울 힌지 특허, 출원은 삼성·제품은 화웨이',
    deck: '폴더블 화면은 접힐 때 반지름이 작을수록 많이 늘어나고, 그 흔적이 주름으로 남습니다. 굽는 부분을 몸체 안에 물방울 모양으로 넣는 힌지를 특허에 먼저 적은 것은 삼성이었지만, 제품에 먼저 넣은 것은 모토로라·화웨이·OPPO·아너였습니다.',
    coverSim: 'fold-radius-gap-strain-demo',
    coverSimParams: { mode: 'drop', r: 3, t: 50 },
    coverNote: '폴더블 화면이 접히는 모습을 3D로 그린 시뮬레이션입니다(클레임 편). 굽힘 반경 R이 같으면 U자든 물방울이든 주름은 같습니다. 물방울 힌지가 바꾸는 것은 접었을 때 두 쪽 사이의 틈이고, 그래서 접은 두께가 얇아집니다. 거꾸로 말하면, 같은 두께로 접을 때 물방울 힌지는 더 큰 R을 쓸 수 있어 주름이 얕아집니다. 몸체 두께는 갤럭시 Z 폴드8의 펼친 두께 4.5 mm로 두었고, 주름 깊이는 실측이 아닌 그림입니다.',
    headSlug: '2026-10-27-foldable-waterdrop-hinge-patents',
    headlineEn: 'Water-Drop Hinge Patents, Filed by Samsung Electronics and Shipped by Huawei',
    deckEn: 'The smaller the radius a foldable screen bends to, the more it stretches, and that stretch is left behind as a crease. Samsung Electronics was the first to write a hinge that tucks the bend into the body as a water drop into its patents, but the first to put it in products were Motorola, Huawei, OPPO and Honor.',
    coverNoteEn: "A 3D simulation of a foldable screen folding (Claim's piece). At the same bend radius R, a U-fold and a water-drop fold leave the same crease. What the water-drop hinge changes is the gap between the halves when closed, so the closed phone is thinner. Read the other way, at the same closed thickness the water-drop can use a larger R and leave a shallower crease. Each half is fixed at the Galaxy Z Fold8's unfolded thickness of 4.5 mm, and the crease depth is illustrative, not measured.",
  },
  {
    no: 10,
    publishedAt: '2026-10-20',
    weekStart: '2026-10-12',
    // 헤드는 클레임 FMM리스 패터닝 편이다. 표지 시뮬이 이 편(fmmless-rgb-patterning-3d-demo)이라
    // 표지와 헤드를 일치시킨다(대표 지정 2026-10-19 「대표시뮬레이션은 클레임 시뮬레이션」).
    // 데스크 FLiPP 편과 같은 주제(FMM 없는 패터닝)를 공정·사업 양쪽에서 받친다.
    // 표지 문구 = 헤드 제목에서 「특허 분석」을 뺀 명사형(제9호와 같은 축약).
    headline: 'FMM리스 OLED 패터닝',
    deck: 'FMM 없이 OLED 화소를 색마다 그릴 때 필요 없는 유기물을 걷어 내는 방법은 이 편이 읽은 특허로 보면 둘입니다. 틀째 떼어 내는 리프트오프와 위에서 깎는 식각이고, 식각은 화소 사이에 남는 오버행을 세우느냐로 다시 갈립니다. 원리를 먼저 적은 것은 패널사가 아니라 미국 대학과 스타트업, 장비사였습니다.',
    coverSim: 'fmmless-rgb-patterning-3d-demo',
    // 표지 갈래는 AMAT 오버행(overhang-amat) 완성 단면 — 2026-10-19 대표 지정(「대표시뮬레이션은 AM으로 하자」). 기사 6장의 핵심.
    coverSimParams: { route: 'overhang-amat' },
    coverNote: 'FMM 없이 R·G·B 화소를 차례로 그리는 공정을 특허 도면 순서대로 넘기는 3D 단면입니다(클레임 편). 표지는 AMAT US20220077257A1의 오버행 방식을 마친 모습입니다. 색마다 유기물, 음극, 국소 봉지를 따로 올리고 바깥을 식각해, 처마(오버행)가 화소 사이에 남습니다. 맨 위는 잉크젯 층과 전체 보호층입니다. 단추로 리프트오프 두 갈래(Orthogonal, LG디스플레이)와 견줘 볼 수 있습니다. 두께와 폭은 비례가 아닙니다.',
    headSlug: '2026-10-20-fmmless-oled-patterning-patents',
    headlineEn: 'FMM-less OLED Patterning',
    deckEn: 'To draw OLED pixels color by color without a fine metal mask, the patents this piece read show two ways to remove the unwanted organics: lift-off, which peels them away with the mold, and etching from above; etching splits again by whether an overhang is left standing between pixels. The principles were first written down not by panel makers but by a US university and start-up and an equipment maker.',
    coverNoteEn: "A 3D cross-section that steps through patterning R, G and B pixels in the order of the patent drawings (Claim's piece). The cover shows the finished overhang method of AMAT US20220077257A1: organics, cathode and local encapsulation go on separately for each color and the rest is etched away, so the eaves (overhangs) stay between pixels. On top are the inkjet layer and the global passivation layer. The buttons compare it with two lift-off routes (Orthogonal, LG Display). Thickness and width are not to scale.",
  },
  {
    no: 9,
    publishedAt: '2026-10-13',
    weekStart: '2026-10-05',
    // 헤드는 클레임 아이폰 18 Pro UDC 화소 편이다. 표지 시뮬이 이 편(udc-pixel-generations-3d-demo)이라
    // 표지와 헤드를 일치시킨다(제7호 표지·헤드 분리 때 대표 지적). 데스크 BOE 1+4+N 은 금주 핫이슈라
    // 세지만 시뮬이 사업부 거품그래프라 표지 규칙(그래프는 3D 금지)상 8호 수준 표지를 못 맡는다.
    // 헤드 꼭지가 클레임 → 데스크(8호) → 클레임으로 연속되지 않는다.
    // 표지 문구 = 헤드 기사 제목에서 「특허 분석」을 뺀 명사형. 제목 그대로 두면 세로 표지에서
    // 「분석」 한 단어만 둘째 줄로 떨어졌다(2026-10-12 대표 확인 후 축약). 기사 제목은 그대로다.
    headline: '아이폰 18 Pro UDC 화소 구조',
    deck: '아이폰 18 Pro는 Face ID 위 화면에서 화소 줄을 한 줄 걸러 비웠습니다. 화면 아래 카메라는 화소를 덜어 내는 1세대에서 회로를 가장자리로 빼는 2세대로 갔다가, 마스크 부담 때문에 다시 덜어 내는 1.5세대로 돌아왔습니다. 그 배열의 첫 그림은 애플 자신의 2018년 명세서에 있습니다.',
    coverSim: 'udc-pixel-generations-3d-demo',
    coverSimParams: { gen: 'g15' },
    coverNote: '화면 아래 카메라 위 화소 배열을 세 갈래로 그린 3D 모델(클레임 편)입니다. 1세대는 화소를 덜어 내도 금속 배선이 창을 지나고, 2세대는 회로를 원 밖으로 빼며, 1.5세대는 한 줄 걸러 비우고 회로를 띠로 몹니다. 크기와 간격은 비례가 아니며 투과율은 표시하지 않았습니다.',
    headSlug: '2026-10-13-under-panel-camera-pixel-structure',
    headlineEn: 'iPhone 18 Pro Under-Display Camera Pixels',
    deckEn: "Over its Face ID camera, the iPhone 18 Pro leaves every other row of pixels empty. Under-display cameras went from thinning out pixels (first generation) to pushing circuits to the edge (second), then came back to thinning out (1.5) because transparent wiring added masks. The first drawing of that layout is in Apple's own 2018 specification.",
    coverNoteEn: "A 3D model of the pixels over an under-display camera, in three generations (Claim's piece). In the first, metal lines still cross the window; in the second, circuits move outside the circle; in 1.5, every other row is emptied and circuits are packed into a strip. Sizes and spacing are not to scale, and no transmittance is shown.",
  },
  {
    no: 8,
    publishedAt: '2026-10-06',
    weekStart: '2026-09-28',
    // 헤드는 데스크 마이크로LED 광 인터커넥트 편이다. AI 데이터센터 배선 병목이라는 이번 주
    // 가장 큰 산업 흐름에 디스플레이 기술이 불려 나간 이야기이고, 10/1 한국 자본 136억 투자로
    // 구간 안에 실제 사건이 있다. 클레임 Y-OCTA 소송 편(22분)도 세지만 제7호 헤드가 특허소송
    // (애플 탭틱)이라 소송 헤드가 두 호 연속이 된다 — 피한다.
    // 표지 시뮬 = 헤드 기사 것(microled-wide-and-slow-3d-demo). 제7호처럼 표지와 헤드가
    // 갈리지 않아 가로 카드 출처 줄도 헤드 기사를 가리킨다.
    // 표지 문구 = 헤드 기사 제목 그대로.
    headline: '마이크로LED, 화면을 떠나 칩과 칩 사이로',
    deck: 'AI 데이터센터의 병목이 연산에서 배선으로 옮겨가자, 디스플레이용으로 개발된 마이크로LED가 칩과 칩을 잇는 광원으로 불려 나왔습니다. 마이크로소프트의 MOSAIC은 1mm²에 400개를 깔아 800Gbps를 냅니다. 그리고 10월 1일, 그 생태계에 한국 자본 136억 원이 들어갔습니다.',
    // 데스크 본문 임베드와 같은 값(k=20). 20×20=400개가 MOSAIC 논문 예시 그대로라
    // 표지에서 기사 첫 숫자(400·800Gbps)와 바로 맞물린다.
    coverSim: 'microled-wide-and-slow-3d-demo',
    coverSimParams: { k: 20 },
    coverNote: '마이크로LED 20×20 배열이 렌즈와 이미징 파이버로 빛을 넘기는 결합부를 그린 3D 모델(데스크 편)입니다. 배열 크기를 바꾸면 채널당 속도와 소자에 필요한 대역폭이 함께 움직입니다.',
    headSlug: '2026-10-06-microled-optical-interconnect',
    headlineEn: 'MicroLED Leaves the Screen for the Space Between Chips',
    deckEn: "As the bottleneck in AI data centers moved from compute to wiring, microLEDs built for displays were called in as light sources linking chip to chip. Microsoft's MOSAIC lays 400 of them across 1 mm² to carry 800 Gbps. Then on 1 October, ₩13.6 billion of Korean capital entered that ecosystem.",
    coverNoteEn: "A 3D model of the coupling stage in Desk's piece: a 20 × 20 microLED array handing its light through a lens array to an imaging fiber. Change the array size and the per-channel rate and the bandwidth each device needs move together.",
  },
  {
    no: 7,
    publishedAt: '2026-09-29',
    weekStart: '2026-09-21',
    // 헤드는 데스크 탭틱 엔진 편이다. 이번 주 최대 사건(미국 특허소송 사상 최대 배상액,
    // 약 7조 7,500억 원)이고 시뮬레이션이 붙어 있다. 클레임 CGL 특허 분석이 발견은 더
    // 세지만(430패밀리 전수 분석) 시뮬·이미지가 전혀 없어 표지를 못 맡는다 — 제4호와
    // 같은 이유로 다음 기회로 미룬다(그 결정문 참고). 제6호 헤드가 클레임이라 꼭지도
    // 연속되지 않는다.
    // 🔴 표지 시뮬은 헤드 기사(haptic-q-factor-demo) 것이 아니라 테커 모스아이 편의
    // motheye-nanocone-3d-demo다(2026-09-28 대표 지시) — "표지 시뮬=헤드 기사" 관례를
    // 이번만 깬다. 3D 나노돌기를 실제 비율로 그린 고해상도 렌더링이 haptic 시뮬(2D 그래프)
    // 보다 표지 완성도가 높다는 것이 이유다. 헤드 기사 자체는 그대로 데스크.
    // 표지 문구 = 헤드 기사 제목 그대로.
    headline: '애플 탭틱 엔진 특허소송 7.7조 패소',
    // 🔴 deck은 헤드 기사(애플) 설명만 담는다. 표지 그림(모스아이) 설명을 여기 섞어 뒀다가
    // "표지 시뮬레이션 설명이 헤드기사 자리에 있다"는 대표 지적으로 coverNote로 옮겼다
    // (2026-09-28). 표지=헤드가 다른 호에서는 이 둘을 절대 섞지 않는다.
    deck: '애플은 자사 탭틱 엔진의 Q값이 1심이 그은 선(1.5)보다 크다는 것을 근거로 특허 침해를 벗었는데, 항소심은 그 선 자체에 근거가 없다며 뒤집었습니다. 배심은 애플에 57억 2,196만 달러(약 7조 7,500억 원)를 배상하라고 평결했습니다.',
    // 테커 모스아이 편 본문 임베드와 같은 값(preset·view). 기름 없는 깨끗한 상태(oil:0, 기본값)라
    // 돌기 형상과 굴절률 경사가 가장 또렷하게 보인다.
    coverSim: 'motheye-nanocone-3d-demo',
    coverSimParams: { preset: 'mosmite', view: 34 },
    coverNote: '모스아이 나노 돌기를 실제 비율로 그린 3D 모델(테커 편)입니다. 빛의 파장보다 작은 돌기가 공기와 수지의 굴절률을 계단이 아니라 경사로 이어 반사를 지웁니다.',
    headSlug: '2026-09-29-taction-apple-haptic-q-factor',
    headlineEn: "Apple's Taptic Engine Patent Loss: $5.7 Billion",
    deckEn: "Apple beat the infringement claim at trial by arguing its Taptic Engine's Q-factor exceeds the 1.5 line the district court had drawn — the appeals court threw out that line for having no basis and reversed. A jury ordered Apple to pay $5.72 billion (about ₩7.75 trillion) in damages.",
    coverNoteEn: "A to-scale 3D model of moth-eye nanocones, from Teker's piece. Bumps smaller than the wavelength of light turn the air-to-resin refractive-index change from a step into a ramp, erasing the reflection.",
  },
  {
    no: 6,
    publishedAt: '2026-09-22',
    weekStart: '2026-09-14',
    // 헤드는 클레임 나노코 편이다. 결정문 원문에서 읽어낸 발견이 이번 호에서 가장 세고,
    // 직전 호 헤드가 데스크(이슈)라 꼭지도 연속되지 않는다.
    // 표지 문구 = 헤드 기사 제목 그대로.
    headline: '삼성 무효심판을 버틴 인화인듐 양자점 합성 특허 4건',
    deck: '표지는 양자점 하나하나의 크기가 색을 정하는 장면입니다. 크기가 고르면 발광 봉우리가 좁아 색이 선명하고, 섞이면 넓어져 탁해집니다. 나노코는 모두 똑같이 생긴 아연·황 분자를 시드로 넣어 크기를 고르게 맞췄고, 삼성이 낸 무효심판에서 그 합성 특허 네 건이 모두 살아남았습니다. 삼성이 증거로 낸 문헌의 금 입자는 크기가 제각각이었고, 앞선 논문의 아연은 시드가 아니라 조금 섞은 첨가물이었습니다.',
    // 표지는 입자가 32개 보이는 크기-색 시뮬이다. 썸네일에서도 「알갱이마다 색이 다르다」가
    // 바로 읽힌다. 다른 후보(ar-stack-smudge-demo)는 폰 화면과 그래프 두 판이라 작게 줄이면 뭉개진다.
    // 표지값은 크기를 키우고 편차를 벌려 색이 섞인 입자장이 보이게 잡는다(기사 기본값은 고른 녹색).
    coverSim: 'qd-size-color-purity-demo',
    coverSimParams: { edge: 3.6, spread: 0.15, cover: true },
    headSlug: '2026-09-22-nanoco-quantum-dot-synthesis-patent-litigation',
    // 영문 호. 표지 문구는 영문판 헤드 기사 제목 그대로.
    headlineEn: 'Indium Phosphide Quantum Dot Synthesis: Four Patents Samsung Could Not Void',
    deckEn: 'The cover shows how the size of each quantum dot sets its color. Even sizes give a narrow emission peak and a clean color; mixed sizes broaden it and muddy the color. Nanoco matched the sizes by seeding the growth with zinc-sulfur molecules that are all alike, and all four of its synthesis patents survived the petitions Samsung brought. The gold particles in the document Samsung filed as evidence were of mixed sizes, and the zinc in the earlier paper was a dopant mixed in at trace amounts rather than a seed.',
  },
  {
    no: 5,
    publishedAt: '2026-09-15',
    weekStart: '2026-09-07',
    // 헤드는 데스크 아이폰 듀오 편이다. 이번 주 가장 큰 사건이고 시뮬이 두 개 붙어 있다.
    // 🔴 표지 문구 = 헤드 기사 제목 그대로 (2026-09-14 대표 지시). 처음에 표지 그림에 맞춰
    // 따로 지었다가 「표지 제목과 칼럼 제목 통일하기로 하지 않았어?」로 걷어냈다.
    // 기사 제목 자체가 펜·티타늄 갈래라 표지 그림(펜 시뮬)과도 맞는다.
    // 두께 시뮬(duo-fold-thickness-demo)은 막대 둘이라 썸네일에서 무엇인지 안 읽혀 뺐다.
    headline: '티타늄판을 넣고도 펜을 지킨 폴더블 아이폰 듀오',
    deck: '애플이 첫 폴더블 아이폰 듀오를 내놓았습니다. 삼성이 티타늄 때문에 폴더블에서 내려놓은 펜을 애플은 티타늄을 넣고도 지켰습니다. 두 회사를 가른 것은 금속이 아니라 펜을 읽는 방식입니다. EMR 펜의 자기장은 판에 와전류를 일으켜 되돌아오고, 정전식 펜의 전기장은 판에 닿기 전에 OLED 음극에서 끝납니다.',
    // 표지는 EMR·판 있음으로 잡는다. 정전식 쪽은 선이 음극에서 끝나 그림이 작고,
    // EMR 쪽은 자기력선이 판에 눌려 휘는 모양이 한눈에 보인다. 버튼 하나로 반대편을 본다.
    coverSim: 'pen-titanium-field-demo',
    coverSimParams: { mode: 'emr', plate: true, d: 0.15, k: 1 },
    headSlug: '2026-09-15-iphone-duo-crease-pen-thickness',
    // 영문 호. 표지 문구가 비어 있으면 영문 호 페이지를 만들지 않는다.
    headlineEn: 'iPhone Duo keeps its pen despite a titanium plate',
    deckEn: "Apple has launched its first foldable, the iPhone Duo. Samsung dropped the pen from its foldables because of titanium; Apple kept it with titanium inside. What separated the two was not the metal but how the pen is read. An EMR pen's magnetic field drives eddy currents in the plate that push back, while a capacitive pen's electric field ends at the OLED cathode before it reaches the plate.",
  },
  {
    no: 4,
    publishedAt: '2026-09-08',
    weekStart: '2026-08-31',
    // 🔴 헤드를 테커로 잡았다 (2026-09-08 대표 확정).
    // 종전에는 클레임이었는데, 표지 시뮬이 테커 것이라 표지의 큰 제목과 그 밑 그림이
    // 서로 다른 기사를 가리켰다. 제1~3호는 전부 표지 시뮬 = 헤드 기사였고 제4호만
    // 어긋나 있었다. 클레임 기사에는 시뮬도 외부 이미지도 없어 표지를 맡길 수 없다.
    // 발견의 세기만 보면 28건을 전수로 훑은 클레임이 더 세다 — 헤드는 다음 기회로 미룬다.
    // 표지 문구는 기사 제목이 연재 표기(`표면처리기술 AF(Anti-Fingerprint)`)라 따로 짓는다.
    // 약어 풀이 `AF(Anti-Fingerprint)`는 대표 지시로 표지 문구에 반드시 넣는다(그것만 20자).
    headline: 'AF(Anti-Fingerprint) 코팅이 지문을 지우는 원리',
    deck: '손끝에서 옮겨 붙는 기름의 양은 코팅이 있으나 없으나 같습니다. 달라지는 것은 그 기름이 앉는 모양입니다. 표면의 임계표면장력을 6mN/m까지 낮추면 맨유리에서 접촉각 10도 미만으로 눕던 기름이 65도로 서고, 미끄럼각이 6도라 판을 조금만 기울여도 굴러 내립니다.',
    // 표지 시뮬은 테커 편 것을 쓴다. 시뮬 파이프라인은 전 기자 공용이고, 이번 호에서
    // 시뮬이 있는 편이 테커뿐이다. 두 개 중 젖음/가시성 쪽을 골랐다 —
    // 마모 편은 각도 대 사이클 그래프라 썸네일 크기에서 선이 뭉개진다.
    // 액적이 방울로 뭉치는 그림은 작게 줄여도 무엇인지 알아본다.
    // gammaC 6은 CF3 표면(가장 낮은 임계표면장력)이라 방울이 가장 동그랗게 선다.
    coverSim: 'af-wetting-visibility-demo',
    coverSimParams: { gammaC: 6, liquid: 'hexadecane' },
    // 🔴 slugs를 박지 않는다. 박으면 그 목록이 편성을 고정해,
    // 뒤늦게 들어온 기사가 호에서 조용히 빠진다.
    // 수집 주간(월~일)이 닫히기 전에 편성을 확정하려다 실제로 그럴 뻔했다(2026-09-05).
    // 비워 두면 collectWeekStart === weekStart 인 기사를 자동으로 전부 묶는다.
    headSlug: '2026-09-08-af-anti-fingerprint',
    // 영문 호. 표지 문구가 비어 있으면 영문 호 페이지를 아예 만들지 않으므로
    // 세 줄이 함께 있어야 한다. 수록은 짝이 있는 기사만 자동으로 걸린다.
    headlineEn: 'How an AF (Anti-Fingerprint) coating clears a fingerprint',
    deckEn: 'The amount of oil a fingertip leaves behind is the same with or without the coating. What changes is the shape it settles into. Drop the surface critical tension to 6 mN/m and oil that lay flat on bare glass below a 10 degree contact angle stands up at 65, and with a sliding angle of 6 degrees it rolls off the moment the panel is tilted.',
  },
  {
    no: 3,
    publishedAt: '2026-09-01',
    weekStart: '2026-08-24',
    // 헤드를 데스크로 잡았다. 테커 6편(초음파 지문센서)이 이번 호에서 가장 무겁지만,
    // 제2호 헤드가 테커 광학식 지문센서였고 표지도 지문 이미지였다.
    // 3호까지 지문으로 가면 두 호가 진열대에서 같은 잡지로 보인다(대표 지적).
    // 표지 그림만 바꿔도 헤드라인이 2연속 "지문센서"라 헤드째 옮겼다.
    // 제1호 데스크 → 제2호 테커 → 제3호 데스크로 리듬도 맞는다.
    //
    // 데스크 제목은 기술명 중심이라(꼭지 규칙) 표지 문구를 따로 짓는다. 제1호와 같은 경우다.
    headline: 'e스포츠 패널을 두고 560Hz OLED와 1,100Hz LCD가 맞붙었다',
    deck: '이번 주 게임스컴의 화제는 세계 최초 1,100Hz 게이밍 모니터였습니다. 560Hz OLED와 1,100Hz LCD, 움직이는 표적이 더 또렷하게 보이는 쪽은 어디일까요.',
    coverSim: 'esports-persistence-blur-demo',
    // 표지는 선명한 상태로 잡는다(2026-08-31 대표 지시). 잡지 표지가 흐려 보이면 안 된다.
    // 실측으로 세 조합을 비교했다.
    //   120Hz·2000px/s  조준선이 뭉개져 정체를 잃고 썸네일에서 회색 덩어리
    //   240Hz·1000px/s  기사 본문 기본값. 흐림폭 4.17픽셀이 조준선에 그대로 낀다
    //   560Hz·250px/s   격자 모서리와 눈금이 살아난다. 이것을 쓴다
    // BFI를 켜면 선명도는 같은데 지속시간이 절반이라 화면이 어두워진다. 표지에서는 손해다.
    // 560Hz는 헤드라인이 가리키는 펜타 탠덤 패널의 주사율이기도 하다.
    // 🔴 표지 조건을 바꿨다 (2026-09-08). 종전 560Hz·250px/s 는 번짐이 0.45px 라
    // 이 시뮬이 보여주려는 것(주사율·응답속도가 잔상을 가른다)이 화면에 아무것도
    // 나타나지 않았다. 뿌옇게 보이던 것은 번짐이 아니라 300px 그림을 3배로 늘린 흐림이었다.
    // 240Hz·1000px/s 면 번짐이 4.2px 다. 가는 막대는 뭉개지고 굵은 막대와 표적은 남아
    // 「무엇을 재는 그림인지」가 보이면서 잔상도 드러난다. 12.5px(120Hz·1500)는
    // 전부 회색으로 뭉개져 그림이 사라졌다.
    // 기사 결론이 「주사율이 절반인 패널이 더 또렷했다」이므로 번짐이 보이는 조건이 맞다.
    coverSimParams: { rateIdx: 3, speed: 1000, panel: 'qdoled', bfi: false },
    headSlug: '2026-09-01-esports-245-panel-tandem',
    headlineEn: 'A 560Hz OLED and an 1,100Hz LCD met over an esports panel',
    deckEn: 'The talk of Gamescom this week was the world’s first 1,100Hz gaming monitor. Between a 560Hz OLED and an 1,100Hz LCD, which one shows a moving target more sharply?',
    // 헤드 기사는 커버라인에서 빠진다(headSlug를 지워도 slugs[0]이 헤드가 되므로 같다).
    // 그래서 표지 문구에 기사를 알아볼 단어를 넣어야 한다. 표지 문구와 기사 제목이
    // 다른데 단서까지 없으면 눌러 들어간 독자가 같은 기사인 줄 모른다(2026-08-31).
    // 헤드 다음부터가 커버라인 순서다. 브리핑은 주간 훑기라 맨 뒤에 둔다.
    slugs: [
      '2026-09-01-esports-245-panel-tandem',
      '2026-09-01-ultrasonic-fingerprint-impedance',
      '2026-09-01-nano-led-patents',
      '2026-09-01-isosorbide-oca-foldable',
      '2026-09-01-stretchable-oled-nanocrack',
      '2026-09-01-paper-week4-brief',
    ],
  },
  {
    no: 2,
    publishedAt: '2026-08-25',
    weekStart: '2026-08-17',
    // 헤드 기사 제목을 그대로 쓴다. 아래 수록 기사 목록에도 같은 제목이 나오므로,
    // 표지에만 다른 문장을 만들면 같은 기사를 두 가지 이름으로 부르게 된다.
    // 헤드 기사 제목이 이미 후크를 쥐고 있으면 표지 문구를 따로 지을 이유가 없다
    // (제1호는 헤드가 데스크라 제목이 기술명 중심이었고, 그래서 표지 문구가 따로 필요했다).
    headline: '광학식 지문센서는 지문을 보지 않는다',
    deck: '센서가 읽는 것은 융선이 유리에 닿아 생기는 반사율 차이 4.07 %p입니다. 그래서 진짜 약한 곳은 젖은 손이 아니라 마른 손입니다.',
    // 표지 시뮬레이터는 헤드라인이 말하는 것을 그려야 한다. 지면에서 시뮬레이터 바로 아래에
    // 헤드라인이 붙기 때문이다(cover-stage 다음이 cover-bottom의 h1).
    //
    // 이번 주 여섯 개 가운데 실제 이미지를 그리는 것은 이것뿐이고(putImageData),
    // 나머지는 막대·선 그래프라 썸네일에서 죽는다. 개구비를 올리면 지문이 또렷해지면서
    // 동시에 어두워지는 것이 설명 없이 보인다. 헤드라인의 "4배와 15배"가 바로 그 교환이다.
    coverSim: 'optical-fp-collimator-demo',
    headSlug: '2026-08-25-optical-fingerprint-collimator',
    headlineEn: 'The optical fingerprint sensor never sees your fingerprint',
    deckEn: 'What the sensor reads is the 4.07 %p of reflectance difference a ridge makes by touching glass. Which is why its real weak point is not a wet hand but a dry one.',
    // 수록과 순서를 손으로 지정한다. 자동(파일명 순)으로 두면 표지 커버라인 네 자리에
    // 논문 브리핑이 올라오고 심층기사가 밀린다. 브리핑은 주간 훑기라 표지 자리를
    // 심층기사에 내주는 것이 맞다. 헤드 다음부터가 커버라인 순서다.
    slugs: [
      '2026-08-25-optical-fingerprint-collimator',
      '2026-08-25-lgd-flipp-fmmless-patterning',
      '2026-08-25-gen86-oled-deposition-patents',
      '2026-08-25-germanium-exciplex-host-mrtadf',
      '2026-08-25-skku-deep-learning-carrier-kinetics',
      '2026-08-25-paper-week3-brief',
    ],
  },
  {
    no: 1,
    publishedAt: '2026-08-18',
    weekStart: '2026-08-10',
    headline: '발광층을 하나 덜어냈더니 색이 더 넓어졌다',
    deck: 'OLED는 10년 넘게 층을 쌓는 쪽으로만 갔습니다. LG디스플레이가 보급형에서 방향을 거꾸로 돌린 주간입니다.',
    coverSim: 'woled-stack-spectrum-demo',
    // 헤드 기사를 명시한다. 지정하지 않으면 수록 기사 중 첫 번째가 잡혀
    // 헤드라인 기사가 커버라인에도 중복으로 뜬다.
    headSlug: '2026-08-18-lgd-2stack-woled',
    headlineEn: 'They took one emitting layer out and the colour got wider',
    deckEn: 'OLED has spent more than 10 years going one way, adding layers. This is the week LG Display turned the other way in a mainstream panel.',
  },
];

function ymd(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/**
 * 그 호가 다룬 **취재 주간**: 직전 주 월요일 ~ 일요일.
 *
 * 기자들은 월요일에서 일요일까지 한 주를 수집해 **그 다음 주 화요일에 기사를 발행한다.**
 * (예: PEER의 8월 18일자 브리핑은 8월 10일~16일 공개분을 다룬다)
 *
 * 주의: 이것은 **표시용 라벨**이지 수록 기사를 고르는 기준이 아니다.
 * 기사를 고르는 기준은 `articlesOfIssue`의 발행일 일치다.
 * 둘을 같은 축으로 착각해 이 범위로 기사를 걸렀다가 한 편도 잡히지 않은 적이 있다.
 */
export function issueRange(issue: IssueMeta): { from: string; to: string } {
  if (!issue.weekStart) {
    throw new Error(`제${issue.no}호에 weekStart(주간 월요일)가 없습니다. 발행일에서 역산하지 않습니다.`);
  }
  const [wy, wm, wd] = issue.weekStart.split('-').map(Number);
  const start = new Date(wy, wm - 1, wd);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  return { from: ymd(start), to: ymd(end) };
}

/**
 * 앞 호에 이미 실린 기사 slug 모음.
 * 수록을 손으로 지정한 호가 있으면 그 기사가 다음 호의 자동 범위에도 걸린다.
 * 같은 기사가 두 호에 실리는 것을 막는다.
 */
function slugsInEarlierIssues(issue: IssueMeta): Set<string> {
  const taken = new Set<string>();
  for (const other of ISSUES) {
    if (other.no >= issue.no) continue;
    for (const s of other.slugs ?? []) taken.add(s);
  }
  return taken;
}

export async function articlesOfIssue(issue: IssueMeta, lang: Lang = 'ko'): Promise<Article[]> {
  const all = await getAllArticles('ko');
  const ko = issue.slugs?.length
    ? issue.slugs.map((s) => all.find((a) => a.slug === s)).filter((a): a is Article => Boolean(a))
    : (() => {
        // 🔴 편성 키는 `publishedAt`이지 `collectWeekStart`가 아니다.
        //
        // 수집 주간이 소재를 정하는 꼭지(데스크·피어)와 그렇지 않은 꼭지(테커·클레임)가
        // 있다. 테커·클레임은 몇 주 전에 써 두고 편집장이 호에 배분한다.
        // 그런데 편성 키가 collectWeekStart면 배분하려고 발행일을 옮겨도 호가 따라오지
        // 않는다. 옮기려면 「언제 수집했나」라는 사실을 고쳐야 하고, 그건 왜곡이다.
        //
        // 더 나쁜 것은 조용히 사라지는 것이다 — 발행일만 다음 호로 옮기면 이전 호에는
        // 남고 다음 호에는 안 뜬다. 두 호 사이에서 기사가 없어진다.
        //
        // 발행일을 바꾸면 그 호로 간다. 그것이 편집장의 배분 수단이다.
        const taken = slugsInEarlierIssues(issue);
        return all.filter(
          (a) =>
            !taken.has(a.slug) &&
            a.data.publishedAt.toISOString().slice(0, 10) === issue.publishedAt,
        );
      })();

  if (lang === 'ko') return ko;

  // 영문 호는 **한글 편성 순서를 그대로 따르되 짝이 있는 기사만** 싣는다.
  // 편성은 한글 쪽에서 한 번만 정의된다. 아직 번역되지 않은 편은 조용히 빠진다.
  const en = await getAllArticles('en');
  const byBase = new Map(en.map((a) => [baseSlug(a), a]));
  return ko.map((a) => byBase.get(a.slug)).filter((a): a is Article => Boolean(a));
}

/** 영문 표지 문구가 채워진 호만. 영문 호 페이지는 이것만 만든다 */
export function getIssuesEn(): IssueMeta[] {
  return getIssues().filter((i) => Boolean(i.headlineEn));
}

/** 영문 호 **페이지 생성**용. 목록에는 `getIssuesEn()` 을 쓴다.
 *
 * 한글 호 페이지는 `ISSUES` 전체로 만든다 — 표지 3장을 발행 전에 찍어야 하기 때문이다.
 * 영문만 발행분으로 걸러 두면 **발행 전에 영문 호를 검수할 수 없다.** 2026-09-05
 * 제4호(영문판 첫 호)에서 실제로 페이지가 생기지 않아 걸렸다. 목록은 양쪽 다
 * 발행분만 보여주므로 미리 만들어도 독자에게 노출되지 않는다. */
export function getAllIssuesEn(): IssueMeta[] {
  return getAllIssues().filter((i) => Boolean(i.headlineEn));
}

/**
 * **발행일이 지난 호만** 최신순으로 돌려준다. 홈·호 목록·내비가 이걸 쓴다.
 *
 * 표지 카드 세 장을 찍으려면 발행 전에 이 파일에 다음 호를 적어 넣어야 하는데,
 * 걸러 두지 않으면 **적어 넣는 순간 홈이 그 호로 넘어간다.** 홈이 최신 호를
 * 따라가게 되면서(2026-08-25 지면 개편) 생긴 조건이다. 종전에는 홈이 기사 목록이라
 * `getPublishedArticles()`의 게이팅만으로 충분했다.
 *
 * 걸러지지 않는 것 — 의도한 것이다.
 *   `/issue/N` 페이지 · 표지 카드 · og 카드는 `ISSUES`를 직접 쓴다.
 *   발행 전에 그 주소로 들어가 표지를 캡처해야 하기 때문이다.
 *
 * ⚠️ 정적 사이트라 발행일이 됐다고 저절로 나타나지 않는다. 판단은 빌드할 때 한 번뿐이다.
 *    **발행일 당일에 push하거나 재배포해야** 목록에 올라온다.
 */
export function getIssues(): IssueMeta[] {
  // 발행 전날 21:00 KST부터 다음 날 호가 열린다 — publishGate.ts
  return getAllIssues().filter((i) => i.publishedAt <= publishGateDate());
}

/** 발행일과 무관하게 전부. 페이지 생성·표지 캡처처럼 미리 만들어야 하는 곳에서 쓴다 */
export function getAllIssues(): IssueMeta[] {
  return [...ISSUES].sort((a, b) => b.no - a.no);
}

/** 한국 날짜 'YYYY-MM-DD'. 기사 게이팅(getPublishedArticles)과 같은 기준을 쓴다 */

export function getIssue(no: number): IssueMeta | undefined {
  return ISSUES.find((i) => i.no === no);
}

export function issueHref(issue: IssueMeta, lang: Lang = 'ko'): string {
  return lang === 'en' ? `/en/issue/${issue.no}` : `/issue/${issue.no}`;
}

export function issueNumberLabel(issue: IssueMeta, lang: Lang = 'ko'): string {
  return lang === 'en' ? `Issue ${issue.no}` : `제${issue.no}호`;
}

export function issueDateLabel(issue: IssueMeta): string {
  return issue.publishedAt.replace(/-/g, '.');
}

/** 자료수집기간 라벨. 호의 주간이 곧 수집 주간이다 */
export function collectRangeLabel(issue: IssueMeta, lang: Lang = 'ko'): string {
  const [y, m, d] = issue.weekStart.split('-').map(Number);
  const start = new Date(y, m - 1, d);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  const fmt = (dt: Date) => `${String(dt.getMonth() + 1).padStart(2, '0')}.${String(dt.getDate()).padStart(2, '0')}`;
  return lang === 'en'
    ? `Collected ${fmt(start)} – ${fmt(end)}`
    : `${fmt(start)} ~ ${fmt(end)} 자료수집`;
}

export function issueRangeLabel(issue: IssueMeta, lang: Lang = 'ko'): string {
  const { from, to } = issueRange(issue);
  const fmt = (s: string) => s.slice(5).replace('-', '.');
  return lang === 'en'
    ? `Published ${fmt(from)} – ${fmt(to)}`
    : `${fmt(from)} ~ ${fmt(to)} 발행분`;
}
