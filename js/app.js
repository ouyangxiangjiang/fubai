/**
 * 通用功能：时间检查、多语言翻译、导航控制、Service Worker 更新检测
 */

// ========== 多语言翻译表 ==========
const translations = {
    'zh-CN': {
        title: '浮 白',
        subtitle: '这里没有人在。<br>只有一面镜子。',
        hours: '开放时间：23:00 – 05:00',
        openNow: '现在 · 镜门已开',
        closedTitle: '夜深时，镜子将开。',
        closedSub: '此刻，不妨安静地呼吸。',
        enter: '进入镜子',
        enterText: '进入镜子（文本模式）',
        gallery: '诗廊',
        source: '源码',
        startBtn: '开始说话',
        pauseBtn: '暂停',
        resumeBtn: '继续说话',
        endBtn: '结束今晚的对话',
        listening: '正在聆听...',
        paused: '已暂停',
        textFallback: '你的设备不支持语音输入，请在下方输入文字',
        textPlaceholder: '在这里写下你想说的话...',
        textBtn: '映照',
        inputted: '已输入',
        dawnTitle: '天亮了',
        dawnMsg: '昨夜，你留下了这些话。',
        dawnClear: '镜子该空了。',
        dawnReturn: '你该回到有人的地方去。',
        shareBtn: '匿名放入诗廊',
        backBtn: '返回',
        cleared: '镜面已清空。',
        galleryTitle: '匿名诗廊',
        galleryDesc: '这些诗，来自深夜里模糊的身影。',
        galleryEmpty: '诗廊还空着，等待第一首诗。',
        speechError: '语音识别出错，请重试',
        micError: '无法访问麦克风，请授予权限。',
        browserHint: '您的浏览器可能不支持语音输入，建议使用 Chrome 或 Edge。',
        shared: '这首诗已匿名放入诗廊。',
        noText: '请先输入一些文字。',
        updateAvailable: '镜子已更新，轻触刷新页面。',
        offlineMsg: '网络未连接，镜子无法在此刻显现。'
    },
    'en': {
        title: '浮白 · Fubai',
        subtitle: 'No one is here.<br>Only a mirror.',
        hours: 'Open: 23:00 – 05:00',
        openNow: 'Now · The mirror is open',
        closedTitle: 'When night falls, the mirror will open.',
        closedSub: 'For now, just breathe quietly.',
        enter: 'Enter the Mirror',
        enterText: 'Enter Mirror (Text Mode)',
        gallery: 'Gallery',
        source: 'Source',
        startBtn: 'Start Speaking',
        pauseBtn: 'Pause',
        resumeBtn: 'Continue',
        endBtn: 'End Tonight\'s Session',
        listening: 'Listening...',
        paused: 'Paused',
        textFallback: 'Your device doesn\'t support voice input. Type below.',
        textPlaceholder: 'Write what you want to say...',
        textBtn: 'Reflect',
        inputted: 'Received',
        dawnTitle: 'Dawn Has Come',
        dawnMsg: 'Last night, you left these words.',
        dawnClear: 'The mirror must be empty now.',
        dawnReturn: 'You should return to where people are.',
        shareBtn: 'Anonymously Add to Gallery',
        backBtn: 'Return',
        cleared: 'The mirror has been cleared.',
        galleryTitle: 'Anonymous Gallery',
        galleryDesc: 'These poems come from blurred silhouettes in the deep night.',
        galleryEmpty: 'The gallery is empty, waiting for the first poem.',
        speechError: 'Speech recognition error, please try again.',
        micError: 'Cannot access microphone. Please grant permission.',
        browserHint: 'Your browser may not support voice input. Please use Chrome or Edge.',
        shared: 'This poem has been anonymously added to the gallery.',
        noText: 'Please write something first.',
        updateAvailable: 'Mirror updated. Tap to refresh.',
        offlineMsg: 'No connection. The mirror cannot appear right now.'
    },
    'ja': {
        title: '浮白 · Fuhaku',
        subtitle: 'ここには誰もいません。<br>ただ鏡があるだけ。',
        hours: '開放時間：23:00 – 05:00',
        openNow: '現在 · 鏡は開いています',
        closedTitle: '夜が更けたら、鏡は開きます。',
        closedSub: '今は、静かに呼吸を。',
        enter: '鏡に入る',
        enterText: '鏡に入る（テキストモード）',
        gallery: '詩廊',
        source: 'ソース',
        startBtn: '話し始める',
        pauseBtn: '一時停止',
        resumeBtn: '続ける',
        endBtn: '今夜を終える',
        listening: '聴いています...',
        paused: '停止中',
        textFallback: 'お使いの端末は音声入力に対応していません。以下に入力してください。',
        textPlaceholder: '話したいことを書いてください...',
        textBtn: '映す',
        inputted: '受信済',
        dawnTitle: '夜が明けました',
        dawnMsg: '昨夜、あなたはこれらの言葉を残しました。',
        dawnClear: '鏡はもう空に。',
        dawnReturn: '人のいるところへ戻りましょう。',
        shareBtn: '匿名で詩廊に追加',
        backBtn: '戻る',
        cleared: '鏡は清められました。',
        galleryTitle: '匿名の詩廊',
        galleryDesc: 'これらの詩は、深い夜のかすかな影から生まれました。',
        galleryEmpty: '詩廊はまだ空です。最初の詩を待っています。',
        speechError: '音声認識エラー。もう一度お試しください。',
        micError: 'マイクにアクセスできません。許可してください。',
        browserHint: 'お使いのブラウザは音声入力に対応していない可能性があります。Chrome または Edge をご利用ください。',
        shared: 'この詩は匿名で詩廊に追加されました。',
        noText: 'まず何か書いてください。',
        updateAvailable: '鏡が更新されました。タップして更新。',
        offlineMsg: '接続がありません。今は鏡を現せません。'
    }
};

