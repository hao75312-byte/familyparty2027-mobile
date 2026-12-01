/**
 * 除夕家族派對互動遊戲系統 - 共用設定檔 (config.js)
 * 適用於 host.html 與 mobile.html
 */

window.GAME_CONFIG = {
  // 1. Firebase 即時資料庫設定 (familyparty-2027)
  firebaseConfig: {
    apiKey: "AIzaSyA4rMOXNNlHO6IlwQTpk1bdrnx7haIczQg",
    authDomain: "familyparty-2027.firebaseapp.com",
    databaseURL: "https://familyparty-2027-default-rtdb.firebaseio.com",
    projectId: "familyparty-2027",
    storageBucket: "familyparty-2027.firebasestorage.app",
    messagingSenderId: "1005505846567",
    appId: "1:1005505846567:web:f832cb437d1809bbc75d02",
    measurementId: "G-T9JB5KZEHL"
  },

  // 2. 主持人安全驗證 PIN 碼 (防止親戚誤觸控制台與手機遙控)
  hostPin: "8888",

  // 3. 預設手機端公開網址 (可在大螢幕大廳介面動態修改並記住於 localStorage)
  defaultMobileUrl: "https://hao75312-byte.github.io/familyparty2027-mobile/mobile.html",

  // 4. 2,000 元精確獎金分配模型 (11 人人人有獎)
  prizes: {
    baseLuckMoney: 100, // 保底開運金：每人 100 元 × 11 人 = 1,100 元
    // 績效獎金池：共 900 元，依總積分第 1 ~ 11 名排序分配
    performancePool: [250, 180, 120, 70, 70, 70, 30, 30, 30, 30, 20],
    totalExpectedPlayers: 11 // 10 位參賽者 + 1 位主持人
  },

  // 5. 第一階段給分與進度規範
  scoring: {
    stage1CorrectPoints: 2,
    stage1ProgressDelta: 6 // 進度條 +6%
  },

  // 6. 新年與家族派對代表頭像 Emoji 清單
  avatarEmojis: [
    "🧧", "🏮", "🐉", "🐑", "🐎", "🍊", "🪙", "🎆",
    "🦁", "🐼", "🦊", "🐰", "🐶", "🐱", "🍀", "⭐",
    "👑", "💎", "🍡", "🥟"
  ],

  // 7. 隊伍設定
  teams: {
    red: {
      id: "red",
      name: "吉祥紅隊",
      color: "#D32F2F",
      bgGradient: "linear-gradient(135deg, #D32F2F, #8E0000)",
      borderColor: "#FF5252"
    },
    gold: {
      id: "gold",
      name: "如意金隊",
      color: "#D4AF37",
      bgGradient: "linear-gradient(135deg, #F5D061, #B8860B)",
      borderColor: "#FFE082"
    },
    host: {
      id: "host",
      name: "主持人",
      color: "#7B1FA2",
      bgGradient: "linear-gradient(135deg, #9C27B0, #4A148C)",
      borderColor: "#E040FB"
    }
  }
};
