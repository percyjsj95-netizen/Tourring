(() => {
  const LANG_KEY = "tourring_lang";
  const LANGS = [
    { code: "ko", label: "한국어" },
    { code: "en", label: "English" },
    { code: "zh", label: "中文" },
    { code: "ja", label: "日本語" }
  ];

  const TEXT_MAP = {
    en: {
      "로그인": "Log in",
      "회원가입": "Sign up",
      "홈": "Home",
      "홈으로": "Home",
      "마이페이지": "My Page",
      "로그아웃": "Log out",
      "프로필 보기": "View profile",
      "예약하기": "Make a reservation",
      "예약 요청": "Reservation requests",
      "예약 요청 보내기": "Send reservation request",
      "예약 요청 완료": "Request sent",
      "예약 체크": "Reservation check",
      "결제 요약": "Payment summary",
      "결제하기": "Pay",
      "결제하기(데모)": "Pay (demo)",
      "결제 수단": "Payment method",
      "카드 결제": "Card payment",
      "계좌 이체": "Bank transfer",
      "간편 결제": "Quick pay",
      "나중에": "Later",
      "닫기": "Close",
      "확인": "Confirm",
      "취소": "Cancel",
      "삭제": "Delete",
      "상세보기": "View details",
      "메시지": "Messages",
      "메시지로 이동": "Go to messages",
      "요청이 성공적으로 전달되었습니다.": "Your request has been sent.",
      "가이드/헬퍼가 확인 후 메시지로 답변드립니다.": "A guide/helper will reply via message.",
      "로그인이 필요합니다": "Login required",
      "로그인 후 마이페이지를 이용하실 수 있습니다.": "Please log in to access My Page.",
      "회원 정보": "Account info",
      "회원정보 변경": "Edit profile",
      "사진등록": "Upload photo",
      "예약 내역": "Reservations",
      "예약 내역이 없습니다.": "No reservations.",
      "아이디": "ID",
      "이름": "Name",
      "이메일": "Email",
      "전화번호": "Phone",
      "역할": "Role",
      "로그인": "Login",
      "로그인 유지": "Stay logged in",
      "아이디 찾기": "Find ID",
      "비밀번호 찾기": "Find password",
      "아이디/이메일": "ID/Email",
      "비밀번호": "Password",
      "선택": "Select",
      "가이드": "Guide",
      "로컬 헬퍼": "Local helper",
      "여행자": "Traveler",
      "예약 확정": "Confirmed",
      "요청됨": "Requested",
      "문의": "Inquiry",
      "거절": "Declined",
      "완료": "Completed",
      "취소 요청": "Cancel requested",
      "결제하기": "Pay",
      "서비스 수수료 (10%)": "Service fee (10%)",
      "서비스 금액": "Service amount",
      "총 결제금액": "Total amount",
      "결제하기": "Pay"
    },
    zh: {
      "로그인": "登录",
      "회원가입": "注册",
      "홈": "首页",
      "홈으로": "返回首页",
      "마이페이지": "我的页面",
      "로그아웃": "退出登录",
      "프로필 보기": "查看资料",
      "예약하기": "预约",
      "예약 요청": "预约请求",
      "예약 요청 보내기": "发送预约请求",
      "예약 요청 완료": "请求已发送",
      "예약 체크": "预约确认",
      "결제 요약": "支付摘要",
      "결제하기": "支付",
      "결제하기(데모)": "支付(演示)",
      "결제 수단": "支付方式",
      "카드 결제": "信用卡支付",
      "계좌 이체": "银行转账",
      "간편 결제": "快捷支付",
      "나중에": "稍后",
      "닫기": "关闭",
      "확인": "确认",
      "취소": "取消",
      "삭제": "删除",
      "상세보기": "查看详情",
      "메시지": "消息",
      "메시지로 이동": "前往消息",
      "요청이 성공적으로 전달되었습니다.": "请求已成功发送。",
      "가이드/헬퍼가 확인 후 메시지로 답변드립니다.": "导游/助手确认后会通过消息回复。",
      "로그인이 필요합니다": "需要登录",
      "로그인 후 마이페이지를 이용하실 수 있습니다.": "登录后可使用我的页面。",
      "회원 정보": "账户信息",
      "회원정보 변경": "修改资料",
      "사진등록": "上传照片",
      "예약 내역": "预约记录",
      "예약 내역이 없습니다.": "暂无预约记录。",
      "아이디": "账号",
      "이름": "姓名",
      "이메일": "邮箱",
      "전화번호": "电话",
      "역할": "角色",
      "로그인": "登录",
      "로그인 유지": "保持登录",
      "아이디 찾기": "找回账号",
      "비밀번호 찾기": "找回密码",
      "아이디/이메일": "账号/邮箱",
      "비밀번호": "密码",
      "선택": "选择",
      "가이드": "导游",
      "로컬 헬퍼": "本地助手",
      "여행자": "旅行者",
      "예약 확정": "已确认",
      "요청됨": "已请求",
      "문의": "咨询",
      "거절": "已拒绝",
      "완료": "已完成",
      "취소 요청": "取消请求",
      "서비스 수수료 (10%)": "服务费(10%)",
      "서비스 금액": "服务金额",
      "총 결제금액": "总金额"
    },
    ja: {
      "로그인": "ログイン",
      "회원가입": "新規登録",
      "홈": "ホーム",
      "홈으로": "ホームへ",
      "마이페이지": "マイページ",
      "로그아웃": "ログアウト",
      "프로필 보기": "プロフィールを見る",
      "예약하기": "予約する",
      "예약 요청": "予約リクエスト",
      "예약 요청 보내기": "予約リクエストを送信",
      "예약 요청 완료": "リクエスト送信完了",
      "예약 체크": "予約確認",
      "결제 요약": "支払い概要",
      "결제하기": "支払う",
      "결제하기(데모)": "支払い(デモ)",
      "결제 수단": "支払い方法",
      "카드 결제": "カード払い",
      "계좌 이체": "銀行振込",
      "간편 결제": "簡単決済",
      "나중에": "後で",
      "닫기": "閉じる",
      "확인": "確認",
      "취소": "キャンセル",
      "삭제": "削除",
      "상세보기": "詳細を見る",
      "메시지": "メッセージ",
      "메시지로 이동": "メッセージへ",
      "요청이 성공적으로 전달되었습니다.": "リクエストが送信されました。",
      "가이드/헬퍼가 확인 후 메시지로 답변드립니다.": "ガイド/ヘルパーが確認後、メッセージで返信します。",
      "로그인이 필요합니다": "ログインが必要です",
      "로그인 후 마이페이지를 이용하실 수 있습니다.": "ログイン後、マイページをご利用いただけます。",
      "회원 정보": "アカウント情報",
      "회원정보 변경": "プロフィール編集",
      "사진등록": "写真を追加",
      "예약 내역": "予約履歴",
      "예약 내역이 없습니다.": "予約履歴がありません。",
      "아이디": "ID",
      "이름": "名前",
      "이메일": "メール",
      "전화번호": "電話番号",
      "역할": "役割",
      "로그인": "ログイン",
      "로그인 유지": "ログインを保持",
      "아이디 찾기": "IDを探す",
      "비밀번호 찾기": "パスワードを探す",
      "아이디/이메일": "ID/メール",
      "비밀번호": "パスワード",
      "선택": "選択",
      "가이드": "ガイド",
      "로컬 헬퍼": "ローカルヘルパー",
      "여행자": "旅行者",
      "예약 확정": "予約確定",
      "요청됨": "リクエスト済み",
      "문의": "問い合わせ",
      "거절": "却下",
      "완료": "完了",
      "취소 요청": "キャンセル申請",
      "서비스 수수료 (10%)": "サービス手数料(10%)",
      "서비스 금액": "サービス料金",
      "총 결제금액": "合計金額"
    }
  };

  const EXTRA_TEXT = {
    en: {
      "당신의 순간을, 가장 맞는 로컬과 함께.": "Your moment, with the best local.",
      "서비스를 고르고, 도시·날짜·시간을 정한 뒤 지도에서 정확한 장소를 선택하세요.": "Choose a service, set city/date/time, then pick the exact spot on the map.",
      "서비스 선택": "Choose a service",
      "테마 선택": "Choose a theme",
      "도시 선택": "City",
      "도시를 선택하세요": "Select a city",
      "도시를 고르면 지도도 자동으로 이동해요.": "The map moves automatically when you pick a city.",
      "날짜": "Date",
      "시간 (10분 단위)": "Time (10-min steps)",
      "주소": "Address",
      "검색": "Search",
      "지도에서 장소 선택": "Select location on map",
      "내 위치로 이동": "Go to my location",
      "핀 초기화": "Clear pin",
      "핀 선택 완료": "Confirm pin",
      "지도에서 위치를 클릭하면 핀이 생성되고 주소가 자동으로 채워집니다.": "Click on the map to drop a pin and auto-fill the address.",
      "예약 정보를 확인한 뒤 요청을 보내세요.": "Review the details and send your request.",
      "예약 정보를 확인하고 결제를 진행하세요.": "Review the reservation and proceed to payment.",
      "예약 정보를 찾을 수 없습니다": "Reservation not found",
      "마이페이지에서 예약을 선택해 주세요.": "Please select a reservation from My Page.",
      "예약 내역이 없습니다": "No reservations.",
      "확정 예약": "Confirmed bookings",
      "요청 바로 보기": "Go to requests",
      "다음 예약 없음": "No upcoming bookings",
      "예약 요청을 빠르게 정리하고 오늘 일정을 관리하세요.": "Organize requests quickly and manage today's schedule.",
      "요청이 들어오면 바로 확인하고, 일정 가능 여부를 설정한 뒤 확정 예약을 운영할 수 있습니다.": "Review requests, set availability, and manage confirmed bookings.",
      "전체": "All",
      "대기": "Pending",
      "확정": "Confirmed",
      "추가 문의": "Ask for more info",
      "수락": "Accept",
      "확정 일정": "Confirmed schedule",
      "일정 관리": "Schedule management",
      "일정 편집": "Edit schedule",
      "대기 요청": "Pending requests",
      "오늘 일정": "Today's schedule",
      "이번 주 기준": "This week",
      "48시간 내 응답 권장": "Reply within 48 hours"
    },
    zh: {
      "당신의 순간을, 가장 맞는 로컬과 함께.": "与你最合适的本地达人一起，拥有最精彩的瞬间。",
      "서비스를 고르고, 도시·날짜·시간을 정한 뒤 지도에서 정확한 장소를 선택하세요.": "选择服务，设定城市/日期/时间，然后在地图上选择准确地点。",
      "서비스 선택": "选择服务",
      "테마 선택": "选择主题",
      "도시 선택": "选择城市",
      "도시를 선택하세요": "请选择城市",
      "도시를 고르면 지도도 자동으로 이동해요.": "选择城市后地图会自动移动。",
      "날짜": "日期",
      "시간 (10분 단위)": "时间（10分钟）",
      "주소": "地址",
      "검색": "搜索",
      "지도에서 장소 선택": "在地图上选择地点",
      "내 위치로 이동": "移动到我的位置",
      "핀 초기화": "清除标记",
      "핀 선택 완료": "确认标记",
      "지도에서 위치를 클릭하면 핀이 생성되고 주소가 자동으로 채워집니다.": "点击地图即可生成标记并自动填写地址。",
      "예약 정보를 확인한 뒤 요청을 보내세요.": "确认预约信息后发送请求。",
      "예약 정보를 확인하고 결제를 진행하세요.": "确认预约信息后进行支付。",
      "예약 정보를 찾을 수 없습니다": "未找到预约信息",
      "마이페이지에서 예약을 선택해 주세요.": "请在我的页面选择预约。",
      "예약 내역이 없습니다": "暂无预约记录",
      "확정 예약": "已确认预约",
      "요청 바로 보기": "查看请求",
      "다음 예약 없음": "暂无下一条预约",
      "예약 요청을 빠르게 정리하고 오늘 일정을 관리하세요.": "快速整理请求并管理今日行程。",
      "요청이 들어오면 바로 확인하고, 일정 가능 여부를 설정한 뒤 확정 예약을 운영할 수 있습니다.": "收到请求后立即查看，设置可用时间并管理已确认预约。",
      "전체": "全部",
      "대기": "待处理",
      "확정": "已确认",
      "추가 문의": "补充询问",
      "수락": "接受",
      "확정 일정": "已确认日程",
      "일정 관리": "日程管理",
      "일정 편집": "编辑日程",
      "대기 요청": "待处理请求",
      "오늘 일정": "今日行程",
      "이번 주 기준": "本周",
      "48시간 내 응답 권장": "建议48小时内回复"
    },
    ja: {
      "당신의 순간을, 가장 맞는 로컬과 함께.": "あなたの瞬間を、最適なローカルとともに。",
      "서비스를 고르고, 도시·날짜·시간을 정한 뒤 지도에서 정확한 장소를 선택하세요.": "サービスを選び、都市・日付・時間を決めて、地図で正確な場所を選択してください。",
      "서비스 선택": "サービス選択",
      "테마 선택": "テーマ選択",
      "도시 선택": "都市選択",
      "도시를 선택하세요": "都市を選択してください",
      "도시를 고르면 지도도 자동으로 이동해요.": "都市を選ぶと地図も自動で移動します。",
      "날짜": "日付",
      "시간 (10분 단위)": "時間（10分単位）",
      "주소": "住所",
      "검색": "検索",
      "지도에서 장소 선택": "地図で場所を選択",
      "내 위치로 이동": "現在地へ移動",
      "핀 초기화": "ピンをリセット",
      "핀 선택 완료": "ピンを確定",
      "지도에서 위치를 클릭하면 핀이 생성되고 주소가 자동으로 채워집니다.": "地図をクリックするとピンが作成され、住所が自動入力されます。",
      "예약 정보를 확인한 뒤 요청을 보내세요.": "予約情報を確認してリクエストを送信してください。",
      "예약 정보를 확인하고 결제를 진행하세요.": "予約情報を確認して支払いを進めてください。",
      "예약 정보를 찾을 수 없습니다": "予約情報が見つかりません",
      "마이페이지에서 예약을 선택해 주세요.": "マイページで予約を選択してください。",
      "예약 내역이 없습니다": "予約履歴がありません",
      "확정 예약": "確定予約",
      "요청 바로 보기": "リクエストを見る",
      "다음 예약 없음": "次の予約はありません",
      "예약 요청을 빠르게 정리하고 오늘 일정을 관리하세요.": "リクエストを素早く整理し、今日の予定を管理しましょう。",
      "요청이 들어오면 바로 확인하고, 일정 가능 여부를 설정한 뒤 확정 예약을 운영할 수 있습니다.": "リクエストを確認し、空き状況を設定して確定予約を管理できます。",
      "전체": "全て",
      "대기": "待機",
      "확정": "確定",
      "추가 문의": "追加質問",
      "수락": "承諾",
      "확정 일정": "確定スケジュール",
      "일정 관리": "スケジュール管理",
      "일정 편집": "スケジュール編集",
      "대기 요청": "保留中リクエスト",
      "오늘 일정": "今日の予定",
      "이번 주 기준": "今週",
      "48시간 내 응답 권장": "48時間以内の返信推奨"
    }
  };

  Object.keys(EXTRA_TEXT).forEach(code => {
    TEXT_MAP[code] = Object.assign(TEXT_MAP[code] || {}, EXTRA_TEXT[code]);
  });

  const PLACEHOLDER_MAP = {
    en: {
      "아이디 또는 이메일": "Username or email",
      "비밀번호": "Password",
      "선택": "Select",
      "이름 입력": "Enter name",
      "example@tourring.com": "example@tourring.com",
      "010-0000-0000": "010-0000-0000",
      "영문 소문자/숫자 조합 4~20자": "4-20 lowercase letters/numbers",
      "8자 이상 (영문/숫자 조합 권장)": "At least 8 characters (letters/numbers)",
      "비밀번호 다시 입력": "Re-enter password",
      "실명 입력": "Full name",
      "숫자만 입력": "Numbers only",
      "인증번호 입력": "Verification code",
      "지하철역/랜드마크 등": "Subway station/landmark",
      "예: 1번 출구 앞, 카페 입구": "e.g., Exit 1, cafe entrance",
      "예: 역사 + 맛집 위주로 3시간 코스 부탁드립니다.": "e.g., 3-hour route focused on history & food",
      "이름, 카테고리 검색": "Search by name/category",
      "메시지를 입력하세요": "Type a message",
      "정확한 주소 또는 장소명 (예: 해운대해수욕장)": "Exact address or place (e.g., Haeundae Beach)",
      "예: 개인 일정": "e.g., personal schedule"
    },
    zh: {
      "아이디 또는 이메일": "账号或邮箱",
      "비밀번호": "密码",
      "선택": "选择",
      "이름 입력": "输入姓名",
      "example@tourring.com": "example@tourring.com",
      "010-0000-0000": "010-0000-0000",
      "영문 소문자/숫자 조합 4~20자": "4-20位小写字母/数字",
      "8자 이상 (영문/숫자 조합 권장)": "至少8位（字母/数字）",
      "비밀번호 다시 입력": "再次输入密码",
      "실명 입력": "输入姓名",
      "숫자만 입력": "仅输入数字",
      "인증번호 입력": "输入验证码",
      "지하철역/랜드마크 등": "地铁站/地标等",
      "예: 1번 출구 앞, 카페 입구": "例如：1号出口前，咖啡店入口",
      "예: 역사 + 맛집 위주로 3시간 코스 부탁드립니다.": "例如：以历史+美食为主的3小时路线",
      "이름, 카테고리 검색": "按姓名/分类搜索",
      "메시지를 입력하세요": "请输入消息",
      "정확한 주소 또는 장소명 (예: 해운대해수욕장)": "准确地址或地点（例如：海云台海水浴场）",
      "예: 개인 일정": "例如：个人安排"
    },
    ja: {
      "아이디 또는 이메일": "IDまたはメール",
      "비밀번호": "パスワード",
      "선택": "選択",
      "이름 입력": "名前を入力",
      "example@tourring.com": "example@tourring.com",
      "010-0000-0000": "010-0000-0000",
      "영문 소문자/숫자 조합 4~20자": "英小文字/数字 4〜20字",
      "8자 이상 (영문/숫자 조합 권장)": "8文字以上（英数字推奨）",
      "비밀번호 다시 입력": "パスワード再入力",
      "실명 입력": "氏名を入力",
      "숫자만 입력": "数字のみ",
      "인증번호 입력": "認証番号を入力",
      "지하철역/랜드마크 등": "地下鉄駅/ランドマークなど",
      "예: 1번 출구 앞, 카페 입구": "例：1番出口前、カフェ入口",
      "예: 역사 + 맛집 위주로 3시간 코스 부탁드립니다.": "例：歴史＋グルメ中心の3時間コース",
      "이름, 카테고리 검색": "名前/カテゴリ検索",
      "메시지를 입력하세요": "メッセージを入力",
      "정확한 주소 또는 장소명 (예: 해운대해수욕장)": "正確な住所または場所名（例：海雲台ビーチ）",
      "예: 개인 일정": "例：個人予定"
    }
  };

  const TOAST_TEXT = {
    ko: "언어가 변경되었습니다",
    en: "Language updated",
    zh: "语言已更改",
    ja: "言語が変更されました"
  };

  const ARIA_TEXT = {
    ko: "언어 선택",
    en: "Select language",
    zh: "选择语言",
    ja: "言語を選択"
  };

  const saved = localStorage.getItem(LANG_KEY) || "ko";
  let currentCode = LANGS.find(l => l.code === saved)?.code || "ko";
  document.documentElement.lang = currentCode;

  if (!document.getElementById("lang-switcher-style")) {
    const style = document.createElement("style");
    style.id = "lang-switcher-style";
    style.textContent = `
      .lang-switcher{position:fixed;top:16px;right:16px;z-index:1000;font-family:inherit;}
      .lang-switcher.inline{position:relative;top:auto;right:auto;}
      .lang-slot{display:flex;justify-content:flex-end;align-items:center;min-width:120px;}
      .lang-btn{border:1px solid var(--line, #D6EAF5);background:#fff;color:var(--primary, #083D77);border-radius:999px;padding:8px 10px;cursor:pointer;font-weight:900;font-size:12px;display:flex;align-items:center;gap:6px;box-shadow:0 8px 20px rgba(8,61,119,.12);}
      .lang-btn:focus{outline:2px solid rgba(61,165,217,.4);outline-offset:2px;}
      .lang-btn .icon{width:16px;height:16px;display:inline-block;}
      .lang-btn .icon svg{width:100%;height:100%;display:block;}
      .lang-switcher.inline .lang-btn{box-shadow:none;padding:6px 10px;font-size:12px;}
      .lang-menu{position:absolute;top:calc(100% + 8px);right:0;background:#fff;border:1px solid #D6EAF5;border-radius:12px;padding:6px;display:none;min-width:140px;box-shadow:0 12px 24px rgba(8,61,119,.12);}
      .lang-menu.open{display:grid;gap:4px;}
      .lang-menu button{border:0;background:#fff;color:#0A2540;padding:8px 10px;border-radius:8px;cursor:pointer;font-weight:800;font-size:12px;text-align:left;}
      .lang-menu button:hover{background:#F5FBFE;}
      .lang-menu button.selected{background:#083D77;color:#fff;}
      .lang-toast{position:fixed;top:72px;right:16px;background:#083D77;color:#fff;padding:8px 12px;border-radius:999px;font-size:12px;font-weight:900;box-shadow:0 8px 20px rgba(8,61,119,.16);opacity:0;transform:translateY(-6px);transition:opacity .2s ease, transform .2s ease;z-index:1001;pointer-events:none;}
      .lang-toast.show{opacity:1;transform:translateY(0);}
      @media (max-width:520px){.lang-switcher{top:12px;right:12px}.lang-toast{top:64px;right:12px}}
    `;
    document.head.appendChild(style);
  }

  if (!document.getElementById("lang-switcher")) {
    const wrap = document.createElement("div");
    wrap.className = "lang-switcher";
    wrap.id = "lang-switcher";
    wrap.innerHTML = `
      <button class="lang-btn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="${ARIA_TEXT[currentCode]}">
        <span class="icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M2 12h20"></path>
            <path d="M12 2a15 15 0 0 1 0 20"></path>
            <path d="M12 2a15 15 0 0 0 0 20"></path>
          </svg>
        </span>
        <span class="lang-label"></span>
      </button>
      <div class="lang-menu" role="listbox"></div>
      <div class="lang-toast" id="lang-toast">${TOAST_TEXT[currentCode]}</div>
    `;

    const slot = document.querySelector("[data-lang-slot]");
    if (slot) {
      wrap.classList.add("inline");
      slot.appendChild(wrap);
    } else {
      document.body.appendChild(wrap);
    }
  }

  const wrap = document.getElementById("lang-switcher");
  const btn = wrap.querySelector(".lang-btn");
  const label = wrap.querySelector(".lang-label");
  const menu = wrap.querySelector(".lang-menu");
  const toast = wrap.querySelector("#lang-toast");

  const textNodes = [];
  const nodeOriginal = new WeakMap();
  const nodeSet = new WeakSet();
  let observer = null;
  let translateQueued = false;

  const PATTERN_MAP = {
    en: {
      headcount: (n) => `Guests ${n}`,
      nextBooking: (rest) => `Next booking ${rest}`,
      request: (msg) => `Request: ${msg}`,
      duration: (t) => `Estimated duration: ${t}`
    },
    zh: {
      headcount: (n) => `人数 ${n}人`,
      nextBooking: (rest) => `下一次预约 ${rest}`,
      request: (msg) => `请求: ${msg}`,
      duration: (t) => `预计时长: ${t}`
    },
    ja: {
      headcount: (n) => `人数 ${n}名`,
      nextBooking: (rest) => `次の予約 ${rest}`,
      request: (msg) => `リクエスト: ${msg}`,
      duration: (t) => `予定時間: ${t}`
    }
  };

  function translateText(text){
    const dict = TEXT_MAP[currentCode] || {};
    if (dict[text]) return dict[text];
    const patterns = PATTERN_MAP[currentCode];
    if (patterns) {
      const m1 = text.match(/^인원\\s*([0-9]+)명$/);
      if (m1) return patterns.headcount(m1[1]);
      const m2 = text.match(/^다음 예약\\s*(.+)$/);
      if (m2) return patterns.nextBooking(m2[1]);
      const m3 = text.match(/^요청:\\s*(.*)$/);
      if (m3) return patterns.request(m3[1]);
      const m4 = text.match(/^예상 소요 시간:\\s*(.+)$/);
      if (m4) return patterns.duration(m4[1]);
    }
    return text;
  }

  function scan(root){
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node){
        const value = node.nodeValue;
        if (!value || !value.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
        if (parent.closest("[data-i18n-ignore]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) {
      if (nodeSet.has(node)) continue;
      nodeSet.add(node);
      nodeOriginal.set(node, node.nodeValue);
      textNodes.push(node);
    }
  }

  function translatePlaceholders(){
    const dict = PLACEHOLDER_MAP[currentCode] || {};
    document.querySelectorAll("[placeholder]").forEach(el => {
      if (!el.dataset.i18nPlaceholderOrigin) {
        el.dataset.i18nPlaceholderOrigin = el.getAttribute("placeholder") || "";
      }
      const origin = el.dataset.i18nPlaceholderOrigin;
      const next = dict[origin] || origin;
      el.setAttribute("placeholder", next);
    });
  }

  function applyTranslations(){
    scan(document.body);
    textNodes.forEach(node => {
      const original = nodeOriginal.get(node);
      if (!original) return;
      node.nodeValue = translateText(original);
    });
    translatePlaceholders();
  }

  function scheduleTranslate(){
    if (translateQueued) return;
    translateQueued = true;
    requestAnimationFrame(() => {
      translateQueued = false;
      applyTranslations();
    });
  }

  function buildMenu(){
    menu.innerHTML = LANGS.map(l => `
      <button type="button" role="option" data-lang="${l.code}" class="${l.code === currentCode ? "selected" : ""}">${l.label}</button>
    `).join("");
  }

  function setLang(code){
    const lang = LANGS.find(l => l.code === code);
    if (!lang) return;
    currentCode = lang.code;
    localStorage.setItem(LANG_KEY, lang.code);
    document.documentElement.lang = lang.code;
    label.textContent = lang.label;
    btn.setAttribute("aria-label", ARIA_TEXT[currentCode] || ARIA_TEXT.ko);
    toast.textContent = TOAST_TEXT[currentCode] || TOAST_TEXT.ko;
    [...menu.querySelectorAll("button")].forEach(b => {
      b.classList.toggle("selected", b.getAttribute("data-lang") === lang.code);
    });
    applyTranslations();
    toast.classList.add("show");
    clearTimeout(window.__langToastTimer);
    window.__langToastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
  }

  label.textContent = LANGS.find(l => l.code === currentCode)?.label || "한국어";
  buildMenu();
  applyTranslations();

  if (!observer) {
    observer = new MutationObserver((mutations) => {
      let needsScan = false;
      for (const m of mutations) {
        if (m.addedNodes && m.addedNodes.length) {
          needsScan = true;
          break;
        }
      }
      if (needsScan) scheduleTranslate();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  menu.addEventListener("click", (e) => {
    const item = e.target.closest("button[data-lang]");
    if (!item) return;
    setLang(item.getAttribute("data-lang"));
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) {
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
})();
