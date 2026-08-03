import { useState } from "react";

// ============================================================
// DESIGN TOKENS
// ============================================================
const C = {
  sand:    "#C4A96A",  // 砂漠の砂
  sandLt:  "#F0E8D0",  // 薄い砂
  sandBg:  "#FAF7F0",  // 背景
  nile:    "#2D7D9A",  // ナイルの青緑
  nileLt:  "#E0F0F5",  // 薄いナイル
  stone:   "#F8F5EE",  // 石の白
  ink:     "#1C1810",  // 深い墨
  inkMid:  "#4A4030",  // 中間
  inkLt:   "#8A7A60",  // 薄い墨
  ceramic: "#8B3A3A",  // 陶器の赤
  ceramicLt:"#F5E8E8", // 薄い陶器
  border:  "#D9CFBA",  // ボーダー
};

// ============================================================
// DATA — 古代エジプト文明
// ============================================================
const TOPIC = {
  id:       "egypt",
  title:    "古代エジプト文明",
  subtitle: "3000年の持続と変質——ナイルが生み、外敵が上書きした文明",
  period:   "BC3000 〜 BC30",
  region:   "ナイル川流域（現エジプト）",
  source:   "claude",
  tagline:  "なぜ3000年続き、なぜ「上書き」されて終わったのか",
};

// タイムライン内のイベント
const TIMELINE = [
  {
    year: -3100, label: "BC3100頃",
    title: "上下エジプトの統一",
    body: "メネス王が上エジプト・下エジプトを統一。二重王冠（白＋赤）をかぶることで「二国を統べる王」を象徴した。この瞬間から「ファラオ」という神聖王権が始まる。",
    phase: "安定期", color: C.sand,
  },
  {
    year: -2560, label: "BC2560頃",
    title: "クフ王のピラミッド完成",
    body: "高さ146m、石灰岩230万個。奴隷が建てたのではなく、専門職労働者が日当・休暇・ストライキ権を持って建設した記録が残る。「国家の公共事業」としての文明の成熟を示す。",
    phase: "最盛期", color: C.sand,
  },
  {
    year: -1700, label: "BC1700頃",
    title: "ヒクソスの侵入——初めての敗北",
    body: "馬・戦車・複合弓を持つアジア系のヒクソスが下エジプトを占領。砂漠の天然要塞に守られ軍事技術が停滞していたエジプトが初めて外敵に敗れた。「守られすぎた環境が脆弱性を生む」。",
    phase: "最初の衝撃", color: C.ceramic,
  },
  {
    year: -1550, label: "BC1550頃",
    title: "新王国の反撃・技術の逆輸入",
    body: "アフメス1世がヒクソスを追い出し新王国時代が始まる。エジプトはヒクソスの馬・戦車を逆輸入し軍事力を強化。「外敵に負けて初めて技術を学んだ」——敗北が成長を促した逆説。",
    phase: "復活期", color: C.nile,
  },
  {
    year: -1350, label: "BC1350頃",
    title: "アクエンアテンの宗教改革——唯一神への挑戦",
    body: "ファラオ・アクエンアテンが多神教を捨て太陽神アテンへの一神教を強制した。死後すぐ否定され多神教に戻ったが、モーセのユダヤ教（一神教）への影響を示唆する学説もある。",
    phase: "内部変動", color: C.inkMid,
  },
  {
    year: -670, label: "BC670頃",
    title: "アッシリアに征服",
    body: "鉄製武器と組織的軍事力を持つアッシリア帝国がエジプトを征服。しかし支配は短期間——エジプトの広大さと文化の強靭さが「完全な支配」を難しくした。",
    phase: "征服の時代", color: C.ceramic,
  },
  {
    year: -525, label: "BC525頃",
    title: "ペルシャ帝国の支配",
    body: "カンビュセス2世率いるアケメネス朝ペルシャがエジプトを征服。ペルシャ王はファラオを名乗り、エジプトの宗教・権威を「利用」した。壊すより使う方が統治コストが低かった。",
    phase: "征服の時代", color: C.ceramic,
  },
  {
    year: -332, label: "BC332",
    title: "アレクサンドロスの征服——ギリシャ化の始まり",
    body: "アレクサンドロスがペルシャを破りエジプトへ。エジプト人は「解放者として歓迎した」——ペルシャの支配の方が嫌だったから。アレクサンドロスもファラオを名乗りアモン神の息子として認められた。ここから「ヘレニズム化」が始まる。",
    phase: "ギリシャ化", color: C.nile,
  },
  {
    year: -305, label: "BC305〜",
    title: "プトレマイオス朝——最後のエジプト王朝",
    body: "アレクサンドロスの後継者プトレマイオスがエジプトを支配。ギリシャ系王朝だが伝統的なファラオの権威を維持した。クレオパトラ7世はエジプト語を話せた初めてのプトレマイオス家の王。",
    phase: "ギリシャ化", color: C.nile,
  },
  {
    year: -30, label: "BC30",
    title: "クレオパトラ自害——ローマ属州へ",
    body: "クレオパトラの死でエジプトはローマの属州に。これが「ファラオ」という称号の実質的な終わり。ローマはエジプトの富を収奪しながら、エジプトの宗教・文化を「異教」として位置づけ始めた。",
    phase: "ローマ支配", color: C.ceramic,
  },
  {
    year: 380, label: "380年頃",
    title: "キリスト教国教化——ヒエログリフの死",
    body: "ローマ帝国でキリスト教が国教に。エジプトの多神教・神官文化が弾圧され、ヒエログリフは「異教の文字」として使われなくなった。最後のヒエログリフ刻文は394年。文字の死は文明の記憶の死を意味した。",
    phase: "消滅期", color: C.inkMid,
  },
  {
    year: 641, label: "641年",
    title: "イスラム征服——アラビア語への置き換え",
    body: "アラブ・イスラム勢力がエジプトを征服。アラビア語・イスラム教が広まり、コプト語（古代エジプト語の末裔）は礼拝のみに残存。エジプト文明の「上書き」がここで完成した。",
    phase: "消滅期", color: C.ceramic,
  },
  {
    year: 1822, label: "1822年",
    title: "ロゼッタストーン解読——1400年ぶりの「発掘」",
    body: "シャンポリオンがロゼッタストーンを解読し、1400年以上誰も読めなかったヒエログリフが再び理解できるようになった。「上書きされた文明が再発見される」——文明は消えても記録は残る。",
    phase: "再発見", color: C.nile,
  },
];

