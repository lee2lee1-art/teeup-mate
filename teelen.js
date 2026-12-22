/* 티별 전장 — 골프장 공식 홈페이지에 공개된 값만. 추정값 없음.
   형식: window.TEELEN[골프장id]={unit:'m'|'yd',tees:[{name:'공식 티 이름',len:숫자}],par,basis,src,srcName,checked}
   매월 정보 수집 작업은 monthly.js의 MONTHLY.teelen에 같은 형식으로 쌓고, 화면은 확인일이 더 최근인 쪽을 씁니다. */
window.TEELEN={
"c135":{unit:"m",tees:[{name:"전체(티 구분 미표기)",len:6284}],par:72,basis:"18홀 전체",src:"https://thesiena.co.kr/content/seoulcc",srcName:"더시에나 서울 공식 홈페이지",checked:"2026-12-15"},
"c76":{unit:"m",tees:[{name:"챔피언",len:6229},{name:"레귤러",len:5879},{name:"레이디",len:4869}],par:72,basis:"18홀(솔로몬+에벤에셀)",src:"https://www.swcc.co.kr/swp/course",srcName:"신원컨트리클럽 공식 홈페이지 코스소개",checked:"2026-12-15"},
"c83":{unit:"yd",tees:[{name:"Black",len:6899},{name:"Blue",len:6415},{name:"White",len:5908},{name:"Red",len:5330}],par:72,basis:"18홀(West+East)",src:"https://www.jisanresort.co.kr/w/golf/member/info.asp",srcName:"지산컨트리클럽 공식 홈페이지 회원제 코스안내",checked:"2026-12-15"},
"c88":{unit:"yd",tees:[{name:"B/T",len:6807},{name:"G/T",len:6666},{name:"R/T",len:6333},{name:"F/T",len:6013},{name:"L/T",len:5560}],par:73,basis:"18홀 전체(용인+석천)",src:"https://www.yongincc.com/Course/CourseInfo.aspx",srcName:"용인CC 공식 홈페이지 코스안내",checked:"2026-12-15"},
"c72":{unit:"m",tees:[{name:"Champion",len:6484},{name:"Regular",len:5833}],par:72,basis:"18홀(동코스)",src:"https://www.88countryclub.co.kr/Course/ca_01.aspx",srcName:"88컨트리클럽 공식 홈페이지 코스안내",checked:"2026-12-18"},
"c79":{unit:"m",tees:[{name:"BLACK",len:6383},{name:"BLUE",len:6029},{name:"WHITE",len:5700},{name:"RED",len:4945}],par:72,basis:"회원제 18홀(서+중)",src:"https://yi.blueone.com/club-introduction/information?type=0",srcName:"블루원 용인CC 공식 홈페이지 코스소개",checked:"2026-12-18"},
"c85":{unit:"yd",tees:[{name:"CHAMPION",len:7043},{name:"REGULAR",len:6702},{name:"FRONT",len:6329},{name:"LADIES",len:5975}],par:72,basis:"18홀 전체(OUT+IN)",src:"https://www.hwasancc.com/course/spec",srcName:"화산CC 공식 홈페이지 코스 제원",checked:"2026-12-18"},
"c90":{unit:"m",tees:[{name:"Black",len:6539},{name:"Blue",len:6274},{name:"White",len:5961},{name:"Yellow",len:5704},{name:"Red",len:5162}],par:73,basis:"18홀 전체(SUN+POINT)",src:"https://sunningpoint.com/course/course-info.asp",srcName:"써닝포인트CC 공식 홈페이지 코스정보",checked:"2026-12-18"}
};
