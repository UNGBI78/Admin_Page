// 제품 데이터
const product_data = [
  { category: "상의", brand: 'Supreme', product: '슈프림 박스로고 후드티', price: '390,000' },
  { category: "하의", brand: 'DIESEL', product: '디젤 트랙 팬츠', price: '188,000' },
  { category: "신발", brand: 'Nike', product: '에어포스 1', price: '137,000' },
  { category: "패션잡화", brand: 'Music&Goods', product: '빵빵이 키링', price: '29,000' },
  { category: "굿즈", brand: 'ChristMas', product: '빵빵이와 옥지의 스노우볼', price: '59,000' },
  { category: "바디필로우", brand: 'Pillow', product: '빵빵이 대형 바디필로우', price: '99,000' },
  { category: "키링", brand: 'KeyHolder', product: '대가리 달랑 빵빵이 피규어', price: '25,000' },
  { category: "신발", brand: 'Slipper', product: '빵빵이 슬리퍼', price: '20,000' },
  { category: "전자기기", brand: 'AirpotCase', product: '빵빵이 에어팟 케이스', price: '20,000' },
  { category: "관상용", brand: 'Stand', product: '빵빵이 옥지얌 아크릴 스탠드', price: '10,000' },
];

// 테이블 데이터
const product_data_Table = document.getElementById('product_data_Table');
product_data.forEach((item) => {
  const row = product_data_Table.insertRow();
  row.insertCell(0).innerHTML = item.category;
  row.insertCell(1).innerHTML = item.brand;
  row.insertCell(2).innerHTML = item.product;
  row.insertCell(3).innerHTML = item.price;
});

// 날짜 및 시간
function updateDateTime() {
  const now = new Date();
  document.getElementById('dateTime').textContent =
    now.toLocaleDateString() + ' ' + now.toLocaleTimeString();
}
setInterval(updateDateTime, 1000);
updateDateTime();

// 다크모드 토글
const toggleBtn = document.getElementById('toggleDarkMode');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// 회원가입 폼
const openSignup = document.getElementById('openSignup');
const signupForm = document.getElementById('signupForm');
openSignup.addEventListener('click', () => {
  signupForm.classList.toggle('d-none');
});

function submitSignup() {
  // 입력값 가져오기
  const id = document.querySelector('#signupForm input[placeholder="아이디"]').value.trim();
  const password = document.querySelector('#signupForm input[placeholder="비밀번호"]').value.trim();
  const passwordConfirm = document.querySelector('#signupForm input[placeholder="비밀번호 확인"]').value.trim();
  const username = document.querySelector('#signupForm input[placeholder="사용자 이름"]').value.trim();
  const phone = document.querySelector('#signupForm input[placeholder="휴대전화 번호"]').value.trim();
  const email = document.querySelector('#signupForm input[placeholder="이메일"]').value.trim();

  // 아이디 유효성 검사
  if (!/^[a-zA-Z0-9]+$/.test(id)) {
    alert("영문, 숫자만 가능합니다.");
    return;
  }

  // 휴대전화 번호 검사
  if (!/^\d{11}$/.test(phone)) {
    alert("'-' 를 제외한 11자리 숫자를 입력하세요.");
    return;
  }

  // 이메일 형식 검사
  if (!email.includes('@')) {
    alert("이메일 형식에 맞게 작성하세요.");
    return;
  }

  // 최종 확인
  const confirmMsg =
    `아이디: ${id}\n이름: ${username}\n휴대전화: ${phone}\n이메일: ${email}\n\n해당 정보로 가입 하시겠습니까?`;
  if (confirm(confirmMsg)) {
    alert("회원가입이 완료되었습니다!");
  }
}