const PHASES = [
  { id: "安定期",   color: C.sand    },
  { id: "最盛期",   color: C.sand    },
  { id: "最初の衝撃",color: C.ceramic },
  { id: "復活期",   color: C.nile    },
  { id: "内部変動", color: C.inkMid  },
  { id: "征服の時代",color: C.ceramic },
  { id: "ギリシャ化",color: C.nile   },
  { id: "ローマ支配",color: C.ceramic },
  { id: "消滅期",   color: C.inkMid  },
  { id: "再発見",   color: C.nile    },
];

// キーパーソン
const PERSONS = [
  { name: "メネス王",         role: "統一者",   period: "BC3100頃",  desc: "上下エジプトを統一した初代ファラオ。エジプト3000年の起点。" },
  { name: "クフ王",           role: "建設者",   period: "BC2560頃",  desc: "大ピラミッドを建設した第4王朝の王。建設労働者の日当記録が現存。" },
  { name: "アクエンアテン",   role: "改革者",   period: "BC1350頃",  desc: "唯一神アテンへの宗教改革を強行したが死後否定された。" },
  { name: "ラメセス2世",      role: "最後の大王",period: "BC1279〜BC1213", desc: "ヒッタイトと世界初の平和条約を締結した新王国最盛期の王。" },
  { name: "アレクサンドロス", role: "征服者",   period: "BC332",     desc: "エジプトを征服しファラオを名乗った。エジプト人に解放者として歓迎された。" },
  { name: "クレオパトラ7世",  role: "最後のファラオ", period: "BC51〜BC30", desc: "9言語を話した知性派女王。彼女の死でエジプトはローマ属州に。" },
  { name: "シャンポリオン",   role: "解読者",   period: "1822年",    desc: "ロゼッタストーンを解読し1400年ぶりにヒエログリフを復元。" },
];

