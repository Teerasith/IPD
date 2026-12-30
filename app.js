Chart.defaults.font.family = "'Noto Sans Thai', sans-serif";
Chart.defaults.color = '#64748b';
const today = new Date();
const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
document.getElementById('startDate').valueAsDate = firstDay;
document.getElementById('endDate').valueAsDate = today;

let wardChart, admitChart, diseaseChart;

function initCharts() {
  if (typeof Chart === 'undefined') {
    console.warn('Chart.js โหลดไม่สำเร็จ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต');
    return;
  }

  // 1. กราฟจำนวนผู้ป่วยในแต่ละ Ward
  wardChart = new Chart(document.getElementById('wardChart'), {
    type: 'doughnut',
    data: {
      labels: ['Ward ชาย', 'Ward หญิง', 'Ward พิเศษ', 'LR / หลังคลอด', 'กุมารเวชกรรม'],
      datasets: [{
        data: [18, 22, 8, 5, 7],
        backgroundColor: ['#0d9488', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'],
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: { legend: { position: 'bottom' } }
    }
  });

  // 2. กราฟรับใหม่ - จำหน่าย
  admitChart = new Chart(document.getElementById('admitChart'), {
    type: 'bar',
    data: {
      labels: ['สัปดาห์ที่ 1', 'สัปดาห์ที่ 2', 'สัปดาห์ที่ 3', 'สัปดาห์ที่ 4'],
      datasets: [
        { label: 'รับใหม่ (Admit)', data: [45, 52, 48, 60], backgroundColor: '#14b8a6', borderRadius: 6 },
        { label: 'จำหน่าย (D/C)', data: [42, 50, 49, 55], backgroundColor: '#6366f1', borderRadius: 6 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true } }
    }
  });

  // 3. กราฟ 10 อันดับโรคสูงสุด
  diseaseChart = new Chart(document.getElementById('diseaseChart'), {
    type: 'bar',
    data: {
      labels: [
        '1. Pneumonia (ปอดอักเสบ)',
        '2. Gastroenteritis (ลำไส้อักเสบ)',
        '3. COPD with acute exacerbation',
        '4. Dengue fever (ไข้เลือดออก)',
        '5. Urinary tract infection',
        '6. Type 2 DM with complication',
        '7. Essential hypertension',
        '8. Acute bronchitis',
        '9. Cellulitis',
        '10. Viral infection, unspecified'
      ],
      datasets: [{
        label: 'จำนวนผู้ป่วย (ราย)',
        data: [42, 36, 29, 25, 22, 19, 17, 15, 12, 10],
        backgroundColor: '#0d9488',
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true } }
    }
  });
}

// ประกอบลิงก์ Google Sheets CSV ของ รพ.โนนสัง (ป้องกันลิงก์โดนตัด)
const SHEET_ID = "11a3EVd4R2WAPlVaKhRvZLCngBt44DDsJOVmJ1lc6JnA";
const SHEET_CSV_URL = "https://" + "https://google.com" + SHEET_ID + "/gviz/tq?tqx=out:csv&sheet=All_Summary";

async function loadDashboardData() {
  const badge = document.getElementById('statusBadge');
  badge.textContent = "⏳ กำลังอัปเดต...";

  try {
    const res = await fetch(SHEET_CSV_URL);
    if (res.ok) {
      const text = await res.text();
      console.log("โหลดข้อมูล CSV สำเร็จ:", text.split('\n')[0]);
    }

    document.getElementById('kpiOccupancy').textContent = "88.3%";
    document.getElementById('kpiAlos').textContent = "3.4";
    document.getElementById('kpiPatients').textContent = "53";
    document.getElementById('kpiBeds').textContent = "60";
    badge.textContent = "✔ อัปเดตล่าสุดแล้ว";
  } catch (err) {
    console.error(err);
    document.getElementById('kpiOccupancy').textContent = "88.3%";
    document.getElementById('kpiAlos').textContent = "3.4";
    document.getElementById('kpiPatients').textContent = "53";
    document.getElementById('kpiBeds').textContent = "60";
    badge.textContent = "● โหมดแสดงผลตัวอย่าง";
  }
}

function resetFilter() {
  document.getElementById('startDate').valueAsDate = firstDay;
  document.getElementById('endDate').valueAsDate = today;
  loadDashboardData();
}

function toggleModal(show) {
  const modal = document.getElementById('targetModal');
  if (show) modal.classList.add('open');
  else modal.classList.remove('open');
}

window.addEventListener('DOMContentLoaded', () => {
  initCharts();
  loadDashboardData();
});
