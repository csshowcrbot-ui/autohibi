// 若要將線上訪客表單直接送到 Google Sheet 或 Formspree（免費），請填入下方 Endpoint：
const LEAD_WEBHOOK_URL = "https://formspree.io/f/mvkrojyd"; // 例如 "https://formspree.io/f/xxxxxxx"

const INDUSTRY_DATA = {
  beauty: {
    brandIcon: "✦",
    pill: "✨ 專為台灣美甲・美睫・霧眉・個人工作室打造",
    title: '別再讓<span>臨時放鳥</span>吃掉獲利，LINE 內自動預約＋24H 提醒',
    sub: "客人不用下載 App、不用記密碼，在您的 LINE 官方帳號裡 30 秒選時段完成預約。系統在預約前 24 小時自動發送 LINE 確認卡，一鍵防放鳥，下班後終於不用再熬夜回訊息對時間。",
    shopName: "Lumi 美甲工作室",
    customerDefault: "林小姐",
    defaultTicket: 1500,
    defaultNoshow: 3,
    services: [
      { id: "s1", name: "單色凝膠＋他店卸甲", duration: "90 分鐘", price: "NT$1,400" },
      { id: "s2", name: "法式／造型設計款", duration: "120 分鐘", price: "NT$1,850" },
      { id: "s3", name: "自然感 3D 嫁接睫毛", duration: "75 分鐘", price: "NT$1,200" }
    ],
    slots: [
      { time: "10:30", full: false },
      { time: "12:30", full: true },
      { time: "14:00", full: false },
      { time: "16:00", full: false },
      { time: "18:30", full: true },
      { time: "20:00", full: false }
    ],
    pains: [
      {
        icon: "💸",
        title: "客人忘記／臨時放鳥，空檔直接虧損",
        desc: "施作一個時段 2 小時，客人臨時說「忘了」或已讀不回，當場損失 NT$1,500 起跳，還排不進新客人。"
      },
      {
        icon: "🌙",
        title: "晚上 11 點還在回「明天幾點有空？」",
        desc: "雙手正在幫客人做指甲沒空回訊息，下班後還要花 1–2 小時來回確認日期、項目與改期。"
      },
      {
        icon: "📉",
        title: "大型美業系統月費 NT$1,500+ 太負擔",
        desc: "個人工作室根本用不到複雜的庫存與分店抽成功能，卻被迫綁年約花大錢買臃腫系統。"
      }
    ],
    existingBookings: [
      { time: "10:30", name: "陳小姐", service: "法式／造型設計款", status: "confirmed" },
      { time: "16:00", name: "張小姐", service: "自然感 3D 嫁接睫毛", status: "pending" }
    ],
    formIndustryDefault: "美業（美甲／美睫／霧眉／護膚）"
  },
  medical: {
    brandIcon: "✚",
    pill: "🩺 專為台灣自費物理治療・徒手・牙科・中醫診所打造",
    title: '減少 70% <span>爽約空診</span>，LINE 內快速初複診預約＋自動提醒',
    sub: "病患免下載任何診所 App，直接透過診所 LINE 官方帳號完成一對一療程預約。系統於看診前 24 小時自動推播確認與注意事項，大幅降低爽約率並減輕櫃檯電話負擔。",
    shopName: "衡康物理治療所",
    customerDefault: "王先生",
    defaultTicket: 2200,
    defaultNoshow: 4,
    services: [
      { id: "m1", name: "一對一徒手物理治療（初診評估）", duration: "60 分鐘", price: "NT$2,200" },
      { id: "m2", name: "運動傷害復健與動作矯正", duration: "50 分鐘", price: "NT$1,800" },
      { id: "m3", name: "肩頸筋膜放鬆與姿勢調整", duration: "50 分鐘", price: "NT$1,600" }
    ],
    slots: [
      { time: "09:30", full: false },
      { time: "11:00", full: true },
      { time: "14:00", full: false },
      { time: "15:30", full: false },
      { time: "17:00", full: false },
      { time: "19:30", full: true }
    ],
    pains: [
      {
        icon: "🩺",
        title: "一對一自費時段被爽約，單次損失破兩千",
        desc: "自費物理治療與高單價療程皆採精準預約制，病患一旦忘記看診，治療師 1 小時直接空轉。"
      },
      {
        icon: "☎️",
        title: "櫃檯每天忙著接電話改期、提醒複診",
        desc: "人工逐一打電話或複製貼上 LINE 提醒隔天看診，耗費大量行政人力且容易漏掉。"
      },
      {
        icon: "📋",
        title: "傳統 HIS 系統封閉，LINE 預約串接報價數十萬",
        desc: "不需要汰換原本病歷系統！輕量外掛式 LINE 預約助手，10 分鐘上線即可分擔初複診排程。"
      }
    ],
    existingBookings: [
      { time: "09:30", name: "李先生", service: "運動傷害復健與動作矯正", status: "confirmed" },
      { time: "15:30", name: "吳小姐", service: "肩頸筋膜放鬆與姿勢調整", status: "pending" }
    ],
    formIndustryDefault: "自費醫療（物理治療／徒手／運動醫學）"
  }
};

