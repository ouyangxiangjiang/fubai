/**
 * 多语言诗歌生成器
 * 中文：三行诗 / 英文：Haiku / 日文：川柳
 */

const poemTemplates = {
    'zh-CN': [
        { theme: '孤独', lines: ['夜是一张纸', '我是写不上去的字', '风在窗外读给自己听'] },
        { theme: '焦虑', lines: ['心是一颗悬着的种子', '找不到土壤', '却还在生长'] },
        { theme: '悲伤', lines: ['雨没有落下来', '停在眼眶里', '成了一片海'] },
        { theme: '思念', lines: ['月亮从左边升起', '右边是你', '中间是长长的沉默'] },
        { theme: '疲惫', lines: ['身体是借来的船', '靠不了岸', '桨随水漂流'] },
        { theme: '希望', lines: ['暗处有光', '光里有尘埃', '尘埃在跳舞'] },
        { theme: '迷茫', lines: ['雾很大', '路不见了', '但脚还记得'] },
        { theme: '愤怒', lines: ['火在胸口烧', '烧成了灰', '灰里有一粒种子'] },
        { theme: '平静', lines: ['水面无风', '云在水底', '我在云上看自己'] },
        { theme: '爱', lines: ['你说了一个字', '我听到了整个春天', '雪都在融化'] }
    ],
    'en': [
        { theme: 'loneliness', lines: ['Night folds in on me', 'A single breath in the dark', 'The mirror breathes back'] },
        { theme: 'anxiety', lines: ['Mind like a glass sea', 'Trembling at the slightest wind', 'Dawn is far away'] },
        { theme: 'sorrow', lines: ['Rain inside the chest', 'No cloud in the sky outside', 'The body a storm'] },
        { theme: 'longing', lines: ['Moon rises alone', 'Your shadow still on my wall', 'Silence between us'] },
        { theme: 'fatigue', lines: ['This borrowed body', 'Heavy as a sinking stone', 'Rest comes like a thief'] },
        { theme: 'hope', lines: ['Crack in the window', 'A thin line of gold appears', 'The dark learns to yield'] },
        { theme: 'lost', lines: ['Fog covers the path', 'Feet remember the way home', 'Eyes cannot see it'] },
        { theme: 'anger', lines: ['Fire in the ribcage', 'Burning down to soft ashes', 'A seed in the dust'] },
        { theme: 'calm', lines: ['Water without wind', 'Clouds rest on the still surface', 'I watch from above'] },
        { theme: 'love', lines: ['You said one small word', 'And I heard the whole of spring', 'Snow melting away'] }
    ],
    'ja': [
        { theme: '孤独', lines: ['夜の帳に', 'ひとりの息を映す', '鏡の静けさ'] },
        { theme: '不安', lines: ['胸の嵐よ', '夜明けはまだ遠く', '風に震える'] },
        { theme: '悲しみ', lines: ['内なる雨は', '空に雲なくても', '降り続いてる'] },
        { theme: '思い', lines: ['月が昇れば', 'あなたの影が壁に', '沈黙の間'] },
        { theme: '疲労', lines: ['借りものの身が', '沈む石より重く', '眠りは盗人'] },
        { theme: '希望', lines: ['窓のひび割れ', '金色の一筋が', '闇を覚ます'] },
        { theme: '迷い', lines: ['霧に道消え', '足だけが覚えてる', '帰り道を'] },
        { theme: '怒り', lines: ['胸の火が燃え', '灰になるまで燃えて', '種が一つ残る'] },
        { theme: '平静', lines: ['風なき水面', '雲が底に眠り', '我は雲を見る'] },
        { theme: '愛', lines: ['一言でいい', '春全体を聞いた', '雪が溶けてゆく'] }
    ]
};

const moodMaps = {
    'zh-CN': {
        '孤独': ['孤独', '寂寞', '一个人'],
        '焦虑': ['焦虑', '担心', '不安', '害怕'],
        '悲伤': ['难过', '哭', '眼泪', '伤心'],
        '思念': ['想念', '思念', '怀念', '想他', '想她'],
        '疲惫': ['累', '疲惫', '无力', '累死了'],
        '希望': ['希望', '期待', '想要'],
        '迷茫': ['迷茫', '不知道', '模糊'],
        '愤怒': ['生气', '愤怒', '讨厌'],
        '平静': ['还好', '平静', '安静'],
        '爱': ['爱', '喜欢', '感情']
    },
    'en': {
        'loneliness': ['lonely', 'alone', 'loneliness', 'solitude'],
        'anxiety': ['anxious', 'anxiety', 'afraid', 'scared', 'fear'],
        'sorrow': ['sad', 'sorrow', 'cry', 'tears', 'grief'],
        'longing': ['miss', 'longing', 'remember', 'memory'],
        'fatigue': ['tired', 'exhausted', 'fatigue', 'weary'],
        'hope': ['hope', 'wish', 'want', 'dream'],
        'lost': ['lost', 'uncertain', 'confused', 'directionless'],
        'anger': ['angry', 'anger', 'furious', 'mad'],
        'calm': ['calm', 'peaceful', 'quiet', 'still'],
        'love': ['love', 'heart', 'feeling', 'adore']
    },
    'ja': {
        '孤独': ['孤独', '寂しい', '一人'],
        '不安': ['不安', '怖い', '心配'],
        '悲しみ': ['悲しい', '涙', '泣く'],
        '思い': ['思い', '懐かしい', '恋しい'],
        '疲労': ['疲れた', 'だるい', '重い'],
        '希望': ['希望', '期待', '願い'],
        '迷い': ['迷う', 'わからない', '戸惑う'],
        '怒り': ['怒り', '腹立つ', 'むかつく'],
        '平静': ['平静', '静か', '落ち着く'],
        '愛': ['愛', '好き', '恋']
    }
};

function extractMood(text, lang) {
    const map = moodMaps[lang] || moodMaps['en'];
    const lowerText = text.toLowerCase();
    for (const [mood, keywords] of Object.entries(map)) {
        if (keywords.some(kw => lowerText.includes(kw.toLowerCase()))) {
            return mood;
        }
    }
    return '';
}

function generatePoem(moodKeyword = '', lang = 'zh-CN') {
    const templates = poemTemplates[lang] || poemTemplates['en'];
    let matched = templates.find(p => moodKeyword.includes(p.theme));
    if (!matched) {
        matched = templates[Math.floor(Math.random() * templates.length)];
    }
    return matched.lines.join('\n');
}