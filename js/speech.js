/**
 * 语音识别模块
 * 使用 Web Speech API，数据完全本地处理
 * 支持根据当前界面语言自动切换识别语言
 */

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

class MirrorSpeech {
    constructor(onResult, onEnd, onError, lang = 'zh-CN') {
        if (!SpeechRecognition) {
            throw new Error('Speech recognition not supported');
        }
        this.recognition = new SpeechRecognition();

        // 根据当前语言设置语音识别语言
        const langMap = {
            'zh-CN': 'zh-CN',
            'en': 'en-US',
            'ja': 'ja-JP'
        };
        this.recognition.lang = langMap[lang] || 'zh-CN';
        this.recognition.interimResults = true;
        this.recognition.continuous = true;
        this.recognition.maxAlternatives = 1;

        this.onResult = onResult;
        this.onEnd = onEnd;
        this.onError = onError;

        this.recognition.onresult = (event) => {
            let interim = '';
            let final = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    final += transcript;
                } else {
                    interim += transcript;
                }
            }
            this.onResult({ interim, final });
        };

        this.recognition.onend = () => this.onEnd();
        this.recognition.onerror = (event) => this.onError(event);
    }

    start() {
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(() => this.recognition.start())
            .catch(() => alert(t('micError')));
    }

    stop() {
        this.recognition.stop();
    }
}