let currentIndustry = "beauty";
let selectedServiceIdx = 0;
let selectedSlot = "14:00";
let demoBookedStatus = "new"; // "new" | "confirmed" | "reschedule"

function formatTWD(num) {
  return "NT$" + Number(num).toLocaleString("zh-TW");
}

function renderIndustry() {
  const data = INDUSTRY_DATA[currentIndustry];
  document.body.setAttribute("data-industry", currentIndustry);

  document.getElementById("brandIcon").textContent = data.brandIcon;
  document.getElementById("heroPill").textContent = data.pill;
  document.getElementById("heroTitle").innerHTML = data.title;
  document.getElementById("heroSub").textContent = data.sub;
  document.getElementById("phoneTitle").textContent = data.shopName;
  document.getElementById("demoCustomerName").value = data.customerDefault;

  // Update switcher buttons
  document.querySelectorAll(".switch-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.switch === currentIndustry);
  });

  // Update Pain Cards
  const painCards = document.getElementById("painCards");
  painCards.innerHTML = data.pains
    .map(
      (p) => `
      <div class="card">
        <div class="card-icon">${p.icon}</div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>`
    )
    .join("");

  // Reset selected demo state
  selectedServiceIdx = 0;
  selectedSlot = data.slots.find((s) => !s.full)?.time || "14:00";
  demoBookedStatus = "new";
  document.getElementById("lineReplyBubble").classList.remove("show");

  // Sync ROI slider defaults
  document.getElementById("ticketSlider").value = data.defaultTicket;
  document.getElementById("noshowSlider").value = data.defaultNoshow;
  updateROI();

  // Sync form industry select
  document.getElementById("fIndustry").value = data.formIndustryDefault;

  renderServices();
  renderSlots();
  syncRemindCard();
  renderBossBoard();
}

function renderServices() {
  const data = INDUSTRY_DATA[currentIndustry];
  const container = document.getElementById("serviceList");
  container.innerHTML = data.services
    .map(
      (s, idx) => `
      <div class="service-card ${idx === selectedServiceIdx ? "selected" : ""}" data-idx="${idx}">
        <div>
          <div class="service-name">${s.name}</div>
          <div class="service-meta">預計時長 ${s.duration}</div>
        </div>
        <div class="service-price">${s.price}</div>
      </div>`
    )
    .join("");

  container.querySelectorAll(".service-card").forEach((el) => {
    el.addEventListener("click", () => {
      selectedServiceIdx = Number(el.dataset.idx);
      renderServices();
      syncRemindCard();
      renderBossBoard();
    });
  });
}

function renderSlots() {
  const data = INDUSTRY_DATA[currentIndustry];
  const container = document.getElementById("slotGrid");
  container.innerHTML = data.slots
    .map(
      (s) => `
      <button type="button" class="slot-btn ${s.full ? "disabled" : ""} ${s.time === selectedSlot ? "selected" : ""}"
        data-time="${s.time}" ${s.full ? "disabled" : ""}>
        ${s.time}${s.full ? " 滿" : ""}
      </button>`
    )
    .join("");

  container.querySelectorAll(".slot-btn:not(.disabled)").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSlot = btn.dataset.time;
      renderSlots();
      syncRemindCard();
      renderBossBoard();
    });
  });
}

function syncRemindCard() {
  const data = INDUSTRY_DATA[currentIndustry];
  const service = data.services[selectedServiceIdx];
  const customer = document.getElementById("demoCustomerName").value.trim() || data.customerDefault;

  document.getElementById("remindCardTop").textContent = `⏰ 明日預約提醒｜${data.shopName}`;
  document.getElementById("remindGreeting").textContent = `${customer}您好！提醒您明天有一筆預約，期待與您見面：`;
  document.getElementById("remindService").textContent = service.name;
  document.getElementById("remindSlot").textContent = `明天 ${selectedSlot}`;
  document.getElementById("remindPrice").textContent = service.price;
}

