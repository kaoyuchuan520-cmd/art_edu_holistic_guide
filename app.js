// ==========================================================================
// 當代全人藝術教育理論與實務指南 - App Logic
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Theory Tabs Switching ---
    const theoryTabBtns = document.querySelectorAll('.theory-tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    theoryTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');

            theoryTabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // --- 2. Lesson Category Filter ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lessonCards = document.querySelectorAll('.lesson-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            lessonCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- 3. Lesson Detail Data ---
    const lessonDetails = {
        "1": {
            title: "從無形到有形—以「冰山」探索自我與他者的內在風景",
            subtitle: "薩提爾冰山理論 × SEL 社會情緒學習 × 浮水印濕畫法",
            grade: "國小中年級 (3-4年級)",
            duration: "4 節課 (共 160 分鐘)",
            orientations: ["學生取向 (水面下內在渴望)", "議題取向 (SEL 社會情緒)", "學科取向 (浮水印濕畫法)"],
            objectives: [
                "能認識薩提爾冰山模型，區分『外顯行為』與『水面下感受、渴望與自我』。",
                "能運用浮水印顏料在水面上的流動特性，印製代表個人情緒紋理的造形背景。",
                "能結合綜合繪畫媒材，建構表達個人內在渴望與需求的『冰山作品』。",
                "能傾聽同儕作品背後的情緒故事，展現同理心與社會覺察能力。"
            ],
            steps: [
                "【階段一：冰山啟航 (40分鐘)】生活對話導入，提問：『我們每個人像不像一座冰山？』解碼薩提爾冰山圖卡，說明水面上下之差異。",
                "【階段二：無形之形的視覺轉化 (40分鐘)】浮水印濕畫法實驗，利用水面張力與油水相剋原理，捕捉流動變幻的情緒紋路。",
                "【階段三：建構與表達我的冰山 (40分鐘)】以浮水印作品為底部『感受區』，畫出水面分界，繪製水面上外顯行為與水面下真實渴望。",
                "【階段四：冰山對話與分享 (40分鐘)】辦理『冰山內在風景特展』，進行 SEL 分享圈與同理心回饋。"
            ],
            materials: "浮水印特別顏料、水盆、美術紙、水彩、色鉛筆、薩提爾冰山學習單、安妮新聞報紙。",
            rubric: "美感技法 (30%) + 內在覺察與自評 (40%) + 同理分享與社會覺察 (30%)"
        },
        "2": {
            title: "形塑色彩教學的另一種可能性《倘佯色彩時光：色彩之流vs.自然之彩》",
            subtitle: "自然美感觀察 × 色彩三要素 × 重力流動繪畫",
            grade: "國小中高年級 (4-6年級)",
            duration: "3 節課 (共 120 分鐘)",
            orientations: ["學科取向 (色彩學基礎)", "學生取向 (感官敏銳化)", "議題取向 (自然生態和諧)"],
            objectives: [
                "能透過校園戶外觀察，記錄自然界（葉片、土壤、光影）的色彩變化與調和美。",
                "能理解色彩三要素（色相、明度、彩度）並進行對比與調色實驗。",
                "能運用顏料重力流動與混合技巧，創作具備視覺韻律的《色彩之流》畫作。"
            ],
            steps: [
                "【階段一：走入自然採集色彩 (40分鐘)】帶領學生攜帶美感筆記本至校園樹蔭、花圃，採集並畫下自然色彩特徵。",
                "【階段二：色彩三要素與調色實驗 (40分鐘)】介紹調色盤與水彩混合比例，探索相近色調和與對比色碰撞的美感。",
                "【階段三：色彩之流創作與發表 (40分鐘)】傾斜畫板讓液態顏料自由流動交融，紀錄自然色彩流動之瞬間。"
            ],
            materials: "水彩/壓克力顏料、美感紀錄筆記本、畫板、自然植物樣本、水彩紙。",
            rubric: "色彩感知與調色 (40%) + 自然觀察紀錄 (30%) + 流動構圖美感 (30%)"
        },
        "3": {
            title: "跨領域 STEAM 藝術《畫作電路與物理數學美學》",
            subtitle: "物理簡化電路 × 數學幾何切割 × 點線面點亮創作",
            grade: "國小高年級 / 國中",
            duration: "4 節課 (共 160 分鐘)",
            orientations: ["議題/跨領域取向 (STEAM)", "學科取向 (點線面幾何構圖)", "學生取向 (創客手作)"],
            objectives: [
                "能理解基礎物理電路（導體、銅箔、鈕扣電池、LED二極體）之發光迴路原理。",
                "能運用數學幾何分割與幾何線條美學，設計具備抽象視覺美感的構圖。",
                "能將銅箔電路隱藏於畫作線條中，達成『按壓亮燈、點亮畫作』的跨領域創客體驗。"
            ],
            steps: [
                "【階段一：物理電路與數學幾何原理 (40分鐘)】示範正負極閉合迴路，分析康丁斯基與蒙德里安抽象幾何作品風格。",
                "【階段二：幾何構圖與電路軌道規劃 (40分鐘)】學生在厚卡紙上設計幾何線條畫作，並劃定銅箔膠帶黏貼路線。",
                "【階段三：銅箔黏貼與 LED 燈裝設 (40分鐘)】貼上銅箔膠帶，安裝發光二極體與電池座，進行導電測試與除錯。",
                "【階段四：點亮藝術特展與科學美學分享 (40分鐘)】在微暗教室中舉辦『發光畫作特展』，進行實作發表。"
            ],
            materials: "自黏銅箔膠帶、LED發光二極體(發光3mm)、CR2032鈕扣電池、黑色厚卡紙、壓克力顏料、繪畫尺具。",
            rubric: "幾何構圖美感 (30%) + 電路原理與功能 (40%) + 創客除錯與發表 (30%)"
        },
        "4": {
            title: "《安妮新聞》議題讀報：生命教育、動物倫理與 Keith Haring 創作",
            subtitle: "安妮新聞閱報 × Keith Haring 普普塗鴉 × 顯微鏡微觀世界浮雕",
            grade: "國小中年級 (3-4年級)",
            duration: "4 節課 (共 160 分鐘)",
            orientations: ["議題取向 (生命教育/動物權)", "學科取向 (Keith Haring符號風格)", "學生取向 (同理心思辨)"],
            objectives: [
                "能閱讀《安妮新聞》報紙文章，理解動物行為、疾病平權與生態環境議題。",
                "能解讀藝術家 Keith Haring 簡潔強烈線條背後的人文關懷與愛心符號。",
                "能結合顯微鏡下微觀生物細胞結構與哈林風格，創作立體浮雕與報紙閱讀筆記。"
            ],
            steps: [
                "【階段一：閱報與議題對話 (40分鐘)】發放《安妮新聞》(VOL.09/VOL.17)，帶領學生進行動物權利與疾病去汙名化討論。",
                "【階段二：Keith Haring 視覺符號賞析 (40分鐘)】分析哈林簡潔線條、動態光芒與鮮豔對比色的表達手法。",
                "【階段三：微觀生物與立體浮雕創作 (40分鐘)】觀察顯微鏡下的微生物細胞形狀，結合輕黏土與美術紙製作立體浮雕。",
                "【階段四：閱讀筆記書整合展示 (40分鐘)】將作品與安妮新聞閱讀筆記裝訂成冊，發表社會關懷宣告。"
            ],
            materials: "《安妮新聞》報紙實體、輕土/雕塑土、彩色美術紙、簽字筆、顯微鏡微觀生物圖片。",
            rubric: "議題理解與同理心 (40%) + 線條符號創意 (30%) + 浮雕立體技法 (30%)"
        },
        "5": {
            title: "小兔相伴《愛牠~靜靜的看著牠》生命教育與視藝創作",
            subtitle: "生命教育 × 兔子特助實體觀察 × LINE 貼圖 / 剪紙 / 雕塑創作",
            grade: "國小中年級 (3年級)",
            duration: "4 節課 (共 160 分鐘)",
            orientations: ["議題取向 (生命教育與動物尊嚴)", "學生取向 (靜心觀察與溫柔共情)", "學科取向 (線條造型/貼圖/雕塑)"],
            objectives: [
                "能尊重並溫柔地與動物相處，透過靜靜觀察兔子姿態，理解動物的情感與生存需求。",
                "能觀察探索兔子的姿態與線條韻律，創作視覺藝術作品（如線畫、LINE貼圖、剪紙、雕塑）。",
                "能培養同理心與社會覺察，學習投其所好（了解兔子食物與習性），體會與萬物和諧相處之樂。"
            ],
            steps: [
                "【階段一：閱報與命題導入 (40分鐘)】閱讀《安妮新聞》第九期『貓就是這樣』文章，提問：『你喜歡什麼動物？如何溫柔陪伴？』引出『愛牠~靜靜的看著牠』主題。",
                "【階段二：實體觀察與靜心對話 (40分鐘)】引導學生在教室中蹲下、趴下，靜靜觀察教室特助兔子『特助』的毛色、耳朵動態、嚼食與休養姿態，感受溫柔連結。",
                "【階段三：多媒材創作實務 (40分鐘)】分組進行作品創作，包含『兔子主題 LINE 貼圖設計』、『律動線條水彩彩繪』與『輕土立體雕塑與剪紙』。",
                "【階段四：作品發表與生命同理檢核 (40分鐘)】辦理『小兔特助作品發表會』，分享對兔子的理解、投其所好（芭樂/蒲公英）觀察經驗與愛護態度。"
            ],
            materials: "教室特助兔子『特助』、安妮新聞第九期、水彩/彩繪筆、LINE貼圖設計表格、輕黏土、剪紙美術紙。",
            rubric: "生命同理與動物觀察 (40%) + 線條造型與藝術創作 (30%) + 同儕分享與學習態度 (30%)"
        }
    };

    // --- 4. Modal Viewer Logic ---
    const lessonModal = document.getElementById('lessonModal');
    const modalHeader = document.getElementById('modalHeader');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');

    document.querySelectorAll('.view-lesson-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lessonId = btn.getAttribute('data-lesson');
            const data = lessonDetails[lessonId];
            if (!data) return;

            modalHeader.innerHTML = `
                <h2>${data.title}</h2>
                <p style="color: var(--accent-teal); font-weight: 600; margin-top: 0.25rem;">${data.subtitle}</p>
                <div style="display: flex; gap: 1rem; margin-top: 0.75rem; font-size: 0.85rem; color: var(--text-muted);">
                    <span><i class="fa-solid fa-graduation-cap"></i> ${data.grade}</span>
                    <span><i class="fa-regular fa-clock"></i> ${data.duration}</span>
                </div>
            `;

            modalBody.innerHTML = `
                <div style="margin-bottom: 1.5rem;">
                    <h4 style="color: #a5b4fc; margin-bottom: 0.5rem;"><i class="fa-solid fa-layer-group"></i> 理論統合對接：</h4>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                        ${data.orientations.map(o => `<span style="background: rgba(99,102,241,0.2); border: 1px solid rgba(99,102,241,0.4); color: #c7d2fe; padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.8rem;">${o}</span>`).join('')}
                    </div>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h4 style="color: #a5b4fc; margin-bottom: 0.5rem;"><i class="fa-solid fa-bullseye"></i> 單元學習目標：</h4>
                    <ul style="padding-left: 1.25rem; color: #cbd5e1; font-size: 0.95rem;">
                        ${data.objectives.map(obj => `<li style="margin-bottom: 0.3rem;">${obj}</li>`).join('')}
                    </ul>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h4 style="color: #a5b4fc; margin-bottom: 0.5rem;"><i class="fa-solid fa-list-check"></i> 課堂教學步驟：</h4>
                    <ol style="padding-left: 1.25rem; color: #cbd5e1; font-size: 0.95rem;">
                        ${data.steps.map(step => `<li style="margin-bottom: 0.5rem;">${step}</li>`).join('')}
                    </ol>
                </div>

                <div style="margin-bottom: 1.5rem; background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 10px; border: 1px solid var(--border-color);">
                    <h4 style="color: var(--accent-amber); margin-bottom: 0.25rem; font-size: 0.95rem;"><i class="fa-solid fa-box-open"></i> 教學媒材與工具：</h4>
                    <p style="color: #cbd5e1; font-size: 0.88rem;">${data.materials}</p>
                </div>

                <div style="background: rgba(20,184,166,0.1); padding: 1rem; border-radius: 10px; border: 1px solid rgba(20,184,166,0.3);">
                    <h4 style="color: var(--accent-teal); margin-bottom: 0.25rem; font-size: 0.95rem;"><i class="fa-solid fa-chart-pie"></i> 多元評量比重：</h4>
                    <p style="color: #cbd5e1; font-size: 0.88rem;">${data.rubric}</p>
                </div>
            `;

            lessonModal.classList.add('active');
        });
    });

    const closeModal = () => lessonModal.classList.remove('active');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    // --- 5. Image Lightbox Logic ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxOverlay = document.querySelector('.lightbox-overlay');

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const fullSrc = item.getAttribute('data-full');
            const caption = item.getAttribute('data-caption');

            lightboxImg.src = fullSrc;
            lightboxCaption.textContent = caption;
            lightbox.classList.add('active');
        });
    });

    const closeLightbox = () => lightbox.classList.remove('active');
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);

});
