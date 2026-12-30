lucide.createIcons();

Chart.defaults.font.family = '"Noto Sans Thai", sans-serif';
Chart.defaults.color = '#64748b';

const today = new Date();
const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
document.getElementById('startDate').valueAsDate = firstDay;
document.getElementById('endDate').valueAsDate = today;

let wardChart, admitChart, diseaseChart;

function initCharts() {
  // 1. กราฟจำนวนผู้ป่วยในแต่ละ Ward
  wardChart = new Chart(document.getElementById('wardChart'), {
    type: 'doughnut',
    data: {
      labels: Array.of('Ward ชาย', 'Ward หญิง', 'Ward พิเศษ', 'LR / หลังคลอด', 'กุมารเวชกรรม'),
      datasets: Array.of({
        data: Array.of(18, 22, 8, 5, 7),
        backgroundColor: Array.of('#0d9488', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'),
        borderWidth: 2,
        borderColor: '#ffffff'
      })
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true, padding: 14 } }
      }
    }
  });

  // 2. กราฟภาพรวมการรับใหม่ - จำหน่าย
  admitChart = new Chart(document.getElementById('admitChart'), {
    type: 'bar',
    data: {
      labels: Array.of('สัปดาห์ที่ 1', 'สัปดาห์ที่ 2', 'สัปดาห์ที่ 3', 'สัปดาห์ที่ 4'),
      datasets: Array.of(
        { label: 'รับใหม่ (Admit)', data: Array.of(45, 52, 48, 60), backgroundColor: '#14b8a6', borderRadius: 6 },
        { label: 'จำหน่าย (D/C)', data: Array.of(42, 50, 49, 55), backgroundColor: '#6366f1', borderRadius: 6 }
      )
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
        x: { grid: { display: false } }
      }
    }
  });

  // 3. กราฟ 10 อันดับโรคสูงสุด (IPD)
  diseaseChart = new Chart(document.getElementById('diseaseChart'), {
    type: 'bar',
    data: {
      labels: Array.of(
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
      ),
      datasets: Array.of({
        label: 'จำนวนผู้ป่วย (ราย)',
        data: Array.of(42, 36, 29, 25, 22, 19, 17, 15, 12, 10),
        backgroundColor: '#0d9488',
        borderRadius: 6,
        barThickness: 16
      })
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, grid: { color: '#f1f5f9' } },
        y: { grid: { display: false } }
      }
    }
  });
}

const SHEET_CSV_URL = "https://google.com";

async function loadDashboardData() {
  const badge = document.getElementById('statusBadge');
  badge.innerHTML = `<i data-lucide="refresh-cw" class="w-3.5 h-3.5 animate-spin"></i> กำลังอัปเดต...`;
  lucide.createIcons();

  try {
    const res = await fetch(SHEET_CSV_URL);
    if (res.ok) {
      const text = await res.text();
      console.log("CSV Loaded:", text.split('\n'));
    }

    document.getElementById('kpiOccupancy').textContent = "88.3%";
    document.getElementById('kpiAlos').textContent = "3.4";
    document.getElementById('kpiPatients').textContent = "53";
    document.getElementById('kpiBeds').textContent = "60";

    badge.innerHTML = `<i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-300"></i> อัปเดตล่าสุดแล้ว`;
  } catch (err) {
    console.error(err);
    badge.innerHTML = `<i data-lucide="alert-circle" class="w-3.5 h-3.5 text-amber-300"></i> โหมดแสดงผลตัวอย่าง`;
  }
  lucide.createIcons();
}

function resetFilter() {
  document.getElementById('startDate').valueAsDate = firstDay;
  document.getElementById('endDate').valueAsDate = today;
  loadDashboardData();
}

function toggleModal(show) {
  const modal = document.getElementById('targetModal');
  modal.classList.toggle('hidden', !show);
  modal.classList.toggle('flex', show);
}

window.addEventListener('DOMContentLoaded', () => {
  initCharts();
  loadDashboardData();
});