// ========== 语言检测与切换 ==========
function getUserLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    if (langParam && translations[langParam]) {
        localStorage.setItem('fubai-lang', langParam);
        return langParam;
    }
    const storedLang = localStorage.getItem('fubai-lang');
    if (storedLang && translations[storedLang]) return storedLang;
    const browserLang = navigator.language || navigator.userLanguage;
    if (translations[browserLang]) return browserLang;
    if (browserLang && browserLang.startsWith('zh')) return 'zh-CN';
    if (browserLang && browserLang.startsWith('ja')) return 'ja';
    return 'en';
}

function t(key) {
    const lang = getUserLanguage();
    return translations[lang]?.[key] || translations['en'][key] || key;
}

// ========== 时间控制 ==========
function isOpen() {
    const now = new Date();
    const hour = now.getHours();
    return hour >= 23 || hour < 5;
}

function updateActionArea() {
    const area = document.getElementById('action-area');
    if (!area) return;
    const hoursDisplay = document.getElementById('hours-display');

    const isSpeechSupported = ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

    if (isOpen()) {
        if (hoursDisplay) hoursDisplay.textContent = t('openNow');
        if (isSpeechSupported) {
            area.innerHTML = `<a href="night.html" class="btn">${t('enter')}</a>`;
        } else {
            area.innerHTML = `
                <p style="color:var(--accent);margin:1rem 0;font-size:0.9rem;">${t('browserHint')}</p>
                <a href="night.html" class="btn">${t('enterText')}</a>
            `;
        }
    } else {
        if (hoursDisplay) hoursDisplay.textContent = t('hours');
        area.innerHTML = `
            <p style="color:var(--accent);margin:1.5rem 0;">${t('closedTitle')}</p>
            <p style="color:var(--fade);">${t('closedSub')}</p>
        `;
    }
}

// ========== 网络状态检测（导出供 night.html 使用） ==========
function isOnline() {
    return navigator.onLine;
}

// ========== Service Worker 更新检测 ==========
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then(registration => {
        registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    const updateBanner = document.createElement('div');
                    updateBanner.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#111;color:#e0e0e0;padding:0.5rem 1.5rem;border:1px solid #333;font-size:0.8rem;z-index:999;cursor:pointer;text-align:center;';
                    updateBanner.textContent = t('updateAvailable');
                    updateBanner.addEventListener('click', () => {
                        newWorker.postMessage('skipWaiting');
                        window.location.reload();
                    });
                    document.body.appendChild(updateBanner);
                }
            });
        });
    });
}