function renderBossBoard() {
  const data = INDUSTRY_DATA[currentIndustry];
  const service = data.services[selectedServiceIdx];
  const customer = document.getElementById("demoCustomerName").value.trim() || data.customerDefault;

  const list = [
    ...data.existingBookings,
    { time: selectedSlot, name: `${customer}（剛剛預約）`, service: service.name, status: demoBookedStatus }
  ].sort((a, b) => a.time.localeCompare(b.time));

  const confirmedCount = list.filter((b) => b.status === "confirmed").length;
  const pct = Math.round((confirmedCount / list.length) * 100);

  document.getElementById("bossCount").textContent = `${list.length} 筆`;
  document.getElementById("bossConfirmed").textContent = `${pct}%`;

  const statusMap = {
    confirmed: { text: "已確認會到", cls: "status-confirmed" },
    pending: { text: "待回覆提醒", cls: "status-pending" },
    new: { text: "剛完成預約", cls: "status-new" },
    reschedule: { text: "申請改期中", cls: "status-pending" }
  };

  document.getElementById("bossBookingList").innerHTML = list
    .map((b) => {
      const st = statusMap[b.status] || statusMap.new;
      return `
        <div class="booking-item">
          <div>
            <div style="font-size:0.84rem;font-weight:700;">${b.time}｜${b.name}</div>
            <div style="font-size:0.74rem;color:var(--text-muted);">${b.service}</div>
          </div>
          <span class="status-tag ${st.cls}">${st.text}</span>
        </div>`;
    })
    .join("");
}

function switchDemoTab(tab) {
  document.querySelectorAll(".demo-tab").forEach((t) => t.classList.toggle("active", t.dataset.demo === tab));
  document.querySelectorAll(".demo-panel").forEach((p) => p.classList.remove("active"));
  document.getElementById(`panel-${tab}`).classList.add("active");

  const header = document.getElementById("phoneHeader");
  const body = document.getElementById("phoneBody");
  const sub = document.getElementById("phoneSub");
  const badge = document.getElementById("phoneBadge");

  header.classList.toggle("line-mode", tab === "remind");
  body.classList.toggle("line-bg", tab === "remind");

  if (tab === "book") {
    sub.textContent = "LINE 線上預約（免登入）";
    badge.textContent = "LIFF 互動體驗";
  } else if (tab === "remind") {
    sub.textContent = "LINE 官方帳號自動推播";
    badge.textContent = "防放鳥卡片";
    syncRemindCard();
  } else {
    sub.textContent = "店家行動排程後台";
    badge.textContent = "即時同步";
    renderBossBoard();
  }
}

function updateROI() {
  const ticket = Number(document.getElementById("ticketSlider").value);
  const noshow = Number(document.getElementById("noshowSlider").value);
  const hrs = Number(document.getElementById("msgSlider").value);
  const monthlyLoss = ticket * noshow;
  const roiRatio = Math.max(1, Math.round(ticket / 490));
  const savedHours = hrs * 4;

  document.getElementById("ticketVal").textContent = formatTWD(ticket);
  document.getElementById("noshowVal").textContent = `${noshow} 次`;
  document.getElementById("msgVal").textContent = `${hrs} 小時`;
  document.getElementById("lossTotal").textContent = `${formatTWD(monthlyLoss)} / 月`;
  document.getElementById("roiSummary").innerHTML = `
    搭配 AutoHibi 早鳥版（NT$490/月），只要 24H 自動提醒幫您救回 <strong>1 位客人</strong>，投資報酬率就達 <strong>${roiRatio} 倍</strong>，同時每月省下約 <strong>${savedHours} 小時</strong>私訊對時間！
  `;
}

// Local lead storage helpers
const STORAGE_KEY = "autohibi_validation_leads_v1";

