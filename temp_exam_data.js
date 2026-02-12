const EXAM_DATA = [
  {
    "id": "01",
    "name": "[Unit 01] 주어와 동사의 수일치",
    "points": [
      {
        "id": "01",
        "name": "Point 01: 주어와 수식어를 구별하라!",
        "sentences": [
          "My class students taught by a well known math teacher [has / have] completed difficult assignments in a short time.",
          "A truly creative artist open to nature's diverse and beautiful colors [express / expresses] feelings better.",
          "People who stop eating junk food too suddenly often [suffer / suffers] from bad headaches.",
          "Doctors working in a busy emergency room [deserve / deserves] high praise for their patience.",
          "The reason why students start studying for the exam or huge project [is / are] that they are important tasks and of value to their future.",
          "Everest, the highest mountain of the world, [is / are] a dangerous and challenging climbing destination in Nepal.",
          "When you laugh loudly, the muscles around the mouth and lower jaw are relaxed completely with great relief.",
          "A serious issue which concerns around one half of city residents is noise pollution.",
          "A report showed that patients staying in private rooms have lower risks of hospital infections than those staying in general wards.",
          "The best known method to lose weight is to exercise every day."
        ],
        "vocab": [
          {
            "word": "difficult",
            "meaning": "어려운"
          },
          {
            "word": "class",
            "meaning": "수업"
          },
          {
            "word": "taught",
            "meaning": "가르침을 받은"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "completed",
            "meaning": "완료한"
          },
          {
            "word": "short",
            "meaning": "짧은"
          },
          {
            "word": "my",
            "meaning": "나의"
          },
          {
            "word": "math",
            "meaning": "수학"
          },
          {
            "word": "well",
            "meaning": "잘"
          },
          {
            "word": "time",
            "meaning": "시간"
          },
          {
            "word": "assignments",
            "meaning": "과제물"
          },
          {
            "word": "known",
            "meaning": "알려진"
          },
          {
            "word": "teacher",
            "meaning": "선생님"
          },
          {
            "word": "diverse",
            "meaning": "다양한"
          },
          {
            "word": "creative",
            "meaning": "창의적인"
          },
          {
            "word": "artist",
            "meaning": "예술가"
          },
          {
            "word": "beautiful",
            "meaning": "아름다운"
          },
          {
            "word": "feelings",
            "meaning": "감정"
          },
          {
            "word": "open",
            "meaning": "열려있는"
          },
          {
            "word": "truly",
            "meaning": "진실로"
          },
          {
            "word": "colors",
            "meaning": "색깔"
          },
          {
            "word": "natures",
            "meaning": "자연의"
          },
          {
            "word": "people",
            "meaning": "사람들"
          },
          {
            "word": "eating",
            "meaning": "먹는 것"
          },
          {
            "word": "junk",
            "meaning": "정크"
          },
          {
            "word": "stop",
            "meaning": "멈추다"
          },
          {
            "word": "food",
            "meaning": "음식"
          },
          {
            "word": "bad",
            "meaning": "나쁜"
          },
          {
            "word": "headaches",
            "meaning": "두통"
          },
          {
            "word": "suddenly",
            "meaning": "갑자기"
          },
          {
            "word": "high",
            "meaning": "높은"
          },
          {
            "word": "doctors",
            "meaning": "의사들"
          },
          {
            "word": "praise",
            "meaning": "칭찬"
          },
          {
            "word": "room",
            "meaning": "방"
          },
          {
            "word": "working",
            "meaning": "일하는"
          },
          {
            "word": "emergency",
            "meaning": "응급"
          },
          {
            "word": "patience",
            "meaning": "인내심"
          },
          {
            "word": "busy",
            "meaning": "바쁜"
          },
          {
            "word": "important",
            "meaning": "중요한"
          },
          {
            "word": "studying",
            "meaning": "공부하는 것"
          },
          {
            "word": "value",
            "meaning": "가치"
          },
          {
            "word": "their",
            "meaning": "그들의"
          },
          {
            "word": "huge",
            "meaning": "거대한"
          },
          {
            "word": "future",
            "meaning": "미래"
          },
          {
            "word": "exam",
            "meaning": "시험"
          },
          {
            "word": "project",
            "meaning": "프로젝트"
          },
          {
            "word": "for",
            "meaning": "~을 위한"
          },
          {
            "word": "tasks",
            "meaning": "과업"
          },
          {
            "word": "mountain",
            "meaning": "산"
          },
          {
            "word": "highest",
            "meaning": "가장 높은"
          },
          {
            "word": "dangerous",
            "meaning": "위험한"
          },
          {
            "word": "world",
            "meaning": "세계"
          },
          {
            "word": "climbing",
            "meaning": "등반"
          },
          {
            "word": "challenging",
            "meaning": "도전적인"
          },
          {
            "word": "nepal",
            "meaning": "네팔"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "destination",
            "meaning": "목적지"
          },
          {
            "word": "everest",
            "meaning": "에베레스트"
          },
          {
            "word": "mouth",
            "meaning": "입"
          },
          {
            "word": "relaxed",
            "meaning": "이완된"
          },
          {
            "word": "around",
            "meaning": "주변의"
          },
          {
            "word": "muscles",
            "meaning": "근육"
          },
          {
            "word": "lower",
            "meaning": "아래의"
          },
          {
            "word": "jaw",
            "meaning": "턱"
          },
          {
            "word": "completely",
            "meaning": "완전히"
          },
          {
            "word": "loudly",
            "meaning": "크게"
          },
          {
            "word": "laugh",
            "meaning": "웃다"
          },
          {
            "word": "great",
            "meaning": "큰"
          },
          {
            "word": "relief",
            "meaning": "안도"
          },
          {
            "word": "concerns",
            "meaning": "우려"
          },
          {
            "word": "pollution",
            "meaning": "오염"
          },
          {
            "word": "serious",
            "meaning": "심각한"
          },
          {
            "word": "residents",
            "meaning": "거주자들"
          },
          {
            "word": "city",
            "meaning": "도시"
          },
          {
            "word": "noise",
            "meaning": "소음"
          },
          {
            "word": "issue",
            "meaning": "문제"
          },
          {
            "word": "half",
            "meaning": "절반"
          },
          {
            "word": "report",
            "meaning": "보고서"
          },
          {
            "word": "patients",
            "meaning": "환자들"
          },
          {
            "word": "hospital",
            "meaning": "병원"
          },
          {
            "word": "general",
            "meaning": "일반"
          },
          {
            "word": "rooms",
            "meaning": "방들"
          },
          {
            "word": "showed",
            "meaning": "보여주었다"
          },
          {
            "word": "private",
            "meaning": "사적인"
          },
          {
            "word": "wards",
            "meaning": "병동"
          },
          {
            "word": "staying",
            "meaning": "머무는"
          },
          {
            "word": "infections",
            "meaning": "감염"
          },
          {
            "word": "risks",
            "meaning": "위험"
          },
          {
            "word": "method",
            "meaning": "방법"
          },
          {
            "word": "best",
            "meaning": "최고의"
          },
          {
            "word": "day",
            "meaning": "날"
          },
          {
            "word": "weight",
            "meaning": "체중"
          },
          {
            "word": "every",
            "meaning": "매"
          },
          {
            "word": "exercise",
            "meaning": "운동하다"
          },
          {
            "word": "lose",
            "meaning": "잃다"
          }
        ]
      },
      {
        "id": "02",
        "name": "Point 02: 주격 관계대명사절 내 동사의 수는 선행사를 찾아라!",
        "sentences": [
          "Currently there has been a sharp drop in the number of students who [read / reads] books in their free time.",
          "In cities and small towns, pedestrians are hit and injured by the cars that [is / are] driven to carry passengers.",
          "All candidates who ran for the election are not suitable for the voters who [wants / want] a new type of leader.",
          "The hotel offered all the luxury services that [was / were] rare in other resorts of that price level.",
          "Books have specific details that usually [help / helps] readers imagine the scenes.",
          "We feel sorry for kids in the playground who [is / are] hurting their knees through accidents caused by carelessness.",
          "The main goal of writers is that they can't write anything to publish that [satisfy / satisfies] everyone.",
          "The growth of plants in the garden results from the help of insects that spread necessary pollen powders.",
          "Dust mites, hidden in warm blankets and soft pillows, are microscopic creatures that is usually invisible or unseen.",
          "Efforts to save the tiger which is found in the deep jungle are failing."
        ],
        "vocab": [
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "free",
            "meaning": "한가한"
          },
          {
            "word": "books",
            "meaning": "책들"
          },
          {
            "word": "drop",
            "meaning": "하락"
          },
          {
            "word": "sharp",
            "meaning": "급격한"
          },
          {
            "word": "currently",
            "meaning": "현재"
          },
          {
            "word": "time",
            "meaning": "시간"
          },
          {
            "word": "driven",
            "meaning": "운전되는"
          },
          {
            "word": "towns",
            "meaning": "마을들"
          },
          {
            "word": "passengers",
            "meaning": "승객들"
          },
          {
            "word": "cars",
            "meaning": "자동차들"
          },
          {
            "word": "small",
            "meaning": "작은"
          },
          {
            "word": "hit",
            "meaning": "치다"
          },
          {
            "word": "injured",
            "meaning": "부상당한"
          },
          {
            "word": "carry",
            "meaning": "나르다"
          },
          {
            "word": "pedestrians",
            "meaning": "보행자들"
          },
          {
            "word": "cities",
            "meaning": "도시들"
          },
          {
            "word": "candidates",
            "meaning": "후보자들"
          },
          {
            "word": "all",
            "meaning": "모든"
          },
          {
            "word": "voters",
            "meaning": "유권자들"
          },
          {
            "word": "election",
            "meaning": "선거"
          },
          {
            "word": "leader",
            "meaning": "지도자"
          },
          {
            "word": "suitable",
            "meaning": "적합한"
          },
          {
            "word": "ran",
            "meaning": "출마했다"
          },
          {
            "word": "new",
            "meaning": "새로운"
          },
          {
            "word": "type",
            "meaning": "유형"
          },
          {
            "word": "offered",
            "meaning": "제공했다"
          },
          {
            "word": "other",
            "meaning": "다른"
          },
          {
            "word": "services",
            "meaning": "서비스들"
          },
          {
            "word": "luxury",
            "meaning": "호화로운"
          },
          {
            "word": "hotel",
            "meaning": "호텔"
          },
          {
            "word": "level",
            "meaning": "수준"
          },
          {
            "word": "resorts",
            "meaning": "리조트들"
          },
          {
            "word": "rare",
            "meaning": "드문"
          },
          {
            "word": "usually",
            "meaning": "보통"
          },
          {
            "word": "readers",
            "meaning": "독자들"
          },
          {
            "word": "details",
            "meaning": "세부사항들"
          },
          {
            "word": "specific",
            "meaning": "구체적인"
          },
          {
            "word": "scenes",
            "meaning": "장면들"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "imagine",
            "meaning": "상상하다"
          },
          {
            "word": "who",
            "meaning": "누구"
          },
          {
            "word": "knees",
            "meaning": "무릎"
          },
          {
            "word": "carelessness",
            "meaning": "부주의"
          },
          {
            "word": "sorry",
            "meaning": "유감스러운"
          },
          {
            "word": "playground",
            "meaning": "놀이터"
          },
          {
            "word": "accidents",
            "meaning": "사고"
          },
          {
            "word": "hurting",
            "meaning": "다치게 하는"
          },
          {
            "word": "kids",
            "meaning": "아이들"
          },
          {
            "word": "we",
            "meaning": "우리"
          },
          {
            "word": "publish",
            "meaning": "출판하다"
          },
          {
            "word": "main",
            "meaning": "주된"
          },
          {
            "word": "writers",
            "meaning": "작가들"
          },
          {
            "word": "goal",
            "meaning": "목표"
          },
          {
            "word": "everyone",
            "meaning": "모든 사람"
          },
          {
            "word": "write",
            "meaning": "쓰다"
          },
          {
            "word": "growth",
            "meaning": "성장"
          },
          {
            "word": "necessary",
            "meaning": "필요한"
          },
          {
            "word": "garden",
            "meaning": "정원"
          },
          {
            "word": "pollen",
            "meaning": "꽃가루"
          },
          {
            "word": "spread",
            "meaning": "퍼뜨리다"
          },
          {
            "word": "plants",
            "meaning": "식물들"
          },
          {
            "word": "powders",
            "meaning": "가루들"
          },
          {
            "word": "insects",
            "meaning": "곤충들"
          },
          {
            "word": "help",
            "meaning": "도움"
          },
          {
            "word": "pillows",
            "meaning": "베개들"
          },
          {
            "word": "hidden",
            "meaning": "숨겨진"
          },
          {
            "word": "dust",
            "meaning": "먼지"
          },
          {
            "word": "warm",
            "meaning": "따뜻한"
          },
          {
            "word": "soft",
            "meaning": "부드러운"
          },
          {
            "word": "blankets",
            "meaning": "담요들"
          },
          {
            "word": "microscopic",
            "meaning": "미세한"
          },
          {
            "word": "mites",
            "meaning": "진드기들"
          },
          {
            "word": "creatures",
            "meaning": "생물들"
          },
          {
            "word": "invisible",
            "meaning": "보이지 않는"
          },
          {
            "word": "unseen",
            "meaning": "눈에 띄지 않는"
          },
          {
            "word": "efforts",
            "meaning": "노력들"
          },
          {
            "word": "found",
            "meaning": "발견된"
          },
          {
            "word": "failing",
            "meaning": "실패하는"
          },
          {
            "word": "save",
            "meaning": "구하다"
          },
          {
            "word": "deep",
            "meaning": "깊은"
          },
          {
            "word": "jungle",
            "meaning": "정글"
          },
          {
            "word": "tiger",
            "meaning": "호랑이"
          }
        ]
      },
      {
        "id": "03",
        "name": "Point 03: 주어가 동사 뒤에 나오는 구문에 주의하라!",
        "sentences": [
          "On the cover of the old book [was / were] some strange symbols drawn by a child.",
          "Not only [do / does] excess of sugar cause diabetes, but it also leads to obesity.",
          "Only lately [has / have] historians started to reveal the true cause of the war on ancient civilizations.",
          "Nowhere [was / were] any trace or hint of truth except the testimony of a fake witness.",
          "Behind the big red barn [was / were] a boy and his puppy chasing a ball.",
          "There are lots of tools that designers can use in their offices to create better products.",
          "Not until last night was the math problem easy enough to be a simple question for me."
        ],
        "vocab": [
          {
            "word": "old",
            "meaning": "오래된"
          },
          {
            "word": "strange",
            "meaning": "이상한"
          },
          {
            "word": "book",
            "meaning": "책"
          },
          {
            "word": "symbols",
            "meaning": "상징들"
          },
          {
            "word": "cover",
            "meaning": "표지"
          },
          {
            "word": "drawn",
            "meaning": "그려진"
          },
          {
            "word": "child",
            "meaning": "아이"
          },
          {
            "word": "leads",
            "meaning": "이끌다"
          },
          {
            "word": "diabetes",
            "meaning": "당뇨병"
          },
          {
            "word": "sugar",
            "meaning": "설탕"
          },
          {
            "word": "to",
            "meaning": "~로"
          },
          {
            "word": "excess",
            "meaning": "과잉"
          },
          {
            "word": "obesity",
            "meaning": "비만"
          },
          {
            "word": "historians",
            "meaning": "역사가들"
          },
          {
            "word": "started",
            "meaning": "시작했다"
          },
          {
            "word": "ancient",
            "meaning": "고대의"
          },
          {
            "word": "lately",
            "meaning": "최근에"
          },
          {
            "word": "true",
            "meaning": "진정한"
          },
          {
            "word": "cause",
            "meaning": "원인"
          },
          {
            "word": "civilizations",
            "meaning": "문명들"
          },
          {
            "word": "reveal",
            "meaning": "밝히다"
          },
          {
            "word": "war",
            "meaning": "전쟁"
          },
          {
            "word": "testimony",
            "meaning": "증언"
          },
          {
            "word": "trace",
            "meaning": "흔적"
          },
          {
            "word": "truth",
            "meaning": "진실"
          },
          {
            "word": "hint",
            "meaning": "암시"
          },
          {
            "word": "witness",
            "meaning": "목격자"
          },
          {
            "word": "fake",
            "meaning": "가짜"
          },
          {
            "word": "ball",
            "meaning": "공"
          },
          {
            "word": "behind",
            "meaning": "뒤에"
          },
          {
            "word": "puppy",
            "meaning": "강아지"
          },
          {
            "word": "barn",
            "meaning": "헛간"
          },
          {
            "word": "big",
            "meaning": "큰"
          },
          {
            "word": "boy",
            "meaning": "소년"
          },
          {
            "word": "red",
            "meaning": "빨간"
          },
          {
            "word": "chasing",
            "meaning": "쫓는"
          },
          {
            "word": "his",
            "meaning": "그의"
          },
          {
            "word": "use",
            "meaning": "사용하다"
          },
          {
            "word": "offices",
            "meaning": "사무실들"
          },
          {
            "word": "designers",
            "meaning": "디자이너들"
          },
          {
            "word": "lots",
            "meaning": "많은"
          },
          {
            "word": "better",
            "meaning": "더 좋은"
          },
          {
            "word": "tools",
            "meaning": "도구들"
          },
          {
            "word": "create",
            "meaning": "만들다"
          },
          {
            "word": "products",
            "meaning": "제품들"
          },
          {
            "word": "simple",
            "meaning": "간단한"
          },
          {
            "word": "was",
            "meaning": "있었다"
          },
          {
            "word": "me",
            "meaning": "나에게"
          },
          {
            "word": "math",
            "meaning": "수학"
          },
          {
            "word": "problem",
            "meaning": "문제"
          },
          {
            "word": "night",
            "meaning": "밤"
          },
          {
            "word": "last",
            "meaning": "지난"
          },
          {
            "word": "question",
            "meaning": "질문"
          },
          {
            "word": "easy",
            "meaning": "쉬운"
          },
          {
            "word": "for",
            "meaning": "~을 위해"
          }
        ]
      },
      {
        "id": "04",
        "name": "Point 04: 주어 형태에 주목하라!",
        "sentences": [
          "Whether tomatoes are fruits or vegetables [is / are] not cared about by chefs.",
          "Some of the ancient stone statues in the museum [have / has] been damaged or broken by careless visitors.",
          "Why the plan was changed [is / are] unclear.",
          "Eating snacks late at night [is / are] just as bad for your sleep as it is for your diet.",
          "Not wearing a seat belt properly [increases / increase] danger by causing the driver to hit the steering wheel.",
          "To be with friends who help us dream big about our future [is / are] a truly motivating factor.",
          "One of the key health-related issues [is / are] that it forces people to exercise without proper rest.",
          "What students should study for better grades [is / are] basic grammar.",
          "When the rich is obsessed with money issues and lack of real friends, they can feel empty inside.",
          "It is not clear who is eligible for the free gift."
        ],
        "vocab": [
          {
            "word": "vegetables",
            "meaning": "채소들"
          },
          {
            "word": "cared",
            "meaning": "신경 쓰이는"
          },
          {
            "word": "about",
            "meaning": "~에 대해"
          },
          {
            "word": "fruits",
            "meaning": "과일들"
          },
          {
            "word": "tomatoes",
            "meaning": "토마토들"
          },
          {
            "word": "chefs",
            "meaning": "요리사들"
          },
          {
            "word": "statues",
            "meaning": "조각상들"
          },
          {
            "word": "some",
            "meaning": "몇몇"
          },
          {
            "word": "stone",
            "meaning": "돌"
          },
          {
            "word": "broken",
            "meaning": "부서진"
          },
          {
            "word": "careless",
            "meaning": "부주의한"
          },
          {
            "word": "visitors",
            "meaning": "방문객들"
          },
          {
            "word": "ancient",
            "meaning": "고대의"
          },
          {
            "word": "museum",
            "meaning": "박물관"
          },
          {
            "word": "damaged",
            "meaning": "손상된"
          },
          {
            "word": "why",
            "meaning": "왜"
          },
          {
            "word": "unclear",
            "meaning": "불명확한"
          },
          {
            "word": "was",
            "meaning": "이었다"
          },
          {
            "word": "changed",
            "meaning": "변경된"
          },
          {
            "word": "plan",
            "meaning": "계획"
          },
          {
            "word": "diet",
            "meaning": "식단"
          },
          {
            "word": "sleep",
            "meaning": "수면"
          },
          {
            "word": "at",
            "meaning": "~에"
          },
          {
            "word": "late",
            "meaning": "늦은"
          },
          {
            "word": "eating",
            "meaning": "먹는 것"
          },
          {
            "word": "night",
            "meaning": "밤"
          },
          {
            "word": "snacks",
            "meaning": "간식들"
          },
          {
            "word": "bad",
            "meaning": "나쁜"
          },
          {
            "word": "driver",
            "meaning": "운전자"
          },
          {
            "word": "seat",
            "meaning": "좌석"
          },
          {
            "word": "danger",
            "meaning": "위험"
          },
          {
            "word": "steering",
            "meaning": "조종"
          },
          {
            "word": "wearing",
            "meaning": "착용하는 것"
          },
          {
            "word": "causing",
            "meaning": "유발하는"
          },
          {
            "word": "hit",
            "meaning": "치다"
          },
          {
            "word": "properly",
            "meaning": "적절하게"
          },
          {
            "word": "belt",
            "meaning": "벨트"
          },
          {
            "word": "wheel",
            "meaning": "바퀴"
          },
          {
            "word": "with",
            "meaning": "~와 함께"
          },
          {
            "word": "factor",
            "meaning": "요소"
          },
          {
            "word": "dream",
            "meaning": "꿈꾸다"
          },
          {
            "word": "motivating",
            "meaning": "동기를 부여하는"
          },
          {
            "word": "big",
            "meaning": "큰"
          },
          {
            "word": "our",
            "meaning": "우리의"
          },
          {
            "word": "truly",
            "meaning": "진정으로"
          },
          {
            "word": "friends",
            "meaning": "친구들"
          },
          {
            "word": "future",
            "meaning": "미래"
          },
          {
            "word": "help",
            "meaning": "돕다"
          },
          {
            "word": "forces",
            "meaning": "강요하다"
          },
          {
            "word": "healthrelated",
            "meaning": "건강과 관련된"
          },
          {
            "word": "people",
            "meaning": "사람들"
          },
          {
            "word": "issues",
            "meaning": "문제들"
          },
          {
            "word": "exercise",
            "meaning": "운동하다"
          },
          {
            "word": "rest",
            "meaning": "휴식"
          },
          {
            "word": "key",
            "meaning": "핵심적인"
          },
          {
            "word": "proper",
            "meaning": "적절한"
          },
          {
            "word": "grammar",
            "meaning": "문법"
          },
          {
            "word": "basic",
            "meaning": "기초적인"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "better",
            "meaning": "더 좋은"
          },
          {
            "word": "study",
            "meaning": "공부하다"
          },
          {
            "word": "grades",
            "meaning": "성적"
          },
          {
            "word": "rich",
            "meaning": "부유한"
          },
          {
            "word": "inside",
            "meaning": "내면에"
          },
          {
            "word": "feel",
            "meaning": "느끼다"
          },
          {
            "word": "empty",
            "meaning": "공허한"
          },
          {
            "word": "real",
            "meaning": "진정한"
          },
          {
            "word": "money",
            "meaning": "돈"
          },
          {
            "word": "obsessed",
            "meaning": "집착하는"
          },
          {
            "word": "gift",
            "meaning": "선물"
          },
          {
            "word": "free",
            "meaning": "무료의"
          },
          {
            "word": "eligible",
            "meaning": "자격이 있는"
          },
          {
            "word": "clear",
            "meaning": "명확한"
          }
        ]
      }
    ]
  },
  {
    "id": "02",
    "name": "[Unit 02] 명사/대명사의 일치",
    "points": [
      {
        "id": "05",
        "name": "Point 05: 대명사의 형태에 주의하라!",
        "sentences": [
          "She carefully packed a gift for her parents, and sent [it / them] to their address.",
          "When you see a strange object in the sky, there is a very high possibility that you will be able to identify [its / their] shape.",
          "Our computers today, given that their speed is faster than in the old days, may be designed more simply than [that / those] of the past.",
          "Plant roots have deep systems to absorb [its / their] water, so if the soil is dry or hard, it is useless.",
          "The guest who stayed there took a towel from the shelf and said, \"Go into the bathroom, get your face washed, and leave [me / mine] on the rack. I'll use it later.\"",
          "Though she tried to hide the company's secrets, Jane soon found [her / herself] revealing them and sharing the files on the server with others.",
          "Many wild African animals have strong legs and fast speed, which allow them to chase a prey and catch [it / them].",
          "Even when they are in the same class, some students enjoy math while [others / the others] don't.",
          "The success rate in the project is relatively low due to their technical and social limits.",
          "Investors who have trust in them tend to buy more stocks and expect high returns."
        ],
        "vocab": [
          {
            "word": "her",
            "meaning": "그녀의"
          },
          {
            "word": "sent",
            "meaning": "보냈다"
          },
          {
            "word": "carefully",
            "meaning": "조심스럽게"
          },
          {
            "word": "address",
            "meaning": "주소"
          },
          {
            "word": "parents",
            "meaning": "부모님"
          },
          {
            "word": "she",
            "meaning": "그녀"
          },
          {
            "word": "their",
            "meaning": "그들의"
          },
          {
            "word": "to",
            "meaning": "~에게"
          },
          {
            "word": "gift",
            "meaning": "선물"
          },
          {
            "word": "packed",
            "meaning": "포장했다"
          },
          {
            "word": "for",
            "meaning": "~를 위해"
          },
          {
            "word": "object",
            "meaning": "물체"
          },
          {
            "word": "see",
            "meaning": "보다"
          },
          {
            "word": "high",
            "meaning": "높은"
          },
          {
            "word": "possibility",
            "meaning": "가능성"
          },
          {
            "word": "strange",
            "meaning": "이상한"
          },
          {
            "word": "identify",
            "meaning": "식별하다"
          },
          {
            "word": "sky",
            "meaning": "하늘"
          },
          {
            "word": "shape",
            "meaning": "모양"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "old",
            "meaning": "오래된"
          },
          {
            "word": "speed",
            "meaning": "속도"
          },
          {
            "word": "computers",
            "meaning": "컴퓨터들"
          },
          {
            "word": "simply",
            "meaning": "간단하게"
          },
          {
            "word": "faster",
            "meaning": "더 빠른"
          },
          {
            "word": "designed",
            "meaning": "설계된"
          },
          {
            "word": "days",
            "meaning": "날들"
          },
          {
            "word": "roots",
            "meaning": "뿌리들"
          },
          {
            "word": "dry",
            "meaning": "마른"
          },
          {
            "word": "water",
            "meaning": "물"
          },
          {
            "word": "plant",
            "meaning": "식물"
          },
          {
            "word": "useless",
            "meaning": "쓸모없는"
          },
          {
            "word": "hard",
            "meaning": "딱딱한"
          },
          {
            "word": "systems",
            "meaning": "시스템들"
          },
          {
            "word": "absorb",
            "meaning": "흡수하다"
          },
          {
            "word": "soil",
            "meaning": "흙"
          },
          {
            "word": "deep",
            "meaning": "깊은"
          },
          {
            "word": "bathroom",
            "meaning": "욕실"
          },
          {
            "word": "towel",
            "meaning": "수건"
          },
          {
            "word": "face",
            "meaning": "얼굴"
          },
          {
            "word": "washed",
            "meaning": "씻긴"
          },
          {
            "word": "use",
            "meaning": "사용하다"
          },
          {
            "word": "shelf",
            "meaning": "선반"
          },
          {
            "word": "go",
            "meaning": "가다"
          },
          {
            "word": "rack",
            "meaning": "선반"
          },
          {
            "word": "stayed",
            "meaning": "머물렀다"
          },
          {
            "word": "from",
            "meaning": "~로부터"
          },
          {
            "word": "guest",
            "meaning": "손님"
          },
          {
            "word": "jane",
            "meaning": "제인"
          },
          {
            "word": "revealing",
            "meaning": "드러내는"
          },
          {
            "word": "companys",
            "meaning": "회사의"
          },
          {
            "word": "others",
            "meaning": "다른 사람들"
          },
          {
            "word": "secrets",
            "meaning": "비밀들"
          },
          {
            "word": "hide",
            "meaning": "숨기다"
          },
          {
            "word": "on",
            "meaning": "~위에"
          },
          {
            "word": "server",
            "meaning": "서버"
          },
          {
            "word": "files",
            "meaning": "파일들"
          },
          {
            "word": "prey",
            "meaning": "먹이"
          },
          {
            "word": "fast",
            "meaning": "빠른"
          },
          {
            "word": "strong",
            "meaning": "강한"
          },
          {
            "word": "chase",
            "meaning": "쫓다"
          },
          {
            "word": "legs",
            "meaning": "다리들"
          },
          {
            "word": "wild",
            "meaning": "야생의"
          },
          {
            "word": "animals",
            "meaning": "동물들"
          },
          {
            "word": "african",
            "meaning": "아프리카의"
          },
          {
            "word": "class",
            "meaning": "수업"
          },
          {
            "word": "in",
            "meaning": "~안에"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "enjoy",
            "meaning": "즐기다"
          },
          {
            "word": "math",
            "meaning": "수학"
          },
          {
            "word": "social",
            "meaning": "사회적인"
          },
          {
            "word": "low",
            "meaning": "낮은"
          },
          {
            "word": "success",
            "meaning": "성공"
          },
          {
            "word": "technical",
            "meaning": "기술적인"
          },
          {
            "word": "limits",
            "meaning": "한계들"
          },
          {
            "word": "project",
            "meaning": "프로젝트"
          },
          {
            "word": "expect",
            "meaning": "기대하다"
          },
          {
            "word": "returns",
            "meaning": "수익"
          },
          {
            "word": "trust",
            "meaning": "신뢰"
          },
          {
            "word": "stocks",
            "meaning": "주식"
          },
          {
            "word": "buy",
            "meaning": "사다"
          },
          {
            "word": "investors",
            "meaning": "투자자들"
          }
        ]
      },
      {
        "id": "06",
        "name": "Point 06: 명사의 종류에 따라 수식어를 구별하라!",
        "sentences": [
          "Over the past few months there have been [a lot of / much] rumor spreading about changes in the policy.",
          "Researchers believed he had [few / little] hope of recovering but his doctor didn't lose hope.",
          "The computers of modern offices only seem to shut down because they have so [much / many] data to save, much like a full warehouse.",
          "Detectives have found [lots of / a number of] proof suggesting that the suspect never lies under oath.",
          "Although Tom had been on stage only [a few minute / minutes], he began to feel whether the long practice was worth the effort.",
          "Many students spend [a great deal of / a number of] time playing games on their own smartphones. \"I can't stop it,\" they say. \"I can't control it.\"",
          "When he was poor, he used to say that city life gave him [few / little] chances to save money and offered him little hope of buying a house.",
          "During summer, drinking [plenty of / many] cold water can help cool the body heat and stop thirst.",
          "Some respect honesty and truth, and usually have few tolerance for lies.",
          "A great number of scientific paper offer answers to medical questions."
        ],
        "vocab": [
          {
            "word": "policy",
            "meaning": "정책"
          },
          {
            "word": "changes",
            "meaning": "변화들"
          },
          {
            "word": "spreading",
            "meaning": "퍼지는"
          },
          {
            "word": "months",
            "meaning": "달"
          },
          {
            "word": "rumor",
            "meaning": "소문"
          },
          {
            "word": "past",
            "meaning": "과거의"
          },
          {
            "word": "researchers",
            "meaning": "연구원들"
          },
          {
            "word": "he",
            "meaning": "그는"
          },
          {
            "word": "believed",
            "meaning": "믿었다"
          },
          {
            "word": "hope",
            "meaning": "희망"
          },
          {
            "word": "lose",
            "meaning": "잃다"
          },
          {
            "word": "recovering",
            "meaning": "회복하는 것"
          },
          {
            "word": "doctor",
            "meaning": "의사"
          },
          {
            "word": "his",
            "meaning": "그의"
          },
          {
            "word": "computers",
            "meaning": "컴퓨터들"
          },
          {
            "word": "offices",
            "meaning": "사무실들"
          },
          {
            "word": "shut",
            "meaning": "닫다"
          },
          {
            "word": "data",
            "meaning": "데이터"
          },
          {
            "word": "save",
            "meaning": "저장하다"
          },
          {
            "word": "modern",
            "meaning": "현대의"
          },
          {
            "word": "seem",
            "meaning": "보이다"
          },
          {
            "word": "warehouse",
            "meaning": "창고"
          },
          {
            "word": "proof",
            "meaning": "증거"
          },
          {
            "word": "oath",
            "meaning": "맹세"
          },
          {
            "word": "lies",
            "meaning": "거짓말들"
          },
          {
            "word": "found",
            "meaning": "발견했다"
          },
          {
            "word": "suspect",
            "meaning": "용의자"
          },
          {
            "word": "detectives",
            "meaning": "형사들"
          },
          {
            "word": "feel",
            "meaning": "느끼다"
          },
          {
            "word": "tom",
            "meaning": "톰"
          },
          {
            "word": "stage",
            "meaning": "무대"
          },
          {
            "word": "practice",
            "meaning": "연습"
          },
          {
            "word": "on",
            "meaning": "~위에서"
          },
          {
            "word": "long",
            "meaning": "긴"
          },
          {
            "word": "effort",
            "meaning": "노력"
          },
          {
            "word": "time",
            "meaning": "시간"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "playing",
            "meaning": "노는 것"
          },
          {
            "word": "smartphones",
            "meaning": "스마트폰들"
          },
          {
            "word": "control",
            "meaning": "통제하다"
          },
          {
            "word": "games",
            "meaning": "게임들"
          },
          {
            "word": "stop",
            "meaning": "멈추다"
          },
          {
            "word": "buying",
            "meaning": "사는 것"
          },
          {
            "word": "say",
            "meaning": "말하다"
          },
          {
            "word": "him",
            "meaning": "그에게"
          },
          {
            "word": "chances",
            "meaning": "기회들"
          },
          {
            "word": "house",
            "meaning": "집"
          },
          {
            "word": "poor",
            "meaning": "가난한"
          },
          {
            "word": "city",
            "meaning": "도시"
          },
          {
            "word": "money",
            "meaning": "돈"
          },
          {
            "word": "water",
            "meaning": "물"
          },
          {
            "word": "thirst",
            "meaning": "갈증"
          },
          {
            "word": "cold",
            "meaning": "차가운"
          },
          {
            "word": "body",
            "meaning": "몸"
          },
          {
            "word": "summer",
            "meaning": "여름"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "heat",
            "meaning": "열"
          },
          {
            "word": "cool",
            "meaning": "시키다"
          },
          {
            "word": "honesty",
            "meaning": "정직"
          },
          {
            "word": "truth",
            "meaning": "진실"
          },
          {
            "word": "tolerance",
            "meaning": "관용"
          },
          {
            "word": "for",
            "meaning": "~에 대한"
          },
          {
            "word": "respect",
            "meaning": "존중하다"
          },
          {
            "word": "questions",
            "meaning": "질문들"
          },
          {
            "word": "medical",
            "meaning": "의학적인"
          },
          {
            "word": "scientific",
            "meaning": "과학적인"
          },
          {
            "word": "to",
            "meaning": "~에"
          },
          {
            "word": "offer",
            "meaning": "제공하다"
          },
          {
            "word": "paper",
            "meaning": "논문"
          },
          {
            "word": "answers",
            "meaning": "답변들"
          }
        ]
      }
    ]
  },
  {
    "id": "03",
    "name": "[Unit 03] 동사의 시제",
    "points": [
      {
        "id": "07",
        "name": "Point 07: 단순과거와 현재완료의 구별은 부사를 찾아라!",
        "sentences": [
          "When she was twenty, she [hoped / has hoped] to learn French cooking.",
          "The Global Warming Organization, also known as GWO, [was / has been] established in 1995 by a large group of world leaders.",
          "Though everyone thought that the singer would miss the concert, he [appeared / has appeared] on the stage last night.",
          "I had to drive to Busan for a trip last month. I usually have a hard time driving on highways, so I [drank / has drunk] some coffee just before departure.",
          "Once the moon comes up, Mike turns himself into a wolf. He has even bought some wolf costumes. For five years now, he [gathered / has gathered] a roomful of animal masks, furs, and tails.",
          "There [was / has been] a steady increase in the price of gold since last month. It must be the result of a change in global economy.",
          "Many historians now think that the kings of the ancient dynasty have lived in the castle around 500 years ago.",
          "The level of sea water has risen since the temperature increased, with polar bears losing their homes.",
          "The most beautiful parts of the old palace were newly painted for the first time in 1900, and (remain) so for most of the time since then."
        ],
        "vocab": [
          {
            "word": "cooking",
            "meaning": "요리"
          },
          {
            "word": "she",
            "meaning": "그녀"
          },
          {
            "word": "learn",
            "meaning": "배우다"
          },
          {
            "word": "twenty",
            "meaning": "스물"
          },
          {
            "word": "french",
            "meaning": "프랑스어"
          },
          {
            "word": "gwo",
            "meaning": "GWO"
          },
          {
            "word": "global",
            "meaning": "세계적인"
          },
          {
            "word": "leaders",
            "meaning": "지도자들"
          },
          {
            "word": "warming",
            "meaning": "온난화"
          },
          {
            "word": "organization",
            "meaning": "기구"
          },
          {
            "word": "established",
            "meaning": "설립된"
          },
          {
            "word": "world",
            "meaning": "세계"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "large",
            "meaning": "큰"
          },
          {
            "word": "thought",
            "meaning": "생각했다"
          },
          {
            "word": "he",
            "meaning": "그는"
          },
          {
            "word": "stage",
            "meaning": "무대"
          },
          {
            "word": "concert",
            "meaning": "콘서트"
          },
          {
            "word": "miss",
            "meaning": "놓치다"
          },
          {
            "word": "on",
            "meaning": "~위에"
          },
          {
            "word": "everyone",
            "meaning": "모든 사람"
          },
          {
            "word": "singer",
            "meaning": "가수"
          },
          {
            "word": "some",
            "meaning": "몇몇"
          },
          {
            "word": "busan",
            "meaning": "부산"
          },
          {
            "word": "highways",
            "meaning": "고속도로들"
          },
          {
            "word": "departure",
            "meaning": "출발"
          },
          {
            "word": "drive",
            "meaning": "운전하다"
          },
          {
            "word": "month",
            "meaning": "달"
          },
          {
            "word": "last",
            "meaning": "지난"
          },
          {
            "word": "driving",
            "meaning": "운전하는 것"
          },
          {
            "word": "coffee",
            "meaning": "커피"
          },
          {
            "word": "trip",
            "meaning": "여행"
          },
          {
            "word": "for",
            "meaning": "~을 위해"
          },
          {
            "word": "wolf",
            "meaning": "늑대"
          },
          {
            "word": "masks",
            "meaning": "가면들"
          },
          {
            "word": "animal",
            "meaning": "동물"
          },
          {
            "word": "mike",
            "meaning": "마이크"
          },
          {
            "word": "moon",
            "meaning": "달"
          },
          {
            "word": "up",
            "meaning": "위로"
          },
          {
            "word": "himself",
            "meaning": "그 자신"
          },
          {
            "word": "comes",
            "meaning": "오다"
          },
          {
            "word": "costumes",
            "meaning": "의상들"
          },
          {
            "word": "furs",
            "meaning": "털"
          },
          {
            "word": "tails",
            "meaning": "꼬리들"
          },
          {
            "word": "turns",
            "meaning": "변하다"
          },
          {
            "word": "five",
            "meaning": "다섯"
          },
          {
            "word": "bought",
            "meaning": "샀다"
          },
          {
            "word": "roomful",
            "meaning": "방 한 가득"
          },
          {
            "word": "steady",
            "meaning": "꾸준한"
          },
          {
            "word": "price",
            "meaning": "가격"
          },
          {
            "word": "economy",
            "meaning": "경제"
          },
          {
            "word": "increase",
            "meaning": "증가"
          },
          {
            "word": "gold",
            "meaning": "금"
          },
          {
            "word": "result",
            "meaning": "결과"
          },
          {
            "word": "change",
            "meaning": "변화"
          },
          {
            "word": "historians",
            "meaning": "역사가들"
          },
          {
            "word": "kings",
            "meaning": "왕들"
          },
          {
            "word": "ancient",
            "meaning": "고대의"
          },
          {
            "word": "castle",
            "meaning": "성"
          },
          {
            "word": "many",
            "meaning": "많은"
          },
          {
            "word": "think",
            "meaning": "생각하다"
          },
          {
            "word": "lived",
            "meaning": "살았다"
          },
          {
            "word": "of",
            "meaning": "~의"
          },
          {
            "word": "dynasty",
            "meaning": "왕조"
          },
          {
            "word": "water",
            "meaning": "물"
          },
          {
            "word": "temperature",
            "meaning": "온도"
          },
          {
            "word": "risen",
            "meaning": "올랐다"
          },
          {
            "word": "polar",
            "meaning": "극지방의"
          },
          {
            "word": "their",
            "meaning": "그들의"
          },
          {
            "word": "losing",
            "meaning": "잃는"
          },
          {
            "word": "sea",
            "meaning": "바다"
          },
          {
            "word": "bears",
            "meaning": "곰들"
          },
          {
            "word": "level",
            "meaning": "수준"
          },
          {
            "word": "homes",
            "meaning": "집들"
          },
          {
            "word": "old",
            "meaning": "오래된"
          },
          {
            "word": "parts",
            "meaning": "부분들"
          },
          {
            "word": "beautiful",
            "meaning": "아름다운"
          },
          {
            "word": "newly",
            "meaning": "새로"
          },
          {
            "word": "palace",
            "meaning": "궁전"
          },
          {
            "word": "painted",
            "meaning": "칠해진"
          }
        ]
      },
      {
        "id": "08",
        "name": "Point 08: 현재시제가 미래를 나타내는 부사절에 주의하라!",
        "sentences": [
          "If you [visit / will visit] a shop with a red and blue sign, you'll find a place where you can buy shoes.",
          "Because of yesterday's heavy rain, farmers worry if the river [floods / will flood] the field again tomorrow.",
          "After the movie theater [opens / will open], viewers will not be allowed to enter the hall.",
          "Once you [have / will have] tasted the sweet flavor of this candy, you'll never stop it.",
          "If I stay up at night and cannot wake up, my alarm will ring until somebody [turns / will turn] it off.",
          "The CEO has announced that the company will not succeed for very long unless we [change / will change] our plan.",
          "It is wise, before your visit to the museum, to check if the ticket office [sells / will sell] you the pass.",
          "As soon as the meeting will be done, the staff will go to the restaurant and have dinner together.",
          "No one can say for sure when the heavy snow in the mountain will stop again.",
          "Your package will be delivered by drone as soon as the payment is confirmed on the website."
        ],
        "vocab": [
          {
            "word": "shop",
            "meaning": "가게"
          },
          {
            "word": "shoes",
            "meaning": "신발"
          },
          {
            "word": "blue",
            "meaning": "파란"
          },
          {
            "word": "red",
            "meaning": "빨간"
          },
          {
            "word": "buy",
            "meaning": "사다"
          },
          {
            "word": "yesterdays",
            "meaning": "어제의"
          },
          {
            "word": "field",
            "meaning": "들판"
          },
          {
            "word": "rain",
            "meaning": "비"
          },
          {
            "word": "heavy",
            "meaning": "폭우"
          },
          {
            "word": "farmers",
            "meaning": "농부들"
          },
          {
            "word": "river",
            "meaning": "강"
          },
          {
            "word": "tomorrow",
            "meaning": "내일"
          },
          {
            "word": "worry",
            "meaning": "걱정하다"
          },
          {
            "word": "theater",
            "meaning": "극장"
          },
          {
            "word": "enter",
            "meaning": "들어가다"
          },
          {
            "word": "movie",
            "meaning": "영화"
          },
          {
            "word": "viewers",
            "meaning": "관객들"
          },
          {
            "word": "hall",
            "meaning": "홀"
          },
          {
            "word": "candy",
            "meaning": "사탕"
          },
          {
            "word": "tasted",
            "meaning": "맛보았다"
          },
          {
            "word": "flavor",
            "meaning": "맛"
          },
          {
            "word": "this",
            "meaning": "이"
          },
          {
            "word": "sweet",
            "meaning": "달콤한"
          },
          {
            "word": "stop",
            "meaning": "멈추다"
          },
          {
            "word": "wake",
            "meaning": "깨다"
          },
          {
            "word": "ring",
            "meaning": "울리다"
          },
          {
            "word": "off",
            "meaning": "끄다"
          },
          {
            "word": "night",
            "meaning": "밤"
          },
          {
            "word": "stay",
            "meaning": "머무르다"
          },
          {
            "word": "alarm",
            "meaning": "알람"
          },
          {
            "word": "it",
            "meaning": "그것"
          },
          {
            "word": "succeed",
            "meaning": "성공하다"
          },
          {
            "word": "ceo",
            "meaning": "CEO"
          },
          {
            "word": "our",
            "meaning": "우리의"
          },
          {
            "word": "company",
            "meaning": "회사"
          },
          {
            "word": "plan",
            "meaning": "계획"
          },
          {
            "word": "announced",
            "meaning": "발표했다"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "ticket",
            "meaning": "티켓"
          },
          {
            "word": "office",
            "meaning": "매표소"
          },
          {
            "word": "wise",
            "meaning": "현명한"
          },
          {
            "word": "visit",
            "meaning": "방문하다"
          },
          {
            "word": "museum",
            "meaning": "박물관"
          },
          {
            "word": "pass",
            "meaning": "패스"
          },
          {
            "word": "check",
            "meaning": "확인하다"
          },
          {
            "word": "together",
            "meaning": "함께"
          },
          {
            "word": "meeting",
            "meaning": "회의"
          },
          {
            "word": "have",
            "meaning": "가지다"
          },
          {
            "word": "staff",
            "meaning": "직원"
          },
          {
            "word": "go",
            "meaning": "가다"
          },
          {
            "word": "restaurant",
            "meaning": "식당"
          },
          {
            "word": "dinner",
            "meaning": "저녁식사"
          },
          {
            "word": "to",
            "meaning": "~로"
          },
          {
            "word": "done",
            "meaning": "완료된"
          },
          {
            "word": "mountain",
            "meaning": "산"
          },
          {
            "word": "say",
            "meaning": "말하다"
          },
          {
            "word": "snow",
            "meaning": "눈"
          },
          {
            "word": "sure",
            "meaning": "확신하는"
          },
          {
            "word": "can",
            "meaning": "할 수 있다"
          },
          {
            "word": "payment",
            "meaning": "지불"
          },
          {
            "word": "package",
            "meaning": "소포"
          },
          {
            "word": "is",
            "meaning": "이다"
          },
          {
            "word": "drone",
            "meaning": "드론"
          },
          {
            "word": "delivered",
            "meaning": "배달된"
          },
          {
            "word": "on",
            "meaning": "~위에"
          },
          {
            "word": "website",
            "meaning": "웹사이트"
          },
          {
            "word": "confirmed",
            "meaning": "확인된"
          }
        ]
      }
    ]
  },
  {
    "id": "04",
    "name": "[Unit 04] 조동사와 법",
    "points": [
      {
        "id": "09",
        "name": "Point 09: 조동사+have p.p.는 가리키는 때와 의미에 주의하라!",
        "sentences": [
          "I [should check / have checked] more about the schedule before I agreed to join you in the project.",
          "We [couldn't / shouldn't] have eaten the raw fish in summer. Many of us got sick from the food.",
          "Jack [cannot steal / have stolen]. All the alibis he showed were perfectly clear.",
          "Like most students, your brother and sister [might waste / have wasted] time on games that they didn't enjoy very much.",
          "Sarah felt that her negative words [should / might] have hurt his feelings.",
          "You [cannot / shouldn't] have missed the bus schedule this afternoon. Now you're waiting in the cold with no way to go back.",
          "Some say that in the near future, the robots must have been human."
        ],
        "vocab": [
          {
            "word": "agreed",
            "meaning": "동의했다"
          },
          {
            "word": "schedule",
            "meaning": "일정"
          },
          {
            "word": "join",
            "meaning": "참여하다"
          },
          {
            "word": "project",
            "meaning": "프로젝트"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "sick",
            "meaning": "아픈"
          },
          {
            "word": "us",
            "meaning": "우리"
          },
          {
            "word": "raw",
            "meaning": "날것의"
          },
          {
            "word": "eaten",
            "meaning": "먹은"
          },
          {
            "word": "fish",
            "meaning": "생선"
          },
          {
            "word": "summer",
            "meaning": "여름"
          },
          {
            "word": "food",
            "meaning": "음식"
          },
          {
            "word": "from",
            "meaning": "~로부터"
          },
          {
            "word": "got",
            "meaning": "얻었다"
          },
          {
            "word": "we",
            "meaning": "우리"
          },
          {
            "word": "he",
            "meaning": "그는"
          },
          {
            "word": "were",
            "meaning": "이었다"
          },
          {
            "word": "showed",
            "meaning": "보여주었다"
          },
          {
            "word": "clear",
            "meaning": "명확한"
          },
          {
            "word": "jack",
            "meaning": "잭"
          },
          {
            "word": "alibis",
            "meaning": "알리바이"
          },
          {
            "word": "brother",
            "meaning": "형제"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "they",
            "meaning": "그들"
          },
          {
            "word": "enjoy",
            "meaning": "즐기다"
          },
          {
            "word": "time",
            "meaning": "시간"
          },
          {
            "word": "sister",
            "meaning": "자매"
          },
          {
            "word": "games",
            "meaning": "게임들"
          },
          {
            "word": "sarah",
            "meaning": "사라"
          },
          {
            "word": "her",
            "meaning": "그녀의"
          },
          {
            "word": "words",
            "meaning": "말들"
          },
          {
            "word": "feelings",
            "meaning": "감정들"
          },
          {
            "word": "negative",
            "meaning": "부정적인"
          },
          {
            "word": "hurt",
            "meaning": "다치게 하다"
          },
          {
            "word": "afternoon",
            "meaning": "오후"
          },
          {
            "word": "missed",
            "meaning": "놓쳤다"
          },
          {
            "word": "waiting",
            "meaning": "기다리는"
          },
          {
            "word": "go",
            "meaning": "가다"
          },
          {
            "word": "cold",
            "meaning": "추운"
          },
          {
            "word": "you",
            "meaning": "너"
          },
          {
            "word": "bus",
            "meaning": "버스"
          },
          {
            "word": "youre",
            "meaning": "너는 ~이다"
          },
          {
            "word": "back",
            "meaning": "뒤로"
          },
          {
            "word": "near",
            "meaning": "가까운"
          },
          {
            "word": "say",
            "meaning": "말하다"
          },
          {
            "word": "some",
            "meaning": "몇몇"
          },
          {
            "word": "human",
            "meaning": "인간"
          },
          {
            "word": "future",
            "meaning": "미래"
          },
          {
            "word": "robots",
            "meaning": "로봇들"
          }
        ]
      },
      {
        "id": "10",
        "name": "Point 10: 가정법의 핵심은 시제이다!",
        "sentences": [
          "The school principal ordered that students [were / be] dressed in clean uniforms for the ceremony.",
          "The report implies that reading good books [has / have] a positive effect on children's minds.",
          "If every country in the world [helped / had helped] neighbors with love, no war would happen at all.",
          "Experts suggest that regular exercise [help / helps] you to maintain a healthy body before old age limits the physical power that you can use.",
          "The result might [be / have been] quite opposite if they had realized that the old man was Bill Gates, a world rich billionaire.",
          "If you had heard and respected the advice of the wise teacher, you would not [fail / have failed] the test.",
          "If the foreign bank [closed / had closed] its branch in the city, a lot of customers would lose their money right away.",
          "The doctor recommends that a strict diet is followed to improve the patient's health.",
          "If the players in the team haven't practiced their own skills, they would have been easily defeated in that game.",
          "She insisted that he take a break to restore his energy."
        ],
        "vocab": [
          {
            "word": "in",
            "meaning": "~안에"
          },
          {
            "word": "ordered",
            "meaning": "명령했다"
          },
          {
            "word": "clean",
            "meaning": "깨끗한"
          },
          {
            "word": "principal",
            "meaning": "교장"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "ceremony",
            "meaning": "의식"
          },
          {
            "word": "school",
            "meaning": "학교"
          },
          {
            "word": "uniforms",
            "meaning": "유니폼"
          },
          {
            "word": "dressed",
            "meaning": "옷을 입은"
          },
          {
            "word": "childrens",
            "meaning": "아이들의"
          },
          {
            "word": "report",
            "meaning": "보고서"
          },
          {
            "word": "implies",
            "meaning": "암시하다"
          },
          {
            "word": "reading",
            "meaning": "읽기"
          },
          {
            "word": "good",
            "meaning": "좋은"
          },
          {
            "word": "effect",
            "meaning": "효과"
          },
          {
            "word": "books",
            "meaning": "책들"
          },
          {
            "word": "positive",
            "meaning": "긍정적인"
          },
          {
            "word": "minds",
            "meaning": "마음들"
          },
          {
            "word": "happen",
            "meaning": "일어하다"
          },
          {
            "word": "with",
            "meaning": "~와 함께"
          },
          {
            "word": "neighbors",
            "meaning": "이웃들"
          },
          {
            "word": "country",
            "meaning": "나라"
          },
          {
            "word": "love",
            "meaning": "사랑"
          },
          {
            "word": "war",
            "meaning": "전쟁"
          },
          {
            "word": "physical",
            "meaning": "신체적인"
          },
          {
            "word": "regular",
            "meaning": "규칙적인"
          },
          {
            "word": "experts",
            "meaning": "전문가들"
          },
          {
            "word": "healthy",
            "meaning": "건강한"
          },
          {
            "word": "use",
            "meaning": "사용하다"
          },
          {
            "word": "suggest",
            "meaning": "제안하다"
          },
          {
            "word": "power",
            "meaning": "힘"
          },
          {
            "word": "exercise",
            "meaning": "운동"
          },
          {
            "word": "body",
            "meaning": "몸"
          },
          {
            "word": "limits",
            "meaning": "한계들"
          },
          {
            "word": "maintain",
            "meaning": "유지하다"
          },
          {
            "word": "old",
            "meaning": "늙은"
          },
          {
            "word": "realized",
            "meaning": "깨달았다"
          },
          {
            "word": "opposite",
            "meaning": "정반대의"
          },
          {
            "word": "rich",
            "meaning": "부유한"
          },
          {
            "word": "bill",
            "meaning": "빌"
          },
          {
            "word": "gates",
            "meaning": "게이츠"
          },
          {
            "word": "billionaire",
            "meaning": "억만장자"
          },
          {
            "word": "result",
            "meaning": "결과"
          },
          {
            "word": "man",
            "meaning": "남자"
          },
          {
            "word": "wise",
            "meaning": "현명한"
          },
          {
            "word": "advice",
            "meaning": "조언"
          },
          {
            "word": "heard",
            "meaning": "들었다"
          },
          {
            "word": "of",
            "meaning": "~의"
          },
          {
            "word": "respected",
            "meaning": "존경했다"
          },
          {
            "word": "test",
            "meaning": "시험"
          },
          {
            "word": "teacher",
            "meaning": "선생님"
          },
          {
            "word": "branch",
            "meaning": "지점"
          },
          {
            "word": "bank",
            "meaning": "은행"
          },
          {
            "word": "foreign",
            "meaning": "외국의"
          },
          {
            "word": "city",
            "meaning": "도시"
          },
          {
            "word": "customers",
            "meaning": "고객들"
          },
          {
            "word": "money",
            "meaning": "돈"
          },
          {
            "word": "diet",
            "meaning": "식단"
          },
          {
            "word": "recommends",
            "meaning": "권장하다"
          },
          {
            "word": "patients",
            "meaning": "환자들"
          },
          {
            "word": "strict",
            "meaning": "엄격한"
          },
          {
            "word": "followed",
            "meaning": "따랐다"
          },
          {
            "word": "improve",
            "meaning": "향상시키다"
          },
          {
            "word": "health",
            "meaning": "건강"
          },
          {
            "word": "doctor",
            "meaning": "의사"
          },
          {
            "word": "easily",
            "meaning": "쉽게"
          },
          {
            "word": "practiced",
            "meaning": "연습했다"
          },
          {
            "word": "players",
            "meaning": "선수들"
          },
          {
            "word": "game",
            "meaning": "게임"
          },
          {
            "word": "skills",
            "meaning": "기술들"
          },
          {
            "word": "defeated",
            "meaning": "패배했다"
          },
          {
            "word": "team",
            "meaning": "팀"
          },
          {
            "word": "insisted",
            "meaning": "주장했다"
          },
          {
            "word": "break",
            "meaning": "휴식"
          },
          {
            "word": "energy",
            "meaning": "에너지"
          },
          {
            "word": "take",
            "meaning": "취하다"
          },
          {
            "word": "restore",
            "meaning": "회복하다"
          },
          {
            "word": "his",
            "meaning": "그의"
          }
        ]
      }
    ]
  },
  {
    "id": "05",
    "name": "[Unit 05] 능동태 vs. 수동태",
    "points": [
      {
        "id": "11",
        "name": "Point 11: 동사의 태는 주어와의 의미 관계를 파악하라!",
        "sentences": [
          "Many wild forests are [destroying / being destroyed] by large fires. Preventing fires can help save them.",
          "Robots are used to [build / building] cars in the factory. They are able to assemble parts with their arms.",
          "In this game, rules are [learned / learning] through experience rather than books.",
          "Around 100 AD, the general's army [conquered / was conquered] all of Europe for the first time.",
          "For years, dogs have [kept / been kept] as loyal friends by families who regard them as smart and brave.",
          "James wasn't used to [driving / drive] trucks when he first moved to the farm, but after some time, he got skilled.",
          "Noise can [force / be forced] the baby to wake up, which makes it more stressful to calm down.",
          "The famous old actor [believed / was believed] to have been looking for another role in a movie in May.",
          "The Victoria Era [named / was named] the great age of the British Empire because of the strong queen.",
          "Hahoe Folk Village in Korea, which has [listed / been listed] as a UNESCO World Heritage, is well known for its preservation of traditional houses.",
          "Students (tell) to bring a lunch box including water and snacks.",
          "Tourists (show) maps and brochures of the city, usually by the tour guides.",
          "Analysis has shown that drinking green tea which (include) at least 50 mg of caffeine has good results on focus.",
          "Experiments are proving that sleeping in too bright a room (ruin) eye health for us.",
          "The librarian arranges the books which are returned from students every day by title."
        ],
        "vocab": [
          {
            "word": "save",
            "meaning": "구하다"
          },
          {
            "word": "forests",
            "meaning": "숲들"
          },
          {
            "word": "wild",
            "meaning": "야생의"
          },
          {
            "word": "preventing",
            "meaning": "예방하는 것"
          },
          {
            "word": "fires",
            "meaning": "화재들"
          },
          {
            "word": "large",
            "meaning": "큰"
          },
          {
            "word": "parts",
            "meaning": "부품들"
          },
          {
            "word": "with",
            "meaning": "~로"
          },
          {
            "word": "factory",
            "meaning": "공장"
          },
          {
            "word": "in",
            "meaning": "~에서"
          },
          {
            "word": "cars",
            "meaning": "자동차들"
          },
          {
            "word": "arms",
            "meaning": "팔들"
          },
          {
            "word": "robots",
            "meaning": "로봇들"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "assemble",
            "meaning": "조립하다"
          },
          {
            "word": "rules",
            "meaning": "규칙들"
          },
          {
            "word": "are",
            "meaning": "이다"
          },
          {
            "word": "game",
            "meaning": "게임"
          },
          {
            "word": "books",
            "meaning": "책들"
          },
          {
            "word": "this",
            "meaning": "이"
          },
          {
            "word": "experience",
            "meaning": "경험"
          },
          {
            "word": "ad",
            "meaning": "기원후"
          },
          {
            "word": "generals",
            "meaning": "장군의"
          },
          {
            "word": "europe",
            "meaning": "유럽"
          },
          {
            "word": "dogs",
            "meaning": "개들"
          },
          {
            "word": "brave",
            "meaning": "용감한"
          },
          {
            "word": "years",
            "meaning": "년"
          },
          {
            "word": "loyal",
            "meaning": "충실한"
          },
          {
            "word": "friends",
            "meaning": "친구들"
          },
          {
            "word": "regard",
            "meaning": "여기다"
          },
          {
            "word": "smart",
            "meaning": "똑똑한"
          },
          {
            "word": "families",
            "meaning": "가족들"
          },
          {
            "word": "moved",
            "meaning": "이동했다"
          },
          {
            "word": "trucks",
            "meaning": "트럭들"
          },
          {
            "word": "skilled",
            "meaning": "숙련된"
          },
          {
            "word": "time",
            "meaning": "시간"
          },
          {
            "word": "farm",
            "meaning": "농장"
          },
          {
            "word": "james",
            "meaning": "제임스"
          },
          {
            "word": "stressful",
            "meaning": "스트레스가 많은"
          },
          {
            "word": "calm",
            "meaning": "진정시키다"
          },
          {
            "word": "wake",
            "meaning": "깨다"
          },
          {
            "word": "noise",
            "meaning": "소음"
          },
          {
            "word": "down",
            "meaning": "아래로"
          },
          {
            "word": "baby",
            "meaning": "아기"
          },
          {
            "word": "old",
            "meaning": "늙은"
          },
          {
            "word": "looking",
            "meaning": "찾는"
          },
          {
            "word": "may",
            "meaning": "5월"
          },
          {
            "word": "movie",
            "meaning": "영화"
          },
          {
            "word": "role",
            "meaning": "역할"
          },
          {
            "word": "actor",
            "meaning": "배우"
          },
          {
            "word": "famous",
            "meaning": "유명한"
          },
          {
            "word": "empire",
            "meaning": "제국"
          },
          {
            "word": "strong",
            "meaning": "강한"
          },
          {
            "word": "british",
            "meaning": "영국의"
          },
          {
            "word": "era",
            "meaning": "시대"
          },
          {
            "word": "queen",
            "meaning": "여왕"
          },
          {
            "word": "victoria",
            "meaning": "빅토리아"
          },
          {
            "word": "village",
            "meaning": "마을"
          },
          {
            "word": "folk",
            "meaning": "민속"
          },
          {
            "word": "preservation",
            "meaning": "보존"
          },
          {
            "word": "hahoe",
            "meaning": "하회"
          },
          {
            "word": "traditional",
            "meaning": "전통적인"
          },
          {
            "word": "houses",
            "meaning": "집들"
          },
          {
            "word": "korea",
            "meaning": "한국"
          },
          {
            "word": "known",
            "meaning": "알려진"
          },
          {
            "word": "well",
            "meaning": "잘"
          },
          {
            "word": "bring",
            "meaning": "가져오다"
          },
          {
            "word": "water",
            "meaning": "물"
          },
          {
            "word": "tell",
            "meaning": "말하다"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "box",
            "meaning": "상자"
          },
          {
            "word": "snacks",
            "meaning": "간식들"
          },
          {
            "word": "lunch",
            "meaning": "점심"
          },
          {
            "word": "maps",
            "meaning": "지도들"
          },
          {
            "word": "tourists",
            "meaning": "관광객들"
          },
          {
            "word": "brochures",
            "meaning": "브로셔들"
          },
          {
            "word": "show",
            "meaning": "보여주다"
          },
          {
            "word": "city",
            "meaning": "도시"
          },
          {
            "word": "by",
            "meaning": "~에 의해"
          },
          {
            "word": "of",
            "meaning": "~의"
          },
          {
            "word": "guides",
            "meaning": "가이드들"
          },
          {
            "word": "tour",
            "meaning": "투어"
          },
          {
            "word": "shown",
            "meaning": "보여진"
          },
          {
            "word": "tea",
            "meaning": "차"
          },
          {
            "word": "include",
            "meaning": "포함하다"
          },
          {
            "word": "drinking",
            "meaning": "마시는 것"
          },
          {
            "word": "good",
            "meaning": "좋은"
          },
          {
            "word": "mg",
            "meaning": "밀리그램"
          },
          {
            "word": "results",
            "meaning": "결과들"
          },
          {
            "word": "analysis",
            "meaning": "분석"
          },
          {
            "word": "caffeine",
            "meaning": "카페인"
          },
          {
            "word": "green",
            "meaning": "녹색"
          },
          {
            "word": "focus",
            "meaning": "집중"
          },
          {
            "word": "bright",
            "meaning": "밝은"
          },
          {
            "word": "proving",
            "meaning": "증명하는"
          },
          {
            "word": "eye",
            "meaning": "눈"
          },
          {
            "word": "ruin",
            "meaning": "망치다"
          },
          {
            "word": "room",
            "meaning": "방"
          },
          {
            "word": "experiments",
            "meaning": "실험들"
          },
          {
            "word": "sleeping",
            "meaning": "자는 것"
          },
          {
            "word": "title",
            "meaning": "제목"
          },
          {
            "word": "day",
            "meaning": "날"
          },
          {
            "word": "librarian",
            "meaning": "사서"
          },
          {
            "word": "returned",
            "meaning": "반납된"
          },
          {
            "word": "arranges",
            "meaning": "배열하다"
          }
        ]
      },
      {
        "id": "12",
        "name": "Point 12: to부정사/동명사의 태는 의미상 주어부터 찾아라!",
        "sentences": [
          "Honestly, I didn't want him to [choose / be chosen] me as his partner because we haven't been friendly for so long.",
          "You should offer kids lots of toys to prevent them from [disappointing / being disappointed].",
          "This new rule asks for your car number to [print / to be printed] on a parking ticket.",
          "The strict law allows victims to [protect / be protected] without showing their faces as part of victim safety measures.",
          "Dogs are incredibly good at [remembering / being remembered] smells they've sniffed before.",
          "Sarah suffered from height phobia as a girl. But she has overcome fear by [climbing / being climbed] mountains with small groups first.",
          "The movie stars are nervously waiting for calling as winners at the grand festival.",
          "The strong wind that blew yesterday caused more than 20 boats to be damaged their sails in the harbor."
        ],
        "vocab": [
          {
            "word": "him",
            "meaning": "그를"
          },
          {
            "word": "honestly",
            "meaning": "솔직히"
          },
          {
            "word": "as",
            "meaning": "~로서"
          },
          {
            "word": "want",
            "meaning": "원하다"
          },
          {
            "word": "friendly",
            "meaning": "친근한"
          },
          {
            "word": "his",
            "meaning": "그의"
          },
          {
            "word": "partner",
            "meaning": "파트너"
          },
          {
            "word": "offer",
            "meaning": "제공하다"
          },
          {
            "word": "toys",
            "meaning": "장난감들"
          },
          {
            "word": "kids",
            "meaning": "아이들"
          },
          {
            "word": "rule",
            "meaning": "규칙"
          },
          {
            "word": "ticket",
            "meaning": "티켓"
          },
          {
            "word": "your",
            "meaning": "너의"
          },
          {
            "word": "parking",
            "meaning": "주차"
          },
          {
            "word": "number",
            "meaning": "번호"
          },
          {
            "word": "car",
            "meaning": "자동차"
          },
          {
            "word": "asks",
            "meaning": "요청하다"
          },
          {
            "word": "law",
            "meaning": "법"
          },
          {
            "word": "faces",
            "meaning": "얼굴들"
          },
          {
            "word": "showing",
            "meaning": "보여주는 것"
          },
          {
            "word": "safety",
            "meaning": "안전"
          },
          {
            "word": "strict",
            "meaning": "엄격한"
          },
          {
            "word": "measures",
            "meaning": "조치들"
          },
          {
            "word": "victims",
            "meaning": "피해자들"
          },
          {
            "word": "victim",
            "meaning": "피해자"
          },
          {
            "word": "sniffed",
            "meaning": "냄새 맡은"
          },
          {
            "word": "dogs",
            "meaning": "개들"
          },
          {
            "word": "smells",
            "meaning": "냄새들"
          },
          {
            "word": "incredibly",
            "meaning": "믿을 수 없을 정도로"
          },
          {
            "word": "height",
            "meaning": "높이"
          },
          {
            "word": "fear",
            "meaning": "두려움"
          },
          {
            "word": "sarah",
            "meaning": "사라"
          },
          {
            "word": "girl",
            "meaning": "소녀"
          },
          {
            "word": "phobia",
            "meaning": "공포증"
          },
          {
            "word": "suffered",
            "meaning": "고통받았다"
          },
          {
            "word": "she",
            "meaning": "그녀"
          },
          {
            "word": "groups",
            "meaning": "그룹들"
          },
          {
            "word": "from",
            "meaning": "~로부터"
          },
          {
            "word": "mountains",
            "meaning": "산들"
          },
          {
            "word": "overcome",
            "meaning": "극복하다"
          },
          {
            "word": "stars",
            "meaning": "스타들"
          },
          {
            "word": "calling",
            "meaning": "부르는 것"
          },
          {
            "word": "waiting",
            "meaning": "기다리는"
          },
          {
            "word": "nervously",
            "meaning": "초조하게"
          },
          {
            "word": "movie",
            "meaning": "영화"
          },
          {
            "word": "festival",
            "meaning": "축제"
          },
          {
            "word": "grand",
            "meaning": "웅장한"
          },
          {
            "word": "for",
            "meaning": "~을 위해"
          },
          {
            "word": "blew",
            "meaning": "불었다"
          },
          {
            "word": "wind",
            "meaning": "바람"
          },
          {
            "word": "strong",
            "meaning": "강한"
          },
          {
            "word": "boats",
            "meaning": "배들"
          },
          {
            "word": "sails",
            "meaning": "돛들"
          },
          {
            "word": "harbor",
            "meaning": "항구"
          },
          {
            "word": "yesterday",
            "meaning": "어제"
          },
          {
            "word": "caused",
            "meaning": "야기했다"
          },
          {
            "word": "damaged",
            "meaning": "손상된"
          }
        ]
      }
    ]
  },
  {
    "id": "06",
    "name": "[Unit 06] 분사의 능동 vs. 수동",
    "points": [
      {
        "id": "13",
        "name": "Point 13: 수식받는 명사와의 의미 관계를 파악하라!",
        "sentences": [
          "At about 9 a.m., a woman [carrying / carried] a bag of a luxury brand left the shop and called a taxi.",
          "The castle [covering / covered] with white snow looks as if it's been moved from a fairy tale.",
          "According to the report, 80 percent of animals [hunted / hunting] by lions escape, but they may get serious wounds.",
          "Dr. Smith has published papers [proved / proving] that daily exercise improves heart health, mood, and sleep.",
          "A rule [banned / banning] the amount of money a person could spend was enacted.",
          "Here, dressed in a suit and a tie, was a old gentleman [reading / read] his newspaper with deep interest.",
          "Plants [growing / grown] in dry deserts are often stronger than similar types living in wet jungles.",
          "Students [searching / searched] for methods to study faster often choose to use online lectures.",
          "Anyone remaining in the building after 10 p.m. will be considered an intruder and will be reported.",
          "By 1900, America had more workers producing in factories than in fields."
        ],
        "vocab": [
          {
            "word": "taxi",
            "meaning": "택시"
          },
          {
            "word": "shop",
            "meaning": "가게"
          },
          {
            "word": "brand",
            "meaning": "브랜드"
          },
          {
            "word": "am",
            "meaning": "오전"
          },
          {
            "word": "called",
            "meaning": "불렀다"
          },
          {
            "word": "woman",
            "meaning": "여자"
          },
          {
            "word": "left",
            "meaning": "떠났다"
          },
          {
            "word": "luxury",
            "meaning": "럭셔리"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "bag",
            "meaning": "가방"
          },
          {
            "word": "snow",
            "meaning": "눈"
          },
          {
            "word": "with",
            "meaning": "~와 함께"
          },
          {
            "word": "tale",
            "meaning": "이야기"
          },
          {
            "word": "castle",
            "meaning": "성"
          },
          {
            "word": "moved",
            "meaning": "옮겨진"
          },
          {
            "word": "fairy",
            "meaning": "요정"
          },
          {
            "word": "white",
            "meaning": "흰"
          },
          {
            "word": "report",
            "meaning": "보고서"
          },
          {
            "word": "get",
            "meaning": "얻다"
          },
          {
            "word": "serious",
            "meaning": "심각한"
          },
          {
            "word": "escape",
            "meaning": "탈출하다"
          },
          {
            "word": "animals",
            "meaning": "동물들"
          },
          {
            "word": "lions",
            "meaning": "사자들"
          },
          {
            "word": "wounds",
            "meaning": "상처들"
          },
          {
            "word": "sleep",
            "meaning": "수면"
          },
          {
            "word": "papers",
            "meaning": "논문들"
          },
          {
            "word": "published",
            "meaning": "출판했다"
          },
          {
            "word": "daily",
            "meaning": "매일의"
          },
          {
            "word": "mood",
            "meaning": "기분"
          },
          {
            "word": "health",
            "meaning": "건강"
          },
          {
            "word": "exercise",
            "meaning": "운동"
          },
          {
            "word": "dr",
            "meaning": "박사"
          },
          {
            "word": "smith",
            "meaning": "스미스"
          },
          {
            "word": "improves",
            "meaning": "향상시키다"
          },
          {
            "word": "heart",
            "meaning": "심장"
          },
          {
            "word": "rule",
            "meaning": "규칙"
          },
          {
            "word": "enacted",
            "meaning": "제정되었다"
          },
          {
            "word": "spend",
            "meaning": "쓰다"
          },
          {
            "word": "person",
            "meaning": "사람"
          },
          {
            "word": "money",
            "meaning": "돈"
          },
          {
            "word": "amount",
            "meaning": "양"
          },
          {
            "word": "old",
            "meaning": "늙은"
          },
          {
            "word": "suit",
            "meaning": "정장"
          },
          {
            "word": "tie",
            "meaning": "넥타이"
          },
          {
            "word": "interest",
            "meaning": "흥미"
          },
          {
            "word": "gentleman",
            "meaning": "신사"
          },
          {
            "word": "newspaper",
            "meaning": "신문"
          },
          {
            "word": "deep",
            "meaning": "깊은"
          },
          {
            "word": "here",
            "meaning": "여기"
          },
          {
            "word": "dressed",
            "meaning": "옷을 입은"
          },
          {
            "word": "jungles",
            "meaning": "정글들"
          },
          {
            "word": "types",
            "meaning": "종류들"
          },
          {
            "word": "dry",
            "meaning": "건조한"
          },
          {
            "word": "wet",
            "meaning": "젖은"
          },
          {
            "word": "stronger",
            "meaning": "더 강한"
          },
          {
            "word": "plants",
            "meaning": "식물들"
          },
          {
            "word": "deserts",
            "meaning": "사막들"
          },
          {
            "word": "similar",
            "meaning": "비슷한"
          },
          {
            "word": "use",
            "meaning": "사용하다"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "methods",
            "meaning": "방법들"
          },
          {
            "word": "lectures",
            "meaning": "강의들"
          },
          {
            "word": "faster",
            "meaning": "더 빠른"
          },
          {
            "word": "online",
            "meaning": "온라인"
          },
          {
            "word": "choose",
            "meaning": "선택하다"
          },
          {
            "word": "study",
            "meaning": "공부하다"
          },
          {
            "word": "intruder",
            "meaning": "침입자"
          },
          {
            "word": "building",
            "meaning": "건물"
          },
          {
            "word": "remaining",
            "meaning": "남아있는"
          },
          {
            "word": "reported",
            "meaning": "보고될"
          },
          {
            "word": "anyone",
            "meaning": "누구든지"
          },
          {
            "word": "an",
            "meaning": "하나의"
          },
          {
            "word": "pm",
            "meaning": "오후"
          },
          {
            "word": "america",
            "meaning": "미국"
          },
          {
            "word": "fields",
            "meaning": "들판들"
          },
          {
            "word": "producing",
            "meaning": "생산하는"
          },
          {
            "word": "workers",
            "meaning": "노동자들"
          },
          {
            "word": "factories",
            "meaning": "공장들"
          }
        ]
      },
      {
        "id": "14",
        "name": "Point 14: 분사구문의 의미상 주어를 찾아라!",
        "sentences": [
          "When [serving / served] with cream sauce, pasta, and cheese, the meat from the lobster makes a great dish.",
          "She built her career in fashion design, [created / creating] clothes at low costs and selling them for high prices.",
          "More and more doctors say that sugar may be related to cancer, with recent studies [showing / shown] it damages the cells and blood.",
          "[Called / Calling] as \"the smartest genius in history,\" Albert Einstein is the physics prize winner in his field.",
          "[Built / Building] to satisfy the demand for a fast mode of travel, the train later connected to major European capitals.",
          "The other girl held her hand in front of her brother, [signaled / signaling] for him to stop there.",
          "Once a ticket passes its valid date, it often gets thrown away, sadly [lost / losing] its effect even if it's still clean.",
          "These smart phones can be a great tool to organize your schedule, helping you time to finish it without having to forget appointments.",
          "Entered the room, all students should sit down and wait for the teacher.",
          "Known that driving through the city was much more dangerous, we have often taken the subway."
        ],
        "vocab": [
          {
            "word": "lobster",
            "meaning": "랍스터"
          },
          {
            "word": "cheese",
            "meaning": "치즈"
          },
          {
            "word": "pasta",
            "meaning": "파스타"
          },
          {
            "word": "sauce",
            "meaning": "소스"
          },
          {
            "word": "dish",
            "meaning": "요리"
          },
          {
            "word": "cream",
            "meaning": "크림"
          },
          {
            "word": "meat",
            "meaning": "고기"
          },
          {
            "word": "great",
            "meaning": "훌륭한"
          },
          {
            "word": "fashion",
            "meaning": "패션"
          },
          {
            "word": "high",
            "meaning": "높은"
          },
          {
            "word": "selling",
            "meaning": "판매하는"
          },
          {
            "word": "her",
            "meaning": "그녀의"
          },
          {
            "word": "in",
            "meaning": "~에서"
          },
          {
            "word": "built",
            "meaning": "지었다"
          },
          {
            "word": "she",
            "meaning": "그녀"
          },
          {
            "word": "design",
            "meaning": "디자인"
          },
          {
            "word": "costs",
            "meaning": "비용"
          },
          {
            "word": "career",
            "meaning": "경력"
          },
          {
            "word": "clothes",
            "meaning": "옷"
          },
          {
            "word": "say",
            "meaning": "말하다"
          },
          {
            "word": "related",
            "meaning": "관련된"
          },
          {
            "word": "doctors",
            "meaning": "의사들"
          },
          {
            "word": "blood",
            "meaning": "혈액"
          },
          {
            "word": "damages",
            "meaning": "손상시키다"
          },
          {
            "word": "sugar",
            "meaning": "설탕"
          },
          {
            "word": "cells",
            "meaning": "세포들"
          },
          {
            "word": "recent",
            "meaning": "최근의"
          },
          {
            "word": "cancer",
            "meaning": "암"
          },
          {
            "word": "it",
            "meaning": "그것"
          },
          {
            "word": "genius",
            "meaning": "천재"
          },
          {
            "word": "history",
            "meaning": "역사"
          },
          {
            "word": "prize",
            "meaning": "상"
          },
          {
            "word": "field",
            "meaning": "분야"
          },
          {
            "word": "winner",
            "meaning": "수상자"
          },
          {
            "word": "albert",
            "meaning": "알버트"
          },
          {
            "word": "einstein",
            "meaning": "아인슈타인"
          },
          {
            "word": "smartest",
            "meaning": "가장 똑똑한"
          },
          {
            "word": "physics",
            "meaning": "물리학"
          },
          {
            "word": "train",
            "meaning": "기차"
          },
          {
            "word": "connected",
            "meaning": "연결되었다"
          },
          {
            "word": "fast",
            "meaning": "빠른"
          },
          {
            "word": "travel",
            "meaning": "여행"
          },
          {
            "word": "demand",
            "meaning": "수요"
          },
          {
            "word": "mode",
            "meaning": "방식"
          },
          {
            "word": "satisfy",
            "meaning": "만족시키다"
          },
          {
            "word": "capitals",
            "meaning": "수도들"
          },
          {
            "word": "european",
            "meaning": "유럽의"
          },
          {
            "word": "brother",
            "meaning": "남동생"
          },
          {
            "word": "him",
            "meaning": "그를"
          },
          {
            "word": "girl",
            "meaning": "소녀"
          },
          {
            "word": "there",
            "meaning": "거기서"
          },
          {
            "word": "held",
            "meaning": "잡았다"
          },
          {
            "word": "hand",
            "meaning": "손"
          },
          {
            "word": "stop",
            "meaning": "멈추다"
          },
          {
            "word": "ticket",
            "meaning": "티켓"
          },
          {
            "word": "clean",
            "meaning": "깨끗한"
          },
          {
            "word": "effect",
            "meaning": "효과"
          },
          {
            "word": "valid",
            "meaning": "유효한"
          },
          {
            "word": "sadly",
            "meaning": "슬프게도"
          },
          {
            "word": "tool",
            "meaning": "도구"
          },
          {
            "word": "appointments",
            "meaning": "약속들"
          },
          {
            "word": "helping",
            "meaning": "돕는"
          },
          {
            "word": "organize",
            "meaning": "정리하다"
          },
          {
            "word": "finish",
            "meaning": "끝내다"
          },
          {
            "word": "forget",
            "meaning": "잊다"
          },
          {
            "word": "schedule",
            "meaning": "일정"
          },
          {
            "word": "phones",
            "meaning": "전화기들"
          },
          {
            "word": "smart",
            "meaning": "똑똑한"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "sit",
            "meaning": "앉다"
          },
          {
            "word": "wait",
            "meaning": "기다리다"
          },
          {
            "word": "room",
            "meaning": "방"
          },
          {
            "word": "entered",
            "meaning": "들어왔다"
          },
          {
            "word": "down",
            "meaning": "아래로"
          },
          {
            "word": "for",
            "meaning": "~을 위해"
          },
          {
            "word": "teacher",
            "meaning": "선생님"
          },
          {
            "word": "often",
            "meaning": "종종"
          },
          {
            "word": "subway",
            "meaning": "지하철"
          },
          {
            "word": "much",
            "meaning": "매우"
          },
          {
            "word": "dangerous",
            "meaning": "위험한"
          },
          {
            "word": "city",
            "meaning": "도시"
          },
          {
            "word": "driving",
            "meaning": "운전하는 것"
          },
          {
            "word": "known",
            "meaning": "알려진"
          },
          {
            "word": "taken",
            "meaning": "탔다"
          }
        ]
      },
      {
        "id": "15",
        "name": "Point 15: 감정 동사의 의미상 주어를 찾아라!",
        "sentences": [
          "Some of the strange behaviors of birds are [amusing / amused]. They are very much like dancers.",
          "When you visit one of these museums, you will be [pleasing / pleased] at the size and the variety of arts you can see.",
          "The singer's performance on classic songs kept the crowd [moved / moving] from start to finish.",
          "Traffic jam can be very [annoying / annoyed] for drivers who want to get to work quickly.",
          "Students in the class were [shocking / shocked] to hear a boy break the window and run away suddenly from the school.",
          "The ending of the movie is truly (disappoint).",
          "One of the main complaints of young readers is, \"The book is (confuse).\"",
          "In the first month after the rules of the game were made, there were few players (satisfy) with it.",
          "The writer considered losing his notes during the travel (depress).",
          "The audience were extremely (bore) during the long speech."
        ],
        "vocab": [
          {
            "word": "strange",
            "meaning": "이상한"
          },
          {
            "word": "dancers",
            "meaning": "댄서들"
          },
          {
            "word": "behaviors",
            "meaning": "행동들"
          },
          {
            "word": "birds",
            "meaning": "새들"
          },
          {
            "word": "see",
            "meaning": "보다"
          },
          {
            "word": "variety",
            "meaning": "다양성"
          },
          {
            "word": "arts",
            "meaning": "예술들"
          },
          {
            "word": "visit",
            "meaning": "방문하다"
          },
          {
            "word": "museums",
            "meaning": "박물관들"
          },
          {
            "word": "size",
            "meaning": "크기"
          },
          {
            "word": "performance",
            "meaning": "공연"
          },
          {
            "word": "singers",
            "meaning": "가수들"
          },
          {
            "word": "songs",
            "meaning": "노래들"
          },
          {
            "word": "finish",
            "meaning": "끝내다"
          },
          {
            "word": "crowd",
            "meaning": "군중"
          },
          {
            "word": "classic",
            "meaning": "클래식"
          },
          {
            "word": "start",
            "meaning": "시작"
          },
          {
            "word": "quickly",
            "meaning": "빨리"
          },
          {
            "word": "get",
            "meaning": "얻다"
          },
          {
            "word": "work",
            "meaning": "일"
          },
          {
            "word": "jam",
            "meaning": "교통혼잡"
          },
          {
            "word": "want",
            "meaning": "원하다"
          },
          {
            "word": "drivers",
            "meaning": "운전자들"
          },
          {
            "word": "traffic",
            "meaning": "교통"
          },
          {
            "word": "class",
            "meaning": "수업"
          },
          {
            "word": "window",
            "meaning": "창문"
          },
          {
            "word": "break",
            "meaning": "깨뜨리다"
          },
          {
            "word": "in",
            "meaning": "~에서"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "run",
            "meaning": "달리다"
          },
          {
            "word": "school",
            "meaning": "학교"
          },
          {
            "word": "away",
            "meaning": "멀리"
          },
          {
            "word": "boy",
            "meaning": "소년"
          },
          {
            "word": "suddenly",
            "meaning": "갑자기"
          },
          {
            "word": "hear",
            "meaning": "듣다"
          },
          {
            "word": "from",
            "meaning": "~로부터"
          },
          {
            "word": "is",
            "meaning": "이다"
          },
          {
            "word": "ending",
            "meaning": "결말"
          },
          {
            "word": "disappoint",
            "meaning": "실망시키다"
          },
          {
            "word": "movie",
            "meaning": "영화"
          },
          {
            "word": "confuse",
            "meaning": "혼란스럽게 하다"
          },
          {
            "word": "young",
            "meaning": "젊은"
          },
          {
            "word": "main",
            "meaning": "주요한"
          },
          {
            "word": "readers",
            "meaning": "독자들"
          },
          {
            "word": "complaints",
            "meaning": "불만들"
          },
          {
            "word": "book",
            "meaning": "책"
          },
          {
            "word": "few",
            "meaning": "거의 없는"
          },
          {
            "word": "made",
            "meaning": "만들어진"
          },
          {
            "word": "rules",
            "meaning": "규칙들"
          },
          {
            "word": "with",
            "meaning": "~와"
          },
          {
            "word": "players",
            "meaning": "선수들"
          },
          {
            "word": "game",
            "meaning": "게임"
          },
          {
            "word": "month",
            "meaning": "달"
          },
          {
            "word": "satisfy",
            "meaning": "만족시키다"
          },
          {
            "word": "notes",
            "meaning": "메모들"
          },
          {
            "word": "losing",
            "meaning": "잃어버리는 것"
          },
          {
            "word": "depress",
            "meaning": "우울하게 하다"
          },
          {
            "word": "travel",
            "meaning": "여행"
          },
          {
            "word": "writer",
            "meaning": "작가"
          },
          {
            "word": "audience",
            "meaning": "청중"
          },
          {
            "word": "long",
            "meaning": "긴"
          },
          {
            "word": "bore",
            "meaning": "지루하게 하다"
          },
          {
            "word": "speech",
            "meaning": "연설"
          }
        ]
      }
    ]
  },
  {
    "id": "07",
    "name": "[Unit 07] 동사와 준동사",
    "points": [
      {
        "id": "16",
        "name": "Point 16: 동사부터 찾아라!",
        "sentences": [
          "[Making / Make] your room clean in spring season is one good habit for your life.",
          "Our eyes [send / sending] images, colors, and light signals to keep us aware of visual changes.",
          "[Not sleeping / sleep] enough time for a whole week can ruin a person's mood and body condition.",
          "The goal of the Green Club is [save / to save] all trees of the park together to work for nature and beauty.",
          "You don't have to be a math genius [solves / to solve] your own problem.",
          "Papers prove that students who diligently read for ten minutes at least twice a day [get / getting] higher grades than students who are lazy.",
          "But it has never had so much power as it [did / was] in a stadium in South Korea, being played by a soccer player named Son.",
          "Self-confidence grows when you believe that you can finish the tasks given to you.",
          "The woman who buys more than she is asked for will soon be asked for more than she buys.",
          "She checks the map much more often when driving than when walking."
        ],
        "vocab": [
          {
            "word": "season",
            "meaning": "계절"
          },
          {
            "word": "clean",
            "meaning": "깨끗한"
          },
          {
            "word": "habit",
            "meaning": "습관"
          },
          {
            "word": "good",
            "meaning": "좋은"
          },
          {
            "word": "room",
            "meaning": "방"
          },
          {
            "word": "life",
            "meaning": "삶"
          },
          {
            "word": "spring",
            "meaning": "봄"
          },
          {
            "word": "visual",
            "meaning": "시각적인"
          },
          {
            "word": "signals",
            "meaning": "신호들"
          },
          {
            "word": "eyes",
            "meaning": "눈들"
          },
          {
            "word": "images",
            "meaning": "이미지들"
          },
          {
            "word": "aware",
            "meaning": "알고 있는"
          },
          {
            "word": "changes",
            "meaning": "변화들"
          },
          {
            "word": "light",
            "meaning": "빛"
          },
          {
            "word": "of",
            "meaning": "~의"
          },
          {
            "word": "colors",
            "meaning": "색깔들"
          },
          {
            "word": "condition",
            "meaning": "상태"
          },
          {
            "word": "week",
            "meaning": "주"
          },
          {
            "word": "mood",
            "meaning": "기분"
          },
          {
            "word": "persons",
            "meaning": "사람의"
          },
          {
            "word": "ruin",
            "meaning": "망치다"
          },
          {
            "word": "body",
            "meaning": "몸"
          },
          {
            "word": "whole",
            "meaning": "전체의"
          },
          {
            "word": "club",
            "meaning": "클럽"
          },
          {
            "word": "nature",
            "meaning": "자연"
          },
          {
            "word": "trees",
            "meaning": "나무들"
          },
          {
            "word": "park",
            "meaning": "공원"
          },
          {
            "word": "goal",
            "meaning": "목표"
          },
          {
            "word": "beauty",
            "meaning": "아름다움"
          },
          {
            "word": "green",
            "meaning": "녹색"
          },
          {
            "word": "genius",
            "meaning": "천재"
          },
          {
            "word": "math",
            "meaning": "수학"
          },
          {
            "word": "problem",
            "meaning": "문제"
          },
          {
            "word": "have",
            "meaning": "가지다"
          },
          {
            "word": "twice",
            "meaning": "두 번"
          },
          {
            "word": "day",
            "meaning": "날"
          },
          {
            "word": "papers",
            "meaning": "논문들"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "ten",
            "meaning": "10"
          },
          {
            "word": "lazy",
            "meaning": "게으른"
          },
          {
            "word": "prove",
            "meaning": "증명하다"
          },
          {
            "word": "diligently",
            "meaning": "부지런히"
          },
          {
            "word": "higher",
            "meaning": "더 높은"
          },
          {
            "word": "grades",
            "meaning": "성적들"
          },
          {
            "word": "read",
            "meaning": "읽다"
          },
          {
            "word": "stadium",
            "meaning": "경기장"
          },
          {
            "word": "soccer",
            "meaning": "축구"
          },
          {
            "word": "player",
            "meaning": "선수"
          },
          {
            "word": "power",
            "meaning": "힘"
          },
          {
            "word": "korea",
            "meaning": "한국"
          },
          {
            "word": "played",
            "meaning": "경기된"
          },
          {
            "word": "south",
            "meaning": "남쪽"
          },
          {
            "word": "son",
            "meaning": "손"
          },
          {
            "word": "grows",
            "meaning": "자라다"
          },
          {
            "word": "finish",
            "meaning": "끝내다"
          },
          {
            "word": "given",
            "meaning": "주어진"
          },
          {
            "word": "selfconfidence",
            "meaning": "자신감"
          },
          {
            "word": "can",
            "meaning": "할 수 있다"
          },
          {
            "word": "believe",
            "meaning": "믿다"
          },
          {
            "word": "tasks",
            "meaning": "과제들"
          },
          {
            "word": "she",
            "meaning": "그녀"
          },
          {
            "word": "buys",
            "meaning": "사다"
          },
          {
            "word": "woman",
            "meaning": "여자"
          },
          {
            "word": "asked",
            "meaning": "요청받은"
          },
          {
            "word": "checks",
            "meaning": "확인하다"
          },
          {
            "word": "map",
            "meaning": "지도"
          },
          {
            "word": "walking",
            "meaning": "걷는 것"
          },
          {
            "word": "driving",
            "meaning": "운전하는 것"
          }
        ]
      },
      {
        "id": "17",
        "name": "Point 17: 동사별로 취하는 목적어 형태를 알아두라!",
        "sentences": [
          "I plan to go abroad, but I don't plan to put off [to learn / learning] my English skills.",
          "You will never mind [helping / to help] the poor people even if it's costly. What you will mind is not helping them.",
          "The captain promised that [trying to win / winning] the next game would be a main goal.",
          "As my travel was restricted to three days, I felt that I could not afford [to visit / visiting] museums.",
          "We have considered [to buy / buying] new chairs and desks for our office room.",
          "A hiker stopped [taking / to take] a picture of a flower hidden under a rock, but he was warned by the guide for walking \"slowly.\"",
          "It is said that the politicians avoided [to meet / meeting] citizens about the tax issue due to the vote.",
          "How can we imagine quitting ourselves from using smart phones and pads on a weekly basis?",
          "Travelers tend to expect to see beautiful scenery from their hotels even after they pay less.",
          "The parents do not find it easy to handle a demand of the child."
        ],
        "vocab": [
          {
            "word": "put",
            "meaning": "넣다"
          },
          {
            "word": "abroad",
            "meaning": "해외로"
          },
          {
            "word": "go",
            "meaning": "가다"
          },
          {
            "word": "skills",
            "meaning": "기술들"
          },
          {
            "word": "plan",
            "meaning": "계획하다"
          },
          {
            "word": "off",
            "meaning": "떨어져"
          },
          {
            "word": "english",
            "meaning": "영어"
          },
          {
            "word": "them",
            "meaning": "그들"
          },
          {
            "word": "helping",
            "meaning": "돕는 것"
          },
          {
            "word": "people",
            "meaning": "사람들"
          },
          {
            "word": "costly",
            "meaning": "비싼"
          },
          {
            "word": "poor",
            "meaning": "가난한"
          },
          {
            "word": "mind",
            "meaning": "꺼리다"
          },
          {
            "word": "main",
            "meaning": "주요한"
          },
          {
            "word": "captain",
            "meaning": "주장"
          },
          {
            "word": "next",
            "meaning": "다음의"
          },
          {
            "word": "game",
            "meaning": "게임"
          },
          {
            "word": "goal",
            "meaning": "목표"
          },
          {
            "word": "promised",
            "meaning": "약속했다"
          },
          {
            "word": "restricted",
            "meaning": "제한된"
          },
          {
            "word": "museums",
            "meaning": "박물관들"
          },
          {
            "word": "travel",
            "meaning": "여행"
          },
          {
            "word": "days",
            "meaning": "일"
          },
          {
            "word": "three",
            "meaning": "3"
          },
          {
            "word": "office",
            "meaning": "사무실"
          },
          {
            "word": "considered",
            "meaning": "생각했다"
          },
          {
            "word": "new",
            "meaning": "새로운"
          },
          {
            "word": "room",
            "meaning": "방"
          },
          {
            "word": "chairs",
            "meaning": "의자들"
          },
          {
            "word": "desks",
            "meaning": "책상들"
          },
          {
            "word": "for",
            "meaning": "~을 위해"
          },
          {
            "word": "guide",
            "meaning": "가이드"
          },
          {
            "word": "under",
            "meaning": "아래에"
          },
          {
            "word": "hidden",
            "meaning": "숨겨진"
          },
          {
            "word": "slowly",
            "meaning": "천천히"
          },
          {
            "word": "flower",
            "meaning": "꽃"
          },
          {
            "word": "hiker",
            "meaning": "등산객"
          },
          {
            "word": "warned",
            "meaning": "경고받았다"
          },
          {
            "word": "rock",
            "meaning": "바위"
          },
          {
            "word": "by",
            "meaning": "~에 의해"
          },
          {
            "word": "of",
            "meaning": "~의"
          },
          {
            "word": "walking",
            "meaning": "걷는 것"
          },
          {
            "word": "picture",
            "meaning": "사진"
          },
          {
            "word": "said",
            "meaning": "말했다"
          },
          {
            "word": "issue",
            "meaning": "문제"
          },
          {
            "word": "politicians",
            "meaning": "정치인들"
          },
          {
            "word": "avoided",
            "meaning": "피했다"
          },
          {
            "word": "tax",
            "meaning": "세금"
          },
          {
            "word": "vote",
            "meaning": "투표"
          },
          {
            "word": "citizens",
            "meaning": "시민들"
          },
          {
            "word": "weekly",
            "meaning": "매주의"
          },
          {
            "word": "quitting",
            "meaning": "그만두는 것"
          },
          {
            "word": "using",
            "meaning": "사용하는 것"
          },
          {
            "word": "phones",
            "meaning": "전화기들"
          },
          {
            "word": "pads",
            "meaning": "패드들"
          },
          {
            "word": "smart",
            "meaning": "똑똑한"
          },
          {
            "word": "imagine",
            "meaning": "상상하다"
          },
          {
            "word": "see",
            "meaning": "보다"
          },
          {
            "word": "expect",
            "meaning": "기대하다"
          },
          {
            "word": "less",
            "meaning": "덜"
          },
          {
            "word": "hotels",
            "meaning": "호텔들"
          },
          {
            "word": "pay",
            "meaning": "지불하다"
          },
          {
            "word": "beautiful",
            "meaning": "아름다운"
          },
          {
            "word": "travelers",
            "meaning": "여행자들"
          },
          {
            "word": "scenery",
            "meaning": "풍경"
          },
          {
            "word": "parents",
            "meaning": "부모님들"
          },
          {
            "word": "handle",
            "meaning": "다루다"
          },
          {
            "word": "find",
            "meaning": "찾다"
          },
          {
            "word": "child",
            "meaning": "아이"
          },
          {
            "word": "easy",
            "meaning": "쉬운"
          },
          {
            "word": "demand",
            "meaning": "요구"
          }
        ]
      },
      {
        "id": "18",
        "name": "Point 18: 목적격보어는 동사와 목적어를 동시에 고려하라!",
        "sentences": [
          "She heard a dog [to bark / barking / bark] from behind the closed doors.",
          "Many schools encourage students to read good books in order to help young students to [develop / developing / develop] minds.",
          "He found his bag [to break / break / broken] in his locker at the fitness center.",
          "When you are sick, your friends aren't able to focus well until they see you [smile / to smile / smiling] in the classroom.",
          "Because oil is lighter than water, it floats on the top and actually helps sea birds [stay / staying / to stay] dry.",
          "The smell of fresh bread makes people [to buy / buy / bought] more food in bakeries.",
          "You'll never get her [accept / accepted / to accept] your apology.",
          "Galileo didn't just see a lamp swing from a ceiling. He used that sight to help him understand how it moved.",
          "Drink enough water, or you'll have a hard time exercising at the gym and find yourself exhausted on the floor or bench.",
          "Warm-blooded land animals adapt their body heat to their surroundings, helping them live in cold winter.",
          "Citizens expected the park to be made in the middle of the city."
        ],
        "vocab": [
          {
            "word": "behind",
            "meaning": "뒤에"
          },
          {
            "word": "doors",
            "meaning": "문들"
          },
          {
            "word": "closed",
            "meaning": "닫힌"
          },
          {
            "word": "she",
            "meaning": "그녀"
          },
          {
            "word": "heard",
            "meaning": "들었다"
          },
          {
            "word": "dog",
            "meaning": "개"
          },
          {
            "word": "young",
            "meaning": "젊은"
          },
          {
            "word": "schools",
            "meaning": "학교들"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "good",
            "meaning": "좋은"
          },
          {
            "word": "books",
            "meaning": "책들"
          },
          {
            "word": "encourage",
            "meaning": "격려하다"
          },
          {
            "word": "help",
            "meaning": "돕다"
          },
          {
            "word": "read",
            "meaning": "읽다"
          },
          {
            "word": "minds",
            "meaning": "마음들"
          },
          {
            "word": "fitness",
            "meaning": "피트니스"
          },
          {
            "word": "in",
            "meaning": "~에서"
          },
          {
            "word": "found",
            "meaning": "발견했다"
          },
          {
            "word": "locker",
            "meaning": "사물함"
          },
          {
            "word": "center",
            "meaning": "센터"
          },
          {
            "word": "bag",
            "meaning": "가방"
          },
          {
            "word": "see",
            "meaning": "보다"
          },
          {
            "word": "sick",
            "meaning": "아픈"
          },
          {
            "word": "friends",
            "meaning": "친구들"
          },
          {
            "word": "classroom",
            "meaning": "교실"
          },
          {
            "word": "focus",
            "meaning": "집중하다"
          },
          {
            "word": "dry",
            "meaning": "마른"
          },
          {
            "word": "floats",
            "meaning": "뜨다"
          },
          {
            "word": "oil",
            "meaning": "기름"
          },
          {
            "word": "birds",
            "meaning": "새들"
          },
          {
            "word": "sea",
            "meaning": "바다"
          },
          {
            "word": "top",
            "meaning": "꼭대기"
          },
          {
            "word": "fresh",
            "meaning": "신선한"
          },
          {
            "word": "people",
            "meaning": "사람들"
          },
          {
            "word": "smell",
            "meaning": "냄새"
          },
          {
            "word": "bakeries",
            "meaning": "빵집들"
          },
          {
            "word": "bread",
            "meaning": "빵"
          },
          {
            "word": "food",
            "meaning": "음식"
          },
          {
            "word": "apology",
            "meaning": "사과"
          },
          {
            "word": "her",
            "meaning": "그녀를"
          },
          {
            "word": "lamp",
            "meaning": "램프"
          },
          {
            "word": "understand",
            "meaning": "이해하다"
          },
          {
            "word": "sight",
            "meaning": "광경"
          },
          {
            "word": "ceiling",
            "meaning": "천장"
          },
          {
            "word": "how",
            "meaning": "어떻게"
          },
          {
            "word": "moved",
            "meaning": "움직였다"
          },
          {
            "word": "swing",
            "meaning": "흔들리다"
          },
          {
            "word": "galileo",
            "meaning": "갈릴레오"
          },
          {
            "word": "bench",
            "meaning": "벤치"
          },
          {
            "word": "water",
            "meaning": "물"
          },
          {
            "word": "drink",
            "meaning": "마시다"
          },
          {
            "word": "exercising",
            "meaning": "운동하는 것"
          },
          {
            "word": "exhausted",
            "meaning": "기진맥진한"
          },
          {
            "word": "gym",
            "meaning": "체육관"
          },
          {
            "word": "floor",
            "meaning": "바닥"
          },
          {
            "word": "adapt",
            "meaning": "적응하다"
          },
          {
            "word": "helping",
            "meaning": "돕는"
          },
          {
            "word": "animals",
            "meaning": "동물들"
          },
          {
            "word": "warmblooded",
            "meaning": "온혈의"
          },
          {
            "word": "winter",
            "meaning": "겨울"
          },
          {
            "word": "land",
            "meaning": "육지"
          },
          {
            "word": "surroundings",
            "meaning": "환경"
          },
          {
            "word": "heat",
            "meaning": "열"
          },
          {
            "word": "live",
            "meaning": "살다"
          },
          {
            "word": "middle",
            "meaning": "중간"
          },
          {
            "word": "made",
            "meaning": "만들어진"
          },
          {
            "word": "expected",
            "meaning": "기대했다"
          },
          {
            "word": "city",
            "meaning": "도시"
          },
          {
            "word": "park",
            "meaning": "공원"
          },
          {
            "word": "citizens",
            "meaning": "시민들"
          }
        ]
      }
    ]
  },
  {
    "id": "08",
    "name": "[Unit 08] 병렬구조와 비교구문",
    "points": [
      {
        "id": "19",
        "name": "Point 19: 등위접속사+네모는 병렬구조를 묻는다!",
        "sentences": [
          "I reacted to my teacher's advice by opening my eyes wider and [to listen / listening] harder when I studied English.",
          "Stress not only forces you to feel pressure about a result but also [to reduce / reduces] efficiency in performance.",
          "The restaurant owners want diners to enjoy and [be / are] happy, just as they would at their own parties.",
          "Have you ever read a long book and not [understanding / understood] a sentence you read through?",
          "Stop worrying about what you can't do and (start) a plan now!",
          "When Tom was ten years old, his father hoped that he would quit gaming and (help) him in cleaning the house.",
          "They play fun games, meet new people, hang out drinking coffee, or (walk) around the park with friends.",
          "Kids like cartoons because the story of their heroes is not always simple and (invites) the viewers to imagine.",
          "Yoga helps us to decrease our level of stress and (maintain) a better state of mind.",
          "The topic they decide to discuss must not only be social issues, but also (be) very logically organized."
        ],
        "vocab": [
          {
            "word": "eyes",
            "meaning": "눈들"
          },
          {
            "word": "reacted",
            "meaning": "반응했다"
          },
          {
            "word": "teachers",
            "meaning": "선생님들"
          },
          {
            "word": "advice",
            "meaning": "조언"
          },
          {
            "word": "wider",
            "meaning": "더 넓게"
          },
          {
            "word": "harder",
            "meaning": "더 열심히"
          },
          {
            "word": "studied",
            "meaning": "공부했다"
          },
          {
            "word": "opening",
            "meaning": "여는 것"
          },
          {
            "word": "english",
            "meaning": "영어"
          },
          {
            "word": "forces",
            "meaning": "강요하다"
          },
          {
            "word": "efficiency",
            "meaning": "효율성"
          },
          {
            "word": "performance",
            "meaning": "수행"
          },
          {
            "word": "pressure",
            "meaning": "압박"
          },
          {
            "word": "stress",
            "meaning": "스트레스"
          },
          {
            "word": "about",
            "meaning": "~에 대해"
          },
          {
            "word": "feel",
            "meaning": "느끼다"
          },
          {
            "word": "result",
            "meaning": "결과"
          },
          {
            "word": "happy",
            "meaning": "행복한"
          },
          {
            "word": "diners",
            "meaning": "식사하는 사람들"
          },
          {
            "word": "restaurant",
            "meaning": "식당"
          },
          {
            "word": "enjoy",
            "meaning": "즐기다"
          },
          {
            "word": "parties",
            "meaning": "파티들"
          },
          {
            "word": "at",
            "meaning": "~에서"
          },
          {
            "word": "owners",
            "meaning": "주인들"
          },
          {
            "word": "book",
            "meaning": "책"
          },
          {
            "word": "read",
            "meaning": "읽다"
          },
          {
            "word": "sentence",
            "meaning": "문장"
          },
          {
            "word": "cant",
            "meaning": "할 수 없다"
          },
          {
            "word": "do",
            "meaning": "하다"
          },
          {
            "word": "plan",
            "meaning": "계획"
          },
          {
            "word": "worrying",
            "meaning": "걱정하는 것"
          },
          {
            "word": "start",
            "meaning": "시작하다"
          },
          {
            "word": "now",
            "meaning": "지금"
          },
          {
            "word": "quit",
            "meaning": "그만두다"
          },
          {
            "word": "him",
            "meaning": "그를"
          },
          {
            "word": "house",
            "meaning": "집"
          },
          {
            "word": "father",
            "meaning": "아버지"
          },
          {
            "word": "hoped",
            "meaning": "희망했다"
          },
          {
            "word": "cleaning",
            "meaning": "청소하는 것"
          },
          {
            "word": "tom",
            "meaning": "톰"
          },
          {
            "word": "ten",
            "meaning": "10"
          },
          {
            "word": "gaming",
            "meaning": "게임하는 것"
          },
          {
            "word": "help",
            "meaning": "돕다"
          },
          {
            "word": "people",
            "meaning": "사람들"
          },
          {
            "word": "play",
            "meaning": "놀다"
          },
          {
            "word": "around",
            "meaning": "주변에"
          },
          {
            "word": "fun",
            "meaning": "재미있는"
          },
          {
            "word": "drinking",
            "meaning": "마시는 것"
          },
          {
            "word": "walk",
            "meaning": "걷다"
          },
          {
            "word": "hang",
            "meaning": "어울리다"
          },
          {
            "word": "new",
            "meaning": "새로운"
          },
          {
            "word": "park",
            "meaning": "공원"
          },
          {
            "word": "friends",
            "meaning": "친구들"
          },
          {
            "word": "games",
            "meaning": "게임들"
          },
          {
            "word": "coffee",
            "meaning": "커피"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "meet",
            "meaning": "만나다"
          },
          {
            "word": "simple",
            "meaning": "간단한"
          },
          {
            "word": "cartoons",
            "meaning": "만화들"
          },
          {
            "word": "always",
            "meaning": "항상"
          },
          {
            "word": "like",
            "meaning": "좋아하다"
          },
          {
            "word": "story",
            "meaning": "이야기"
          },
          {
            "word": "their",
            "meaning": "그들의"
          },
          {
            "word": "viewers",
            "meaning": "시청자들"
          },
          {
            "word": "heroes",
            "meaning": "영웅들"
          },
          {
            "word": "invites",
            "meaning": "초대하다"
          },
          {
            "word": "kids",
            "meaning": "아이들"
          },
          {
            "word": "imagine",
            "meaning": "상상하다"
          },
          {
            "word": "yoga",
            "meaning": "요가"
          },
          {
            "word": "state",
            "meaning": "상태"
          },
          {
            "word": "decrease",
            "meaning": "줄이다"
          },
          {
            "word": "helps",
            "meaning": "돕다"
          },
          {
            "word": "level",
            "meaning": "수준"
          },
          {
            "word": "maintain",
            "meaning": "유지하다"
          },
          {
            "word": "mind",
            "meaning": "마음"
          },
          {
            "word": "social",
            "meaning": "사회적"
          },
          {
            "word": "organized",
            "meaning": "조직된"
          },
          {
            "word": "issues",
            "meaning": "이슈들"
          },
          {
            "word": "topic",
            "meaning": "주제"
          },
          {
            "word": "discuss",
            "meaning": "토론하다"
          },
          {
            "word": "decide",
            "meaning": "결정하다"
          },
          {
            "word": "logically",
            "meaning": "논리적으로"
          }
        ]
      },
      {
        "id": "20",
        "name": "Point 20: 비교구문의 종류별 의미와 표현에 주목하라!",
        "sentences": [
          "The hands are the [more / most] useful and highly complex part of the human body.",
          "The team lost a point... After the break, however, they worked [harder / hardest].",
          "Teachers found their students talking [much / more] with friends than with the teachers in the class.",
          "The more books we read, the [more smart / most smart] we are likely to be in answers to questions.",
          "Walking a dog to a park or river and throwing a ball instead of a stick are as fun as [play / playing] a game with friends!",
          "Public speaking is a acquired social skill. ... However, the way to get [much / very] smoother is to try.",
          "We work in a company where safety rules are not as [tight / tightly] as in other factories.",
          "There is a huge range of views on what the most important event was during the last year.",
          "She showed that she could be happy in Paris as bright as anyone else.",
          "These days, many students consider a good grade more valuable than making friends."
        ],
        "vocab": [
          {
            "word": "complex",
            "meaning": "복잡한"
          },
          {
            "word": "hands",
            "meaning": "손"
          },
          {
            "word": "useful",
            "meaning": "유용한"
          },
          {
            "word": "break",
            "meaning": "휴식"
          },
          {
            "word": "they",
            "meaning": "그들은"
          },
          {
            "word": "point",
            "meaning": "점수"
          },
          {
            "word": "worked",
            "meaning": "일했다"
          },
          {
            "word": "lost",
            "meaning": "잃었다"
          },
          {
            "word": "team",
            "meaning": "팀"
          },
          {
            "word": "class",
            "meaning": "수업"
          },
          {
            "word": "in",
            "meaning": "~에서"
          },
          {
            "word": "talking",
            "meaning": "말하는"
          },
          {
            "word": "teachers",
            "meaning": "선생님들"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "friends",
            "meaning": "친구들"
          },
          {
            "word": "books",
            "meaning": "책들"
          },
          {
            "word": "read",
            "meaning": "읽다"
          },
          {
            "word": "questions",
            "meaning": "질문들"
          },
          {
            "word": "answers",
            "meaning": "대답들"
          },
          {
            "word": "throwing",
            "meaning": "던지는 것"
          },
          {
            "word": "ball",
            "meaning": "공"
          },
          {
            "word": "stick",
            "meaning": "막대기"
          },
          {
            "word": "with",
            "meaning": "~와 함께"
          },
          {
            "word": "fun",
            "meaning": "재미있는"
          },
          {
            "word": "game",
            "meaning": "게임"
          },
          {
            "word": "walking",
            "meaning": "걷는 것"
          },
          {
            "word": "river",
            "meaning": "강"
          },
          {
            "word": "park",
            "meaning": "공원"
          },
          {
            "word": "dog",
            "meaning": "개"
          },
          {
            "word": "social",
            "meaning": "사회적"
          },
          {
            "word": "try",
            "meaning": "시도하다"
          },
          {
            "word": "acquired",
            "meaning": "습득된"
          },
          {
            "word": "public",
            "meaning": "공공의"
          },
          {
            "word": "speaking",
            "meaning": "말하기"
          },
          {
            "word": "smoother",
            "meaning": "더 부드러운"
          },
          {
            "word": "rules",
            "meaning": "규칙들"
          },
          {
            "word": "work",
            "meaning": "일하다"
          },
          {
            "word": "safety",
            "meaning": "안전"
          },
          {
            "word": "company",
            "meaning": "회사"
          },
          {
            "word": "other",
            "meaning": "다른"
          },
          {
            "word": "factories",
            "meaning": "공장들"
          },
          {
            "word": "views",
            "meaning": "견해들"
          },
          {
            "word": "important",
            "meaning": "중요한"
          },
          {
            "word": "event",
            "meaning": "사건"
          },
          {
            "word": "range",
            "meaning": "범위"
          },
          {
            "word": "huge",
            "meaning": "거대한"
          },
          {
            "word": "year",
            "meaning": "해"
          },
          {
            "word": "paris",
            "meaning": "파리"
          },
          {
            "word": "bright",
            "meaning": "밝은"
          },
          {
            "word": "be",
            "meaning": "되다"
          },
          {
            "word": "showed",
            "meaning": "보여주었다"
          },
          {
            "word": "happy",
            "meaning": "행복한"
          },
          {
            "word": "she",
            "meaning": "그녀"
          },
          {
            "word": "anyone",
            "meaning": "누구든지"
          },
          {
            "word": "valuable",
            "meaning": "귀중한"
          },
          {
            "word": "making",
            "meaning": "만드는 것"
          },
          {
            "word": "good",
            "meaning": "좋은"
          },
          {
            "word": "many",
            "meaning": "많은"
          },
          {
            "word": "grade",
            "meaning": "성적"
          }
        ]
      }
    ]
  },
  {
    "id": "09",
    "name": "[Unit 09] 쓰임상의 구별 I",
    "points": [
      {
        "id": "21",
        "name": "Point 21: 형용사와 부사 역할을 구별하라!",
        "sentences": [
          "We are almost halfway through the art project. These past two days have gone slow.",
          "Her parents said the suit she wore at the interview made her look professionally that day.",
          "All of us need friends who support us so that we can feel safe in our relationships and move on toward our dreams.",
          "In modern life, it is harder to sleep well at night. Noise stays loud 24 hours a day for traffic. (밑줄 어법 - O/X)",
          "Kids now are not getting exercise enough. Instead of running one hour a day, they're sitting or playing video games.",
          "Bus drivers are nearly hopeless when their bus engines break down. (밑줄 어법 - O/X)",
          "What is in our minds always matters. Keep your mind clearly to see the truth in everything.",
          "During commonly observed holidays, families share their gifts, foods, love, stories, and laughter. (밑줄 어법 - O/X)",
          "Birds have different songs. So it doesn't sound strangely to ask about which bird is the loudest.",
          "The costs of fresh fruits have dropped significantly late, making it easier for many people to buy their vitamins.",
          "The village of Pompeii is a complete destroyed ancient city near old Rome.",
          "All workers in our factory will have their monthly party to celebrate the profit they are making. (밑줄 어법 - O/X)"
        ],
        "vocab": [
          {
            "word": "almost",
            "meaning": "거의"
          },
          {
            "word": "art",
            "meaning": "예술"
          },
          {
            "word": "slow",
            "meaning": "느린"
          },
          {
            "word": "two",
            "meaning": "2"
          },
          {
            "word": "project",
            "meaning": "프로젝트"
          },
          {
            "word": "days",
            "meaning": "일"
          },
          {
            "word": "suit",
            "meaning": "정장"
          },
          {
            "word": "interview",
            "meaning": "면접"
          },
          {
            "word": "day",
            "meaning": "날"
          },
          {
            "word": "her",
            "meaning": "그녀의"
          },
          {
            "word": "parents",
            "meaning": "부모님"
          },
          {
            "word": "she",
            "meaning": "그녀"
          },
          {
            "word": "professionally",
            "meaning": "전문적으로"
          },
          {
            "word": "at",
            "meaning": "~에서"
          },
          {
            "word": "all",
            "meaning": "모든"
          },
          {
            "word": "need",
            "meaning": "필요하다"
          },
          {
            "word": "relationships",
            "meaning": "관계들"
          },
          {
            "word": "safe",
            "meaning": "안전한"
          },
          {
            "word": "on",
            "meaning": "~위에"
          },
          {
            "word": "dreams",
            "meaning": "꿈들"
          },
          {
            "word": "friends",
            "meaning": "친구들"
          },
          {
            "word": "support",
            "meaning": "지지하다"
          },
          {
            "word": "sleep",
            "meaning": "자다"
          },
          {
            "word": "traffic",
            "meaning": "교통"
          },
          {
            "word": "harder",
            "meaning": "더 힘든"
          },
          {
            "word": "well",
            "meaning": "잘"
          },
          {
            "word": "modern",
            "meaning": "현대의"
          },
          {
            "word": "noise",
            "meaning": "소음"
          },
          {
            "word": "stays",
            "meaning": "머무르다"
          },
          {
            "word": "life",
            "meaning": "삶"
          },
          {
            "word": "loud",
            "meaning": "시끄러운"
          },
          {
            "word": "video",
            "meaning": "비디오"
          },
          {
            "word": "playing",
            "meaning": "노는 것"
          },
          {
            "word": "exercise",
            "meaning": "운동"
          },
          {
            "word": "hour",
            "meaning": "시간"
          },
          {
            "word": "running",
            "meaning": "달리기"
          },
          {
            "word": "games",
            "meaning": "게임들"
          },
          {
            "word": "one",
            "meaning": "하나"
          },
          {
            "word": "now",
            "meaning": "지금"
          },
          {
            "word": "kids",
            "meaning": "아이들"
          },
          {
            "word": "sitting",
            "meaning": "앉아있는 것"
          },
          {
            "word": "engines",
            "meaning": "엔진들"
          },
          {
            "word": "bus",
            "meaning": "버스"
          },
          {
            "word": "drivers",
            "meaning": "운전기사들"
          },
          {
            "word": "hopeless",
            "meaning": "희망 없는"
          },
          {
            "word": "see",
            "meaning": "보다"
          },
          {
            "word": "clearly",
            "meaning": "분명하게"
          },
          {
            "word": "everything",
            "meaning": "모든 것"
          },
          {
            "word": "truth",
            "meaning": "진실"
          },
          {
            "word": "matters",
            "meaning": "중요하다"
          },
          {
            "word": "minds",
            "meaning": "마음들"
          },
          {
            "word": "mind",
            "meaning": "마음"
          },
          {
            "word": "commonly",
            "meaning": "흔히"
          },
          {
            "word": "holidays",
            "meaning": "휴일들"
          },
          {
            "word": "foods",
            "meaning": "음식들"
          },
          {
            "word": "gifts",
            "meaning": "선물들"
          },
          {
            "word": "laughter",
            "meaning": "웃음"
          },
          {
            "word": "love",
            "meaning": "사랑"
          },
          {
            "word": "families",
            "meaning": "가족들"
          },
          {
            "word": "observed",
            "meaning": "관찰된"
          },
          {
            "word": "bird",
            "meaning": "새"
          },
          {
            "word": "ask",
            "meaning": "묻다"
          },
          {
            "word": "loudest",
            "meaning": "가장 시끄러운"
          },
          {
            "word": "songs",
            "meaning": "노래들"
          },
          {
            "word": "birds",
            "meaning": "새들"
          },
          {
            "word": "strangely",
            "meaning": "이상하게"
          },
          {
            "word": "fresh",
            "meaning": "신선한"
          },
          {
            "word": "dropped",
            "meaning": "떨어졌다"
          },
          {
            "word": "people",
            "meaning": "사람들"
          },
          {
            "word": "vitamins",
            "meaning": "비타민들"
          },
          {
            "word": "significantly",
            "meaning": "상당히"
          },
          {
            "word": "fruits",
            "meaning": "과일들"
          },
          {
            "word": "costs",
            "meaning": "비용"
          },
          {
            "word": "buy",
            "meaning": "사다"
          },
          {
            "word": "easier",
            "meaning": "더 쉬운"
          },
          {
            "word": "old",
            "meaning": "오래된"
          },
          {
            "word": "rome",
            "meaning": "로마"
          },
          {
            "word": "destroyed",
            "meaning": "파괴된"
          },
          {
            "word": "village",
            "meaning": "마을"
          },
          {
            "word": "ancient",
            "meaning": "고대의"
          },
          {
            "word": "complete",
            "meaning": "완전한"
          },
          {
            "word": "factory",
            "meaning": "공장"
          },
          {
            "word": "monthly",
            "meaning": "매월의"
          },
          {
            "word": "profit",
            "meaning": "이익"
          },
          {
            "word": "workers",
            "meaning": "노동자들"
          },
          {
            "word": "celebrate",
            "meaning": "축하하다"
          },
          {
            "word": "party",
            "meaning": "파티"
          }
        ]
      },
      {
        "id": "22",
        "name": "Point 22: 전치사와 접속사를 혼동하지 마라!",
        "sentences": [
          "Some doctors say that something is [bad / badly] if a patient loses his or her weight fast.",
          "In short, the City Council is planning to make plastic bag use, from selling stores to packing, [banned / banning] in all shops.",
          "A novel differs from a short story in many points. Most notably, it is developed more [deep / deeply].",
          "[During / While] the last winter, I found precious memories through my trip with friends of all nations.",
          "Every star in space is unique. Just [like / alike] snowflakes, no two stars can be exactly alike.",
          "If you don't want to make a mistake, stay focused and do nothing, [despite / though] you'll be advised to act.",
          "Owls were historically linked to wisdom [because / because of] their look of reading books in dark, while eagles were believed to be brave.",
          "It was so boring when I was hardly able to read due to a eye problem. (밑줄 어법 - O/X)",
          "In America, the new state-to-state highway system made it easy to visit famous parks like Yosemite National Park in the West.",
          "This plan, which aims to make new city parks, will contribute to improving air quality in the city's center."
        ],
        "vocab": [
          {
            "word": "patient",
            "meaning": "환자"
          },
          {
            "word": "loses",
            "meaning": "잃다"
          },
          {
            "word": "fast",
            "meaning": "빠른"
          },
          {
            "word": "doctors",
            "meaning": "의사들"
          },
          {
            "word": "weight",
            "meaning": "체중"
          },
          {
            "word": "stores",
            "meaning": "가게들"
          },
          {
            "word": "selling",
            "meaning": "파는"
          },
          {
            "word": "planning",
            "meaning": "계획하는"
          },
          {
            "word": "packing",
            "meaning": "포장"
          },
          {
            "word": "plastic",
            "meaning": "플라스틱"
          },
          {
            "word": "short",
            "meaning": "짧은"
          },
          {
            "word": "city",
            "meaning": "도시"
          },
          {
            "word": "shops",
            "meaning": "상점들"
          },
          {
            "word": "council",
            "meaning": "의회"
          },
          {
            "word": "bag",
            "meaning": "가방"
          },
          {
            "word": "notably",
            "meaning": "특히"
          },
          {
            "word": "developed",
            "meaning": "발달된"
          },
          {
            "word": "many",
            "meaning": "많은"
          },
          {
            "word": "story",
            "meaning": "이야기"
          },
          {
            "word": "points",
            "meaning": "점들"
          },
          {
            "word": "novel",
            "meaning": "소설"
          },
          {
            "word": "precious",
            "meaning": "소중한"
          },
          {
            "word": "memories",
            "meaning": "기억들"
          },
          {
            "word": "found",
            "meaning": "발견했다"
          },
          {
            "word": "nations",
            "meaning": "국가들"
          },
          {
            "word": "winter",
            "meaning": "겨울"
          },
          {
            "word": "last",
            "meaning": "지난"
          },
          {
            "word": "friends",
            "meaning": "친구들"
          },
          {
            "word": "trip",
            "meaning": "여행"
          },
          {
            "word": "stars",
            "meaning": "별들"
          },
          {
            "word": "snowflakes",
            "meaning": "눈송이들"
          },
          {
            "word": "in",
            "meaning": "~안에"
          },
          {
            "word": "star",
            "meaning": "별"
          },
          {
            "word": "unique",
            "meaning": "독특한"
          },
          {
            "word": "space",
            "meaning": "우주"
          },
          {
            "word": "act",
            "meaning": "행동하다"
          },
          {
            "word": "advised",
            "meaning": "조언받은"
          },
          {
            "word": "make",
            "meaning": "만들다"
          },
          {
            "word": "do",
            "meaning": "하다"
          },
          {
            "word": "mistake",
            "meaning": "실수"
          },
          {
            "word": "focused",
            "meaning": "집중된"
          },
          {
            "word": "eagles",
            "meaning": "독수리들"
          },
          {
            "word": "historically",
            "meaning": "역사적으로"
          },
          {
            "word": "linked",
            "meaning": "연결된"
          },
          {
            "word": "reading",
            "meaning": "읽기"
          },
          {
            "word": "dark",
            "meaning": "어두운"
          },
          {
            "word": "brave",
            "meaning": "용감한"
          },
          {
            "word": "wisdom",
            "meaning": "지혜"
          },
          {
            "word": "books",
            "meaning": "책들"
          },
          {
            "word": "look",
            "meaning": "보다"
          },
          {
            "word": "owls",
            "meaning": "부엉이들"
          },
          {
            "word": "problem",
            "meaning": "문제"
          },
          {
            "word": "read",
            "meaning": "읽다"
          },
          {
            "word": "eye",
            "meaning": "눈"
          },
          {
            "word": "boring",
            "meaning": "지루한"
          },
          {
            "word": "statetostate",
            "meaning": "주 간의"
          },
          {
            "word": "west",
            "meaning": "서쪽"
          },
          {
            "word": "highway",
            "meaning": "고속도로"
          },
          {
            "word": "national",
            "meaning": "국립의"
          },
          {
            "word": "parks",
            "meaning": "공원들"
          },
          {
            "word": "visit",
            "meaning": "방문하다"
          },
          {
            "word": "park",
            "meaning": "공원"
          },
          {
            "word": "easy",
            "meaning": "쉬운"
          },
          {
            "word": "yosemite",
            "meaning": "요세미티"
          },
          {
            "word": "america",
            "meaning": "미국"
          },
          {
            "word": "aims",
            "meaning": "목표로 하다"
          },
          {
            "word": "quality",
            "meaning": "품질"
          },
          {
            "word": "plan",
            "meaning": "계획"
          },
          {
            "word": "air",
            "meaning": "공기"
          },
          {
            "word": "center",
            "meaning": "중심"
          },
          {
            "word": "improving",
            "meaning": "향상시키는 것"
          }
        ]
      }
    ]
  },
  {
    "id": "10",
    "name": "[Unit 10] 쓰임상의 구별 II",
    "points": [
      {
        "id": "23",
        "name": "Point 23: 접속사, 관계대명사, 관계부사의 역할을 구별하라!",
        "sentences": [
          "I've realized [that / what] Tom's face is turning red.",
          "My eyes are very sensitive to [that / what] I see.",
          "The first rule for learning to ride horses is [that / what] they are not machines and must be treated with love.",
          "I doubt [that / what] she has a real diamond.",
          "I don't care [that / what] she's wearing right now.",
          "Socrates taught a group of young students what he educated in many topics including logic.",
          "One blue whale can eat its own weight in krill in one month. Biologists are working with the navy to better predict [when / where] whales are likely to appear.",
          "Using satellite tracking data, scientists are finding [how / which] the migration routes of the whale are changed by ocean temperatures.",
          "The texture of the sand is crucial because turtles almost always lay their eggs in sand [which / who] is soft, dry, and deep.",
          "A huge amount of clean water becomes a vital element [which / who] supplies life for growing plants."
        ],
        "vocab": [
          {
            "word": "realized",
            "meaning": "깨달았다"
          },
          {
            "word": "face",
            "meaning": "얼굴"
          },
          {
            "word": "is",
            "meaning": "이다"
          },
          {
            "word": "red",
            "meaning": "빨간"
          },
          {
            "word": "ive",
            "meaning": "나는 ~했다"
          },
          {
            "word": "toms",
            "meaning": "톰의"
          },
          {
            "word": "turning",
            "meaning": "변하는"
          },
          {
            "word": "see",
            "meaning": "보다"
          },
          {
            "word": "eyes",
            "meaning": "눈들"
          },
          {
            "word": "are",
            "meaning": "이다"
          },
          {
            "word": "sensitive",
            "meaning": "민감한"
          },
          {
            "word": "very",
            "meaning": "매우"
          },
          {
            "word": "my",
            "meaning": "나의"
          },
          {
            "word": "to",
            "meaning": "~에"
          },
          {
            "word": "rule",
            "meaning": "규칙"
          },
          {
            "word": "machines",
            "meaning": "기계들"
          },
          {
            "word": "be",
            "meaning": "되다"
          },
          {
            "word": "with",
            "meaning": "~와 함께"
          },
          {
            "word": "learning",
            "meaning": "배우는 것"
          },
          {
            "word": "and",
            "meaning": "그리고"
          },
          {
            "word": "treated",
            "meaning": "다루어진"
          },
          {
            "word": "not",
            "meaning": "아니다"
          },
          {
            "word": "first",
            "meaning": "첫 번째"
          },
          {
            "word": "they",
            "meaning": "그들은"
          },
          {
            "word": "horses",
            "meaning": "말들"
          },
          {
            "word": "must",
            "meaning": "해야 한다"
          },
          {
            "word": "love",
            "meaning": "사랑"
          },
          {
            "word": "ride",
            "meaning": "타다"
          },
          {
            "word": "the",
            "meaning": "그"
          },
          {
            "word": "for",
            "meaning": "~을 위해"
          },
          {
            "word": "doubt",
            "meaning": "의심하다"
          },
          {
            "word": "diamond",
            "meaning": "다이아몬드"
          },
          {
            "word": "she",
            "meaning": "그녀"
          },
          {
            "word": "has",
            "meaning": "가지고 있다"
          },
          {
            "word": "real",
            "meaning": "진짜의"
          },
          {
            "word": "right",
            "meaning": "바로"
          },
          {
            "word": "care",
            "meaning": "신경 쓰다"
          },
          {
            "word": "wearing",
            "meaning": "입고 있는"
          },
          {
            "word": "dont",
            "meaning": "하지 않다"
          },
          {
            "word": "shes",
            "meaning": "그녀는"
          },
          {
            "word": "now",
            "meaning": "지금"
          },
          {
            "word": "young",
            "meaning": "젊은"
          },
          {
            "word": "he",
            "meaning": "그는"
          },
          {
            "word": "taught",
            "meaning": "가르쳤다"
          },
          {
            "word": "logic",
            "meaning": "논리"
          },
          {
            "word": "in",
            "meaning": "~에서"
          },
          {
            "word": "socrates",
            "meaning": "소크라테스"
          },
          {
            "word": "students",
            "meaning": "학생들"
          },
          {
            "word": "educated",
            "meaning": "교육했다"
          },
          {
            "word": "including",
            "meaning": "포함하여"
          },
          {
            "word": "many",
            "meaning": "많은"
          },
          {
            "word": "group",
            "meaning": "그룹"
          },
          {
            "word": "topics",
            "meaning": "주제들"
          },
          {
            "word": "what",
            "meaning": "무엇"
          },
          {
            "word": "of",
            "meaning": "~의"
          },
          {
            "word": "likely",
            "meaning": "가능성 있는"
          },
          {
            "word": "predict",
            "meaning": "예측하다"
          },
          {
            "word": "weight",
            "meaning": "무게"
          },
          {
            "word": "its",
            "meaning": "그것의"
          },
          {
            "word": "one",
            "meaning": "하나"
          },
          {
            "word": "biologists",
            "meaning": "생물학자들"
          },
          {
            "word": "whale",
            "meaning": "고래"
          },
          {
            "word": "appear",
            "meaning": "나타나다"
          },
          {
            "word": "own",
            "meaning": "자신의"
          },
          {
            "word": "blue",
            "meaning": "파란"
          },
          {
            "word": "eat",
            "meaning": "먹다"
          },
          {
            "word": "navy",
            "meaning": "해군"
          },
          {
            "word": "krill",
            "meaning": "크릴새우"
          },
          {
            "word": "month",
            "meaning": "달"
          },
          {
            "word": "better",
            "meaning": "더 잘"
          },
          {
            "word": "working",
            "meaning": "일하는"
          },
          {
            "word": "can",
            "meaning": "할 수 있다"
          },
          {
            "word": "whales",
            "meaning": "고래들"
          },
          {
            "word": "finding",
            "meaning": "찾는"
          },
          {
            "word": "changed",
            "meaning": "변화된"
          },
          {
            "word": "data",
            "meaning": "데이터"
          },
          {
            "word": "ocean",
            "meaning": "대양"
          },
          {
            "word": "migration",
            "meaning": "이주"
          },
          {
            "word": "satellite",
            "meaning": "위성"
          },
          {
            "word": "using",
            "meaning": "사용하는"
          },
          {
            "word": "by",
            "meaning": "~에 의해"
          },
          {
            "word": "tracking",
            "meaning": "추적"
          },
          {
            "word": "temperatures",
            "meaning": "온도들"
          },
          {
            "word": "routes",
            "meaning": "경로들"
          },
          {
            "word": "almost",
            "meaning": "거의"
          },
          {
            "word": "dry",
            "meaning": "마른"
          },
          {
            "word": "because",
            "meaning": "왜냐하면"
          },
          {
            "word": "sand",
            "meaning": "모래"
          },
          {
            "word": "always",
            "meaning": "항상"
          },
          {
            "word": "crucial",
            "meaning": "중요한"
          },
          {
            "word": "texture",
            "meaning": "질감"
          },
          {
            "word": "soft",
            "meaning": "부드러운"
          },
          {
            "word": "their",
            "meaning": "그들의"
          },
          {
            "word": "turtles",
            "meaning": "거북이들"
          },
          {
            "word": "eggs",
            "meaning": "알들"
          },
          {
            "word": "deep",
            "meaning": "깊은"
          },
          {
            "word": "lay",
            "meaning": "낳다"
          },
          {
            "word": "huge",
            "meaning": "거대한"
          },
          {
            "word": "growing",
            "meaning": "자라는"
          },
          {
            "word": "water",
            "meaning": "물"
          },
          {
            "word": "clean",
            "meaning": "깨끗한"
          },
          {
            "word": "element",
            "meaning": "요소"
          },
          {
            "word": "supplies",
            "meaning": "공급하다"
          },
          {
            "word": "becomes",
            "meaning": "되다"
          },
          {
            "word": "vital",
            "meaning": "필수적인"
          },
          {
            "word": "plants",
            "meaning": "식물들"
          },
          {
            "word": "life",
            "meaning": "생명"
          },
          {
            "word": "amount",
            "meaning": "양"
          }
        ]
      }
    ]
  }
];
module.exports = EXAM_DATA;