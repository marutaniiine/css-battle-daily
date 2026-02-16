export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  targetHtml: string;
  targetCss: string;
  hint: string;
  tags: string[];
  bgColor: string;
}

export const CHALLENGES: Challenge[] = [
  {
    id: 'c001',
    title: '赤い四角',
    description: '背景色 #e74c3c の 200×200px の正方形を中央に配置せよ',
    difficulty: 'Easy',
    targetHtml: '<div class="shape"></div>',
    targetCss: `body { margin: 0; background: #1a1a2e; display: flex; align-items: center; justify-content: center; height: 100vh; }
.shape { width: 200px; height: 200px; background: #e74c3c; }`,
    hint: 'width / height / background を使う',
    tags: ['四角形', '基礎'],
    bgColor: '#1a1a2e',
  },
  {
    id: 'c002',
    title: 'サンセット',
    description: '太陽が沈む夕焼けシーン。半円の太陽と水平線を表現せよ',
    difficulty: 'Easy',
    targetHtml: '<div class="sun"></div><div class="horizon"></div>',
    targetCss: `body { margin: 0; background: #f39c12; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; gap: 0; }
.sun { width: 120px; height: 60px; background: #e74c3c; border-radius: 60px 60px 0 0; }
.horizon { width: 400px; height: 6px; background: #c0392b; }`,
    hint: 'border-radius で半円を作る',
    tags: ['半円', '風景'],
    bgColor: '#f39c12',
  },
  {
    id: 'c003',
    title: '白い円',
    description: '背景 #2c3e50 に直径 160px の白い円を中央配置せよ',
    difficulty: 'Easy',
    targetHtml: '<div class="circle"></div>',
    targetCss: `body { margin: 0; background: #2c3e50; display: flex; align-items: center; justify-content: center; height: 100vh; }
.circle { width: 160px; height: 160px; background: #fff; border-radius: 50%; }`,
    hint: 'border-radius: 50% で円になる',
    tags: ['円', '基礎'],
    bgColor: '#2c3e50',
  },
  {
    id: 'c004',
    title: 'ターゲット',
    description: '3重の同心円（赤・白・赤）で的を表現せよ',
    difficulty: 'Medium',
    targetHtml: '<div class="ring1"><div class="ring2"><div class="ring3"></div></div></div>',
    targetCss: `body { margin: 0; background: #ecf0f1; display: flex; align-items: center; justify-content: center; height: 100vh; }
.ring1 { width: 200px; height: 200px; background: #e74c3c; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.ring2 { width: 130px; height: 130px; background: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.ring3 { width: 70px; height: 70px; background: #e74c3c; border-radius: 50%; }`,
    hint: '入れ子の div に border-radius: 50% を使う',
    tags: ['円', '入れ子'],
    bgColor: '#ecf0f1',
  },
  {
    id: 'c005',
    title: '三角旗',
    description: 'CSSのみで三角形の旗を作れ。色は #f1c40f',
    difficulty: 'Easy',
    targetHtml: '<div class="triangle"></div>',
    targetCss: `body { margin: 0; background: #2c3e50; display: flex; align-items: center; justify-content: center; height: 100vh; }
.triangle { width: 0; height: 0; border-left: 80px solid transparent; border-right: 80px solid transparent; border-bottom: 140px solid #f1c40f; }`,
    hint: 'border トリックで三角形を作る',
    tags: ['三角形', 'borderトリック'],
    bgColor: '#2c3e50',
  },
  {
    id: 'c006',
    title: 'チェッカーボード',
    description: '4×4 の白黒チェッカー柄を作れ',
    difficulty: 'Medium',
    targetHtml: '<div class="board"></div>',
    targetCss: `body { margin: 0; background: #1a1a2e; display: flex; align-items: center; justify-content: center; height: 100vh; }
.board { width: 200px; height: 200px; background-image: repeating-conic-gradient(#fff 0% 25%, #000 0% 50%); background-size: 50px 50px; }`,
    hint: 'repeating-conic-gradient を使う',
    tags: ['グラデーション', 'パターン'],
    bgColor: '#1a1a2e',
  },
  {
    id: 'c007',
    title: 'ドーナツ',
    description: 'outline または border で輪っか（ドーナツ）を作れ',
    difficulty: 'Easy',
    targetHtml: '<div class="donut"></div>',
    targetCss: `body { margin: 0; background: #1a1a2e; display: flex; align-items: center; justify-content: center; height: 100vh; }
.donut { width: 120px; height: 120px; border-radius: 50%; border: 30px solid #e67e22; }`,
    hint: 'border + border-radius: 50% の組み合わせ',
    tags: ['円', 'border'],
    bgColor: '#1a1a2e',
  },
  {
    id: 'c008',
    title: '日の丸',
    description: '白い背景に赤い円。日本国旗を再現せよ',
    difficulty: 'Easy',
    targetHtml: '<div class="flag"><div class="circle"></div></div>',
    targetCss: `body { margin: 0; background: #95a5a6; display: flex; align-items: center; justify-content: center; height: 100vh; }
.flag { width: 300px; height: 200px; background: #fff; display: flex; align-items: center; justify-content: center; }
.circle { width: 100px; height: 100px; background: #e74c3c; border-radius: 50%; }`,
    hint: '長方形の中央に円を配置',
    tags: ['国旗', '円'],
    bgColor: '#95a5a6',
  },
  {
    id: 'c009',
    title: '虹グラデ',
    description: '左から右へ虹色（赤→紫）のグラデーションバーを作れ',
    difficulty: 'Easy',
    targetHtml: '<div class="rainbow"></div>',
    targetCss: `body { margin: 0; background: #2c3e50; display: flex; align-items: center; justify-content: center; height: 100vh; }
.rainbow { width: 360px; height: 60px; border-radius: 30px; background: linear-gradient(90deg, #e74c3c, #e67e22, #f1c40f, #2ecc71, #3498db, #9b59b6); }`,
    hint: 'linear-gradient で複数色を指定',
    tags: ['グラデーション', '基礎'],
    bgColor: '#2c3e50',
  },
  {
    id: 'c010',
    title: 'ダイヤモンド',
    description: '45度回転した正方形でダイヤモンド形を作れ',
    difficulty: 'Easy',
    targetHtml: '<div class="diamond"></div>',
    targetCss: `body { margin: 0; background: #1a1a2e; display: flex; align-items: center; justify-content: center; height: 100vh; }
.diamond { width: 120px; height: 120px; background: #3498db; transform: rotate(45deg); }`,
    hint: 'transform: rotate(45deg) を使う',
    tags: ['四角形', 'transform'],
    bgColor: '#1a1a2e',
  },
  {
    id: 'c011',
    title: 'ストライプ',
    description: '等幅の縦ストライプ（白・黒交互）を作れ',
    difficulty: 'Easy',
    targetHtml: '<div class="stripes"></div>',
    targetCss: `body { margin: 0; background: #1a1a2e; display: flex; align-items: center; justify-content: center; height: 100vh; }
.stripes { width: 300px; height: 200px; background: repeating-linear-gradient(90deg, #fff 0px, #fff 30px, #000 30px, #000 60px); }`,
    hint: 'repeating-linear-gradient を使う',
    tags: ['グラデーション', 'パターン'],
    bgColor: '#1a1a2e',
  },
  {
    id: 'c012',
    title: 'ペルシャ絨毯',
    description: '2色の斜めストライプ模様を作れ（45度）',
    difficulty: 'Medium',
    targetHtml: '<div class="carpet"></div>',
    targetCss: `body { margin: 0; background: #1a1a2e; display: flex; align-items: center; justify-content: center; height: 100vh; }
.carpet { width: 260px; height: 260px; background: repeating-linear-gradient(45deg, #9b59b6 0px, #9b59b6 20px, #2c3e50 20px, #2c3e50 40px); }`,
    hint: 'repeating-linear-gradient の角度を 45deg に',
    tags: ['グラデーション', 'パターン'],
    bgColor: '#1a1a2e',
  },
  {
    id: 'c013',
    title: 'サイコロの1',
    description: '白い角丸四角の中央に黒い点を1つ配置。サイコロの1を作れ',
    difficulty: 'Easy',
    targetHtml: '<div class="dice"><div class="dot"></div></div>',
    targetCss: `body { margin: 0; background: #2c3e50; display: flex; align-items: center; justify-content: center; height: 100vh; }
.dice { width: 160px; height: 160px; background: #fff; border-radius: 24px; display: flex; align-items: center; justify-content: center; }
.dot { width: 36px; height: 36px; background: #2c3e50; border-radius: 50%; }`,
    hint: 'flexbox で中央揃え',
    tags: ['基礎', '円'],
    bgColor: '#2c3e50',
  },
  {
    id: 'c014',
    title: 'スイカ',
    description: '緑の外側・赤の内側・白い縦線の種なしスイカを作れ',
    difficulty: 'Hard',
    targetHtml: '<div class="watermelon"><div class="inner"></div></div>',
    targetCss: `body { margin: 0; background: #f0f0f0; display: flex; align-items: center; justify-content: center; height: 100vh; }
.watermelon { width: 200px; height: 200px; background: #27ae60; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.inner { width: 160px; height: 160px; background: #e74c3c; border-radius: 50%; background-image: repeating-linear-gradient(90deg, transparent 0px, transparent 16px, rgba(255,255,255,0.3) 16px, rgba(255,255,255,0.3) 18px); }`,
    hint: '二重の円 + repeating-linear-gradient',
    tags: ['円', 'グラデーション', '入れ子'],
    bgColor: '#f0f0f0',
  },
  {
    id: 'c015',
    title: '星（5角形）',
    description: 'clip-path を使って黄色い星を作れ',
    difficulty: 'Medium',
    targetHtml: '<div class="star"></div>',
    targetCss: `body { margin: 0; background: #2c3e50; display: flex; align-items: center; justify-content: center; height: 100vh; }
.star { width: 180px; height: 180px; background: #f1c40f; clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }`,
    hint: 'clip-path: polygon() で星形を作る',
    tags: ['clip-path', '星'],
    bgColor: '#2c3e50',
  },
  {
    id: 'c016',
    title: 'パックマン',
    description: '口を開けたパックマンを作れ（黄色い円の扇形）',
    difficulty: 'Medium',
    targetHtml: '<div class="pacman"></div>',
    targetCss: `body { margin: 0; background: #000; display: flex; align-items: center; justify-content: center; height: 100vh; }
.pacman { width: 160px; height: 160px; background: #f1c40f; border-radius: 50%; clip-path: polygon(50% 50%, 100% 15%, 100% 0%, 0% 0%, 0% 100%, 100% 100%, 100% 85%); }`,
    hint: 'clip-path: polygon() で扇形を切り抜く',
    tags: ['clip-path', '円'],
    bgColor: '#000',
  },
  {
    id: 'c017',
    title: 'QRコード風',
    description: 'box-shadow を駆使してQRコード風のドット模様を作れ',
    difficulty: 'Hard',
    targetHtml: '<div class="qr"></div>',
    targetCss: `body { margin: 0; background: #fff; display: flex; align-items: center; justify-content: center; height: 100vh; }
.qr { width: 20px; height: 20px; background: #000; box-shadow: 40px 0 #000, 80px 0 #000, 0 40px #000, 40px 40px #fff, 80px 40px #000, 0 80px #000, 40px 80px #000, 80px 80px #000, 120px 0 #000, 120px 40px #000, 120px 80px #000, 0 120px #000, 40px 120px #000, 80px 120px #fff, 120px 120px #000; }`,
    hint: 'box-shadow で複数のドットを配置する',
    tags: ['box-shadow', '上級'],
    bgColor: '#fff',
  },
  {
    id: 'c018',
    title: 'ローディングリング',
    description: 'グラデーションを使ったローディングリングを作れ',
    difficulty: 'Medium',
    targetHtml: '<div class="loader"></div>',
    targetCss: `body { margin: 0; background: #1a1a2e; display: flex; align-items: center; justify-content: center; height: 100vh; }
.loader { width: 120px; height: 120px; border-radius: 50%; background: conic-gradient(#3498db 0deg, transparent 270deg); -webkit-mask: radial-gradient(circle, transparent 45px, black 46px); mask: radial-gradient(circle, transparent 45px, black 46px); }`,
    hint: 'conic-gradient + mask で作る',
    tags: ['グラデーション', 'mask'],
    bgColor: '#1a1a2e',
  },
  {
    id: 'c019',
    title: 'ハート',
    description: 'CSSのみでハートマークを作れ',
    difficulty: 'Hard',
    targetHtml: '<div class="heart"></div>',
    targetCss: `body { margin: 0; background: #1a1a2e; display: flex; align-items: center; justify-content: center; height: 100vh; }
.heart { width: 100px; height: 100px; background: #e74c3c; transform: rotate(-45deg); position: relative; }
.heart::before, .heart::after { content: ''; position: absolute; width: 100px; height: 100px; background: #e74c3c; border-radius: 50%; }
.heart::before { top: -50px; left: 0; }
.heart::after { left: 50px; top: 0; }`,
    hint: '::before / ::after と border-radius を組み合わせる',
    tags: ['疑似要素', 'ハート'],
    bgColor: '#1a1a2e',
  },
  {
    id: 'c020',
    title: 'ピクセルアート：木',
    description: 'box-shadow のみで8×8のピクセルアートの木を描け',
    difficulty: 'Hard',
    targetHtml: '<div class="pixel"></div>',
    targetCss: `body { margin: 0; background: #87ceeb; display: flex; align-items: center; justify-content: center; height: 100vh; }
.pixel { width: 16px; height: 16px; background: #27ae60; box-shadow:
  16px 0 #27ae60, 32px 0 #27ae60,
  -16px 16px #27ae60, 0 16px #27ae60, 16px 16px #27ae60, 32px 16px #27ae60, 48px 16px #27ae60,
  0 32px #27ae60, 16px 32px #27ae60, 32px 32px #27ae60,
  16px 48px #795548,
  16px 64px #795548; }`,
    hint: 'box-shadow で各ピクセルを配置する',
    tags: ['box-shadow', '上級', 'ピクセルアート'],
    bgColor: '#87ceeb',
  },
  {
    id: 'c021',
    title: 'モーダル背景',
    description: 'ぼかしオーバーレイの上に白いダイアログカードを作れ',
    difficulty: 'Medium',
    targetHtml: '<div class="overlay"><div class="dialog"></div></div>',
    targetCss: `body { margin: 0; background: linear-gradient(135deg,#667eea,#764ba2); height: 100vh; display: flex; align-items: center; justify-content: center; }
.overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }
.dialog { width: 280px; height: 180px; background: #fff; border-radius: 16px; box-shadow: 0 20px 60px rgba(0,0,0,0.4); }`,
    hint: 'box-shadow でカードに立体感を出す',
    tags: ['UI', 'box-shadow'],
    bgColor: '#764ba2',
  },
  {
    id: 'c022',
    title: 'ピンポン台',
    description: '緑のテーブル・白いライン・白いネットでピンポン台を表現せよ',
    difficulty: 'Medium',
    targetHtml: '<div class="table"><div class="net"></div><div class="line"></div></div>',
    targetCss: `body { margin: 0; background: #2c3e50; display: flex; align-items: center; justify-content: center; height: 100vh; }
.table { width: 320px; height: 200px; background: #27ae60; border: 4px solid #fff; border-radius: 4px; position: relative; display: flex; align-items: center; justify-content: center; }
.net { width: 4px; height: 100%; background: #fff; position: absolute; }
.line { width: 100%; height: 4px; background: #fff; position: absolute; }`,
    hint: 'position: absolute で中心線を配置',
    tags: ['UI', 'position'],
    bgColor: '#2c3e50',
  },
  {
    id: 'c023',
    title: 'バブル群',
    description: 'border-radius で大中小の円を3つ、重なるように配置せよ',
    difficulty: 'Easy',
    targetHtml: '<div class="b1"></div><div class="b2"></div><div class="b3"></div>',
    targetCss: `body { margin: 0; background: #0f0c29; display: flex; align-items: center; justify-content: center; height: 100vh; position: relative; }
.b1 { position: absolute; width: 200px; height: 200px; background: rgba(52,152,219,0.4); border-radius: 50%; }
.b2 { position: absolute; width: 130px; height: 130px; background: rgba(155,89,182,0.5); border-radius: 50%; transform: translate(60px, -40px); }
.b3 { position: absolute; width: 80px; height: 80px; background: rgba(231,76,60,0.6); border-radius: 50%; transform: translate(-50px, 50px); }`,
    hint: 'position: absolute + transform で重ねる',
    tags: ['円', 'position'],
    bgColor: '#0f0c29',
  },
  {
    id: 'c024',
    title: 'フランス国旗',
    description: '青・白・赤の縦3分割でフランス国旗を作れ',
    difficulty: 'Easy',
    targetHtml: '<div class="flag"></div>',
    targetCss: `body { margin: 0; background: #95a5a6; display: flex; align-items: center; justify-content: center; height: 100vh; }
.flag { width: 300px; height: 200px; background: linear-gradient(90deg, #002395 33.33%, #fff 33.33%, #fff 66.66%, #ed2939 66.66%); }`,
    hint: 'linear-gradient の color-stop を正確に指定',
    tags: ['国旗', 'グラデーション'],
    bgColor: '#95a5a6',
  },
  {
    id: 'c025',
    title: '波紋',
    description: '中心から広がる3重の波紋（outline）を作れ',
    difficulty: 'Medium',
    targetHtml: '<div class="r1"><div class="r2"><div class="r3"></div></div></div>',
    targetCss: `body { margin: 0; background: #1a1a2e; display: flex; align-items: center; justify-content: center; height: 100vh; }
.r1 { width: 200px; height: 200px; border-radius: 50%; border: 2px solid rgba(52,152,219,0.3); display: flex; align-items: center; justify-content: center; }
.r2 { width: 140px; height: 140px; border-radius: 50%; border: 2px solid rgba(52,152,219,0.6); display: flex; align-items: center; justify-content: center; }
.r3 { width: 80px; height: 80px; border-radius: 50%; border: 2px solid rgba(52,152,219,1); }`,
    hint: '入れ子の div に border + border-radius: 50%',
    tags: ['円', '入れ子', 'border'],
    bgColor: '#1a1a2e',
  },
  {
    id: 'c026',
    title: 'スピナー',
    description: '上だけ色のついた円形スピナーを作れ（アニメーションなし）',
    difficulty: 'Easy',
    targetHtml: '<div class="spinner"></div>',
    targetCss: `body { margin: 0; background: #2c3e50; display: flex; align-items: center; justify-content: center; height: 100vh; }
.spinner { width: 80px; height: 80px; border-radius: 50%; border: 8px solid rgba(255,255,255,0.1); border-top-color: #3498db; }`,
    hint: 'border-top-color だけ色を変える',
    tags: ['円', 'border', 'UI'],
    bgColor: '#2c3e50',
  },
  {
    id: 'c027',
    title: 'ネオンサイン',
    description: 'text-shadow を多重使用してネオン光を表現せよ',
    difficulty: 'Medium',
    targetHtml: '<div class="neon">OPEN</div>',
    targetCss: `body { margin: 0; background: #000; display: flex; align-items: center; justify-content: center; height: 100vh; }
.neon { font-size: 80px; font-weight: 900; font-family: sans-serif; color: #fff; text-shadow: 0 0 7px #fff, 0 0 10px #fff, 0 0 21px #fff, 0 0 42px #e74c3c, 0 0 82px #e74c3c, 0 0 92px #e74c3c; }`,
    hint: 'text-shadow を複数重ねてグロー効果',
    tags: ['text-shadow', 'テキスト'],
    bgColor: '#000',
  },
  {
    id: 'c028',
    title: 'ドミノ',
    description: '白い長方形に黒い点が上3下2のドミノ牌を作れ',
    difficulty: 'Medium',
    targetHtml: '<div class="domino"><div class="top"><span></span><span></span><span></span></div><div class="divider"></div><div class="bottom"><span></span><span></span></div></div>',
    targetCss: `body { margin: 0; background: #2c3e50; display: flex; align-items: center; justify-content: center; height: 100vh; }
.domino { width: 80px; height: 160px; background: #fff; border-radius: 8px; padding: 10px; display: flex; flex-direction: column; gap: 4px; }
.top, .bottom { flex: 1; display: flex; flex-wrap: wrap; align-content: space-around; justify-content: space-around; }
.top span, .bottom span { width: 16px; height: 16px; background: #2c3e50; border-radius: 50%; }
.divider { height: 2px; background: #2c3e50; }`,
    hint: 'flexbox で点を均等配置',
    tags: ['UI', 'flexbox'],
    bgColor: '#2c3e50',
  },
  {
    id: 'c029',
    title: 'インスタグラム風ロゴ',
    description: '角丸正方形 + 円 + 小さい円でカメラアイコンを作れ',
    difficulty: 'Hard',
    targetHtml: '<div class="icon"><div class="lens"><div class="dot"></div></div><div class="flash"></div></div>',
    targetCss: `body { margin: 0; background: linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888); display: flex; align-items: center; justify-content: center; height: 100vh; }
.icon { width: 160px; height: 160px; border-radius: 40px; border: 10px solid #fff; position: relative; display: flex; align-items: center; justify-content: center; }
.lens { width: 70px; height: 70px; border-radius: 50%; border: 10px solid #fff; display: flex; align-items: center; justify-content: center; }
.dot { width: 16px; height: 16px; background: #fff; border-radius: 50%; }
.flash { position: absolute; top: 14px; right: 14px; width: 12px; height: 12px; background: #fff; border-radius: 50%; }`,
    hint: '疑似要素なしで position: absolute を活用',
    tags: ['UI', 'position', '上級'],
    bgColor: '#dc2743',
  },
  {
    id: 'c030',
    title: 'グラスモーフィズム',
    description: 'backdrop-filter を使った半透明ガラスカードを作れ',
    difficulty: 'Medium',
    targetHtml: '<div class="card"></div>',
    targetCss: `body { margin: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; height: 100vh; }
.card { width: 280px; height: 180px; background: rgba(255,255,255,0.15); border-radius: 24px; border: 1px solid rgba(255,255,255,0.3); backdrop-filter: blur(16px); box-shadow: 0 8px 32px rgba(0,0,0,0.2); }`,
    hint: 'backdrop-filter: blur() + rgba 背景',
    tags: ['backdrop-filter', 'UI'],
    bgColor: '#764ba2',
  },
];

export function getDailyChallenge(date: Date = new Date()): Challenge {
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return CHALLENGES[dayOfYear % CHALLENGES.length];
}

export function getChallengeById(id: string): Challenge | undefined {
  return CHALLENGES.find(c => c.id === id);
}
