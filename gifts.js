/* 투표 후 보여주는 아기 선물 추천 (쿠팡 파트너스).
   이 파일은 scripts/sync-gifts.mjs가 만든다. 직접 고치지 말고 scripts/gifts.template.js를 고친 뒤 다시 실행. */
(function () {
  var GIFTS = [{"n":"카시트","b":"싸이벡스","m":"제로나 Ti","c":"외출","e":"🚼","u":"https://link.coupang.com/a/ixDqc2z8Me","p":1109000},{"n":"카시트","b":"브라이텍스","m":"듀얼픽스 PRO","c":"외출","e":"🚼","u":"https://link.coupang.com/a/itkgF8gQYm"},{"n":"카시트","b":"맥시코시","m":"미카 프로 에코","c":"외출","e":"🚼","u":"https://link.coupang.com/a/irRXU3uLo4","p":1150000},{"n":"분유제조기","b":"위마망","m":"백도씨 자동 분유제조기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixDs12Wl8m","p":399000},{"n":"분유제조기","b":"베이비브레짜","m":"자동 분유제조기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/irRYRjwpz2","p":329000},{"n":"분유제조기","b":"브라비","m":"스마트 자동 분유제조기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/irRZkL41tc","p":309000},{"n":"아기띠","b":"에르고베이비","m":"옴니 브리즈","c":"외출","e":"🚼","u":"https://link.coupang.com/a/irRZNnsNKm","p":239000},{"n":"아기띠","b":"베이비뵨","m":"미니","c":"외출","e":"🚼","u":"https://link.coupang.com/a/iupLXOTeH6","p":180000},{"n":"아기띠","b":"코니","m":"플렉스 썸머 아기띠","c":"외출","e":"🚼","u":"https://link.coupang.com/a/ituomtScUe","p":72900},{"n":"수유쿠션","b":"마이브레스트프렌드","m":"D자형 오리지널 수유쿠션","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixDuldlUY0","p":65600},{"n":"수유쿠션","b":"보피","m":"오리지널 수유쿠션","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixErHQgraU","p":40130},{"n":"수유쿠션","b":"이몽","m":"달숨 EPP 수유쿠션","c":"수유","e":"🍼","u":"https://link.coupang.com/a/itupij5dwy","p":61000},{"n":"체온계","b":"브라운","m":"써모스캔 IRT6525KO","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEtnp6d8S","p":72560},{"n":"체온계","b":"오므론","m":"MC-523 귀 체온계","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEuQaC4rI","p":39900},{"n":"체온계","b":"휴비딕","m":"HFS-1500 비접촉 체온계","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEvnqxhim","p":45000},{"n":"유모차","b":"부가부","m":"드래곤플라이","c":"외출","e":"🚼","u":"https://link.coupang.com/a/ituqRdYAMK","p":1600000},{"n":"유모차","b":"잉글레시나","m":"일렉타","c":"외출","e":"🚼","u":"https://link.coupang.com/a/irR8LCwLE4","p":1020000},{"n":"유모차","b":"뉴나","m":"트리브 넥스트","c":"외출","e":"🚼","u":"https://link.coupang.com/a/itur6JsfEi","p":1370000},{"n":"젖병소독기","b":"폴레드","m":"픽셀 플러스","c":"수유","e":"🍼","u":"https://link.coupang.com/a/irSaJp897t","p":378000},{"n":"젖병소독기","b":"유팡","m":"플러스 LED 젖병소독기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixCSNXTeHQ"},{"n":"젖병소독기","b":"해님","m":"스마트 플렉스 젖병소독기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/itutDP2JNc","p":299000},{"n":"젖병세척기","b":"베이비브레짜","m":"올인원 젖병세척기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/irSbGnXKh2","p":399000},{"n":"젖병세척기","b":"꿈비","m":"젖병세척기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ituuStcM44","p":503000},{"n":"젖병세척기","b":"버들맘마","m":"버들아이 젖병세척기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/irSb8SApTU","p":329000},{"n":"아기침대 프레임","b":"쁘띠라뺑","m":"뉴 에코베어 아기침대","c":"수면","e":"🌙","u":"https://link.coupang.com/a/ixDwluxiOi","p":350100},{"n":"아기침대 프레임","b":"이케아","m":"SNIGLAR 스니글라 아기침대","c":"수면","e":"🌙","u":"https://link.coupang.com/a/irSc1F3TzM","p":120000},{"n":"아기침대 프레임","b":"스토케","m":"슬리피 V3 아기침대","c":"수면","e":"🌙","u":"https://link.coupang.com/a/iupO2xVvG0"},{"n":"기저귀갈이대","b":"소베맘","m":"원터치 기저귀교환대","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSdXtJMSi","p":74900},{"n":"기저귀갈이대","b":"아가짱","m":"올인원 세이프플러스 기저귀갈이대","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSerYrJ92","p":99900},{"n":"기저귀갈이대","b":"이케아","m":"SNIGLAR 스니글라 기저귀교환대","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSeUN1sWq","p":75000},{"n":"기저귀 수납·트롤리","b":"이케아","m":"RÅSKOG 로스코그 트롤리","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSfm89SF2","p":38000},{"n":"기저귀 수납·트롤리","b":"마켓비","m":"이동식 트롤리","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ituxR5iCl2","p":68770},{"n":"기저귀 수납·트롤리","b":"보노하우스","m":"이동식 트롤리","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSfRTgSWW","p":24900},{"n":"젖병 건조대","b":"마더케이","m":"스탠드 젖병 건조대","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixEfqtxZ3Q","p":16500},{"n":"젖병 건조대","b":"분 BOON","m":"잔디 젖병 건조대","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixExbLZZ9w","p":57710},{"n":"젖병 건조대","b":"옥소 토트","m":"젖병 건조대","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixFkFZB84i","p":84600},{"n":"바운서","b":"베이비뵨","m":"바운서 블리스","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixDyzuH6A0","p":310000},{"n":"바운서","b":"뉴나","m":"리프 그로우 바운서","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixDABT54Vw"},{"n":"바운서","b":"타이니러브","m":"3in1 락커 내퍼","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixEAkT5wZg","p":97150},{"n":"홈캠","b":"티피링크 Tapo","m":"TC70","c":"수면","e":"🌙","u":"https://link.coupang.com/a/irSjX3F0cC","p":49990},{"n":"홈캠","b":"샤오미","m":"스마트 카메라 C300","c":"수면","e":"🌙","u":"https://link.coupang.com/a/ixEB5DgUy4"},{"n":"홈캠","b":"유피 Eufy","m":"실내 카메라 C220","c":"수면","e":"🌙","u":"https://link.coupang.com/a/ixDCWIVBoi"},{"n":"가습기","b":"미로","m":"세척형 가습기","c":"수면","e":"🌙","u":"https://link.coupang.com/a/ixCV9qTeYC","p":159000},{"n":"가습기","b":"케어팟","m":"스테인리스 가습기","c":"수면","e":"🌙","u":"https://link.coupang.com/a/iupRwV9Vhk","p":219000},{"n":"가습기","b":"위닉스","m":"올바른 가습기","c":"수면","e":"🌙","u":"https://link.coupang.com/a/iupSr24BFs","p":219000},{"n":"온습도계","b":"샤오미","m":"미지아 온습도계2","c":"수면","e":"🌙","u":"https://link.coupang.com/a/iupS5xawGy","p":6990},{"n":"온습도계","b":"테르모프로","m":"TP49 온습도계","c":"수면","e":"🌙","u":"https://link.coupang.com/a/iupUcAmc1I","p":9500},{"n":"온습도계","b":"다이소","m":"디지털 온습도계","c":"수면","e":"🌙","u":"https://link.coupang.com/a/ixDEhKlMEC"},{"n":"기저귀 쓰레기통","b":"매직캔","m":"히포 250 21L","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iupVoE5XBA","p":47900},{"n":"기저귀 쓰레기통","b":"유비 UBBI","m":"스틸 기저귀 쓰레기통","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEC49oXlY","p":159700},{"n":"기저귀 쓰레기통","b":"토미티피","m":"트위스트앤클릭 기저귀 쓰레기통","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEhSUYNSS","p":222300},{"n":"아기 세탁세제","b":"베베숲","m":"홈 무향 세탁세제","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iu46nUhzHw","p":18900},{"n":"아기 세탁세제","b":"에티튜드","m":"베이비리브스 무향 세탁세제","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEELW9dXE","p":63840},{"n":"아기 세탁세제","b":"마더케이","m":"디아 세탁세제","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuFjEPJ6Wa","p":28500},{"n":"배냇저고리·첫 옷","b":"베이비앤아이","m":"사계절 배냇저고리","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEFoIfg9Q","p":16300},{"n":"배냇저고리·첫 옷","b":"아가방","m":"배냇저고리","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuFkV2B1oG","p":15040},{"n":"배냇저고리·첫 옷","b":"압소바","m":"배냇저고리","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuFlSFn6Ci","p":44540},{"n":"속싸개·스와들","b":"러브투드림","m":"스와들업 오리지널","c":"수면","e":"🌙","u":"https://link.coupang.com/a/ixEj5UlLOu","p":45900},{"n":"속싸개·스와들","b":"엘라바","m":"스와들 스트랩","c":"수면","e":"🌙","u":"https://link.coupang.com/a/iuFnOD19i0","p":29000},{"n":"속싸개·스와들","b":"에르고파우치","m":"코쿤 스와들백","c":"수면","e":"🌙","u":"https://link.coupang.com/a/iuFoHOaXym"},{"n":"겉싸개","b":"아이레빗","m":"누빔 겉싸개","c":"외출","e":"🚼","u":"https://link.coupang.com/a/ixEGaWUZBA","p":23900},{"n":"겉싸개","b":"아가방","m":"겉싸개","c":"외출","e":"🚼","u":"https://link.coupang.com/a/irSuv6jF9g","p":110670},{"n":"겉싸개","b":"압소바","m":"겉싸개","c":"외출","e":"🚼","u":"https://link.coupang.com/a/iuFqjH9Bam","p":99000},{"n":"가제손수건","b":"베이비앤아이","m":"순면 손수건30매","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEGMs1grs","p":25500},{"n":"가제손수건","b":"무루","m":"거즈 손수건","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixDFzoAskC","p":19000},{"n":"가제손수건","b":"밤부베베","m":"대나무 거즈 손수건","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEHqZq7eS","p":25000},{"n":"아기 양말·모자","b":"아가방","m":"신생아 모자·양말","c":"외출","e":"🚼","u":"https://link.coupang.com/a/ixEIFEAtTE","p":35000},{"n":"아기 양말·모자","b":"베이비앤아이","m":"신생아 모자·양말","c":"외출","e":"🚼","u":"https://link.coupang.com/a/iuFsTCxl3A","p":7500},{"n":"아기 양말·모자","b":"압소바","m":"신생아 모자·양말","c":"외출","e":"🚼","u":"https://link.coupang.com/a/iuFtRuccTc","p":35000},{"n":"아기욕조","b":"스토케","m":"플렉시바스","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSxe0HK5Q","p":95000},{"n":"아기욕조","b":"슈너글","m":"아기욕조","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSxnzRXqe","p":37900},{"n":"아기욕조","b":"리첼","m":"베이비바스","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuSfYbnMxU"},{"n":"목욕타월","b":"베이비앤아이","m":"소프트 목욕타올","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuSheeW3HM","p":14310},{"n":"목욕타월","b":"밤부베베","m":"목욕타올","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuSi5iRphk"},{"n":"목욕타월","b":"맘스네이처","m":"밤부 목욕타올","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSykPaPy8","p":14900},{"n":"아기 바디워시·로션","b":"아토팜","m":"탑투토 워시·MLE 로션","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuSkO05INo","p":34310},{"n":"아기 바디워시·로션","b":"세타필","m":"베이비 워시·로션","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuSl0KKYOO","p":22750},{"n":"아기 바디워시·로션","b":"궁중비책","m":"베이비 워시·로션","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSzdoYZae","p":38350},{"n":"콧물흡입기","b":"유유제약","m":"피지오머 베이비 흡입기","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/irSzLkRfqK","p":9000},{"n":"콧물흡입기","b":"프리다베이비","m":"노즈프리다 수동 흡입기","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixDIIQKa4W"},{"n":"콧물흡입기","b":"노시부","m":"프로 전동 콧물흡입기","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuSnTpop0m","p":399000},{"n":"아기 손톱가위","b":"더블하트","m":"신생아용 손톱가위","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuSpoeIYqO","p":11900},{"n":"아기 손톱가위","b":"마더케이","m":"신생아 손톱가위","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuSqkNLKj6","p":5310},{"n":"아기 손톱가위","b":"피죤","m":"유아 손톱가위","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iuSrhxmcFg","p":13410},{"n":"젖병","b":"더블하트","m":"PPSU 160ml 젖병","c":"수유","e":"🍼","u":"https://link.coupang.com/a/iuSsgMtXWu","p":45400},{"n":"젖병","b":"헤겐","m":"PPSU 150ml 젖병","c":"수유","e":"🍼","u":"https://link.coupang.com/a/iuSs8RuiCi","p":68000},{"n":"젖병","b":"디프락스","m":"S 젖병","c":"수유","e":"🍼","u":"https://link.coupang.com/a/iu47Rc9SKa","p":47000},{"n":"젖병 세정제·세척솔","b":"마더케이","m":"디아 세정제·세척솔","c":"수유","e":"🍼","u":"https://link.coupang.com/a/iu49du8bSu","p":20720},{"n":"젖병 세정제·세척솔","b":"더블하트","m":"세정제·세척솔","c":"수유","e":"🍼","u":"https://link.coupang.com/a/iu5abbIGDA"},{"n":"젖병 세정제·세척솔","b":"에티튜드","m":"젖병세정제","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixEKe9tOk8","p":19600},{"n":"신생아 기저귀","b":"하기스","m":"네이처메이드 신생아 기저귀","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/iu5byVbG1c","p":19950},{"n":"신생아 기저귀","b":"팸퍼스","m":"신생아 기저귀","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixDJ6WUNKC"},{"n":"신생아 기저귀","b":"메리즈","m":"신생아 기저귀","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEK3OVCEK"},{"n":"물티슈","b":"베베숲","m":"시그니처 위드 블루","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ivhUj6qgma","p":23900},{"n":"물티슈","b":"브라운","m":"아기 물티슈","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ivhVl8AIJU"},{"n":"물티슈","b":"보솜이","m":"물티슈","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixELxAO5wi"},{"n":"면봉·거즈","b":"다이소","m":"아기면봉","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixDMFdJ3Xo","p":6800},{"n":"면봉·거즈","b":"마더케이","m":"아기면봉","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixCXMXGjAa","p":9330},{"n":"면봉·거즈","b":"피셔프라이스","m":"점착면봉","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixCZh9wcqy","p":4200},{"n":"유축기","b":"스펙트라","m":"S1 Pro 유축기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ivuOHG4hOu","p":168000},{"n":"유축기","b":"메델라","m":"스윙맥시 유축기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ivuPGJA472"},{"n":"유축기","b":"필립스 아벤트","m":"전동 유축기","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixDZieI44G"},{"n":"분유","b":"매일유업","m":"앱솔루트","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixC3XkH11E","p":32000},{"n":"분유","b":"일동후디스","m":"트루맘","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixC5DgcFcy","p":39800},{"n":"분유","b":"남양유업","m":"아이엠마더","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixC7LuIS5Y"},{"n":"놀이매트","b":"알집매트","m":"에코 실리온 SG","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixC8IwcDNk","p":239950},{"n":"놀이매트","b":"파크론","m":"유아 놀이매트","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixEnr3eCDA"},{"n":"놀이매트","b":"꿈비","m":"짱짱매트 P200","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixEP6LDqY8","p":146020},{"n":"아기체육관","b":"피셔프라이스","m":"킥앤플레이 피아노짐","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ivuTgEiYPQ","p":49800},{"n":"아기체육관","b":"타이니러브","m":"매지컬 테일즈 아기체육관","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixEoCfSq04"},{"n":"아기체육관","b":"브라이트스타트","m":"아기체육관","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixEQDUcj2y","p":239000},{"n":"모빌·초점책","b":"타이니러브","m":"수더앤그루브 모빌","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ivuVCZrvpJ","p":149000},{"n":"모빌·초점책","b":"피셔프라이스","m":"레인포레스트 모빌","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixD2CSZnaK"},{"n":"모빌·초점책","b":"치코","m":"넥스트투 모빌","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ixDbW5NehM"},{"n":"성장 후 아기 옷","b":"유니클로","m":"BN 긴팔 바디수트","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixDg0QqcY8","p":9900},{"n":"성장 후 아기 옷","b":"모이몰른","m":"바디수트","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixD4poCWR2","p":14620},{"n":"성장 후 아기 옷","b":"압소바","m":"바디수트","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixDfQ1H1Q4","p":46830},{"n":"기저귀가방","b":"미카스튜디오","m":"미카백팩","c":"외출","e":"🚼","u":"https://link.coupang.com/a/ivHCCQhSXk","p":156000},{"n":"기저귀가방","b":"스킵합","m":"포마 백팩","c":"외출","e":"🚼","u":"https://link.coupang.com/a/ixEqn15lGS","p":99000},{"n":"기저귀가방","b":"데그니도버","m":"인디 기저귀 백팩","c":"외출","e":"🚼","u":"https://link.coupang.com/a/ixD8G4VkEm"},{"n":"모유저장팩","b":"마더케이","m":"이지컷 모유저장팩","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ivHE9yAVDU","p":7900},{"n":"모유저장팩","b":"란시노","m":"모유저장팩","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ixFlR7vJFk"},{"n":"모유저장팩","b":"메델라","m":"모유저장팩","c":"수유","e":"🍼","u":"https://link.coupang.com/a/ivHGmxXjmm","p":30000},{"n":"하이체어","b":"이케아","m":"안틸로프","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ivHHgLFsEC","p":25000},{"n":"하이체어","b":"스토케","m":"트립트랩","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ivHIppesx2","p":430000},{"n":"하이체어","b":"부가부","m":"지라프","c":"놀이","e":"🧸","u":"https://link.coupang.com/a/ivHJkHElps","p":410000},{"n":"스탠딩 욕조","b":"치코","m":"버블네스트","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEaiP2wpM","p":168000},{"n":"스탠딩 욕조","b":"스토케","m":"플렉시바스+스탠드","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ivHKve5Qei","p":100000},{"n":"스탠딩 욕조","b":"슈너글","m":"욕조+스탠드","c":"돌봄","e":"🛁","u":"https://link.coupang.com/a/ixEcTQh3GC"}];
  var DISCLOSURE = "이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";
  var COUNT = 3;
  // 가격대 버튼. min 이상 max 미만. 아무것도 안 고르면 전체(가격 없는 상품 포함).
  var ALL = {};
  var RANGES = [
    { label: "~2만원", min: 0, max: 20000 },
    { label: "2~5만원", min: 20000, max: 50000 },
    { label: "5~10만원", min: 50000, max: 100000 },
    { label: "10만원~", min: 100000, max: Infinity }
  ];

  var css =
    ".gp-sub{margin:-8px 0 12px;font-size:13px;color:var(--ink-2)}" +
    ".gp-ranges{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:14px}" +
    ".gp-range{font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;color:var(--ink-2);background:var(--surface);border:1px solid var(--line);border-radius:99px;padding:7px 2px;white-space:nowrap;transition:border-color .15s,background .15s,color .15s}" +
    ".gp-range:hover{color:var(--ink);border-color:var(--gift-line)}" +
    ".gp-range[aria-pressed=\"true\"]{color:var(--gift);background:var(--gift-soft);border-color:var(--gift-line)}" +
    ".gp-range:focus-visible,.gp-more:focus-visible{outline:2px solid var(--gift);outline-offset:2px}" +
    ".gp-list{display:flex;flex-direction:column;gap:10px}" +
    ".gp-item{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);text-decoration:none;transition:border-color .15s,transform .15s}" +
    ".gp-item:hover{border-color:var(--gift-line);transform:translateY(-1px)}" +
    ".gp-item:focus-visible{outline:2px solid var(--gift);outline-offset:2px}" +
    ".gp-em{flex:none;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:21px;background:var(--gift-soft);border:1px solid var(--gift-line)}" +
    ".gp-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}" +
    ".gp-cat{font-size:11.5px;color:var(--muted);font-weight:700}" +
    ".gp-name{font-size:14.5px;font-weight:700;line-height:1.35;overflow-wrap:anywhere}" +
    ".gp-price{font-size:12.5px;font-weight:700;color:var(--gift);font-variant-numeric:tabular-nums}" +
    ".gp-go{flex:none;font-size:12px;font-weight:700;color:var(--gift);white-space:nowrap}" +
    ".gp-more{margin-left:auto;font:inherit;font-size:12px;font-weight:700;cursor:pointer;color:var(--ink-2);background:none;border:1px solid var(--line);border-radius:99px;padding:6px 12px}" +
    ".gp-more:hover{color:var(--ink);border-color:var(--ink-2)}" +
    ".gp-note{margin:12px 0 0;font-size:11px;line-height:1.5;color:var(--muted)}" +
    ".gp-disc{margin:0 0 12px;padding:8px 10px;border-radius:10px;background:#fff4e0;border:1px solid #f3c98b;color:#7a4a00;font-size:12.5px;font-weight:700;line-height:1.5}";

  function addStyle() {
    if (document.getElementById("gp-style")) return;
    var s = document.createElement("style");
    s.id = "gp-style";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function inRange(g, r) {
    if (r.min == null) return true;
    return g.p != null && g.p >= r.min && g.p < r.max;
  }

  // 고른 가격대 안에서, 같은 품목(예: 카시트 3종)이 겹치지 않게 무작위로 COUNT개
  function pick(r) {
    var pool = GIFTS.filter(function (g) { return inRange(g, r); }), out = [], names = {};
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    for (var k = 0; k < pool.length && out.length < COUNT; k++) {
      if (names[pool[k].n]) continue;
      names[pool[k].n] = 1;
      out.push(pool[k]);
    }
    return out;
  }

  function won(n) {
    if (n >= 10000) return "약 " + (Math.round(n / 1000) / 10).toString() + "만원";
    return "약 " + (Math.round(n / 100) * 100).toLocaleString("ko-KR") + "원";
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function fill(list, r) {
    list.textContent = "";
    pick(r).forEach(function (g) {
      var a = el("a", "gp-item");
      a.href = g.u;
      a.target = "_blank";
      a.rel = "noopener noreferrer sponsored nofollow";
      a.setAttribute("aria-label", g.n + " · " + g.b + " " + g.m + (g.p ? " · " + won(g.p) : "") + " 쿠팡에서 보기 (새 탭)");
      a.appendChild(el("span", "gp-em", g.e)).setAttribute("aria-hidden", "true");
      var body = el("span", "gp-body");
      body.appendChild(el("span", "gp-cat", g.c + " · " + g.n));
      body.appendChild(el("span", "gp-name", g.b + " " + g.m));
      if (g.p) body.appendChild(el("span", "gp-price", won(g.p)));
      a.appendChild(body);
      a.appendChild(el("span", "gp-go", "쿠팡 ↗"));
      list.appendChild(a);
    });
  }

  // container: 비어 있는 <section class="card">. 여러 번 불러도 처음 한 번만 그린다.
  function mount(container) {
    if (!container || !GIFTS.length || container.getAttribute("data-gp")) return;
    container.setAttribute("data-gp", "1");
    addStyle();
    var current = ALL;

    var head = el("div", "card-head");
    head.appendChild(el("h2", "card-title", "🎁 아기 선물 추천"));
    var more = el("button", "gp-more", "다른 추천 ↻");
    more.type = "button";
    head.appendChild(more);
    container.appendChild(head);
    container.appendChild(el("p", "gp-sub", "태어날 아기에게 이런 선물은 어때요?"));
    // 쿠팡 파트너스 고지는 링크보다 먼저, 눈에 띄게 (공정위 추천·보증 심사지침, 쿠팡 파트너스 공지 160)
    container.appendChild(el("p", "gp-disc", DISCLOSURE));

    var ranges = el("div", "gp-ranges");
    ranges.setAttribute("role", "group");
    ranges.setAttribute("aria-label", "선물 가격대");
    var buttons = [];
    var list = el("div", "gp-list");
    list.setAttribute("aria-live", "polite");
    RANGES.forEach(function (r) {
      if (r.min != null && !GIFTS.some(function (g) { return inRange(g, r); })) return;
      var b = el("button", "gp-range", r.label);
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        current = current === r ? ALL : r; // 고른 버튼을 다시 누르면 전체로
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b && current === r)); });
        fill(list, current);
      });
      buttons.push(b);
      ranges.appendChild(b);
    });
    container.appendChild(ranges);
    container.appendChild(list);
    container.appendChild(el("p", "gp-note", "가격은 조사 시점 기준이라 실제 판매가와 다를 수 있어요."));
    more.addEventListener("click", function () { fill(list, current); });
    fill(list, current);
  }

  window.GiftPicks = { mount: mount };
})();
