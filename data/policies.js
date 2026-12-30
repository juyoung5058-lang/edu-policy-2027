/* =========================================================
   교육정책 한눈에 — 정책 데이터 (정적, 기준일 2026-12-29)
   ---------------------------------------------------------
   · grades: [시작, 끝] 2027년 3월 학년 인덱스
       0 어린이집 0세반(2026년생) · 1 1세반(2025) · 2 2세반(2024)
       3 3세반(2023) · 4 4세반(2022) · 5 5세반(2021)
       6~11 초1~초6(2020~2015) · 12~14 중1~중3(2014~2012)
       15~17 고1~고3(2011~2009) · 18 대1(2008)
   · status: "확정" | "시범" | "검토 중"
   · forChild: now(지금 해당) / soon(곧 해당) / past(지나감)
   · source: { name, url, date } — 정부·공공기관 도메인만
   · action: { label, url } — 정부·공공기관 도메인만
   ========================================================= */

window.EDU_POLICY_UPDATED = "2026-12-29";

window.EDU_POLICIES = [
  /* ---------- 영유아 (유보통합) ---------- */
  {
    id: "yubo-free",
    title: "유아 무상교육·보육, 3세반까지 확대",
    stage: ["preschool"],
    status: "확정",
    statusDetail: "2027년 교육부 예산 국회 확정(2026-12-02)",
    when: "2027년 3월부터 (3~5세반)",
    summary: "유치원·어린이집 무상교육·보육이 4~5세에서 3세반까지 넓어져 3~5세 모두 무상이 돼요. 관련 예산은 4,703억 원에서 6,429억 원으로 늘어요.",
    target: "어린이집·유치원 3~5세반 (2023~2021년생)",
    grades: [3, 5],
    forChild: {
      now: "3세반(2023년생)은 2027년 3월부터 새로 무상교육·보육 대상이에요. 4·5세반(2022·2021년생)은 이미 받고 있어요. 이용 방법은 다니는 기관에 확인해 주세요.",
      soon: "3세반이 되는 해 3월부터 무상교육·보육을 받아요. 그 전까지는 0~2세 보육료 지원을 받아요.",
      past: "이미 지나간 단계예요. 초등학생 이상은 해당 없어요."
    },
    source: {
      name: "교육부 카드뉴스 「2027년, 우리 아이를 위한 교육·보육 지원은 어떻게 달라질까요?」",
      url: "https://www.moe.go.kr/boardCnts/view.do?boardID=340&boardSeq=108119&lev=0&m=020501&opType=N&page=1&s=moe",
      date: "2026-12-17"
    },
    action: { label: "교육부 카드뉴스 보기", url: "https://www.moe.go.kr/boardCnts/view.do?boardID=340&boardSeq=108119&lev=0&m=020501&opType=N&page=1&s=moe" }
  },
  {
    id: "childcare-6pct",
    title: "0~2세 어린이집 보육료 지원단가 6% 인상",
    stage: ["preschool"],
    status: "확정",
    statusDetail: "2027년 교육부 예산 국회 확정(2026-12-02)",
    when: "2027년부터 (원비 고지서 반영 시점은 기관 안내 확인)",
    summary: "어린이집에 다니는 0~2세 영유아보육료 정부 지원 단가가 6% 올라요. 예산은 3조 6,635억 원에서 3조 9,028억 원으로 늘어요. 특별활동비·차량비 등은 지원에 포함되지 않을 수 있어요.",
    target: "어린이집 0~2세반 (2026~2024년생)",
    grades: [0, 2],
    forChild: {
      now: "어린이집에 다니는 0~2세(2024~2026년생)가 대상이에요. 원비 고지서에 6% 인상된 단가가 반영됐는지 확인해 주세요.",
      soon: "0~2세반이 되는 해부터 6% 인상된 보육료 단가가 적용돼요.",
      past: "이미 지나간 단계예요. 3세 이상은 해당 없어요(3~5세는 무상교육·보육)."
    },
    source: {
      name: "대한민국 정책브리핑 「영유아부터 고등·평생교육까지 전생애주기에 걸쳐 균형 잡힌 교육투자 — 2027년 교육부 예산」",
      url: "https://www.korea.kr/news/policyFocusView.do?newsId=148977116&pkgId=49500845",
      date: "2026-12-03"
    },
    action: { label: "정책브리핑 예산 자료 보기", url: "https://www.korea.kr/news/policyFocusView.do?newsId=148977116&pkgId=49500845" }
  },
  {
    id: "meal-cost",
    title: "어린이집 3~5세 급·간식 재료비 지원 신설",
    stage: ["preschool"],
    status: "확정",
    statusDetail: "2027년 교육부 예산 국회 확정(2026-12-02)",
    when: "2027년부터 (신청 방법은 2027년 초 기관·지자체 안내 예정)",
    summary: "어린이집 3~5세 원아의 급·간식 재료비를 새로 지원해요. 1인 하루 3,600원을 기준으로 그중 70%(2,520원)를 국비로 지원해요. 예산 1,541억 원, 대상은 약 25만 5천 명이에요.",
    target: "어린이집 3~5세반 (2023~2021년생)",
    grades: [3, 5],
    forChild: {
      now: "어린이집에 다니는 3~5세반(2021~2023년생)이 대상이에요. 신청 방법과 시기는 2027년 초 어린이집·지자체 안내를 확인해 주세요.",
      soon: "3세반이 되는 해부터 급·간식 재료비 지원 대상이 돼요.",
      past: "이미 지나간 단계예요. 초등학생 이상은 해당 없어요."
    },
    source: {
      name: "교육부 카드뉴스 「2027년, 우리 아이를 위한 교육·보육 지원은 어떻게 달라질까요?」",
      url: "https://www.moe.go.kr/boardCnts/view.do?boardID=340&boardSeq=108119&lev=0&m=020501&opType=N&page=1&s=moe",
      date: "2026-12-17"
    },
    action: { label: "교육부 카드뉴스 보기", url: "https://www.moe.go.kr/boardCnts/view.do?boardID=340&boardSeq=108119&lev=0&m=020501&opType=N&page=1&s=moe" }
  },
  {
    id: "ratio-1yo",
    title: "교사 대 아동 비율 개선, 1세반까지 확대 (1:5 → 1:4)",
    stage: ["preschool"],
    status: "확정",
    statusDetail: "2027년 교육부 예산 국회 확정(2026-12-02)",
    when: "2027년부터",
    summary: "교사 1명이 돌보는 아이 수를 줄이는 지원이 0세반에서 1세반까지 넓어져요. 1세반은 1:5에서 1:4로, 0세반은 1:3에서 1:2로 개선해요. 예산 5,320억 원이 새로 편성됐어요.",
    target: "어린이집 0~1세반 (2026~2025년생)",
    grades: [0, 1],
    forChild: {
      now: "1세반(2025년생)은 교사 1명당 아동 수가 5명에서 4명으로 줄어드는 지원을 받아요. 0세반(2026년생)은 1:2 개선 지원이 이어져요. 지원 대상은 어린이집 0·1세반이에요.",
      soon: "0세반·1세반이 되는 해부터 개선된 교사 대 아동 비율 지원을 받아요.",
      past: "이미 지나간 단계예요. 2세 이상은 해당 없어요."
    },
    source: {
      name: "교육부 카드뉴스 「2027년, 우리 아이를 위한 교육·보육 지원은 어떻게 달라질까요?」",
      url: "https://www.moe.go.kr/boardCnts/view.do?boardID=340&boardSeq=108119&lev=0&m=020501&opType=N&page=1&s=moe",
      date: "2026-12-17"
    },
    action: { label: "교육부 카드뉴스 보기", url: "https://www.moe.go.kr/boardCnts/view.do?boardID=340&boardSeq=108119&lev=0&m=020501&opType=N&page=1&s=moe" }
  },

  /* ---------- 초등 돌봄 ---------- */
  {
    id: "elem-care-2h",
    title: "초1·2 매일 2시간 무상 맞춤형 프로그램 계속",
    stage: ["elementary"],
    status: "확정",
    statusDetail: "2026년부터 시행 중 · 2027년 계속",
    when: "2027년 계속 (온동네 초등돌봄·교육)",
    summary: "초1·2는 희망하는 학생 전원이 학교에서 매일 2시간 무상 맞춤형 프로그램을 받아요. 2026년부터 '온동네 초등돌봄·교육'으로 계속 시행해요.",
    target: "초등 1~2학년 (2020~2019년생)",
    grades: [6, 7],
    forChild: {
      now: "초1·2(2019·2020년생)는 학교에서 매일 2시간 무상 맞춤형 프로그램을 이용할 수 있어요. 참여 신청은 학교 안내에 따라 해 주세요.",
      soon: "초1이 되는 해 3월부터 매일 2시간 무상 맞춤형 프로그램을 이용할 수 있어요.",
      past: "이미 지나간 단계예요. 초3 이상은 '방과후 프로그램 이용권'을 확인해 주세요."
    },
    source: {
      name: "교육부 「2026년 온동네 초등돌봄·교육 추진 방안」",
      url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=105261&lev=0",
      date: "2026-02-03"
    },
    action: { label: "교육부 보도자료 보기", url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=105261&lev=0" }
  },
  {
    id: "afterschool-voucher",
    title: "방과후 프로그램 이용권(연 50만 원) 초3 → 초3·4 확대",
    stage: ["elementary"],
    status: "확정",
    statusDetail: "「2027년 경제정책방향」(2026-12-22) · 교육부 하반기 업무계획(2026-08-05)",
    when: "2027년 1학기부터 (세부 일정·방법은 학교·교육청 안내)",
    summary: "초3에게 주던 방과후 프로그램 이용권(연 50만 원)을 2027년부터 초4까지 확대해요. 현금이 아니라 바우처로 지급되어 방과후 수업 수강료에서 차감돼요.",
    target: "초등 3~4학년 (2018~2017년생)",
    grades: [8, 9],
    forChild: {
      now: "초3(2018년생)·초4(2017년생)가 대상이에요. 희망 학생에게 연 50만 원을 바우처로 주고 방과후 수강료에서 차감해요. 초4 세부 운영 방식은 학교 안내를 확인해 주세요.",
      soon: "초3이 되는 해부터 연 50만 원 이용권을 받을 수 있어요.",
      past: "이미 지나간 단계예요. 중학생 이상은 해당 없어요."
    },
    source: {
      name: "「2027년 경제정책방향」(관계부처 합동) 교육부 과제",
      url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794893",
      date: "2026-12-22"
    },
    action: { label: "2027년 경제정책방향 보기", url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794893" }
  },
  {
    id: "ondone-care",
    title: "정부24 「온동네 돌봄」 통합 창구 시범 운영",
    stage: ["elementary"],
    status: "시범",
    statusDetail: "2026-12-01부터 3개월 시범 운영",
    when: "2026년 12월 1일부터 3개월 시범 운영",
    summary: "학교돌봄·지역아동센터·다함께돌봄센터·청소년방과후아카데미 등 흩어져 있던 초등 돌봄 정보를 정부24에서 한 번에 찾아보고 신청 서류도 온라인으로 낼 수 있어요.",
    target: "초등 1~6학년 (2020~2015년생)",
    grades: [6, 11],
    forChild: {
      now: "초등 자녀(2015~2020년생)가 있으면 정부24에서 집 근처 돌봄 시설을 찾아 신청 서류를 낼 수 있어요. 서비스 개시일이 모든 기관의 모집 시작일은 아니에요. 실제 모집 일정은 학교·기관 안내를 확인해 주세요.",
      soon: "초등에 입학하면 정부24에서 돌봄 시설을 찾아 신청할 수 있어요.",
      past: "이미 지나간 단계예요. 초등 돌봄 대상이 아니에요."
    },
    source: {
      name: "행정안전부 「초등돌봄 신청, 정부24에서 한 번에!」",
      url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=131335",
      date: "2026-11-30"
    },
    action: { label: "정부24에서 돌봄 찾기", url: "https://www.gov.kr" }
  },
  {
    id: "literacy-numeracy",
    title: "문해력·수리력 진단검사 시범 시행",
    stage: ["elementary", "secondary"],
    status: "시범",
    statusDetail: "2027년 3월부터 시범 운영",
    when: "2027년 3월부터 시범 운영",
    summary: "기존 기초학력 진단검사의 읽기·쓰기 영역을 문해력으로 넓히고, 수리력 진단검사를 새로 시범 시행해요. 결과는 성적·생활기록부에 반영되지 않고 맞춤형 지도에 활용돼요.",
    target: "초1~중3 범위 (2020~2012년생)",
    grades: [6, 14],
    forChild: {
      now: "초1~중3(2012~2020년생)이 시범 대상 범위예요. 실제 응시 여부와 시기는 시도교육청·학교 안내를 확인해 주세요.",
      soon: "초등에 들어가면 학교 안내에 따라 문해력·수리력 진단검사에 참여할 수 있어요.",
      past: "이미 지나간 검사예요. 고등학생은 해당 없어요."
    },
    source: {
      name: "「2027년 경제정책방향」(관계부처 합동) · 교육부 2026년 하반기 업무계획",
      url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794893",
      date: "2026-12-22"
    },
    action: { label: "2027년 경제정책방향 보기", url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794893" }
  },

  /* ---------- 중·고·대입 ---------- */
  {
    id: "highschool-credit",
    title: "고교학점제 전면 도입",
    stage: ["secondary"],
    status: "확정",
    statusDetail: "2025년 고1부터 전면 시행",
    when: "2025년 고1부터 전면 시행 (2027년 고1~고3 모두 적용)",
    summary: "학생이 진로와 적성에 맞게 과목을 골라 듣는 고교학점제가 2025년 고1부터 모든 고등학교에 적용됐어요. 2027년 고등학생은 과목 선택이 대입 준비와도 이어져요.",
    target: "고등학교 1~3학년 (2011~2009년생)",
    grades: [15, 17],
    forChild: {
      now: "고1~고3(2009~2011년생)은 고교학점제로 과목을 직접 선택해요. 대학이 반영하는 과목을 확인하고 선택해야 해요.",
      soon: "고등학교에 진학하면 고교학점제로 과목을 직접 선택하게 돼요.",
      past: "이미 지나간 단계예요."
    },
    source: {
      name: "교육부 「2028학년도 대입, 이렇게 준비하세요」",
      url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=103113&lev=0",
      date: "2025-04-15"
    },
    action: { label: "교육부 보도자료 보기", url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=103113&lev=0" }
  },
  {
    id: "naesin-5grade",
    title: "고교 내신 5등급제",
    stage: ["secondary"],
    status: "확정",
    statusDetail: "2025년 고1부터 · 2028학년도 대입부터 적용",
    when: "2025년 고1부터 (2028학년도 대입부터 적용)",
    summary: "고교 내신이 기존 9등급제에서 1~5등급 5단계로 바뀌어요. 2027년 고1~고3 모두 5등급제 세대예요.",
    target: "고등학교 1~3학년 (2011~2009년생)",
    grades: [15, 17],
    forChild: {
      now: "고1~고3(2009~2011년생)은 내신이 1~5등급으로 산출돼요. 2008년생(2027년 대1)은 기존 9등급제 세대예요.",
      soon: "고등학교에 진학하면 내신이 1~5등급제로 산출돼요.",
      past: "기존 9등급제 세대예요. 이미 대학에 진학했어요."
    },
    source: {
      name: "교육부 「2028 입시부터 통합형 수능·내신 5등급 체제 확정」",
      url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=97551&lev=0",
      date: "2023-12-27"
    },
    action: { label: "교육부 보도자료 보기", url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=97551&lev=0" }
  },
  {
    id: "integrated-suneung",
    title: "통합형 수능 (2028학년도부터)",
    stage: ["secondary"],
    status: "확정",
    statusDetail: "2028학년도 수능부터 적용",
    when: "2028학년도 수능(2027년 11월)부터",
    summary: "국어·수학·사회·과학의 선택과목이 사라지고 사회·과학은 통합사회·통합과학으로 출제돼요. 수학에서 심화수학(미적분Ⅱ·기하)은 출제되지 않아요.",
    target: "고등학교 1~3학년 (2011~2009년생)",
    grades: [15, 17],
    forChild: {
      now: "고3(2009년생)은 2027년 11월 수능이 통합형 수능 첫 적용이에요. 고1·고2(2011·2010년생)도 같은 체제로 수능을 봐요.",
      soon: "고등학교에 진학하면 선택과목 없는 통합형 수능으로 시험을 봐요.",
      past: "이미 지나간 단계예요."
    },
    source: {
      name: "교육부 「2028 입시부터 통합형 수능·내신 5등급 체제 확정」",
      url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=97551&lev=0",
      date: "2023-12-27"
    },
    action: { label: "교육부 보도자료 보기", url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=97551&lev=0" }
  },
  {
    id: "mock-august",
    title: "하반기 모의평가 9월 → 8월, 수시 원서접수 9월 중순 이후",
    stage: ["secondary"],
    status: "확정",
    statusDetail: "2027년 8월 모의평가부터",
    when: "2027년 8월부터 (2028학년도 대입부터)",
    summary: "2028학년도 대입부터 하반기 수능 모의평가가 9월에서 8월 넷째·다섯째 주로 앞당겨지고, 수시 원서접수는 9월 중순 이후로 늦춰져요. 모의평가 성적을 보고 수시에 지원할 수 있어요.",
    target: "고등학교 3학년 (2009년생)",
    grades: [17, 17],
    forChild: {
      now: "고3(2009년생)은 2027년 8월 하반기 모의평가를 먼저 보고, 9월 중순 이후 수시 원서접수를 해요.",
      soon: "고3이 되는 해 8월에 하반기 모의평가를 보고, 9월 중순 이후 수시에 지원해요.",
      past: "이미 지나간 제도예요."
    },
    source: {
      name: "교육부 「2028학년도 대입, 이렇게 준비하세요」",
      url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=103113&lev=0",
      date: "2025-04-15"
    },
    action: { label: "교육부 보도자료 보기", url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=103113&lev=0" }
  },
  {
    id: "ai-school",
    title: "AI 중점학교 확대 (2027년 1,500개교)",
    stage: ["elementary", "secondary"],
    status: "확정",
    statusDetail: "2026년 1,141곳 → 2027년 1,500곳 → 2028년 2,000곳",
    when: "2027년 1,500개교 (2028년 2,000개교)",
    summary: "AI 관련 교과 수업을 일반 학교보다 더 많이 편성하는 AI 중점학교를 2027년 1,500개교, 2028년 2,000개교로 늘려요. 초등 68시간, 중등 102시간 등 AI 수업을 확대해요.",
    target: "초1~고3 중 AI 중점학교 재학생 (2020~2009년생)",
    grades: [6, 17],
    forChild: {
      now: "초·중·고(2009~2020년생) 중 다니는 학교가 AI 중점학교이면 AI 수업 시간이 늘어나요. 모든 학교가 대상은 아니에요. 다니는 학교에 확인해 보세요.",
      soon: "초등·중등에 다니는 동안 AI 중점학교가 더 늘어나요. 다니는 학교가 지정됐는지 확인해 보세요.",
      past: "이미 지나간 단계예요."
    },
    source: {
      name: "교육부 「교육부, 초·중등 인공지능 교육을 이끄는 ‘인공지능(AI) 중점학교’ 본격 운영」",
      url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=105557&lev=0",
      date: "2026-03-09"
    },
    action: { label: "교육부 보도자료 보기", url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=105557&lev=0" }
  },

  /* ---------- 대학·조직 ---------- */
  {
    id: "regional-scholarship",
    title: "지역 균형 발전 장학금 신설 — 지방국립대 신입생 등록금 전액 지원",
    stage: ["college"],
    status: "확정",
    statusDetail: "2027년 교육부 예산 국회 확정(2026-12-02)",
    when: "2027학년도 신입생부터 (국가장학금 1차 신청 2026-11-24 ~ 2027-01-07 18시)",
    summary: "지방국립대 신입생 6만 명의 등록금을 전액 지원하는 지역 균형 발전 장학금이 신설돼요. 예산 4,885억 원. 지방 사립대 지역인재장학금은 4천 명에서 3만 명으로 확대해요.",
    target: "대학 1학년 (2008년생 중 2027학년도 지방국립대 신입생)",
    grades: [18, 18],
    forChild: {
      now: "2008년생(2027년 대1) 중 지방국립대 신입생이 대상이에요. 한국장학재단 국가장학금 1차 신청을 2027년 1월 7일 18시까지 해야 해요.",
      soon: "2027학년도 신입생 대상으로 새로 시작한 장학금이에요. 2028학년도 이후에도 이어지는지는 그해 예산·한국장학재단 공고를 확인해 주세요.",
      past: "이미 지나간 단계예요."
    },
    source: {
      name: "대한민국 정책브리핑 「영유아부터 고등·평생교육까지 전생애주기에 걸쳐 균형 잡힌 교육투자 — 2027년 교육부 예산」",
      url: "https://www.korea.kr/news/policyFocusView.do?newsId=148977116&pkgId=49500845",
      date: "2026-12-03"
    },
    action: { label: "한국장학재단에서 확인", url: "https://www.kosaf.go.kr" }
  },
  {
    id: "ai-subscription",
    title: "대학생 AI 공동구독 지원 신설",
    stage: ["college"],
    status: "확정",
    statusDetail: "2027년 교육부 예산 국회 확정(2026-12-02)",
    when: "2027년 3월부터 (참여 대학)",
    summary: "대학이 컨소시엄을 이뤄 유료 생성형 AI를 공동 구독하면 정부와 대학이 비용을 절반씩 부담해요. 예산 200억 원, 1인당 약 8만 8천 원 수준(이용률 60% 가정)이에요.",
    target: "대학(원)생 · 참여 대학 (2008년생 포함)",
    grades: [18, 18],
    forChild: {
      now: "2008년생(2027년 대1)이 다니는 대학이 참여하면 AI 구독료를 지원받아요. 참여 대학인지, 신청 방법은 대학 본부 안내를 확인해 주세요.",
      soon: "2027년 3월부터 참여 대학에서 시작하는 사업이에요. 대학에 진학할 때 참여 대학·계속 지원 여부를 확인해 주세요.",
      past: "이미 지나간 단계예요."
    },
    source: {
      name: "대한민국 정책브리핑 「대학생 AI 공동구독부터 달 착륙선까지…내년 이색 신규 사업들」",
      url: "https://www.korea.kr/news/policyFocusView.do?newsId=148971150&pkgId=49500845",
      date: "2026-09-07"
    },
    action: { label: "정책브리핑 자료 보기", url: "https://www.korea.kr/news/policyFocusView.do?newsId=148971150&pkgId=49500845" }
  },
  {
    id: "moe-reorg",
    title: "교육부 조직개편 (교육공동체지원관·청년지역인재지원관 신설)",
    stage: ["parents"],
    status: "확정",
    statusDetail: "국무회의 의결(2026-12-29) · 2027-01-01 시행",
    when: "2026년 12월 29일 국무회의 의결 · 2027년 1월 1일 시행",
    summary: "교원의 정당한 교육활동 보호와 학교 민원 대응을 맡는 '교육공동체지원관', 청년·지역 인재 정책을 총괄하는 '청년지역인재지원관'이 새로 생겨요. 학생 지원 기능은 '학생성장안전정책국'으로 통합해요.",
    target: "초·중·고·대학 재학 자녀의 학부모 (2020~2008년생)",
    grades: [6, 18],
    forChild: {
      now: "자녀가 초·중·고·대학에 다니면, 학교 민원·교육활동 보호·학생 마음건강 지원을 맡는 교육부 조직이 2027년 1월 1일부터 새로 바뀌어요.",
      soon: "초등에 입학하면 새 조직 체계의 학교 지원을 받게 돼요.",
      past: "이미 지나간 단계예요."
    },
    source: {
      name: "대한민국 정책브리핑 「교육공동체 신뢰 회복 및 청년 지원 강화를 위한 교육부 조직개편 추진」",
      url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795830&pWise=sub&pWiseSub=C4",
      date: "2026-12-29"
    },
    action: { label: "정책브리핑 보도자료 보기", url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795830&pWise=sub&pWiseSub=C4" }
  },

  /* ---------- 검토 중 (확정 아님) ---------- */
  {
    id: "ne-longterm-plan",
    title: "초3부터 학업성취 수준 명확히 표기 · 서·논술형 평가 확대 (시안)",
    stage: ["elementary", "secondary"],
    status: "검토 중",
    statusDetail: "국가교육위원회 시안(2026-12-28) · 최종안 아님",
    when: "2026년 12월 28일 시안 공개 · 2027년 3월 말 최종안 예정",
    summary: "초등 3학년부터 학교생활기록부에 학업성취 수준이 더 구체적으로 드러나도록 서술식 평가를 개선하고, 서·논술형 평가 비중을 단계적으로 확대하는 시안이 나왔어요. 아직 최종안이 아니에요.",
    target: "초등 3학년 ~ 고등 3학년 (2018~2009년생)",
    grades: [8, 17],
    forChild: {
      now: "초3~고3(2009~2018년생)이 영향을 받을 수 있어요. 구체적인 평가 방식과 도입 시기는 아직 정해지지 않았어요.",
      soon: "초3이 되는 해부터 학업성취 수준이 생활기록부에 더 구체적으로 적힐 수 있어요. 아직 시안 단계예요.",
      past: "이미 지나간 단계예요."
    },
    source: {
      name: "국가교육위원회 「[보도참고자료] 중장기 국가교육발전계획 시안」",
      url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795614",
      date: "2026-12-28"
    },
    action: { label: "국가교육위원회 시안 보기", url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795614" }
  },
  {
    id: "ne-admission-reform",
    title: "고교 내신 절대평가 전환·대입 개편안 (국민 숙의 후 2027년 3월 말 최종안)",
    stage: ["secondary"],
    status: "검토 중",
    statusDetail: "국민 숙의(2027년 1월) 후 2027년 3월 말 최종안 예정",
    when: "2027년 1월 국민 숙의 · 2027년 3월 말 최종안 예정",
    summary: "고교 내신 절대평가 전환 여부, 수능 서·논술형 도입 등 대입 개편 방향을 국민 숙의를 거쳐 2027년 3월 말 중장기 국가교육발전계획 최종안에 담을 예정이에요. 어느 학년부터 적용할지도 아직 정해지지 않았어요.",
    target: "고등학교 1~3학년 (2011~2009년생) · 아래 학년도 영향 가능",
    grades: [15, 17],
    forChild: {
      now: "고1~고3(2009~2011년생)도 어느 학년부터 적용될지에 따라 영향을 받을 수 있어요. 2027년 1월 숙의, 3월 말 최종안을 지켜봐 주세요.",
      soon: "고등학교에 진학할 때쯤 새 대입 제도가 적용될 수 있어요. 2027년 3월 말 최종안을 지켜봐 주세요.",
      past: "이미 지나간 단계예요."
    },
    source: {
      name: "국가교육위원회 「[보도참고자료] 중장기 국가교육발전계획 시안」 · 「2026 국가교육위원회 대국민 보고회 개최」",
      url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795614",
      date: "2026-12-28"
    },
    action: { label: "국가교육위원회 시안 보기", url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795614" }
  }
];

/* ---------- 출처·안내 탭: 참고자료 목록 ---------- */
window.EDU_SOURCES = [
  {
    id: "src-moe-card",
    org: "교육부",
    name: "카드뉴스 「2027년, 우리 아이를 위한 교육·보육 지원은 어떻게 달라질까요?」",
    date: "2026-12-17",
    url: "https://www.moe.go.kr/boardCnts/view.do?boardID=340&boardSeq=108119&lev=0&m=020501&opType=N&page=1&s=moe"
  },
  {
    id: "src-budget",
    org: "대한민국 정책브리핑",
    name: "「영유아부터 고등·평생교육까지 전생애주기에 걸쳐 균형 잡힌 교육투자 — 2027년 교육부 예산 119.2조 원」",
    date: "2026-12-03",
    url: "https://www.korea.kr/news/policyFocusView.do?newsId=148977116&pkgId=49500845"
  },
  {
    id: "src-ondone",
    org: "교육부",
    name: "「2026년 온동네 초등돌봄·교육 추진 방안 발표」",
    date: "2026-02-03",
    url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=105261&lev=0"
  },
  {
    id: "src-gov24-care",
    org: "행정안전부",
    name: "「초등돌봄 신청, 정부24에서 한 번에!」 (정부24 「온동네 돌봄」 원스톱서비스)",
    date: "2026-11-30",
    url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=131335"
  },
  {
    id: "src-econ",
    org: "재정경제부 등 관계부처 합동",
    name: "「2027년 경제정책방향」 (교육부 과제 포함)",
    date: "2026-12-22",
    url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156794893"
  },
  {
    id: "src-admission2028",
    org: "교육부",
    name: "「2028학년도 대입, 이렇게 준비하세요」 (하반기 모의평가 8월 시행 등)",
    date: "2025-04-15",
    url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=103113&lev=0"
  },
  {
    id: "src-admission-fixed",
    org: "교육부",
    name: "「2028 입시부터 국어·수학·사회·과학 선택과목 없는 통합형 수능, 내신 5등급 체제 확정」",
    date: "2023-12-27",
    url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=97551&lev=0"
  },
  {
    id: "src-ai-school",
    org: "교육부",
    name: "「교육부, 초·중등 인공지능 교육을 이끄는 ‘인공지능(AI) 중점학교’ 본격 운영」",
    date: "2026-03-09",
    url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&boardSeq=105557&lev=0"
  },
  {
    id: "src-ai-sub",
    org: "대한민국 정책브리핑",
    name: "「대학생 AI 공동구독부터 달 착륙선까지…내년 이색 신규 사업들」",
    date: "2026-09-07",
    url: "https://www.korea.kr/news/policyFocusView.do?newsId=148971150&pkgId=49500845"
  },
  {
    id: "src-scholarship",
    org: "대한민국 정책브리핑",
    name: "「내년에 대학 가는 우리 아들딸들~ 이건 꼭 기억해!!」 (지역균형발전장학금·AI 공동구독)",
    date: "2026-12-10",
    url: "https://www.korea.kr/multi/mediaNewsView.do?newsId=148977591"
  },
  {
    id: "src-reorg",
    org: "대한민국 정책브리핑 · 행정안전부",
    name: "「교육공동체 신뢰 회복 및 청년 지원 강화를 위한 교육부 조직개편 추진」",
    date: "2026-12-29",
    url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795830&pWise=sub&pWiseSub=C4"
  },
  {
    id: "src-ne-plan",
    org: "국가교육위원회",
    name: "「[보도참고자료] 중장기 국가교육발전계획 시안 (2028~2037)」",
    date: "2026-12-28",
    url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795614"
  },
  {
    id: "src-ne-brief",
    org: "국가교육위원회",
    name: "「[보도자료] 2026 국가교육위원회 대국민 보고회 개최」",
    date: "2026-12-28",
    url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156795590"
  }
];

/* ---------- 출처·안내 탭: 공공기관 바로가기 ---------- */
window.EDU_ORGS = [
  { name: "교육부", desc: "교육정책·보도자료", url: "https://www.moe.go.kr" },
  { name: "국가교육위원회", desc: "중장기 국가교육발전계획", url: "https://www.ne.go.kr" },
  { name: "대한민국 정책브리핑", desc: "정부 보도자료·정책 자료", url: "https://www.korea.kr" },
  { name: "정부24", desc: "온동네 돌봄·민원 신청", url: "https://www.gov.kr" },
  { name: "한국장학재단", desc: "국가장학금·지역균형발전장학금", url: "https://www.kosaf.go.kr" },
  { name: "한국교육과정평가원", desc: "수능·평가 자료", url: "https://www.kice.re.kr" },
  { name: "대학수학능력시험", desc: "수능 안내", url: "https://www.suneung.re.kr" }
];
