// 占卜結果資料集中管理，方便修改成其他主題
const fortuneData = [
    {
        title: "大吉：星辰眷顧 🌟",
        work: "靈感湧現，計畫順利推進，有升遷或獲得讚許的機會。",
        study: "記憶力與理解力爆發，考試測驗能超常發揮。",
        love: "桃花盛開，單身者有機會遇見心儀對象，有伴侶者感情升溫。",
        money: "財星高照，投資可能獲得回報，或有意外之財。",
        closing: "宇宙正為你開路，放手去作吧！"
    },
    {
        title: "中吉：平步青雲 🌤️",
        work: "穩定發展，遇到的困難都能迎刃而解。",
        study: "一分耕耘一分收穫，保持現在的步調即可。",
        love: "感情穩定溫和，適合安排一場簡單浪漫的約會。",
        money: "收支平衡，有小額的額外進帳機率。",
        closing: "穩健的步伐，將帶你走向美麗的風景。"
    },
    {
        title: "小吉：微光閃爍 ✨",
        work: "雖有小波折，但有貴人相助，能安然度過。",
        study: "稍感吃力，但只要多問多看，還是能茅塞頓開。",
        love: "留意身邊默默關心你的人，或許會有意外發現。",
        money: "適合保守理財，避免衝動消費。",
        closing: "每一個微小的進步，都是未來豐收的種子。"
    },
    {
        title: "吉：細水長流 💧",
        work: "日常瑣事較多，需耐心處理，細節決定成敗。",
        study: "適合溫故知新，重新審視基礎知識。",
        love: "平淡是真，多花點時間聆聽對方的聲音。",
        money: "財運平穩，守成即可。",
        closing: "平靜的水面下，蘊藏著深厚的力量。"
    },
    {
        title: "末吉：柳暗花明 🌱",
        work: "初期可能卡關，換個角度思考就能找到出路。",
        study: "遇到瓶頸時不妨休息一下，靈感會在放鬆時到來。",
        love: "有時距離產生美，給彼此一點個人空間。",
        money: "可能會有預期外的支出，需注意預算控制。",
        closing: "迷霧終將散去，陽光依然燦爛。"
    },
    {
        title: "平：靜觀其變 🍃",
        work: "不宜作出重大決策，維持現狀是最好的策略。",
        study: "按部就班，不要急於求成。",
        love: "緣分順其自然，強求無益。",
        money: "無大進大出，宜記帳理清財務狀況。",
        closing: "安靜下來，你會聽見內心真實的聲音。"
    },
    {
        title: "吉星交輝：創意無限 🎨",
        work: "適合提出新企劃，你的點子將令人眼睛一亮。",
        study: "對新事物吸收極快，適合學習新技能。",
        love: "展現你的幽默與才華，能大幅提升個人魅力。",
        money: "有機會透過副業或自身才華獲得收入。",
        closing: "你本身就是一件獨一無二的藝術品。"
    },
    {
        title: "隱者之光：自我沉澱 🌙",
        work: "適合規劃未來藍圖，而非急於行動。",
        study: "適合獨自安靜唸書，遠離喧囂能提升專注力。",
        love: "比起尋找新關系，現在更適合好好愛自己。",
        money: "減少不必要的社交花費，為未來儲備能量。",
        closing: "向內探索，你會發現無窮的寶藏。"
    },
    {
        title: "破曉之風：突破舒適圈 🌅",
        work: "會有新的挑戰出現，勇敢接受將帶來巨大的成長。",
        study: "嘗試新的學習方法，會達到事半功倍的效果。",
        love: "主動出擊，參加新社群或活動，將有意外收穫。",
        money: "可以考慮小額嘗試新的投資領域。",
        closing: "最美的風景，總在未知的旅途上。"
    },
    {
        title: "守護之盾：安穩如山 ⛰️",
        work: "你的專業能力受到肯定，成為團隊中的定海神針。",
        study: "基礎扎實，面對困難的題目也能冷靜拆解。",
        love: "給予伴侶安全感，雙方關係更加堅固。",
        money: "存款穩定增加，是個理財有成的時期。",
        closing: "你的堅定，是抵抗一切風雨的最強護盾。"
    }
];

// 取得 DOM 元素
const drawBtn = document.getElementById('drawBtn');
const retryBtn = document.getElementById('retryBtn');
const interactionArea = document.getElementById('interactionArea');
const resultArea = document.getElementById('resultArea');
const crystalBall = document.querySelector('.crystal-ball');

// 結果文字元素
const resultTitle = document.getElementById('resultTitle');
const workResult = document.getElementById('workResult');
const studyResult = document.getElementById('studyResult');
const loveResult = document.getElementById('loveResult');
const moneyResult = document.getElementById('moneyResult');
const closingSentence = document.getElementById('closingSentence');

// 綁定按鈕事件
drawBtn.addEventListener('click', drawFortune);
retryBtn.addEventListener('click', resetFortune);

function drawFortune() {
    // 禁用按鈕避免重複點擊
    drawBtn.disabled = true;
    drawBtn.textContent = '與星辰感應中...';
    
    // 增加水晶球搖晃特效
    crystalBall.classList.add('shaking');

    // 模擬占卜過程的延遲，增加儀式感
    setTimeout(() => {
        // 隨機抽取結果
        const randomIndex = Math.floor(Math.random() * fortuneData.length);
        const result = fortuneData[randomIndex];

        // 填入資料
        resultTitle.textContent = result.title;
        workResult.textContent = result.work;
        studyResult.textContent = result.study;
        loveResult.textContent = result.love;
        moneyResult.textContent = result.money;
        closingSentence.textContent = result.closing;

        // 停止特效，切換畫面
        crystalBall.classList.remove('shaking');
        interactionArea.classList.add('hidden');
        resultArea.classList.remove('hidden');
        
        // 恢復按鈕文字與狀態
        drawBtn.disabled = false;
        drawBtn.textContent = '抽取今日運勢';
    }, 1500); // 1.5秒的占卜動畫
}

function resetFortune() {
    // 隱藏結果，顯示首頁
    resultArea.classList.add('hidden');
    interactionArea.classList.remove('hidden');
}