// 構造分析
const STRUCTURE = {
  sustained: {
    title: "なぜ3000年続いたか",
    color: C.nile,
    items: [
      { label: "ナイルの安定供給", body: "毎年ほぼ同じ時期に氾濫し農地を肥沃にするナイル。「予測可能な自然」が安定した食料を保証し、余剰エネルギーが文明の蓄積に向かった。" },
      { label: "砂漠の天然要塞", body: "東西を砂漠、北を地中海、南をナイル滝（カタラクト）に囲まれた地形が外敵を遠ざけた。物理的な孤立が長期安定を可能にした。" },
      { label: "ファラオという権威装置", body: "「神の化身」として絶対的権威を持つファラオが、征服者にとっても「利用価値のある権威」だった。アレクサンドロスもカエサルもファラオを名乗った——壊すより使う方がコストが低い。" },
      { label: "文字による知識の蓄積", body: "ヒエログリフが医学・農業・天文・法律・行政を記録し、知識が世代を超えて継承された。文字は文明の「外部記憶装置」として機能した。" },
    ],
  },
  declined: {
    title: "なぜ変質して終わったか",
    color: C.ceramic,
    items: [
      { label: "軍事技術の停滞", body: "砂漠に守られすぎたため軍事技術を発展させる必要がなかった。ヒクソスが馬と戦車で現れたとき初めてその脆弱性が露わになった。「守られすぎた環境は競争力を奪う」。" },
      { label: "征服者の「上書き」戦略", body: "ヒクソス→アッシリア→ペルシャ→ギリシャ→ローマ→イスラムと征服者が変わるたびに、文化・言語・宗教が「上書き」された。破壊ではなく漸進的な置き換えが文明を変質させた。" },
      { label: "ヒエログリフの消滅", body: "キリスト教国教化でヒエログリフが「異教の文字」として廃れた。文字の死は文明の記憶の死——1400年間誰も古代エジプトの文書を読めなかった。" },
      { label: "外部権威への依存", body: "後期になるほど「ファラオの神聖性」より「誰がファラオを名乗るか」が重要になった。権威の器は残っても中身が変わり続けた。" },
    ],
  },
};

// 他トピックとの接続
const CONNECTIONS = [
  { title: "天皇制",   arrow: "権威と権力の分離",  body: "征服者がファラオを名乗り続けた構造は、武家政権が天皇の権威を「利用」した日本とそっくり。権威は倒すより使う方が得策——これは人類普遍の権力の法則。", color: C.nile },
  { title: "クレオパトラ", arrow: "敗者の歴史は書き換えられる", body: "ローマがクレオパトラを「淫乱な女王」として描いたように、エジプト文明全体がギリシャ・ローマ視点で「野蛮な異教文明」として位置づけられた。勝者が歴史を書く。", color: C.ceramic },
  { title: "スパルタ", arrow: "強みの罠", body: "砂漠に守られ軍事技術が発達しなかったエジプトと、軍国主義に特化して衰退したスパルタ。「環境への最適化が変化への適応力を奪う」という同じパターン。", color: C.sand },
  { title: "宗教改革", arrow: "メディアが権威を支える", body: "ヒエログリフという文字体系が神官階級の権威を支えていた。文字を持つ者が知識を独占する構造——活版印刷がローマ教会の独占を壊したのと同じ原理で、ヒエログリフの消滅がエジプト神官の権威を消した。", color: C.inkMid },
  { title: "ハンムラビ法典", arrow: "メソポタミア文明圏との連続性", body: "ギルガメシュ→ハンムラビ→エジプト（クレオパトラ経由）——古代オリエントの知識・技術・宗教観が地中海世界全体に広がった文明の連鎖。", color: C.sand },
];

// 話せるポイント
const TALKING_POINTS = [
  {
    title: "ピラミッドは奴隷が建てたのではない",
    summary: "専門職労働者の日当・ストライキの記録が残っている",
    body: "3700年前の労務管理記録が現存する。「魚10匹・ビール4リットルの日当」「腰痛で欠勤」「ストライキ」——ピラミッドは国家プロジェクトを支えた「働く人々」の記録でもある。",
    icon: "🏛️",
  },
  {
    title: "アレクサンドロスはエジプトで「解放者」だった",
    summary: "征服者の評価は「前の征服者との比較」で決まる",
    body: "ペルシャの支配に嫌気がさしていたエジプト人はアレクサンドロスを歓迎した。彼はファラオを名乗りアモン神の息子として認められた。「より悪い支配からの解放者」は英雄になれる。",
    icon: "⚔️",
  },
  {
    title: "1400年間、ヒエログリフは誰も読めなかった",
    summary: "文字の死は文明の記憶の死——1822年まで",
    body: "キリスト教国教化でヒエログリフが廃れた後、1400年以上誰も読めなかった。シャンポリオンのロゼッタストーン解読（1822年）は「文明の再発掘」。知識はいつでも失われうる。",
    icon: "📜",
  },
  {
    title: "エジプト文明は「壊された」のではなく「上書きされた」",
    summary: "ローマ→キリスト教→イスラムと静かに書き換えられた",
    body: "征服者は変わり続けたが全員「ファラオを名乗った」——エジプトの権威を壊すより利用した。最終的にキリスト教→イスラムという宗教の置き換えが文明の記憶を消した。破壊より「上書き」の方が怖い。",
    icon: "🔄",
  },
  {
    title: "守られすぎた環境が脆弱性を生んだ",
    summary: "砂漠の要塞が3000年を生んだが、軍事的弱さも生んだ",
    body: "ナイルと砂漠に守られた地理的条件が長期安定を生んだ。しかし同じ条件が軍事技術の発展を妨げた。ヒクソスの馬と戦車に初めて敗れたとき、エジプトは「守られすぎることのリスク」を知った。",
    icon: "🏜️",
  },
];

