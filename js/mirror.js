/**
 * 反射逻辑（多语言关键词映射）
 * 模拟共情反射，不解决问题，只映照情绪
 */

const reflectionMaps = {
    'zh-CN': [
        { keywords: ['害怕', '恐惧', '担心', '不安'], response: '我听到你说，你在害怕着什么。那种感觉像影子，跟着你。' },
        { keywords: ['孤独', '寂寞', '一个人'], response: '孤独是一个人的房间，你站在中间，声音回荡。' },
        { keywords: ['累', '疲惫', '无力', '累死了'], response: '累了的时候，连呼吸都变得很重。我听见了那份沉重。' },
        { keywords: ['哭', '眼泪', '难过', '伤心'], response: '眼泪是身体里装不下的情绪，流出来，便轻了一些。' },
        { keywords: ['睡不着', '失眠', '醒了'], response: '夜深了，醒着的人，心里都有一盏关不掉的灯。' },
        { keywords: ['爱', '喜欢', '感情', '想他', '想她'], response: '爱有时是火，有时是灰。你说起它时，声音有些颤抖。' },
        { keywords: ['工作', '压力', '忙', '加班'], response: '白天的标签，在夜里显得很重。你不需要一直扛着。' },
        { keywords: ['未来', '迷茫', '不知道'], response: '未来是一团雾，你在雾里走，看不清方向是正常的。' },
        { keywords: ['失败', '错', '后悔', '对不起'], response: '过去的石头，你一直握在手里。石头很冷，但可以放下。' },
        { keywords: ['父母', '家', '孩子', '妈妈', '爸爸'], response: '家人是我们最深的牵挂，也是最难放下的重量。' }
    ],
    'en': [
        { keywords: ['afraid', 'fear', 'scared', 'anxious', 'anxiety'], response: 'I hear you speaking of fear. It follows you like a shadow.' },
        { keywords: ['lonely', 'alone', 'loneliness', 'solitude'], response: 'Loneliness is a room. You stand in its center, and your voice echoes back.' },
        { keywords: ['tired', 'exhausted', 'fatigue', 'weary'], response: 'When you are tired, even breathing feels heavy. I hear that weight.' },
        { keywords: ['cry', 'tears', 'sad', 'sorrow', 'grief'], response: 'Tears are emotions the body can no longer hold. They flow, and something lightens.' },
        { keywords: ['insomnia', 'awake', 'sleep', 'wake'], response: 'The night is deep. Those who lie awake carry a lamp that will not turn off.' },
        { keywords: ['love', 'heart', 'feelings', 'miss'], response: 'Love is sometimes fire, sometimes ash. Your voice trembles as you speak of it.' },
        { keywords: ['work', 'stress', 'busy', 'pressure'], response: 'The labels of the day grow heavy at night. You don\'t have to carry them all.' },
        { keywords: ['future', 'lost', 'uncertain', 'direction'], response: 'The future is fog. You walk through it, and it\'s okay not to see clearly.' },
        { keywords: ['failure', 'mistake', 'regret', 'sorry'], response: 'You have been holding a cold stone from the past. It can be set down.' },
        { keywords: ['family', 'mother', 'father', 'parent', 'child'], response: 'Family is our deepest tie, and our heaviest weight to carry.' }
    ],
    'ja': [
        { keywords: ['怖い', '不安', '恐れ'], response: 'あなたが何かを恐れているのが聞こえます。それは影のようにあなたに寄り添っています。' },
        { keywords: ['孤独', '寂しい', '一人'], response: '孤独は部屋です。あなたはその真ん中に立ち、声が響いています。' },
        { keywords: ['疲れた', '疲労', 'だるい'], response: '疲れた時は、呼吸さえ重くなります。その重さを、私は聞いています。' },
        { keywords: ['涙', '泣く', '悲しい'], response: '涙は、体が抱えきれなくなった感情です。流れ出れば、少し軽くなります。' },
        { keywords: ['眠れない', '不眠', '起きて'], response: '夜は深い。起きている人の心には、消えない灯りがともっています。' },
        { keywords: ['愛', '好き', '恋'], response: '愛は時に火であり、時に灰です。あなたの声は、それを語るとき少し震えています。' },
        { keywords: ['仕事', 'ストレス', '忙しい'], response: '昼間のレッテルは、夜になると重くなります。ずっと背負い続けなくていい。' },
        { keywords: ['未来', '迷う', 'わからない'], response: '未来は霧です。その中を歩く。はっきり見えなくても大丈夫。' },
        { keywords: ['失敗', '後悔', '間違い'], response: '過去の冷たい石を、ずっと握りしめてきたのですね。それは、もう置いていい。' },
        { keywords: ['家族', '母', '父', '子供'], response: '家族は最も深い絆であり、最も重い荷物でもあります。' }
    ]
};

function generateReflection(text, lang) {
    if (!text || text.trim().length === 0) {
        const defaults = { 'zh-CN': '......', 'en': '......', 'ja': '......' };
        return defaults[lang] || '......';
    }

    const map = reflectionMaps[lang] || reflectionMaps['en'];
    const lowerText = text.toLowerCase();
    let bestMatch = null;
    let maxKeywords = 0;

    for (const item of map) {
        const matchCount = item.keywords.filter(kw => lowerText.includes(kw.toLowerCase())).length;
        if (matchCount > maxKeywords) {
            maxKeywords = matchCount;
            bestMatch = item.response;
        }
    }

    if (bestMatch) return bestMatch;

    const defaults = {
        'zh-CN': '我听见了。你说的话，悬在夜空中。',
        'en': 'I hear you. Your words hang in the night air.',
        'ja': '聞こえています。あなたの言葉は夜空に浮かんでいます。'
    };
    return defaults[lang] || defaults['en'];
}