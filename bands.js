// ===== 아티스트(밴드) 데이터 =====
// name: 결과 화면에 표시되는 정식 이름 / debut: 'YYYY-MM-DD'
// image·scheduleUrl은 팀별로 따로 넣고 싶을 때만 추가하세요. (없으면 아래 기본값 사용)
const DEFAULT_BAND_IMAGE = 'assets/bands/default.jpg';   // 모든 팀 공통 사진 (교체하려면 이 파일을 바꾸세요)
const TIMETABLE_URL = 'https://www.mintpaper.co.kr/posts/4888';  // 찰떡궁합과 만날 수 있는 시간
const BAND_IMAGE_DIR = 'data/artist_picture';   // 사진 폴더 (picture 폴더를 쓰면 'picture'로)
const BAND_IMAGE_EXT = 'png';            // 확장자

const BANDS = [
  { name: '혁오', debut: '2014-09-18' },
  { name: '실리카겔', debut: '2025-08-21' },
  { name: '터치드', debut: '2021-01-21' },
  { name: 'Lacuna', debut: '2018-12-12' },
  { name: '극동아시아타이거즈', debut: '2020-04-08' },
  { name: 'Dragon Pony', debut: '2024-09-26' },
  { name: '지소쿠리클럽', debut: '2022-10-23' },  // TODO 정식 이름 확인
  { name: '나상현씨밴드', debut: '2014-12-01' },
  { name: '까치산', debut: '2023-02-22' },
  { name: 'Tokai', debut: '2025-01-05' },
  { name: 'LUCY', debut: '2020-05-08' },
  { name: 'CNBLUE', debut: '2010-01-14' },
  { name: 'FTISLAND', debut: '2007-06-08' },  // TODO 정식 이름 확인
  { name: 'Redoor', debut: '2021-01-09' },
  { name: 'ONEWE', debut: '2019-05-13' },  // TODO 정식 이름 확인
  { name: '캔트비블루', debut: '2024-06-20' },  // TODO 정식 이름 확인
  { name: 'AxMxP', debut: '2025-09-10' },  // TODO 정식 이름 확인
  { name: '컨파인드 화이트', debut: '2020-12-29' },
  { name: '58D', debut: '2018-03-14' },
  { name: 'THE SOLUTIONS', debut: '2012-06-08' },
  { name: 'IDIOTAPE', debut: '2010-07-13' },  // TODO 정식 이름 확인
  { name: '초록불꽃소년단', debut: '2015-03-04' },  // TODO 정식 이름 확인
  { name: 'KARDI', debut: '2022-09-25' },
  { name: 'LOW HIGH LOW', debut: '2019-11-13' },  // TODO 정식 이름 확인
  { name: '포져군단', debut: '2024-05-30' },  // TODO 정식 이름 확인
  { name: 'OYSTERS', debut: '2024-08-12' },
  { name: 'LIFERADIO', debut: '2024-01-20' },
  { name: '산보', debut: '2024-09-19' },
  { name: 'FuturePeerClub', debut: '2025-04-14' },  // TODO 정식 이름 확인
  { name: '오월오일', debut: '2019-08-27' },
];