// ============================================================
// COMPONENTS
// ============================================================

function SectionLabel({ children, color = C.inkLt }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".12em", color, marginBottom: 10, textTransform: "uppercase" }}>
      {children}
    </div>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.stone,
      border: `1px solid ${C.border}`,
      borderRadius: 8,
      padding: "14px 16px",
      ...style,
    }}>
      {children}
    </div>
  );
}

// タイムライン
function Timeline() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ position: "relative" }}>
      {/* ナイルの流れ線 */}
      <div style={{
        position: "absolute", left: 18, top: 0, bottom: 0, width: 3,
        background: `linear-gradient(180deg, ${C.sand} 0%, ${C.nile} 40%, ${C.ceramic} 80%, ${C.nile} 100%)`,
        borderRadius: 2,
      }} />

      {TIMELINE.map((ev, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ position: "relative", paddingLeft: 46, marginBottom: isOpen ? 16 : 10 }}>
            {/* ドット */}
            <div style={{
              position: "absolute", left: 11, top: 14,
              width: 16, height: 16, borderRadius: "50%",
              background: ev.color,
              border: `2.5px solid ${C.sandBg}`,
              boxShadow: `0 0 0 1.5px ${ev.color}`,
              zIndex: 1,
            }} />

            <div
              onClick={() => setOpen(isOpen ? null : i)}
              style={{
                cursor: "pointer",
                background: isOpen ? C.stone : "transparent",
                border: `1px solid ${isOpen ? C.border : "transparent"}`,
                borderRadius: 8,
                padding: isOpen ? "12px 14px" : "4px 0",
                transition: "all .15s",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, color: C.inkLt, fontVariantNumeric: "tabular-nums", flexShrink: 0, minWidth: 72 }}>{ev.label}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>{ev.title}</span>
                <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: ev.color + "25", color: ev.color, fontWeight: 600, flexShrink: 0 }}>{ev.phase}</span>
              </div>
              {isOpen && (
                <p style={{ margin: "8px 0 0", fontSize: 13, color: C.inkMid, lineHeight: 1.75 }}>{ev.body}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// キーパーソン
function PersonMap() {
  const [active, setActive] = useState(null);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 }}>
      {PERSONS.map((p, i) => (
        <div
          key={i}
          onClick={() => setActive(active === i ? null : i)}
          style={{
            background: active === i ? C.nileLt : C.stone,
            border: `1px solid ${active === i ? C.nile : C.border}`,
            borderRadius: 8, padding: "12px 14px", cursor: "pointer",
            transition: "all .15s",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.ink }}>{p.name}</span>
            <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: C.sandLt, color: C.inkLt, fontWeight: 600, flexShrink: 0, marginLeft: 6 }}>{p.role}</span>
          </div>
          <div style={{ fontSize: 11, color: C.inkLt, marginBottom: active === i ? 8 : 0 }}>{p.period}</div>
          {active === i && (
            <p style={{ margin: 0, fontSize: 12, color: C.inkMid, lineHeight: 1.65 }}>{p.desc}</p>
          )}
        </div>
      ))}
    </div>
  );
}

