// 빌드(build.mjs)와 관리자 화면이 함께 쓰는 제품 원본 데이터. 모두 가상 제품이다.
export const CATEGORIES = {
  kit: { ko: '검출 키트', en: 'Detection kits' },
  reagent: { ko: '시약', en: 'Reagents' },
  device: { ko: '장비·채취', en: 'Devices and sampling' },
};

export const PRODUCTS = [
  {
    slug: 'respi-4', cat: 'kit', art: 'strip', code: 'OD-R4',
    name: { ko: '호흡기 4종 검출 키트', en: 'Respiratory 4-target kit' },
    summary: {
      ko: '검체 한 개로 호흡기 바이러스 4종을 구분합니다. 8연 튜브 한 줄에 표적과 대조 반응이 모두 들어 있습니다.',
      en: 'Separates four respiratory viruses from a single sample. One 8-tube strip holds every target and its controls.',
    },
    specs: {
      ko: [['검출 표적', '인플루엔자 A·B, RSV, SARS-CoV-2'], ['반응 조건', '65°C, 30분'], ['판독', '육안 또는 IR-16'], ['검체', '비인두 도말'], ['포장 단위', '48회분'], ['보관', '-20°C, 12개월']],
      en: [['Targets', 'Influenza A and B, RSV, SARS-CoV-2'], ['Reaction', '65°C for 30 min'], ['Readout', 'By eye or with IR-16'], ['Sample', 'Nasopharyngeal swab'], ['Pack size', '48 tests'], ['Storage', '-20°C, 12 months']],
    },
  },
  {
    slug: 'entero-3', cat: 'kit', art: 'kit', code: 'OD-E3',
    name: { ko: '식중독균 3종 검출 키트', en: 'Foodborne 3-target kit' },
    summary: {
      ko: '급식소와 식품 공장의 현장 검사에 맞춘 키트입니다. 증균 배양액을 바로 넣어 반응시킵니다.',
      en: 'Built for on-site checks in canteens and food plants. Enrichment broth goes straight into the reaction.',
    },
    specs: {
      ko: [['검출 표적', '살모넬라, 리스테리아, 대장균 O157'], ['반응 조건', '65°C, 40분'], ['판독', '육안 또는 IR-16'], ['검체', '증균 배양액'], ['포장 단위', '96회분'], ['보관', '-20°C, 12개월']],
      en: [['Targets', 'Salmonella, Listeria, E. coli O157'], ['Reaction', '65°C for 40 min'], ['Readout', 'By eye or with IR-16'], ['Sample', 'Enrichment broth'], ['Pack size', '96 tests'], ['Storage', '-20°C, 12 months']],
    },
  },
  {
    slug: 'colormix', cat: 'reagent', art: 'bottle', code: 'OD-CM',
    name: { ko: '비색 등온증폭 마스터믹스', en: 'Colorimetric LAMP master mix' },
    summary: {
      ko: '프라이머와 검체만 더하면 되는 2배 농축 혼합액입니다. 자체 검사법을 개발하는 연구실에 대용량으로 공급합니다.',
      en: 'A 2X mix that needs only primers and sample. Supplied in bulk to labs developing their own assays.',
    },
    specs: {
      ko: [['농도', '2X'], ['반응 조건', '65°C, 30~40분'], ['색 변화', '분홍(음성), 노랑(양성)'], ['용량', '1.25 mL, 12.5 mL, 100 mL'], ['보관', '-20°C, 18개월']],
      en: [['Concentration', '2X'], ['Reaction', '65°C for 30 to 40 min'], ['Color change', 'Pink (negative), yellow (positive)'], ['Volumes', '1.25 mL, 12.5 mL, 100 mL'], ['Storage', '-20°C, 18 months']],
    },
  },
  {
    slug: 'quick-lysis', cat: 'reagent', art: 'bottle2', code: 'OD-QL',
    name: { ko: '신속 핵산 추출액', en: 'Rapid lysis buffer' },
    summary: {
      ko: '원심분리기 없이 가열만으로 핵산을 추출합니다. 추출액은 정제 없이 다음 반응에 사용합니다.',
      en: 'Releases nucleic acid with heat alone, no centrifuge. The lysate goes into the next reaction without cleanup.',
    },
    specs: {
      ko: [['처리 조건', '95°C, 5분'], ['검체량', '50 µL'], ['호환 검체', '도말, 타액, 배양액'], ['포장 단위', '100회분, 500회분'], ['보관', '실온, 12개월']],
      en: [['Protocol', '95°C for 5 min'], ['Sample input', '50 µL'], ['Sample types', 'Swab, saliva, culture broth'], ['Pack size', '100 or 500 preps'], ['Storage', 'Room temperature, 12 months']],
    },
  },
  {
    slug: 'ir-16', cat: 'device', art: 'reader', code: 'IR-16',
    name: { ko: '등온증폭 리더 IR-16', en: 'IR-16 isothermal reader' },
    summary: {
      ko: '가열과 색 판독을 한 대로 처리하는 16웰 장비입니다. 결과를 웰별로 표시하고 파일로 내보냅니다.',
      en: 'A 16-well unit that heats the reaction and reads its color. Results show well by well and export as a file.',
    },
    specs: {
      ko: [['처리량', '16웰 (8연 튜브 2줄)'], ['온도 범위', '35~99°C, ±0.5°C'], ['화면', '5인치 터치'], ['데이터', 'CSV, USB·Wi-Fi'], ['크기·무게', '210 × 180 × 95 mm, 1.6 kg'], ['전원', '100~240 V']],
      en: [['Throughput', '16 wells (two 8-tube strips)'], ['Temperature', '35 to 99°C, ±0.5°C'], ['Display', '5-inch touch'], ['Data', 'CSV over USB or Wi-Fi'], ['Size and weight', '210 × 180 × 95 mm, 1.6 kg'], ['Power', '100 to 240 V']],
    },
  },
  {
    slug: 'swab-tm', cat: 'device', art: 'tube', code: 'OD-TM',
    name: { ko: '검체 채취·수송 세트', en: 'Swab and transport set' },
    summary: {
      ko: '채취용 면봉과 수송배지 튜브를 한 세트로 멸균 포장했습니다. 신속 핵산 추출액과 바로 이어서 쓸 수 있습니다.',
      en: 'A swab and a tube of transport medium, sterile-packed together. Works directly with the rapid lysis buffer.',
    },
    specs: {
      ko: [['구성', '나일론 플록 면봉, 배지 3 mL'], ['튜브', '16 × 100 mm, 스크루 캡'], ['검체 안정성', '2~8°C, 72시간'], ['포장 단위', '50세트'], ['보관', '2~25°C, 12개월']],
      en: [['Contents', 'Nylon flocked swab, 3 mL medium'], ['Tube', '16 × 100 mm, screw cap'], ['Sample stability', '72 hours at 2 to 8°C'], ['Pack size', '50 sets'], ['Storage', '2 to 25°C, 12 months']],
    },
  },
];
