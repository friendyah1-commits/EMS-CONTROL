const dispatchData = [
  {
    vehicle: 'EMS-02',
    route: '서울산보람병원 → 울산대병원',
    patient: '응급 전원',
    status: '이송 중',
    eta: 'ETA 12분'
  },
  {
    vehicle: 'EMS-03',
    route: '사무실 → 서울산보람병원',
    patient: '복귀 요청',
    status: '배차 완료',
    eta: 'ETA 8분'
  },
  {
    vehicle: 'EMS-01',
    route: '울산시티병원 → 자택',
    patient: '일반 이송',
    status: '대기 중',
    eta: '출발 준비'
  }
];

const dispatchList = document.getElementById('dispatchList');
const nowText = document.getElementById('nowText');

function renderDispatch() {
  dispatchList.innerHTML = dispatchData.map(item => `
    <div class="dispatch-item">
      <div class="dispatch-item-top">
        <div>
          <div class="dispatch-route">${item.route}</div>
          <div class="dispatch-meta">${item.vehicle} · ${item.patient}</div>
        </div>
        <div class="pill pill-green">${item.status}</div>
      </div>
      <div class="dispatch-meta">${item.eta}</div>
    </div>
  `).join('');
}

function updateClock() {
  const now = new Date();
  nowText.textContent = `현재 시각: ${now.toLocaleString('ko-KR')}`;
}

renderDispatch();
updateClock();
setInterval(updateClock, 1000);