// 構造分析
function StructureAnalysis() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      {[STRUCTURE.sustained, STRUCTURE.declined].map((block, bi) => (
        <div key={bi}>
          <div style={{
            fontSize: 13, fontWeight: 700, color: block.color,
            borderBottom: `2px solid ${block.color}`,
            paddingBottom: 6, marginBottom: 12,
          }}>{block.title}</div>
          {block.items.map((item, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <div style={{ width: 4, height: 4, borderRadius: "50%", background: block.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: C.ink }}>{item.label}</span>
              </div>
              <p style={{ margin: "0 0 0 10px", fontSize: 12, color: C.inkMid, lineHeight: 1.7 }}>{item.body}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// 接続マップ
function ConnectionMap() {
  const [active, setActive] = useState(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {CONNECTIONS.map((c, i) => (
        <div
          key={i}
          onClick={() => setActive(active === i ? null : i)}
          style={{
            background: active === i ? c.color + "15" : C.stone,
            border: `1px solid ${active === i ? c.color : C.border}`,
            borderRadius: 8, padding: "10px 14px", cursor: "pointer",
            transition: "all .15s",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>{c.title}</span>
            <span style={{ fontSize: 11, color: c.color, fontWeight: 600 }}>→ {c.arrow}</span>
          </div>
          {active === i && (
            <p style={{ margin: "8px 0 0", fontSize: 13, color: C.inkMid, lineHeight: 1.7 }}>{c.body}</p>
          )}
        </div>
      ))}
    </div>
  );
}

// 話せるポイント
function TalkingPoints() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {TALKING_POINTS.map((tp, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            onClick={() => setOpen(isOpen ? null : i)}
            style={{
              background: isOpen ? C.nileLt : C.stone,
              border: `1px solid ${isOpen ? C.nile : C.border}`,
              borderRadius: 8, padding: "12px 14px", cursor: "pointer",
              transition: "all .15s",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <span style={{ fontSize: 20, flexShrink: 0 }}>{tp.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 3 }}>{tp.title}</div>
                <div style={{ fontSize: 12, color: C.nile, fontWeight: 600 }}>→ {tp.summary}</div>
                {isOpen && (
                  <p style={{ margin: "8px 0 0", fontSize: 13, color: C.inkMid, lineHeight: 1.7 }}>{tp.body}</p>
                )}
              </div>
              <span style={{ fontSize: 14, color: C.inkLt, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform .2s", flexShrink: 0 }}>▾</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// SECTION TABS
// ============================================================
const SECTIONS = [
  { id: "timeline",    label: "⏳ タイムライン" },
  { id: "persons",     label: "👤 キーパーソン" },
  { id: "structure",   label: "🔍 構造分析" },
  { id: "connections", label: "🔗 他との接続" },
  { id: "talking",     label: "💬 話せるポイント" },
];

// ============================================================
// MAIN APP
// ============================================================
export default function DeepEgypt() {
  const [section, setSection] = useState("timeline");

  return (
    <div style={{
      fontFamily: "'Georgia', serif",
      background: C.sandBg,
      minHeight: "100vh",
      color: C.ink,
    }}>

      {/* ── HERO ── */}
      <div style={{
        background: `linear-gradient(135deg, ${C.ink} 0%, #3A2E20 60%, #2D4A40 100%)`,
        padding: "32px 24px 28px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* 装飾：砂漠の砂紋 */}
        <div style={{
          position: "absolute", top: 0, right: 0, width: 200, height: "100%",
          background: `repeating-linear-gradient(135deg, transparent, transparent 20px, ${C.sand}08 20px, ${C.sand}08 40px)`,
          pointerEvents: "none",
        }} />

        <div style={{ fontSize: 10, letterSpacing: ".2em", color: C.sand, marginBottom: 10, fontFamily: "system-ui, sans-serif", opacity: 0.8 }}>
          深掘りシート / DEEP DIVE
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: C.stone, margin: "0 0 6px", lineHeight: 1.2 }}>
          {TOPIC.title}
        </h1>
        <div style={{ fontSize: 13, color: C.sandLt, marginBottom: 14, lineHeight: 1.5, fontStyle: "italic" }}>
          {TOPIC.tagline}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: C.sand + "30", color: C.sandLt, fontFamily: "system-ui, sans-serif" }}>
            📅 {TOPIC.period}
          </span>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: C.nile + "30", color: C.nileLt, fontFamily: "system-ui, sans-serif" }}>
            📍 {TOPIC.region}
          </span>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#ffffff20", color: "#aaaaaa", fontFamily: "system-ui, sans-serif" }}>
            ✏️ Claude補完
          </span>
        </div>
      </div>

      {/* ── SECTION TABS ── */}
      <div style={{
        borderBottom: `1px solid ${C.border}`,
        background: C.stone,
        display: "flex", overflowX: "auto", gap: 0,
        fontFamily: "system-ui, sans-serif",
      }}>
        {SECTIONS.map(s => (
          <button
            key={s.id}
            onClick={() => setSection(s.id)}
            style={{
              fontSize: 12, padding: "10px 16px", border: "none",
              background: "transparent", cursor: "pointer", whiteSpace: "nowrap",
              fontFamily: "system-ui, sans-serif",
              color:       section === s.id ? C.nile : C.inkLt,
              fontWeight:  section === s.id ? 700    : 400,
              borderBottom: section === s.id ? `2.5px solid ${C.nile}` : "2.5px solid transparent",
              transition: "all .15s",
            }}
          >{s.label}</button>
        ))}
      </div>

      {/* ── CONTENT ── */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 20px 60px", fontFamily: "system-ui, sans-serif" }}>
        {section === "timeline" && (
          <div>
            <SectionLabel color={C.inkLt}>BC3100 → 1822年 / 約4900年の軌跡</SectionLabel>
            <p style={{ fontSize: 13, color: C.inkMid, lineHeight: 1.7, marginBottom: 20 }}>
              各イベントをクリックで詳細を展開。ドットの色は局面を示す——
              <span style={{ color: C.sand, fontWeight: 600 }}>砂色：安定期</span>、
              <span style={{ color: C.nile, fontWeight: 600 }}> 青緑：転換・復活</span>、
              <span style={{ color: C.ceramic, fontWeight: 600 }}> 赤：衝撃・征服</span>。
            </p>
            <Timeline />
          </div>
        )}

        {section === "persons" && (
          <div>
            <SectionLabel color={C.inkLt}>主要人物 {PERSONS.length}名</SectionLabel>
            <p style={{ fontSize: 13, color: C.inkMid, lineHeight: 1.7, marginBottom: 16 }}>
              カードをクリックで詳細を表示。
            </p>
            <PersonMap />
          </div>
        )}

        {section === "structure" && (
          <div>
            <SectionLabel color={C.inkLt}>なぜ続いたか / なぜ変質したか</SectionLabel>
            <p style={{ fontSize: 13, color: C.inkMid, lineHeight: 1.7, marginBottom: 20 }}>
              3000年の持続と変質を「仕組み」として読み解く。
            </p>
            <StructureAnalysis />

            {/* まとめ */}
            <div style={{
              marginTop: 24,
              padding: "16px 18px",
              background: C.ink,
              borderRadius: 10,
              color: C.sandLt,
            }}>
              <div style={{ fontSize: 11, letterSpacing: ".08em", color: C.sand, marginBottom: 8, fontWeight: 700 }}>構造的な結論</div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.8, fontStyle: "italic" }}>
                エジプト文明は「ナイルという安定した環境」と「ファラオという権威装置」によって3000年を持続させた。しかし同じ安定が軍事的弱さを生み、富が征服者を引き寄せた。征服者たちは壊すより「権威を利用」し、文化は破壊でなく上書きによって変質した。最終的にヒエログリフという「記憶の装置」が消えたとき、文明の連続性は断たれた。
              </p>
            </div>
          </div>
        )}

        {section === "connections" && (
          <div>
            <SectionLabel color={C.inkLt}>他のコテントピックとの接続</SectionLabel>
            <p style={{ fontSize: 13, color: C.inkMid, lineHeight: 1.7, marginBottom: 16 }}>
              エジプトの構造が他の歴史でどう繰り返されているか。
            </p>
            <ConnectionMap />
          </div>
        )}

        {section === "talking" && (
          <div>
            <SectionLabel color={C.inkLt}>話せるポイント {TALKING_POINTS.length}本</SectionLabel>
            <p style={{ fontSize: 13, color: C.inkMid, lineHeight: 1.7, marginBottom: 16 }}>
              会話・議論で使えるエピソードと一言まとめ。クリックで詳細を展開。
            </p>
            <TalkingPoints />

            {/* 一言カード */}
            <div style={{ marginTop: 24 }}>
              <SectionLabel color={C.inkLt}>一言まとめカード</SectionLabel>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 8 }}>
                {TALKING_POINTS.map((tp, i) => (
                  <div key={i} style={{
                    background: C.stone, border: `1px solid ${C.border}`,
                    borderRadius: 8, padding: "10px 12px",
                    borderLeft: `3px solid ${C.nile}`,
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.ink, marginBottom: 4 }}>{tp.icon} {tp.title}</div>
                    <div style={{ fontSize: 11, color: C.nile }}>→ {tp.summary}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
