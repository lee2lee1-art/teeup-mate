/* 티별 전장 — 골프장 공식 홈페이지에 공개된 값만. 추정값 없음.
   형식: window.TEELEN[골프장id]={unit:'m'|'yd',tees:[{name:'공식 티 이름',len:숫자}],par,basis,src,srcName,checked}
   매월 정보 수집 작업은 monthly.js의 MONTHLY.teelen에 같은 형식으로 쌓고, 화면은 확인일이 더 최근인 쪽을 씁니다. */
/* 2026-12-22 확인했지만 넣지 못한 곳: 합계 불일치 c119·c128·c157·c166·c275·c292·c243·c474·c521 / 단위·대표조합·티 구분 미표기 c65·c103·c116·c106·c75·c136·c6·c286 / 접속 차단·불가 c66·c67·c68·c70·c71·c73·c74·c77·c81·c86·c91·c92·c93·c94·c101·c109·c110·c346·c349·c353·c358·c117·c126 / 단위 미표기·합계 불일치 c355 / 대체 홀 이중 표기 c350 */
/* 2026-12-23 확인했지만 넣지 못한 곳: 합계 불일치 c199·c245·c287·c441·c44 / 단위·대표조합·티 구분 미표기 c115·c132·c141·c164·c239·c238·c265·c367·c368·c399·c466·c467·c55 / 홀별 이미지·자료 없음 c113·c149·c22·c130·c169·c423 / 접속 차단·불가 c131·c162·c137·c138·c142·c145·c146·c148·c158·c165·c181·c182·c185·c209·c19·c23·c25·c27·c29·c45·c475·c502·c323·c486·c485·c220·c223·c246·c267·c279·c283·c295·c311·c382·c390·c366·c380·c375·c447·c449·c468 */
/* 2026-12-23(2차) 확인했지만 넣지 못한 곳: 합계 불일치 c78·c102 / 대표조합 미표기 c64·c133·c153·c154·c171 / 티 구분 미표기 c174·c175 / 티별 자료 없음 c139 / 접속 차단·불가 c127·c143·c151·c152·c155·c160·c168·c170·c173 */
/* 2026-12-23(3차) 확인했지만 넣지 못한 곳: 합계 불일치 c180 / 대표조합 미표기 c179·c183·c186·c187·c188·c200 / 접속 차단·불가 c190·c191·c196·c197·c203·c204 */
/* 2026-12-23(4차) 확인했지만 넣지 못한 곳: 합계 불일치 c31·c33·c60·c472(단위 미표기 포함) / 티 구분·대표조합 미표기 c16·c17·c214·c218·c219 / 티별 자료 없음 c232·c233 / 홀별 이미지만 c206·c208·c356 / 접속 차단·불가 c4·c5·c7·c9·c11·c49·c50·c52·c210·c211·c212·c213·c215·c217·c224·c347·c352·c507·c519·c533·c535 */
/* 2026-12-23(5차) 확인했지만 넣지 못한 곳: 합계 불일치 c34·c38(대표조합 미표기 포함) / 대표조합 미표기 c178·c184·c189·c195·c10·c12·c37 / 티 구분 미표기·불명확 c13(홀마다 티 수 상이)·c15(좌우 이중 표기)·c35 / 티별 자료 없음 c2 / 접속 차단·불가 c541·c3 / 미확인 c0·c1 */
/* 2026-12-23(6차) 확인했지만 넣지 못한 곳: 합계 불일치 c42·c24 / 대표조합 미표기 c39·c47·c59·c482·c36 / 티별 자료 없음·이미지뿐 c48(공식 9홀 표기)·c63·c62·c339·c61 / 로그인 필요 c46 / 코스 페이지 없음 c476 / 접속 차단·불가 c53·c337·c473·c483·c40 / 미확인 c54 */
/* 2026-12-25 확인했지만 넣지 못한 곳: 대표조합 미표기 c492 / 티 구분 미표기 c489·c509·c500(좌우 이중 표기)·c488(단위 모호·대표조합 미표기 포함) / 단위 미표기 c494·c495 / 접속 차단·불가 c490·c493·c499·c501·c504·c508·c510·c511·c512·c514(로봇 규칙)·c515·c516 / 참고: c503 LADIES 티는 공식 표의 레이크 6번 값 '2901' 오기로 보여 제외 */
/* 2026-12-29 확인했지만 넣지 못한 곳: 합계 불일치 c531(서코스 Yellow·Red 9홀 합계)·c530(단위 미표기 포함) / 대표조합·티 구분 미표기 c517·c520·c525(단위 미표기 포함)·c262(4개 코스, 색 점 판독 모호) / 코스 페이지 없음 c538 / 접속 차단·불가 c522·c523·c524·c527·c529·c532·c536·c537·c539·c266·c268 */
/* 2026-12-29(2차) 확인했지만 넣지 못한 곳: 대표조합·단위 미표기 c269(마우나오션, 27홀)·c282(포도, 단위 모호)·c288(구미, 티 구분 없음)·c290(오션힐스영천, 홀별·색 점만)·c280(힐스카이, 6홀 4코스)·new-namhan(남한강에스파크, 코스 순환 운영) / 공식 홈페이지 미확인 new-hermon·par3-seopyeong / 로봇 규칙 차단 mil1·mil2·mil3·mil4(국군복지단) / 접속 차단·불가 mil18·mil5·mil6·c273·c284·c289 / 공식 홈페이지 없음 mil33 */
window.TEELEN={
"c285":{unit:"m",tees:[{name:"Back",len:6333},{name:"Champion",len:6199},{name:"Regular",len:5739},{name:"Front",len:5405},{name:"Ladies",len:4861}],par:72,basis:"18홀 전체(OUT+IN)",src:"https://golf.gtc.co.kr/ANDONGLAKE/content/course-info.asp",srcName:"안동레이크골프클럽 공식 홈페이지 코스안내 > 코스소개",checked:"2026-12-29"},
"c503":{unit:"m",tees:[{name:"C.P",len:6408},{name:"REGULAR",len:6133},{name:"FRONT",len:5888}],par:72,basis:"18홀 전체(레이크+힐)",src:"https://www.starcc.net/View?ID=course01",srcName:"스타컨트리클럽 공식 홈페이지 코스안내(코스가이드)",checked:"2026-12-25"},
"c14":{unit:"m",tees:[{name:"블랙",len:6448},{name:"블루",len:6010},{name:"화이트",len:5597},{name:"레드",len:4870}],par:72,basis:"18홀 전체(브릿지+힐)",src:"https://ipark-golf.com/oakhills/course",srcName:"오크힐스CC(IPARK GOLF) 공식 홈페이지 클럽소개/코스안내",checked:"2026-12-23"},
"c135":{unit:"m",tees:[{name:"전체(티 구분 미표기)",len:6284}],par:72,basis:"18홀 전체",src:"https://thesiena.co.kr/content/seoulcc",srcName:"더시에나 서울 공식 홈페이지",checked:"2026-12-15"},
"c76":{unit:"m",tees:[{name:"챔피언",len:6229},{name:"레귤러",len:5879},{name:"레이디",len:4869}],par:72,basis:"18홀(솔로몬+에벤에셀)",src:"https://www.swcc.co.kr/swp/course",srcName:"신원컨트리클럽 공식 홈페이지 코스소개",checked:"2026-12-15"},
"c83":{unit:"yd",tees:[{name:"Black",len:6899},{name:"Blue",len:6415},{name:"White",len:5908},{name:"Red",len:5330}],par:72,basis:"18홀(West+East)",src:"https://www.jisanresort.co.kr/w/golf/member/info.asp",srcName:"지산컨트리클럽 공식 홈페이지 회원제 코스안내",checked:"2026-12-15"},
"c88":{unit:"yd",tees:[{name:"B/T",len:6807},{name:"G/T",len:6666},{name:"R/T",len:6333},{name:"F/T",len:6013},{name:"L/T",len:5560}],par:73,basis:"18홀 전체(용인+석천)",src:"https://www.yongincc.com/Course/CourseInfo.aspx",srcName:"용인CC 공식 홈페이지 코스안내",checked:"2026-12-15"},
"c72":{unit:"m",tees:[{name:"Champion",len:6484},{name:"Regular",len:5833}],par:72,basis:"18홀(동코스)",src:"https://www.88countryclub.co.kr/Course/ca_01.aspx",srcName:"88컨트리클럽 공식 홈페이지 코스안내",checked:"2026-12-18"},
"c79":{unit:"m",tees:[{name:"BLACK",len:6383},{name:"BLUE",len:6029},{name:"WHITE",len:5700},{name:"RED",len:4945}],par:72,basis:"회원제 18홀(서+중)",src:"https://yi.blueone.com/club-introduction/information?type=0",srcName:"블루원 용인CC 공식 홈페이지 코스소개",checked:"2026-12-18"},
"c85":{unit:"yd",tees:[{name:"CHAMPION",len:7043},{name:"REGULAR",len:6702},{name:"FRONT",len:6329},{name:"LADIES",len:5975}],par:72,basis:"18홀 전체(OUT+IN)",src:"https://www.hwasancc.com/course/spec",srcName:"화산CC 공식 홈페이지 코스 제원",checked:"2026-12-18"},
"c90":{unit:"m",tees:[{name:"Black",len:6539},{name:"Blue",len:6274},{name:"White",len:5961},{name:"Yellow",len:5704},{name:"Red",len:5162}],par:73,basis:"18홀 전체(SUN+POINT)",src:"https://sunningpoint.com/course/course-info.asp",srcName:"써닝포인트CC 공식 홈페이지 코스정보",checked:"2026-12-18"},
"c100":{unit:"m",tees:[{name:"Blue",len:6375},{name:"White",len:5971}],par:72,basis:"18홀 전체(OUT+IN)",src:"https://nscc.co.kr/swp/course",srcName:"남서울컨트리클럽 공식 홈페이지 코스소개(홀별 공략법)",checked:"2026-12-22"},
"c120":{unit:"m",tees:[{name:"Back TEE",len:6060},{name:"Regular TEE",len:5745},{name:"Lady TEE",len:4909}],par:72,basis:"18홀 전체(레이크+힐)",src:"https://www.seoseoul.co.kr/html/course/course_01.asp",srcName:"서서울컨트리클럽 공식 홈페이지 코스소개",checked:"2026-12-22"},
"c121":{unit:"yd",tees:[{name:"BLUE",len:7010},{name:"WHITE",len:6468},{name:"GOLD",len:5820},{name:"RED",len:5298}],par:72,basis:"18홀 전체(서원+밸리)",src:"https://www.seowongolf.co.kr/valley/course/info",srcName:"서원밸리 공식 홈페이지 코스소개",checked:"2026-12-22"},
"c124":{unit:"m",tees:[{name:"Champion",len:6475},{name:"Back",len:6203},{name:"Regular",len:5857},{name:"Front",len:5484},{name:"Lady",len:4981}],par:72,basis:"18홀 전체(동+서)",src:"https://onetheclub.com/paju/course",srcName:"원더클럽 파주CC 공식 홈페이지 코스전경 및 제원",checked:"2026-12-22"},
"c129":{unit:"yd",tees:[{name:"71",len:7069},{name:"67",len:6716},{name:"63",len:6306},{name:"58",len:5777},{name:"53",len:5287}],par:72,basis:"18홀 전체(EAST+WEST)",src:"https://www.namchoncc.co.kr/Course/Course",srcName:"남촌CC 공식 홈페이지 코스 LAYOUT",checked:"2026-12-22"},
"c134":{unit:"yd",tees:[{name:"Tournament",len:7102},{name:"Champion",len:6673},{name:"Regular",len:6151},{name:"Ladies",len:5229}],par:72,basis:"18홀 전체(MOUNTAIN+LAKE)",src:"https://www.konjiamgolfclub.co.kr/course/info.dev",srcName:"곤지암 골프클럽 공식 홈페이지 코스특징",checked:"2026-12-22"},
"c159":{unit:"yd",tees:[{name:"Back",len:7067},{name:"Regular",len:6597},{name:"Front",len:6120},{name:"Ladies",len:5538}],par:72,basis:"18홀 전체(OUT+IN)",src:"https://www.ansungcc.co.kr/Course/ScoreCard.aspx",srcName:"안성컨트리클럽 공식 홈페이지 스코어카드(단위는 코스소개의 야드 표기)",checked:"2026-12-22"},
"c351":{unit:"m",tees:[{name:"Tournament",len:6552},{name:"Champion-ship",len:6263},{name:"Regular",len:5913},{name:"Honors",len:5257},{name:"Ladies",len:4842}],par:72,basis:"18홀 전체(하늘코스 OUT+IN)",src:"https://www.onetheclub.com/club72/course",srcName:"원더클럽 클럽72CC 공식 홈페이지 코스전경 및 제원",checked:"2026-12-22"},
"c201":{unit:"m",tees:[{name:"BLACK",len:6253},{name:"WHITE",len:5922},{name:"LADY",len:5493}],par:72,basis:"회원제 18홀(스카이+밸리)",src:"https://www.skyvalley.co.kr/skyvalley/swp/course_intro",srcName:"스카이밸리 공식 홈페이지 코스개요",checked:"2026-12-22"},
"c202":{unit:"m",tees:[{name:"BLACK",len:6366},{name:"WHITE",len:5953},{name:"LADY",len:5203}],par:72,basis:"비회원제 18홀(레이크+마운틴)",src:"https://www.skyvalley.co.kr/skyvalley/swp/course_intro",srcName:"스카이밸리 공식 홈페이지 코스개요",checked:"2026-12-22"},
"c122":{unit:"yd",tees:[{name:"BLACK",len:7066},{name:"BLUE",len:6602},{name:"WHITE",len:6044},{name:"GOLD",len:5402},{name:"RED",len:5079}],par:72,basis:"인터내셔널 코스 18홀(WEST+SOUTH)",src:"https://www.seowongolf.co.kr/hills/course/course-info",srcName:"서원힐스 공식 홈페이지 코스제원",checked:"2026-12-22"},
"c216":{unit:"m",tees:[{name:"Blue Tee",len:6519},{name:"White Tee",len:6077},{name:"Silver Tee",len:5526},{name:"Red Tee",len:4965}],par:72,basis:"18홀 전체(CRYSTAL+VALLEY)",src:"https://www.crystalvalley.co.kr/html/course/course01.asp",srcName:"크리스탈밸리CC 공식 홈페이지 코스 제원",checked:"2026-12-22"},
"c30":{unit:"m",tees:[{name:"Black",len:6335},{name:"Blue",len:5884},{name:"White",len:5499},{name:"Red",len:5035}],par:72,basis:"18홀 전체(BLACK+VALLEY)",src:"https://www.blackcc.co.kr/course/intro",srcName:"블랙밸리CC 공식 홈페이지 코스제원",checked:"2026-12-22"},
"c56":{unit:"m",tees:[{name:"BLACK",len:6592},{name:"BLUE",len:6098},{name:"WHITE",len:5618},{name:"RED",len:5014}],par:73,basis:"18홀 전체(밸리+마운틴)",src:"https://www.high1.com/golf/contents.do?key=2109",srcName:"하이원CC 공식 홈페이지 코스안내",checked:"2026-12-22"},
"c58":{unit:"m",tees:[{name:"CHAMPION",len:6371},{name:"REGULAR",len:5908},{name:"FRONT",len:5466},{name:"LADIES",len:5153}],par:72,basis:"18홀 전체(VALLEY+MOUNTAIN)",src:"https://hantancc.co.kr/m23.php?hole=1",srcName:"한탄강CC 공식 홈페이지 코스정보(VALLEY·MOUNTAIN 홀별)",checked:"2026-12-22"},
"c481":{unit:"m",tees:[{name:"Back TEE",len:6556},{name:"Regular TEE",len:6222},{name:"LADY TEE",len:4475}],par:72,basis:"18홀 전체(OUT+IN)",src:"https://www.dogocc.co.kr/Course/ScoreCard",srcName:"도고CC 공식 홈페이지 스코어카드",checked:"2026-12-22"},
"c491":{unit:"yd",tees:[{name:"블랙",len:6845},{name:"블루",len:6275},{name:"화이트",len:5953},{name:"레드",len:5179}],par:72,basis:"18홀 전체(SKY+HILL)",src:"https://www.lotteskyhill.com/club/course/club-course-buyeo",srcName:"롯데스카이힐 부여CC 공식 홈페이지 코스소개(티 이름은 색 점 확인)",checked:"2026-12-22"},
"c338":{unit:"m",tees:[{name:"Black",len:6685},{name:"Blue",len:6158},{name:"White",len:5758},{name:"Gold",len:5328},{name:"Red",len:4662}],par:72,basis:"18홀 전체(세종+행복)",src:"https://www.sejongcc.com/course/intro",srcName:"세종필드골프클럽 공식 홈페이지 코스개요",checked:"2026-12-22"},
"c496":{unit:"m",tees:[{name:"BLACK",len:6642},{name:"BlUE",len:6215},{name:"WHITE",len:5756},{name:"YELLOW",len:5229},{name:"RED",len:4672}],par:72,basis:"솔 코스 18홀(Sol-In+Sol-Out)",src:"https://sollago.co.kr/pagesite/course/intro.asp",srcName:"솔라고CC 공식 홈페이지 코스소개",checked:"2026-12-22"},
"c497":{unit:"m",tees:[{name:"BLACK",len:6665},{name:"BlUE",len:6186},{name:"WHITE",len:5690},{name:"YELLOW",len:5152},{name:"RED",len:4577}],par:72,basis:"라고 코스 18홀(Lago-In+Lago-Out)",src:"https://sollago.co.kr/pagesite/course/intro.asp",srcName:"솔라고CC 공식 홈페이지 코스소개",checked:"2026-12-22"},
"c276":{unit:"m",tees:[{name:"BLACK",len:6505},{name:"BLUE",len:6126},{name:"WHITE",len:5643},{name:"GOLD",len:5337},{name:"RED",len:4901}],par:72,basis:"18홀(Lake+Valley)",src:"https://gj.kangdongcnl.com/content/02course/05_01.jsp",srcName:"강동디아너스CC 공식 홈페이지 스코어카드",checked:"2026-12-22"},
"c314":{unit:"m",tees:[{name:"BLUE",len:6497},{name:"WHITE",len:6025},{name:"RED",len:5070}],par:72,basis:"18홀 전체(MARINE+HEALING)",src:"https://www.marinecc.co.kr/course/intro",srcName:"마린CC 공식 홈페이지 코스개요",checked:"2026-12-22"},
"c222":{unit:"m",tees:[{name:"Black",len:6471},{name:"Blue",len:6106},{name:"White",len:5850},{name:"Gold",len:5472},{name:"Red",len:4849}],par:72,basis:"진해 코스 18홀(OUT+IN, 좌그린 기준)",src:"https://www.jhnpcc.co.kr/Course/Intro.aspx",srcName:"아라미르골프앤리조트 공식 홈페이지 코스제원",checked:"2026-12-22"},
"c326":{unit:"m",tees:[{name:"CHAMP TEE",len:5998},{name:"REG TEE",len:5747}],par:72,basis:"18홀 전체(금정+동백)",src:"https://www.bscc.co.kr/course/intro",srcName:"부산컨트리클럽 공식 홈페이지 코스안내도",checked:"2026-12-22"},
"c407":{unit:"m",tees:[{name:"Gold",len:6675},{name:"Black",len:6233},{name:"White",len:5521},{name:"Red",len:4472}],par:72,basis:"18홀 전체(OUT+IN)",src:"https://www.bearportcc.co.kr/pagesite/course/intro.asp",srcName:"웅포CC 공식 홈페이지 코스소개(Blue·Yellow는 일부 홀만 표기돼 제외)",checked:"2026-12-22"},
"c430":{unit:"m",tees:[{name:"Blue",len:6132},{name:"White",len:5695},{name:"Yellow",len:5079},{name:"Red",len:4754}],par:72,basis:"18홀 전체(Mountain+Lake)",src:"https://hillcc.com/swp/course_info",srcName:"석정힐CC 공식 홈페이지 코스개요 및 제원",checked:"2026-12-22"},
"c360":{unit:"m",tees:[{name:"Blue",len:6164},{name:"White",len:5755},{name:"Yellow",len:5338},{name:"Red",len:4735}],par:72,basis:"18홀 전체(West+East)",src:"https://www.theoceanresort.co.kr/country/GolfCourse",srcName:"디오션CC 공식 홈페이지 골프장 코스레이팅",checked:"2026-12-22"},
"c395":{unit:"m",tees:[{name:"Back Tee / Blue",len:6351},{name:"White / Silver",len:5953},{name:"Red",len:4918}],par:72,basis:"18홀 전체(클린+밸리)",src:"https://www.muancleanvalley.com/03course/course01.asp",srcName:"무안 클린밸리CC 공식 홈페이지 코스소개",checked:"2026-12-22"},
"c43":{unit:"m",tees:[{name:"Blue Tee",len:6471},{name:"White Tee",len:5964},{name:"Yellow Tee",len:5021},{name:"Red Tee",len:4511}],par:72,basis:"18홀 전체(OUT 블루+IN 코스모스)",src:"https://alpsdy.com/Course/BlueCourse.aspx",srcName:"알프스대영CC 공식 홈페이지 코스안내(블루·코스모스 코스 홀별 표, 단위는 홀 설명의 미터 표기)",checked:"2026-12-22"},
"c354":{unit:"m",tees:[{name:"블루",len:6422},{name:"화이트",len:6222},{name:"레드",len:5289}],par:71,basis:"18홀 전체(EAST+WEST)",src:"https://www.golfzoncounty.com/golfclub/courseDtl?golfclubSeq=68&courseSeq=54",srcName:"골프존카운티 송도 공식 홈페이지 코스 소개(티 이름은 색 점 확인)",checked:"2026-12-22"},
"c249":{unit:"m",tees:[{name:"블루",len:6507},{name:"화이트",len:6069},{name:"레드",len:5135}],par:72,basis:"18홀 전체(페리돗+제이드)",src:"https://www.golfzoncounty.com/golfclub/courseDtl?golfclubSeq=49&courseSeq=22",srcName:"골프존카운티 경남 공식 홈페이지 코스 소개(티 이름은 색 점 확인)",checked:"2026-12-22"},
"c336":{unit:"m",tees:[{name:"BLUE",len:6423},{name:"WHITE",len:6011},{name:"YELLOW",len:5534}],par:72,basis:"18홀(EAST+WEST), RED는 일부 홀 두 값 표기로 제외",src:"https://inseoul27.co.kr/m21.php",srcName:"인서울27골프클럽 공식 홈페이지 코스소개(EAST·WEST 홀별)",checked:"2026-12-22"},
"c156":{unit:"m",tees:[{name:"Black",len:6680},{name:"Blue",len:6326},{name:"White",len:5866},{name:"Red",len:4893}],par:72,basis:"18홀 전체(PAMPAS+VALLEY)",src:"https://www.golfclubq.com/course/allcourse.asp",srcName:"골프클럽Q 공식 홈페이지 코스소개(단위는 홀별 공략도 m 표기로 확인)",checked:"2026-12-23"},
"c250":{unit:"m",tees:[{name:"Back",len:6294},{name:"Reg",len:5957},{name:"Lady",len:5311}],par:72,basis:"18홀 전체(서+동)",src:"https://www.bkcc.co.kr/sub2_1",srcName:"부곡컨트리클럽 공식 홈페이지 전체코스",checked:"2026-12-23"},
"c112":{unit:"m",tees:[{name:"Black",len:6370},{name:"Blue",len:5880},{name:"White",len:5453},{name:"Red",len:4948}],par:72,basis:"18홀 전체(동+서)",src:"https://www.visionhillscc.co.kr/course/east_course01.asp",srcName:"비전힐스CC 공식 홈페이지 코스공략법(동·서 코스 홀별)",checked:"2026-12-23"},
"c176":{unit:"yd",tees:[{name:"champion",len:7209},{name:"regular",len:6461},{name:"lady",len:5681}],par:72,basis:"18홀 전체(Mountain+Hill)",src:"https://www.ildonglakes.co.kr/course",srcName:"일동레이크 골프클럽 공식 홈페이지 코스개요(코스제원, 단위는 코스규모 Yard 표기)",checked:"2026-12-23"},
"c193":{unit:"m",tees:[{name:"Black",len:6279},{name:"Championship",len:5905},{name:"White",len:5493},{name:"Front",len:5048},{name:"Ladies",len:4583}],par:72,basis:"18홀 전체(OUT+IN)",src:"https://www.jayucc.co.kr/course-guide/course-overview",srcName:"자유컨트리클럽 공식 홈페이지 전체 코스 소개",checked:"2026-12-23"},
"c205":{unit:"m",tees:[{name:"BLUE",len:6671},{name:"WHITE",len:5769},{name:"YELLOW",len:5274},{name:"RED",len:4735}],par:72,basis:"18홀 전체(벨라+루체)",src:"https://thesiena.co.kr/content/velluto_course_1",srcName:"더시에나 벨루토 공식 홈페이지 코스소개",checked:"2026-12-23"},
"c528":{unit:"m",tees:[{name:"Blue",len:6209},{name:"White",len:5741},{name:"Red",len:4735}],par:72,basis:"18홀 전체(EAST+WEST)",src:"https://www.clublonge.com/Club/songnisan/Course",srcName:"속리산CC(클럽디속리산) 공식 홈페이지 코스소개",checked:"2026-12-29"},
"c534":{unit:"m",tees:[{name:"블랙 TEE",len:6482},{name:"블루 TEE",len:6105},{name:"화이트 TEE",len:5796},{name:"레드 TEE",len:5039}],par:73,basis:"18홀 전체(G+S)",src:"https://illitegolfnresort.co.kr/golf/course/intro",srcName:"일라이트 컨트리클럽 공식 홈페이지 코스안내 홀 별 거리집계",checked:"2026-12-29"},
"c234":{unit:"m",tees:[{name:"Black",len:6445},{name:"Blue",len:6196},{name:"White",len:5899},{name:"Yellow",len:5466},{name:"Red",len:5099}],par:72,basis:"27홀 중 18홀 조합(HILL+PINE)",src:"https://www.leaderscc.com/course/overview",srcName:"리더스 컨트리클럽 공식 홈페이지 코스 소개",checked:"2026-12-29"},
"c260":{unit:"m",tees:[{name:"Blue",len:6471},{name:"White",len:6032},{name:"Red",len:4826}],par:72,basis:"27홀 중 18홀 조합(남+동)",src:"https://www.clubd.com/geochang/course/courseIntro.do",srcName:"클럽디 거창 공식 홈페이지 코스 소개",checked:"2026-12-29"},
"c171":{unit:"yd",tees:[{name:"BACK",len:6907},{name:"REGULAR",len:6593},{name:"FRONT",len:6159},{name:"LADIES",len:5479}],par:72,basis:"27홀 중 18홀 조합(WEST+MIDDLE)",src:"https://www.adoniscc.co.kr/course/score",srcName:"포천아도니스 C.C 공식 홈페이지 코스 소개",checked:"2026-12-29"},
"c197":{unit:"yd",tees:[{name:"blue",len:7049},{name:"white",len:6454},{name:"red",len:5469}],par:72,basis:"27홀 중 18홀 조합(LAKE+MOUNTAIN)",src:"https://www.rexfield.com/course/lake",srcName:"렉스필드 컨트리클럽 공식 홈페이지 코스 소개",checked:"2026-12-29"}
};
window.TEELEN_NOCHECK=window.TEELEN_NOCHECK||{};
window.TEELEN_NOCHECK["c228"]="2026-12-29";
window.TEELEN_NOCHECK["c231"]="2026-12-29";
window.TEELEN_NOCHECK["c241"]="2026-12-29";
window.TEELEN_NOCHECK["c242"]="2026-12-29";
window.TEELEN_NOCHECK["c244"]="2026-12-29";
window.TEELEN_NOCHECK["c251"]="2026-12-29";
window.TEELEN_NOCHECK["c252"]="2026-12-29";
window.TEELEN_NOCHECK["c258"]="2026-12-29";
window.TEELEN_NOCHECK["c296"]="2026-12-29";
window.TEELEN_NOCHECK["c297"]="2026-12-29";
window.TEELEN_NOCHECK["c298"]="2026-12-29";
window.TEELEN_NOCHECK["c301"]="2026-12-29";
window.TEELEN_NOCHECK["c309"]="2026-12-29";
window.TEELEN_NOCHECK["c330"]="2026-12-29";
window.TEELEN_NOCHECK["c331"]="2026-12-29";
window.TEELEN_NOCHECK["c335"]="2026-12-29";
window.TEELEN_NOCHECK["c229"]="2026-12-29";
window.TEELEN_NOCHECK["c180"]="2026-12-29";
window.TEELEN_NOCHECK["c187"]="2026-12-29";
window.TEELEN_NOCHECK["c188"]="2026-12-29";
window.TEELEN_NOCHECK["c16"]="2026-12-29";
window.TEELEN_NOCHECK["c17"]="2026-12-29";
window.TEELEN_NOCHECK["c153"]="2026-12-29";
window.TEELEN_NOCHECK["c2"]="2026-12-29";
window.TEELEN["c391"]={"unit":"m","tees":[{"name":"CHAMPION TEE","len":6867},{"name":"BACK TEE","len":6280},{"name":"REGULAR TEE","len":5839},{"name":"FRONT TEE","len":5382},{"name":"LADIES TEE","len":4811}],"par":72,"basis":"27홀 중 18홀 조합(챌린지+스카이)","src":"https://acrogolf.co.kr/html/course/course_02.asp","srcName":"아크로 컨트리클럽 공식 홈페이지 코스 소개","checked":"2026-12-29"};
window.TEELEN_NOCHECK["c361"]="2026-12-29";
window.TEELEN_NOCHECK["c365"]="2026-12-29";
window.TEELEN_NOCHECK["c377"]="2026-12-29";
window.TEELEN_NOCHECK["c383"]="2026-12-29";
window.TEELEN["c413"]={"unit":"m","tees":[{"name":"블루","len":6531},{"name":"화이트","len":6016},{"name":"레드","len":4542}],"par":72,"basis":"27홀 중 18홀 조합(드래곤+레이크)","src":"https://golfzoncounty.com/golfclub/courseDtl?golfclubSeq=55&courseSeq=34","srcName":"골프존카운티 드래곤 공식 홈페이지 코스 소개","checked":"2026-12-29"};
window.TEELEN["c517"]={"unit":"m","tees":[{"name":"블루","len":6486},{"name":"화이트","len":6126},{"name":"레드","len":5317}],"par":72,"basis":"27홀 중 18홀 조합(레이크+마운틴)","src":"https://golfzoncounty.com/golfclub/courseDtl?golfclubSeq=4&courseSeq=9","srcName":"골프존카운티 진천 공식 홈페이지 코스 소개","checked":"2026-12-29"};
/* 2026-12-29 확인했지만 넣지 못한 곳: 합계 불일치 c474 / 단위 미표기 c343 / 티 구분·티 이름 확인 불가 c345·c412·c431 / 티별 자료 없음 c313·c369·c370 */
window.TEELEN_NOCHECK["c313"]="2026-12-29";
window.TEELEN_NOCHECK["c343"]="2026-12-29";
window.TEELEN_NOCHECK["c345"]="2026-12-29";
window.TEELEN_NOCHECK["c369"]="2026-12-29";
window.TEELEN_NOCHECK["c370"]="2026-12-29";
window.TEELEN_NOCHECK["c412"]="2026-12-29";
window.TEELEN_NOCHECK["c431"]="2026-12-29";
window.TEELEN_NOCHECK["c474"]="2026-12-29";
window.TEELEN["c404"]={"unit":"m","tees":[{"name":"Black","len":6957},{"name":"Blue","len":6365},{"name":"White","len":6079},{"name":"Yellow","len":5604},{"name":"Red","len":4861}],"par":72,"basis":"81홀 중 18홀 조합(토너먼트 OUT+IN)","src":"https://www.gunsancc.net/main/golf?tab=tournament-out","srcName":"군산 골프&리조트 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN["c437"]={"unit":"m","tees":[{"name":"Blue","len":6346},{"name":"White","len":5862},{"name":"Gold","len":5384},{"name":"Red","len":4819}],"par":72,"basis":"27홀 중 18홀 조합(와일드+비치힐스)","src":"https://www.ecolandjeju.co.kr/view/viewLink.do?page=homepage/KOR/course/course_spec","srcName":"에코랜드 골프클럽 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN["c440"]={"unit":"m","tees":[{"name":"Champion","len":6359},{"name":"Regular","len":5882},{"name":"Ldaies","len":4827}],"par":72,"basis":"18홀(서코스+동코스), 일부 홀 값이 없는 Front 티는 제외","src":"https://thesiena.co.kr/content/cc_course_3","srcName":"더시에나 제주 공식 홈페이지 코스 소개","checked":"2026-12-30"};
/* 2026-12-30 확인했지만 넣지 못한 곳: 합계 불일치 c393 / 티 이름·단위 미표기 c411·c439 / 접속 차단·불가 c221·c236·c248·c302·c300·c332·c340·c363·c389·c308·c321·c320·c425·c433·c438·c434·c421·c428·c424·c385·c344·c398·c306 */
window.TEELEN_NOCHECK["c393"]="2026-12-30";
window.TEELEN_NOCHECK["c411"]="2026-12-30";
window.TEELEN_NOCHECK["c439"]="2026-12-30";
window.TEELEN_NOCHECK["c221"]="2026-12-30";
window.TEELEN_NOCHECK["c236"]="2026-12-30";
window.TEELEN_NOCHECK["c306"]="2026-12-30";
window.TEELEN_NOCHECK["c248"]="2026-12-30";
window.TEELEN_NOCHECK["c302"]="2026-12-30";
window.TEELEN_NOCHECK["c300"]="2026-12-30";
window.TEELEN_NOCHECK["c332"]="2026-12-30";
window.TEELEN_NOCHECK["c340"]="2026-12-30";
window.TEELEN_NOCHECK["c363"]="2026-12-30";
window.TEELEN_NOCHECK["c389"]="2026-12-30";
window.TEELEN_NOCHECK["c308"]="2026-12-30";
window.TEELEN_NOCHECK["c321"]="2026-12-30";
window.TEELEN_NOCHECK["c320"]="2026-12-30";
window.TEELEN_NOCHECK["c425"]="2026-12-30";
window.TEELEN_NOCHECK["c433"]="2026-12-30";
window.TEELEN_NOCHECK["c438"]="2026-12-30";
window.TEELEN_NOCHECK["c434"]="2026-12-30";
window.TEELEN_NOCHECK["c421"]="2026-12-30";
window.TEELEN_NOCHECK["c428"]="2026-12-30";
window.TEELEN_NOCHECK["c424"]="2026-12-30";
window.TEELEN_NOCHECK["c385"]="2026-12-30";
window.TEELEN_NOCHECK["c344"]="2026-12-30";
window.TEELEN_NOCHECK["c398"]="2026-12-30";
window.TEELEN["c103"]={"unit":"m","tees":[{"name":"Back Tee","len":6242},{"name":"Regular Tee","len":5863}],"par":72,"basis":"27홀 중 18홀 조합(동코스+서코스, L 기준)","src":"https://baliosgc.com/mcourse/m_guide_out.asp","srcName":"발리오스 컨트리클럽 공식 홈페이지 코스 소개","checked":"2026-12-30"};
// 2026-12-30 2차: 단위 미표기(c164), 접속 차단·불가(나머지)
window.TEELEN_NOCHECK["c164"]="2026-12-30";
window.TEELEN_NOCHECK["c67"]="2026-12-30";
window.TEELEN_NOCHECK["c68"]="2026-12-30";
window.TEELEN_NOCHECK["c70"]="2026-12-30";
window.TEELEN_NOCHECK["c77"]="2026-12-30";
window.TEELEN_NOCHECK["c91"]="2026-12-30";
window.TEELEN_NOCHECK["c86"]="2026-12-30";
window.TEELEN_NOCHECK["c93"]="2026-12-30";
window.TEELEN_NOCHECK["c94"]="2026-12-30";
window.TEELEN_NOCHECK["c117"]="2026-12-30";
window.TEELEN_NOCHECK["c142"]="2026-12-30";
window.TEELEN_NOCHECK["c158"]="2026-12-30";
window.TEELEN_NOCHECK["c165"]="2026-12-30";
window.TEELEN_NOCHECK["c168"]="2026-12-30";
window.TEELEN_NOCHECK["c137"]="2026-12-30";
window.TEELEN_NOCHECK["c162"]="2026-12-30";
window.TEELEN_NOCHECK["c151"]="2026-12-30";
window.TEELEN["c141"]={"unit":"m","tees":[{"name":"BLUE TEE","len":6417},{"name":"WHITE TEE","len":5893},{"name":"RED TEE","len":4887}],"par":72,"basis":"18홀 전체(WEST+EAST)","src":"https://www.songchoo.co.kr/course-introduction/course-features","srcName":"송추컨트리클럽 공식 홈페이지 코스 소개","checked":"2026-12-30"};
// 2026-12-30 3차: 합계 불일치(c64·c78), 접속 차단·불가(c66·c109)
window.TEELEN_NOCHECK["c64"]="2026-12-30";
window.TEELEN_NOCHECK["c78"]="2026-12-30";
window.TEELEN_NOCHECK["c66"]="2026-12-30";
window.TEELEN_NOCHECK["c109"]="2026-12-30";
// 2026-12-30 4차: 접속 차단·불가(c225·c237·c240·c261·c294·c318·c322·c333·c342·c387·c396·c408·c435·c442·c448·c409·c405·c253), 코스 자료 없음(c257·c303·c317·c362·c417·c401·c422), 티 구분 미표기·합계 불일치(c386), 홀별 자료 일부만(c359), 티별 자료 없음(c432), 홀 상단 표기와 티 표 불일치(c445)
window.TEELEN_NOCHECK["c225"]="2026-12-30";
window.TEELEN_NOCHECK["c237"]="2026-12-30";
window.TEELEN_NOCHECK["c240"]="2026-12-30";
window.TEELEN_NOCHECK["c261"]="2026-12-30";
window.TEELEN_NOCHECK["c294"]="2026-12-30";
window.TEELEN_NOCHECK["c318"]="2026-12-30";
window.TEELEN_NOCHECK["c322"]="2026-12-30";
window.TEELEN_NOCHECK["c333"]="2026-12-30";
window.TEELEN_NOCHECK["c342"]="2026-12-30";
window.TEELEN_NOCHECK["c387"]="2026-12-30";
window.TEELEN_NOCHECK["c396"]="2026-12-30";
window.TEELEN_NOCHECK["c408"]="2026-12-30";
window.TEELEN_NOCHECK["c435"]="2026-12-30";
window.TEELEN_NOCHECK["c442"]="2026-12-30";
window.TEELEN_NOCHECK["c448"]="2026-12-30";
window.TEELEN_NOCHECK["c409"]="2026-12-30";
window.TEELEN_NOCHECK["c405"]="2026-12-30";
window.TEELEN_NOCHECK["c253"]="2026-12-30";
window.TEELEN_NOCHECK["c257"]="2026-12-30";
window.TEELEN_NOCHECK["c303"]="2026-12-30";
window.TEELEN_NOCHECK["c317"]="2026-12-30";
window.TEELEN_NOCHECK["c362"]="2026-12-30";
window.TEELEN_NOCHECK["c417"]="2026-12-30";
window.TEELEN_NOCHECK["c401"]="2026-12-30";
window.TEELEN_NOCHECK["c422"]="2026-12-30";
window.TEELEN_NOCHECK["c386"]="2026-12-30";
window.TEELEN_NOCHECK["c359"]="2026-12-30";
window.TEELEN_NOCHECK["c432"]="2026-12-30";
window.TEELEN_NOCHECK["c445"]="2026-12-30";
window.TEELEN["c457"]={"unit":"m","tees":[{"name":"블랙","len":6827},{"name":"블루","len":6409},{"name":"화이트","len":6034},{"name":"옐로","len":5600}],"par":72,"basis":"Halla 코스 18홀(OUT+IN), 티 색 점 기준. 레드는 일부 홀에 두 곳이 표기돼 제외","src":"https://ananti.kr/ko/jeju/JJ0106","srcName":"아난티 제주 공식 홈페이지 코스 소개","checked":"2026-12-30"};
// 2026-12-30 5차: 코스 자료 없음(c293·c429·c452·c453), 접속 차단·불가(c327·c394·c454), 홀별 자료 일부만(c446), 티 구분 미표기(c450·c451)
window.TEELEN_NOCHECK["c293"]="2026-12-30";
window.TEELEN_NOCHECK["c327"]="2026-12-30";
window.TEELEN_NOCHECK["c394"]="2026-12-30";
window.TEELEN_NOCHECK["c429"]="2026-12-30";
window.TEELEN_NOCHECK["c446"]="2026-12-30";
window.TEELEN_NOCHECK["c450"]="2026-12-30";
window.TEELEN_NOCHECK["c451"]="2026-12-30";
window.TEELEN_NOCHECK["c452"]="2026-12-30";
window.TEELEN_NOCHECK["c453"]="2026-12-30";
window.TEELEN_NOCHECK["c454"]="2026-12-30";
// 2026-12-30 6차: 접속 차단·불가(c460·c464·c465), 코스 자료 없음(c462·c463)
window.TEELEN["c458"]={"unit":"m","tees":[{"name":"블랙","len":6779},{"name":"블루","len":6378},{"name":"화이트","len":5947},{"name":"옐로","len":5415},{"name":"레드","len":4964}],"par":72,"basis":"North+South 18홀(티 색 표시 기준)","src":"https://www.blackstoneresort.com/jj/courseView?where=course-north-01","srcName":"블랙스톤 제주 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c460"]="2026-12-30";
window.TEELEN_NOCHECK["c462"]="2026-12-30";
window.TEELEN_NOCHECK["c463"]="2026-12-30";
window.TEELEN_NOCHECK["c464"]="2026-12-30";
window.TEELEN_NOCHECK["c465"]="2026-12-30";
// 2026-12-30 7차: 합계 불일치(c116·c119·c128), 티별 자료 없음(c106·c470), 좌우 이중 표기(c136), 접속 차단·불가(c71·c73·c92·c110·c126·c152)
window.TEELEN["c65"]={"unit":"m","tees":[{"name":"챔피언티","len":5951},{"name":"레귤러티","len":5647}],"par":72,"basis":"18홀(남코스+서코스), 홀별 화면에만 있는 레이디티는 제외","src":"https://www.pineresort.com/Golf/CourseInfo.aspx","srcName":"양지파인리조트 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c71"]="2026-12-30";
window.TEELEN_NOCHECK["c73"]="2026-12-30";
window.TEELEN_NOCHECK["c92"]="2026-12-30";
window.TEELEN_NOCHECK["c106"]="2026-12-30";
window.TEELEN_NOCHECK["c110"]="2026-12-30";
window.TEELEN_NOCHECK["c116"]="2026-12-30";
window.TEELEN_NOCHECK["c119"]="2026-12-30";
window.TEELEN_NOCHECK["c126"]="2026-12-30";
window.TEELEN_NOCHECK["c128"]="2026-12-30";
window.TEELEN_NOCHECK["c136"]="2026-12-30";
window.TEELEN_NOCHECK["c152"]="2026-12-30";
window.TEELEN_NOCHECK["c470"]="2026-12-30";
window.TEELEN_NOCHECK["c139"]="2026-12-30";
window.TEELEN_NOCHECK["c157"]="2026-12-30";
window.TEELEN_NOCHECK["c166"]="2026-12-30";
window.TEELEN_NOCHECK["c169"]="2026-12-30";
window.TEELEN_NOCHECK["c183"]="2026-12-30";
window.TEELEN_NOCHECK["c199"]="2026-12-30";
window.TEELEN["c133"]={"unit":"m","tees":[{"name":"Blue","len":6024},{"name":"White1","len":5618},{"name":"Red","len":4536}],"par":72,"basis":"18홀(비앙+네오 코스, 왼쪽(L) 그린 기준). 홀 값이 빠진 White2는 제외","src":"https://www.logebiengc.com/html/course/course_01.asp","srcName":"로제비앙GC 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c115"]="2026-12-30";
window.TEELEN["c179"]={"unit":"m","tees":[{"name":"Black","len":6473},{"name":"Blue","len":5943},{"name":"White","len":5500},{"name":"Red","len":4985}],"par":72,"basis":"27홀 중 18홀(팰리스+캐슬 코스)","src":"https://www.fortunehills.co.kr/Course/Course.aspx","srcName":"포천힐스CC 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c174"]="2026-12-30";
window.TEELEN_NOCHECK["c184"]="2026-12-30";
window.TEELEN_NOCHECK["c190"]="2026-12-30";
window.TEELEN_NOCHECK["c209"]="2026-12-30";
window.TEELEN=window.TEELEN||{};window.TEELEN_NOCHECK=window.TEELEN_NOCHECK||{};
window.TEELEN["c146"]={"unit":"m","tees":[{"name":"White","len":4943},{"name":"Red","len":4379}],"par":72,"basis":"18홀(부오나+호파크 코스)","src":"https://www.bavista.co.kr/Public/Course/Info","srcName":"비에이비스타 공식 홈페이지 코스 소개","checked":"2026-12-30"};
// c149 블랙스톤 이천: 티 6개 중 2개 색 구분 불가
window.TEELEN_NOCHECK["c149"]="2026-12-30";
window.TEELEN=window.TEELEN||{};window.TEELEN_NOCHECK=window.TEELEN_NOCHECK||{};
window.TEELEN["c219"]={"unit":"m","tees":[{"name":"Black","len":6664},{"name":"Blue","len":6343},{"name":"White","len":5997},{"name":"Gold","len":5384},{"name":"Red","len":4710}],"par":72,"basis":"27홀 중 18홀(대한+민국 코스)","src":"https://www.jayurocc.com/View?ID=course01","srcName":"자유로CC 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN["c10"]={"unit":"m","tees":[{"name":"Black Tee","len":6593},{"name":"Gold Tee","len":6109},{"name":"White Tee","len":5753},{"name":"Silver Tee","len":5335},{"name":"Red Tee","len":4714}],"par":72,"basis":"36홀 중 18홀(올드코스 OUT+IN)","src":"https://lavieestbellegolfnresort.com/oldcourse/pagesite/course/intro.asp","srcName":"라비에벨 컨트리클럽 올드코스 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c22"]="2026-12-30";
window.TEELEN["c208"]={"unit":"yd","tees":[{"name":"BLACK","len":7235},{"name":"BLUE","len":6803},{"name":"WHITE","len":6408},{"name":"YELLOW","len":5946},{"name":"RED","len":5189}],"par":72,"basis":"동 코스 9홀 + 서 코스 9홀, 홀별 값 합산","src":"https://www.ferrumclub.com/course/east.asp","srcName":"페럼클럽 공식 홈페이지 코스 소개","checked":"2026-12-30"};
// c6 파가니카, c178 푸른솔 포천, c200 신라: 공식 홈페이지의 홀별 합산이 공식 합계와 불일치
window.TEELEN_NOCHECK["c6"]="2026-12-30";
window.TEELEN_NOCHECK["c178"]="2026-12-30";
window.TEELEN_NOCHECK["c200"]="2026-12-30";
// c175 몽베르(비회원제): 공식 페이지에 티 이름이 없고 홀별 값이 페이지마다 다름
window.TEELEN_NOCHECK["c175"]="2026-12-30";
// c195 아리지: 공식 코스제원의 홀별 합산이 공식 합계와 불일치. c392·c444: 공식 홈페이지를 찾지 못함
window.TEELEN=window.TEELEN||{};window.TEELEN_NOCHECK=window.TEELEN_NOCHECK||{};
window.TEELEN_NOCHECK["c195"]="2026-12-30";
window.TEELEN_NOCHECK["c392"]="2026-12-30";
window.TEELEN_NOCHECK["c444"]="2026-12-30";
// c154 더크로스비: 공식 코스공략도의 파3홀에 흰색 점 거리가 두 값이라 티를 구분할 수 없음
window.TEELEN_NOCHECK["c154"]="2026-12-30";
// 2026-12-30 8차: 접속 차단·불가(c74·c101·c196·c347·c29·c3·c185·c127·c4·c45·c9), 로봇 규칙 차단(c204·c11·c173·c19·c81·c23)
window.TEELEN["c148"]={"unit":"yd","tees":[{"name":"노랑","len":7226},{"name":"파랑","len":6799},{"name":"흰색","len":6353},{"name":"회색","len":5822},{"name":"빨강","len":5180}],"par":72,"basis":"Lake·Mountain 코스 18홀 합산(티 색 점 기준)","src":"https://www.sscc.co.kr/course","srcName":"사우스스프링스 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c74"]="2026-12-30";
window.TEELEN_NOCHECK["c101"]="2026-12-30";
window.TEELEN_NOCHECK["c196"]="2026-12-30";
window.TEELEN_NOCHECK["c347"]="2026-12-30";
window.TEELEN_NOCHECK["c29"]="2026-12-30";
window.TEELEN_NOCHECK["c3"]="2026-12-30";
window.TEELEN_NOCHECK["c185"]="2026-12-30";
window.TEELEN_NOCHECK["c127"]="2026-12-30";
window.TEELEN_NOCHECK["c4"]="2026-12-30";
window.TEELEN_NOCHECK["c45"]="2026-12-30";
window.TEELEN_NOCHECK["c9"]="2026-12-30";
window.TEELEN_NOCHECK["c204"]="2026-12-30";
window.TEELEN_NOCHECK["c11"]="2026-12-30";
window.TEELEN_NOCHECK["c173"]="2026-12-30";
window.TEELEN_NOCHECK["c19"]="2026-12-30";
window.TEELEN_NOCHECK["c81"]="2026-12-30";
window.TEELEN_NOCHECK["c23"]="2026-12-30";
window.TEELEN["c218"]={"unit":"yd","tees":[{"name":"Blue","len":6832},{"name":"White","len":6356},{"name":"Yellow","len":5897},{"name":"Red","len":5286}],"basis":"G+NEW 코스 18홀(27홀 중 대표 조합), 코스 레이팅 인증서 표기","src":"https://www.venuegcc.com/course/course-rating","srcName":"베뉴지CC 공식 홈페이지 코스 소개","checked":"2026-12-30"};
// 2026-12-30 9차: 월송리(홀마다 티 수가 달라 티 구분 불가), 성문안(대체 티 두 값 표기), 메이플비치(티 구분 미표기)
window.TEELEN_NOCHECK["c13"]="2026-12-30";
window.TEELEN_NOCHECK["c15"]="2026-12-30";
window.TEELEN_NOCHECK["c24"]="2026-12-30";
// 2026-12-30 10차: 양평TPC 추가. 동원썬밸리·아덴힐·샤인데일(합계 불일치), 플라밍고(티 구분 미표기), 비에이비스타(단위 미표기)
window.TEELEN["c186"]={"unit":"m","tees":[{"name":"CHAMPION","len":7133},{"name":"REGULAR","len":6399},{"name":"FRONT","len":6013},{"name":"LADIES","len":5444}],"par":72,"basis":"LUNAR+SOLAR 코스 18홀(27홀 중 대표 조합)","src":"https://www.clublonge.com/Club/yangpyeong/Course","srcName":"양평TPC 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c42"]="2026-12-30";
window.TEELEN_NOCHECK["c441"]="2026-12-30";
window.TEELEN_NOCHECK["c38"]="2026-12-30";
window.TEELEN_NOCHECK["c488"]="2026-12-30";
window.TEELEN_NOCHECK["c145"]="2026-12-30";

// 2026-12-30 11차: 라데나(티마다 거리 값이 두 개), 엘리시안 강촌(m·yd 단위 표기 충돌), 알펜시아(코스 소개에서 티별 자료를 찾지 못함)
window.TEELEN_NOCHECK["c0"]="2026-12-30";
window.TEELEN_NOCHECK["c1"]="2026-12-30";
window.TEELEN_NOCHECK["c54"]="2026-12-30";
// 2026-12-30 12차: 클럽72(바다) 추가. 석모도(홀별 합계 불일치), 로얄링스(단위 미표기), 골든베이·아난티 중앙(티 이름 미표기), 설악썬밸리(단위 미표기), 세이지우드 홍천·벨라스톤(티 구분 미표기)
window.TEELEN["c350"]={"unit":"m","tees":[{"name":"Tournament","len":6320},{"name":"Champion-ship","len":5990},{"name":"Regular","len":5698},{"name":"Honors","len":5205},{"name":"Ladies","len":4701}],"par":72,"basis":"클래식코스 18홀(바다 63홀 중 대표 조합)","src":"https://www.onetheclub.com/club72/course","srcName":"원더클럽 클럽72CC 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c355"]="2026-12-30";
window.TEELEN_NOCHECK["c494"]="2026-12-30";
window.TEELEN_NOCHECK["c495"]="2026-12-30";
window.TEELEN_NOCHECK["c492"]="2026-12-30";
window.TEELEN_NOCHECK["c500"]="2026-12-30";
window.TEELEN_NOCHECK["c59"]="2026-12-30";
window.TEELEN_NOCHECK["c37"]="2026-12-30";
window.TEELEN_NOCHECK["c44"]="2026-12-30";
window.TEELEN["c356"]={"unit":"m","tees":[{"name":"Black","len":6623},{"name":"Blue","len":6118},{"name":"White","len":5728},{"name":"Red","len":4916}],"par":72,"basis":"East·West 코스 18홀","src":"https://www.orangedunesyj.com/course-guide","srcName":"오렌지듄스 영종 골프클럽 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c113"]="2026-12-30";
window.TEELEN_NOCHECK["c130"]="2026-12-30";
window.TEELEN_NOCHECK["c138"]="2026-12-30";
window.TEELEN_NOCHECK["c155"]="2026-12-30";
window.TEELEN_NOCHECK["c212"]="2026-12-30";
window.TEELEN_NOCHECK["c213"]="2026-12-30";
window.TEELEN_NOCHECK["c217"]="2026-12-30";
window.TEELEN_NOCHECK["c349"]="2026-12-30";
window.TEELEN_NOCHECK["c352"]="2026-12-30";
window.TEELEN["c36"]={"unit":"m","tees":[{"name":"BLUE","len":6300},{"name":"RED","len":4362}],"par":72,"basis":"Mountain·Oasis 코스 18홀(공식 표에는 BLUE·RED만 표기)","src":"https://www.clubmow.com/course-info/courseInfo-infoForum-forum-introduction","srcName":"클럽모우 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN["c47"]={"unit":"m","tees":[{"name":"Black","len":6399},{"name":"Blue","len":5989},{"name":"White","len":5568},{"name":"White","len":4998},{"name":"Red","len":4390}],"par":72,"basis":"C·E 코스 18홀(공식 표에 White가 두 줄로 표기)","src":"https://www.bella45.com/masters/swp/courseInfoC","srcName":"벨라45 마스터스클럽 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN["c102"]={"unit":"m","tees":[{"name":"Blue","len":6140},{"name":"White","len":5758},{"name":"Red","len":5343}],"par":72,"basis":"동·남 코스 18홀(36홀 중)","src":"https://www.ghcc.kr/","srcName":"기흥컨트리클럽 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c31"]="2026-12-30";
window.TEELEN_NOCHECK["c33"]="2026-12-30";
window.TEELEN_NOCHECK["c34"]="2026-12-30";
window.TEELEN_NOCHECK["c35"]="2026-12-30";
window.TEELEN_NOCHECK["c39"]="2026-12-30";
window.TEELEN_NOCHECK["c46"]="2026-12-30";
window.TEELEN_NOCHECK["c48"]="2026-12-30";
window.TEELEN_NOCHECK["c55"]="2026-12-30";
window.TEELEN_NOCHECK["c60"]="2026-12-30";
window.TEELEN_NOCHECK["c61"]="2026-12-30";
window.TEELEN_NOCHECK["c62"]="2026-12-30";
window.TEELEN_NOCHECK["c63"]="2026-12-30";
window.TEELEN_NOCHECK["c143"]="2026-12-30";
window.TEELEN_NOCHECK["c189"]="2026-12-30";
window.TEELEN_NOCHECK["c203"]="2026-12-30";
window.TEELEN_NOCHECK["c206"]="2026-12-30";
window.TEELEN_NOCHECK["c358"]="2026-12-30";
window.TEELEN["c75"]={"unit":"m","tees":[{"name":"검정","len":6480},{"name":"파랑","len":6165},{"name":"흰색","len":5785},{"name":"황갈색","len":5450},{"name":"빨강","len":5084}],"par":72,"basis":"OUT·IN 18홀(색 점 표기, 홀별 거리 합산)","src":"https://www.namboocc.co.kr/course/one/hole01.do","srcName":"남부컨트리클럽 공식 홈페이지 코스 공략","checked":"2026-12-30"};
window.TEELEN["c191"]={"unit":"m","tees":[{"name":"Black","len":6948},{"name":"Blue","len":6747},{"name":"White","len":6358},{"name":"Yellow","len":5543},{"name":"Red","len":5023}],"basis":"남·서 코스 18홀(27홀 중)","src":"https://www.kccgolf.co.kr/common/course/course.php","srcName":"금강컨트리클럽 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN["c214"]={"unit":"m","tees":[{"name":"파랑","len":5907},{"name":"흰색","len":5497},{"name":"빨강","len":4824}],"par":72,"basis":"자작나무·느티나무 코스 18홀(27홀 중, 색 점 표기, 홀별 거리 합산)","src":"https://ananti.kr/ko/chord/CD0205","srcName":"아난티 코드 공식 홈페이지 코스 안내","checked":"2026-12-30"};
window.TEELEN_NOCHECK["c131"]="2026-12-30";
window.TEELEN_NOCHECK["c132"]="2026-12-30";
window.TEELEN_NOCHECK["c160"]="2026-12-30";
window.TEELEN_NOCHECK["c170"]="2026-12-30";
window.TEELEN_NOCHECK["c181"]="2026-12-30";
window.TEELEN_NOCHECK["c182"]="2026-12-30";
window.TEELEN_NOCHECK["c210"]="2026-12-30";
window.TEELEN_NOCHECK["c211"]="2026-12-30";
window.TEELEN_NOCHECK["c215"]="2026-12-30";
window.TEELEN_NOCHECK["c346"]="2026-12-30";
window.TEELEN_NOCHECK["c353"]="2026-12-30";
window.TEELEN_NOCHECK["c541"]="2026-12-30";
window.TEELEN_NOCHECK["c5"]="2026-12-30";
window.TEELEN_NOCHECK["c7"]="2026-12-30";
window.TEELEN_NOCHECK["c12"]="2026-12-30";
window.TEELEN_NOCHECK["c25"]="2026-12-30";
window.TEELEN_NOCHECK["c27"]="2026-12-30";
window.TEELEN_NOCHECK["c339"]="2026-12-30";
window.TEELEN_NOCHECK["c472"]="2026-12-30";
window.TEELEN_NOCHECK["c337"]="2026-12-30";
window.TEELEN_NOCHECK["c473"]="2026-12-30";
window.TEELEN_NOCHECK["c482"]="2026-12-30";
window.TEELEN_NOCHECK["c483"]="2026-12-30";
window.TEELEN_NOCHECK["c486"]="2026-12-30";
window.TEELEN_NOCHECK["c489"]="2026-12-30";
window.TEELEN_NOCHECK["c490"]="2026-12-30";
window.TEELEN_NOCHECK["c493"]="2026-12-30";
window.TEELEN_NOCHECK["c499"]="2026-12-30";
window.TEELEN_NOCHECK["c509"]="2026-12-30";
window.TEELEN_NOCHECK["c510"]="2026-12-30";
window.TEELEN_NOCHECK["c511"]="2026-12-30";
window.TEELEN_NOCHECK["c515"]="2026-12-30";
window.TEELEN_NOCHECK["c40"]="2026-12-30";
window.TEELEN_NOCHECK["c49"]="2026-12-30";
window.TEELEN_NOCHECK["c50"]="2026-12-30";
window.TEELEN_NOCHECK["c52"]="2026-12-30";
window.TEELEN_NOCHECK["c53"]="2026-12-30";
window.TEELEN_NOCHECK["c323"]="2026-12-30";
window.TEELEN_NOCHECK["c475"]="2026-12-30";
window.TEELEN_NOCHECK["c476"]="2026-12-30";
window.TEELEN_NOCHECK=window.TEELEN_NOCHECK||{};
window.TEELEN_NOCHECK["c521"]="2026-12-30";
window.TEELEN_NOCHECK["c531"]="2026-12-30";
window.TEELEN_NOCHECK["c537"]="2026-12-30";
window.TEELEN=window.TEELEN||{};
window.TEELEN["c466"]={"unit":"yd","tees":[{"name":"black","len":7213},{"name":"blue","len":6622},{"name":"white","len":6158},{"name":"gold","len":5389},{"name":"red","len":5008}],"par":72,"basis":"36홀 중 West+North 대표 조합(회원제·대중제 코스 구분 미표기)","src":"https://www.cypress.co.kr/swp/course","srcName":"사이프러스 골프&리조트 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN["c467"]={"unit":"yd","tees":[{"name":"black","len":7213},{"name":"blue","len":6622},{"name":"white","len":6158},{"name":"gold","len":5389},{"name":"red","len":5008}],"par":72,"basis":"36홀 중 West+North 대표 조합(회원제·대중제 코스 구분 미표기)","src":"https://www.cypress.co.kr/swp/course","srcName":"사이프러스 골프&리조트 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN["c399"]={"unit":"m","tees":[{"name":"B.T","len":6410},{"name":"R.T","len":5830},{"name":"L.T","len":4640}],"par":72,"basis":"18홀(Ocean+Valley), F.T는 일부 홀 값이 없어 제외","src":"https://westoceancc.co.kr/html/course/course01.asp","srcName":"웨스트오션CC 공식 홈페이지 코스 소개","checked":"2026-12-30"};
window.TEELEN_NOCHECK=window.TEELEN_NOCHECK||{};
window.TEELEN_NOCHECK["c238"]="2026-12-30";
window.TEELEN_NOCHECK["c239"]="2026-12-30";
window.TEELEN_NOCHECK["c367"]="2026-12-30";
window.TEELEN_NOCHECK["c368"]="2026-12-30";
window.TEELEN_NOCHECK["c311"]="2026-12-30";
window.TEELEN_NOCHECK["c449"]="2026-12-30";
window.TEELEN_NOCHECK["c485"]="2026-12-30";
window.TEELEN_NOCHECK["c447"]="2026-12-30";
window.TEELEN_NOCHECK["c538"]="2026-12-30";
window.TEELEN_NOCHECK["c530"]="2026-12-30";
window.TEELEN_NOCHECK["c280"]="2026-12-30";
window.TEELEN_NOCHECK=window.TEELEN_NOCHECK||{};
window.TEELEN_NOCHECK["c279"]="2026-12-31";
window.TEELEN_NOCHECK["c282"]="2026-12-31";
window.TEELEN_NOCHECK["c262"]="2026-12-31";
window.TEELEN["c220"]={"unit":"m","tees":[{"name":"B.TEE","len":6332},{"name":"F.TEE","len":5889}],"par":72,"basis":"18홀(서코스+동코스)","src":"https://www.changwoncountryclub.co.kr/Course/Course.aspx","srcName":"창원컨트리클럽 공식 홈페이지 코스 소개","checked":"2026-12-31"};
window.TEELEN["c223"]={"unit":"m","tees":[{"name":"GOLD","len":6324},{"name":"BLUE","len":5842},{"name":"WHITE","len":5241},{"name":"RED","len":4704}],"par":72,"basis":"18홀(남강+촉석)","src":"https://www.chinjucc.co.kr/Course/ScoreCard.aspx","srcName":"진주컨트리클럽 공식 홈페이지 스코어카드","checked":"2026-12-31"};
window.TEELEN["c233"]={"unit":"m","tees":[{"name":"B/T","len":6310},{"name":"R/T","len":5852},{"name":"F/T","len":5443},{"name":"L/T","len":4973}],"par":73,"basis":"18홀(황세+여의), 황세 8번 홀은 파6","src":"https://www.sangnokresort.co.kr/M070602","srcName":"김해상록골프클럽 공식 홈페이지 코스 공략도","checked":"2026-12-31"};
window.TEELEN["c525"]={"unit":"m","tees":[{"name":"B(검정)","len":6590},{"name":"B(파랑)","len":6158},{"name":"W","len":5667},{"name":"R","len":5111}],"par":72,"basis":"27홀 중 Hill+Creek 대표 조합","src":"https://m.chinyangvalley.co.kr/course/courseIntro.asp","srcName":"진양밸리 공식 홈페이지 코스 안내","checked":"2026-12-31"};
window.TEELEN_NOCHECK=window.TEELEN_NOCHECK||{};
window.TEELEN_NOCHECK["c520"]="2026-12-31";
window.TEELEN_NOCHECK["c522"]="2026-12-31";
window.TEELEN_NOCHECK["c524"]="2026-12-31";
window.TEELEN_NOCHECK["c527"]="2026-12-31";
window.TEELEN_NOCHECK["c529"]="2026-12-31";
window.TEELEN_NOCHECK["c533"]="2026-12-31";
window.TEELEN_NOCHECK["c535"]="2026-12-31";
window.TEELEN_NOCHECK["c536"]="2026-12-31";
window.TEELEN_NOCHECK["c539"]="2026-12-31";
window.TEELEN_NOCHECK["c232"]="2026-12-31";
window.TEELEN_NOCHECK["c224"]="2026-12-31";
window.TEELEN_NOCHECK["c266"]="2026-12-31";
window.TEELEN_NOCHECK["c268"]="2026-12-31";
window.TEELEN_NOCHECK["c273"]="2026-12-31";
window.TEELEN_NOCHECK["c284"]="2026-12-31";
window.TEELEN_NOCHECK["c289"]="2026-12-31";
window.TEELEN["c269"]={"unit":"m","tees":[{"name":"Black Tee","len":6083},{"name":"White Tee1","len":5654},{"name":"White Tee2","len":4925},{"name":"Red Tee","len":4542}],"par":72,"basis":"27홀 중 마우나+오션(코스별 합계를 더함, 그린 센터 기준)","src":"https://mauna.co.kr/field/swp/course","srcName":"마우나오션 컨트리클럽 공식 홈페이지 코스 소개","checked":"2026-12-31"};
window.TEELEN_NOCHECK["c243"]="2026-12-31";
window.TEELEN_NOCHECK["c245"]="2026-12-31";
window.TEELEN_NOCHECK["c246"]="2026-12-31";
window.TEELEN_NOCHECK["c265"]="2026-12-31";
window.TEELEN_NOCHECK["c267"]="2026-12-31";
window.TEELEN_NOCHECK["c275"]="2026-12-31";
window.TEELEN_NOCHECK["c283"]="2026-12-31";
window.TEELEN_NOCHECK["c286"]="2026-12-31";
window.TEELEN_NOCHECK["c287"]="2026-12-31";
window.TEELEN_NOCHECK["c288"]="2026-12-31";
window.TEELEN_NOCHECK["c290"]="2026-12-31";
window.TEELEN_NOCHECK["c292"]="2026-12-31";
window.TEELEN_NOCHECK["c295"]="2026-12-31";
window.TEELEN_NOCHECK["c366"]="2026-12-31";
window.TEELEN_NOCHECK["c375"]="2026-12-31";
window.TEELEN_NOCHECK["c380"]="2026-12-31";
window.TEELEN_NOCHECK["c382"]="2026-12-31";
window.TEELEN_NOCHECK["c390"]="2026-12-31";
window.TEELEN_NOCHECK["c423"]="2026-12-31";
window.TEELEN_NOCHECK["c468"]="2026-12-31";
window.TEELEN_NOCHECK["c501"]="2026-12-31";
window.TEELEN_NOCHECK["c502"]="2026-12-31";
window.TEELEN_NOCHECK["c504"]="2026-12-31";
window.TEELEN_NOCHECK["c507"]="2026-12-31";
window.TEELEN_NOCHECK["c508"]="2026-12-31";
window.TEELEN_NOCHECK["c512"]="2026-12-31";
window.TEELEN_NOCHECK["c514"]="2026-12-31";
window.TEELEN_NOCHECK["c516"]="2026-12-31";
window.TEELEN_NOCHECK["c519"]="2026-12-31";
window.TEELEN_NOCHECK["c523"]="2026-12-31";
window.TEELEN_NOCHECK["c532"]="2026-12-31";