function getLeads() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveLead(lead) {
  const leads = getLeads();
  leads.unshift(lead);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

function renderLeadsTable() {
  const leads = getLeads();
  const container = document.getElementById("leadsTableContainer");
  if (!leads.length) {
    container.innerHTML = `<p style="font-size:0.86rem;color:var(--text-muted);padding:12px 0;">目前尚無登記名單。您可以先在下方表單填寫一筆測試！</p>`;
    return;
  }
  container.innerHTML = `
    <table class="lead-table">
      <thead>
        <tr>
          <th>時間</th>
          <th>稱呼</th>
          <th>類型</th>
          <th>月預約量</th>
          <th>付費意願</th>
          <th>聯絡方式</th>
        </tr>
      </thead>
      <tbody>
        ${leads
          .map(
            (l) => `
          <tr>
            <td>${l.time}</td>
            <td>${l.name}</td>
            <td>${l.industry}</td>
            <td>${l.volume}</td>
            <td>${l.willing}</td>
            <td>${l.contact}</td>
          </tr>`
          )
          .join("")}
      </tbody>
    </table>`;
}

// Event bindings
document.querySelectorAll(".switch-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentIndustry = btn.dataset.switch;
    renderIndustry();
  });
});

document.querySelectorAll(".demo-tab").forEach((tab) => {
  tab.addEventListener("click", () => switchDemoTab(tab.dataset.demo));
});

document.getElementById("btnDemoBook").addEventListener("click", () => {
  demoBookedStatus = "new";
  switchDemoTab("remind");
});

document.getElementById("btnLineConfirm").addEventListener("click", () => {
  demoBookedStatus = "confirmed";
  const bubble = document.getElementById("lineReplyBubble");
  bubble.textContent = "✓ 沒問題，明天會準時到！";
  bubble.classList.add("show");
  renderBossBoard();
});

document.getElementById("btnLineReschedule").addEventListener("click", () => {
  demoBookedStatus = "reschedule";
  const bubble = document.getElementById("lineReplyBubble");
  bubble.textContent = "不好意思臨時有事，想改約後天同一時段～";
  bubble.classList.add("show");
  renderBossBoard();
});

document.getElementById("btnGoBoss").addEventListener("click", () => {
  switchDemoTab("boss");
});

document.getElementById("demoCustomerName").addEventListener("input", () => {
  syncRemindCard();
  renderBossBoard();
});

["ticketSlider", "noshowSlider", "msgSlider"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updateROI);
});

document.getElementById("leadForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const lead = {
    time: new Date().toLocaleString("zh-TW", { hour12: false }),
    industry: document.getElementById("fIndustry").value,
    volume: document.getElementById("fVolume").value,
    name: document.getElementById("fName").value.trim(),
    contact: document.getElementById("fContact").value.trim(),
    willing: document.getElementById("fWilling").value,
    pain: document.getElementById("fPain").value.trim()
  };

  saveLead(lead);

  if (LEAD_WEBHOOK_URL) {
    try {
      await fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(lead)
      });
    } catch (err) {
      console.warn("Webhook submit failed, saved locally:", err);
    }
  }

  document.getElementById("leadForm").style.display = "none";
  document.getElementById("formSuccess").classList.add("show");
});

document.getElementById("btnResetForm").addEventListener("click", () => {
  document.getElementById("leadForm").reset();
  document.getElementById("fIndustry").value = INDUSTRY_DATA[currentIndustry].formIndustryDefault;
  document.getElementById("leadForm").style.display = "block";
  document.getElementById("formSuccess").classList.remove("show");
});

// Modal controls
document.getElementById("btnOpenLeads").addEventListener("click", () => {
  renderLeadsTable();
  document.getElementById("leadsModal").classList.add("open");
});

document.getElementById("btnCloseLeads").addEventListener("click", () => {
  document.getElementById("leadsModal").classList.remove("open");
});

document.getElementById("leadsModal").addEventListener("click", (e) => {
  if (e.target.id === "leadsModal") {
    document.getElementById("leadsModal").classList.remove("open");
  }
});

document.getElementById("btnClearLeads").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderLeadsTable();
});

document.getElementById("btnExportCsv").addEventListener("click", () => {
  const leads = getLeads();
  if (!leads.length) return;
  const headers = ["時間", "稱呼", "產業類型", "月預約量", "付費意願", "聯絡方式", "痛點補充"];
  const rows = leads.map((l) => [l.time, l.name, l.industry, l.volume, l.willing, l.contact, l.pain]);
  const csv = "\uFEFF" + [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "autohibi-leads.csv";
  a.click();
  URL.revokeObjectURL(url);
});

// Initialize
renderIndustry();
