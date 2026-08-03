import { useState } from "react";

const C = {
  main:    "#3A5A40",
  mainLt:  "#E8F0E9",
  mainBg:  "#F5F7F5",
  accent:  "#8B3A3A",
  accentLt:"#F5E8E8",
  gold:    "#8B6914",
  goldLt:  "#FFF8E8",
  ink:     "#1C1C1A",
  inkMid:  "#444440",
  inkLt:   "#888880",
  border:  "#D8D4C8",
  stone:   "#F8F6F0",
};

const TOPIC = {
  title:    "日本史①　古代〜中世",
  subtitle: "天皇・仏教・武士——日本の権力構造の原型が生まれた800年",
  period:   "4世紀頃 〜 1333年",
  tagline:  "「誰が支配するか」と「何を正統性の根拠にするか」を日本が試行錯誤した時代",
};

const TIMELINE = [
  { year: 300,  label: "4世紀頃",      title: "ヤマト王権の成立",             phase: "原型期",   color: C.gold,
    body: "大和地方を中心とした豪族連合がヤマト王権を形成。大王（のちの天皇）が諸豪族の盟主として台頭。前方後円墳という独自の墓制が権力の象徴に。中国・朝鮮からの渡来人が文字・技術・仏教を持ち込み始める。" },
  { year: 593,  label: "593年",        title: "聖徳太子の改革",               phase: "国家形成", color: C.gold,
    body: "推古天皇の摂政として聖徳太子が「冠位十二階」「十七条憲法」を制定。「和をもって貴しとなす」——豪族の争いより国家の統一を優先する理念。仏教を国家統治のインフラとして活用し始めた。" },
  { year: 645,  label: "645年",        title: "大化の改新",                   phase: "国家形成", color: C.gold,
    body: "中臣鎌足・中大兄皇子が蘇我氏を滅ぼしたクーデター。「公地公民」——土地と人民をすべて国家のものとする律令国家への転換。唐（中国）の行政制度を手本に中央集権化を推進。" },
  { year: 710,  label: "710年",        title: "奈良時代・律令制の完成",       phase: "律令国家", color: C.gold,
    body: "平城京（奈良）遷都。東大寺・大仏建立（752年）——国家の力を示す巨大プロジェクト。行基ら僧侶が民衆の支持を集め始め、仏教と国家の関係が複雑化。万葉集が編纂された文化の時代。" },
  { year: 794,  label: "794年",        title: "平安遷都——仏教勢力からの自立", phase: "平安前期", color: C.main,
    body: "桓武天皇が平安京（京都）に遷都。理由の一つは奈良の仏教勢力（南都六宗）の政治介入から脱却すること。しかし平安京でも最澄・空海の新仏教が台頭する。" },
  { year: 858,  label: "858年頃",      title: "藤原摂関政治の確立",           phase: "平安前期", color: C.accent,
    body: "藤原良房が事実上の摂政に。娘を天皇に嫁がせ、生まれた子を天皇に即位させ、幼い天皇の代わりに政治を担う「摂関政治」が始まった。以降200年、藤原氏が権力を独占。" },
  { year: 1000, label: "1000年頃",     title: "紫式部・平安文化の爛熟",       phase: "平安中期", color: C.main,
    body: "藤原道長が権勢の頂点に立ち「この世をば我が世とぞ思ふ」と詠む。その裏で紫式部が源氏物語を執筆。絢爛たる貴族文化の完成と、地方豪族（武士）台頭の前夜。" },
  { year: 1086, label: "1086年",       title: "院政の始まり——天皇家の自立",   phase: "平安後期", color: C.accent,
    body: "白河天皇が退位後も「上皇」として政治を握る「院政」を開始。藤原氏の摂関政治への対抗手段。しかし武力として武士を利用し始めたことが武家台頭を招く。" },
  { year: 1185, label: "1185年",       title: "鎌倉幕府の成立",               phase: "鎌倉時代", color: C.main,
    body: "源頼朝が鎌倉に武家政権を開く。朝廷（京都）と幕府（鎌倉）が並立する「二重権力構造」の誕生。頼朝死後は北条氏が「執権」として実権を握り、将軍は名目上の存在に。" },
  { year: 1221, label: "1221年",       title: "承久の乱——朝廷 vs 幕府",       phase: "鎌倉時代", color: C.accent,
    body: "後鳥羽上皇が幕府打倒を企てたが失敗。上皇は隠岐に流刑。天皇を流刑にした歴史上初めての事件。以降、幕府が朝廷の上位に立つことが明確に。" },
  { year: 1274, label: "1274・1281年", title: "元寇——モンゴル帝国の衝撃",     phase: "鎌倉後期", color: C.accent,
    body: "フビライが日本に2度侵攻。いずれも撃退したが、戦費と守りのための出費で幕府財政が悪化。御家人への恩賞も出せず幕府への不満が蓄積。" },
  { year: 1333, label: "1333年",       title: "鎌倉幕府の滅亡",               phase: "転換点",   color: C.gold,
    body: "後醍醐天皇が「建武の新政」を目指し倒幕。新田義貞が鎌倉を攻め北条氏滅亡。元寇後の財政悪化・御家人の離反・天皇側の動きが重なった。この直後に南北朝の分裂が始まる。" },
];

const PERSONS = [
  { name: "聖徳太子",   role: "改革者",     period: "574〜622",    icon: "🏛️", desc: "仏教と律令を国家統治のインフラとして活用。「和をもって貴しとなす」は豪族連合の日本に秩序を与えようとした言葉。" },
  { name: "藤原鎌足",   role: "謀略家",     period: "614〜669",    icon: "⚔️", desc: "大化の改新の黒幕。蘇我氏を倒し藤原氏の地位を確立。以後200年以上続く藤原氏支配の起点を作った。" },
  { name: "最澄",       role: "宗教改革者", period: "767〜822",    icon: "🕌", desc: "奈良の旧仏教から独立し比叡山に天台宗を開く。「すべての人が仏になれる」という平等主義的仏教。後の鎌倉仏教の源泉。" },
  { name: "空海",       role: "天才",       period: "774〜835",    icon: "✨", desc: "書・詩・建築・医術に通じた万能の天才。密教（即身成仏）を日本に本格導入。高野山金剛峯寺を開く。" },
  { name: "菅原道真",   role: "悲劇の実力者",period: "845〜903",  icon: "📚", desc: "学識と実務で右大臣まで上り詰めたが藤原氏の陰謀で大宰府に左遷。死後に天神様として祀られた。" },
  { name: "紫式部",     role: "作家",       period: "973〜1014頃", icon: "📖", desc: "仮名文字（女の文字）で世界最古の長編小説「源氏物語」を書いた。弱みとされた土俵で世界最高の成果を上げた。" },
  { name: "藤原道長",   role: "権力者",     period: "966〜1027",   icon: "👑", desc: "摂関政治の頂点。「この世をば我が世とぞ思ふ」。娘4人を天皇に嫁がせた権力の極致。" },
  { name: "源頼朝",     role: "建国者",     period: "1147〜1199",  icon: "🏯", desc: "「武士のための政権」という大義名分で東国武士団を結集。朝廷と並立する武家政権を鎌倉に開いた。" },
  { name: "北条政子",   role: "守護者",     period: "1157〜1225",  icon: "⚡", desc: "頼朝の妻。承久の乱で御家人に「頼朝の恩を忘れるな」と訴え幕府を守った。「尼将軍」とも呼ばれた。" },
];

const STRUCTURE = {
  theme: "権力の正統性と「権威と権力の分離」",
  body: "この800年を貫くテーマは「誰が支配するか」と「その正統性はどこから来るか」。天皇は「神の子孫」という権威を持ちながら、実権は常に他者（藤原氏・武士）に渡った。逆に言えば、実権者は常に天皇の権威を「借りる」ことで正統性を確保した。",
  axes: [
    {
      title: "権力の移動",
      color: C.accent,
      steps: [
        { label: "大王・天皇",     period: "〜700年",     desc: "神の子孫として直接支配" },
        { label: "藤原氏（摂関）", period: "858〜1086年", desc: "天皇の外戚として代理支配" },
        { label: "上皇（院政）",   period: "1086〜1185年",desc: "天皇家が藤原氏から実権を奪還" },
        { label: "武士（幕府）",   period: "1185年〜",    desc: "武力で朝廷を制圧、二重権力構造へ" },
      ],
    },
    {
      title: "宗教と国家の関係",
      color: C.gold,
      steps: [
        { label: "仏教の輸入",     period: "6世紀",      desc: "統治ツールとして国家が仏教を利用" },
        { label: "南都六宗の台頭", period: "奈良時代",   desc: "僧侶が政治介入→平安遷都の一因" },
        { label: "最澄・空海",     period: "800年代",    desc: "新仏教が旧体制から独立" },
        { label: "鎌倉新仏教",     period: "12〜13世紀", desc: "法然・道元・日蓮が民衆仏教を開く" },
      ],
    },
  ],
};

const CONNECTIONS = [
  { title: "天皇制（コテン）",        arrow: "権威と権力の分離の800年",      color: C.gold,
    body: "ファラオを名乗ったアレクサンドロスと同様、実権者が天皇の権威を「利用」し続けた。藤原氏も頼朝も「天皇から権力をもらう形」で正統性を確保した。" },
  { title: "菅原道真（コテン）",       arrow: "実力者が既得権益に潰されるパターン", color: C.accent,
    body: "道真は学識・実務で右大臣まで上り詰めたが血縁ネットワークのない孤立した実力者だった。同じパターンは平安時代を通じて繰り返された。" },
  { title: "チンギス・カン（コテン）", arrow: "外圧が内部矛盾を加速する",      color: C.main,
    body: "モンゴル帝国の西進がイスラム世界を揺さぶったように、東進が鎌倉幕府を財政的に追い詰めた。元寇後の恩賞問題が御家人の離反を招いた。" },
  { title: "フランス革命（コテン）",   arrow: "二重権力構造の比較",            color: C.inkMid,
    body: "朝廷（権威）と幕府（権力）の並立は、旧体制と革命政府の緊張と似た構造。「正統性の根拠が二つある」状態は常に不安定で、どちらかが勝つまで続く。" },
];

const TALKING_POINTS = [
  { icon: "🏯", title: "武士道は鎌倉時代に生まれたのではない",
    summary: "実際の鎌倉武士はもっとリアリストだった",
    body: "「武士道」という倫理規範は江戸時代に武士が「自分たちの過去を美化して作り上げたもの」。実際の鎌倉武士は源頼朝が「土地を取り戻せる」という実利で集めた集団だった。" },
  { icon: "👑", title: "藤原氏の200年支配の秘密は「娘婿戦略」",
    summary: "武力を使わずに権力を独占した方法",
    body: "天皇に娘を嫁がせ、産まれた子を天皇にする「血縁ネットワークの独占」。これを崩したのが院政——天皇家自身が「娘を嫁がせる必要のない実権者」になることで藤原氏に対抗した。" },
  { icon: "📖", title: "紫式部の本当の凄さは「土俵を変えた」こと",
    summary: "弱みとされた仮名文字が最大の強みになった",
    body: "男性が独占する漢文の世界では評価されなかった紫式部が、仮名文字という別の土俵で世界最古の長編小説を書いた。制約が創造を生んだ。" },
  { icon: "⚡", title: "承久の乱——天皇が武士に負けた歴史的瞬間",
    summary: "後鳥羽上皇が隠岐に流刑になった衝撃",
    body: "天皇を流刑にするという前代未聞の事件。これ以降、天皇の「権威」は残るが「政治的実力」は完全に幕府のものになった。日本の権力構造の決定的転換点。" },
  { icon: "🌊", title: "元寇の本当の教訓——神風ではなく幕府財政の崩壊",
    summary: "勝ったのに幕府が弱体化した理由",
    body: "2度の元寇を撃退したが、幕府は御家人に恩賞を出せなかった。「敵の土地を奪って分配する」という御家人への報酬システムが防衛戦では機能しなかった。勝利が組織を弱体化させる逆説。" },
];

const SECTIONS = [
  { id: "timeline",    label: "⏳ タイムライン" },
  { id: "persons",     label: "👤 キーパーソン" },
  { id: "structure",   label: "🔍 構造分析" },
  { id: "connections", label: "🔗 他との接続" },
  { id: "talking",     label: "💬 話せるポイント" },
];

function SL({ children, color = C.inkLt }) {
  return <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".12em", color, marginBottom: 10, textTransform: "uppercase" }}>{children}</div>;
}

function Timeline() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ position: "relative" }}>
      <div style={{ position: "absolute", left: 18, top: 0, bottom: 0, width: 3, background: `linear-gradient(180deg,${C.gold} 0%,${C.main} 40%,${C.accent} 80%,${C.main} 100%)`, borderRadius: 2 }} />
      {TIMELINE.map((ev, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ position: "relative", paddingLeft: 46, marginBottom: isOpen ? 16 : 10 }}>
            <div style={{ position: "absolute", left: 11, top: 14, width: 16, height: 16, borderRadius: "50%", background: ev.color, border: `2.5px solid ${C.mainBg}`, boxShadow: `0 0 0 1.5px ${ev.color}`, zIndex: 1 }} />
            <div onClick={() => setOpen(isOpen ? null : i)} style={{ cursor: "pointer", background: isOpen ? C.stone : "transparent", border: `1px solid ${isOpen ? C.border : "transparent"}`, borderRadius: 8, padding: isOpen ? "12px 14px" : "4px 0", transition: "all .15s" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, color: C.inkLt, flexShrink: 0, minWidth: 84 }}>{ev.label}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>{ev.title}</span>
                <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: ev.color + "22", color: ev.color, fontWeight: 600 }}>{ev.phase}</span>
              </div>
              {isOpen && <p style={{ margin: "8px 0 0", fontSize: 13, color: C.inkMid, lineHeight: 1.75 }}>{ev.body}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PersonMap() {
  const [active, setActive] = useState(null);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10 }}>
      {PERSONS.map((p, i) => (
        <div key={i} onClick={() => setActive(active === i ? null : i)} style={{ background: active === i ? C.mainLt : C.stone, border: `1px solid ${active === i ? C.main : C.border}`, borderRadius: 8, padding: "12px 14px", cursor: "pointer", transition: "all .15s" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontSize: 18 }}>{p.icon}</span>
            <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: C.mainLt, color: C.main, fontWeight: 600 }}>{p.role}</span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 2 }}>{p.name}</div>
          <div style={{ fontSize: 11, color: C.inkLt, marginBottom: active === i ? 8 : 0 }}>{p.period}</div>
          {active === i && <p style={{ margin: 0, fontSize: 12, color: C.inkMid, lineHeight: 1.65 }}>{p.desc}</p>}
        </div>
      ))}
    </div>
  );
}

function StructureAnalysis() {
  return (
    <div>
      <div style={{ padding: "14px 16px", background: C.main, borderRadius: 10, marginBottom: 20 }}>
        <div style={{ fontSize: 11, letterSpacing: ".08em", color: C.mainLt, marginBottom: 6, fontWeight: 700 }}>この時代を貫くテーマ</div>
        <p style={{ margin: 0, fontSize: 13, color: "#E8F4E8", lineHeight: 1.8, fontStyle: "italic" }}>{STRUCTURE.body}</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {STRUCTURE.axes.map((ax, ai) => (
          <div key={ai}>
            <div style={{ fontSize: 13, fontWeight: 700, color: ax.color, borderBottom: `2px solid ${ax.color}`, paddingBottom: 6, marginBottom: 12 }}>{ax.title}</div>
            {ax.steps.map((st, si) => (
              <div key={si} style={{ marginBottom: 14, paddingLeft: 12, borderLeft: `3px solid ${ax.color}40` }}>
                <div style={{ fontSize: 11, color: C.inkLt, marginBottom: 2 }}>{st.period}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginBottom: 3 }}>{st.label}</div>
                <div style={{ fontSize: 12, color: C.inkMid, lineHeight: 1.6 }}>{st.desc}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ConnectionMap() {
  const [active, setActive] = useState(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {CONNECTIONS.map((c, i) => (
        <div key={i} onClick={() => setActive(active === i ? null : i)} style={{ background: active === i ? c.color + "12" : C.stone, border: `1px solid ${active === i ? c.color : C.border}`, borderRadius: 8, padding: "10px 14px", cursor: "pointer", transition: "all .15s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>{c.title}</span>
            <span style={{ fontSize: 11, color: c.color, fontWeight: 600 }}>→ {c.arrow}</span>
          </div>
          {active === i && <p style={{ margin: "8px 0 0", fontSize: 13, color: C.inkMid, lineHeight: 1.7 }}>{c.body}</p>}
        </div>
      ))}
    </div>
  );
}

function TalkingPoints() {
  const [open, setOpen] = useState(null);
  return (
    <div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {TALKING_POINTS.map((tp, i) => {
          const isOpen = open === i;
          return (
            <div key={i} onClick={() => setOpen(isOpen ? null : i)} style={{ background: isOpen ? C.mainLt : C.stone, border: `1px solid ${isOpen ? C.main : C.border}`, borderRadius: 8, padding: "12px 14px", cursor: "pointer", transition: "all .15s" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{tp.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 3 }}>{tp.title}</div>
                  <div style={{ fontSize: 12, color: C.main, fontWeight: 600 }}>→ {tp.summary}</div>
                  {isOpen && <p style={{ margin: "8px 0 0", fontSize: 13, color: C.inkMid, lineHeight: 1.7 }}>{tp.body}</p>}
                </div>
                <span style={{ fontSize: 14, color: C.inkLt, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform .2s", flexShrink: 0 }}>▾</span>
              </div>
            </div>
          );
        })}
      </div>
      <SL color={C.inkLt}>一言まとめカード</SL>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 8 }}>
        {TALKING_POINTS.map((tp, i) => (
          <div key={i} style={{ background: C.stone, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 12px", borderLeft: `3px solid ${C.main}` }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.ink, marginBottom: 4 }}>{tp.icon} {tp.title}</div>
            <div style={{ fontSize: 11, color: C.main }}>→ {tp.summary}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DeepJapan1() {
  const [section, setSection] = useState("timeline");
  return (
    <div style={{ fontFamily: "system-ui,sans-serif", background: C.mainBg, minHeight: "100vh", color: C.ink }}>
      <div style={{ background: `linear-gradient(135deg,#1C2E1E 0%,#2D4A30 60%,#1A2840 100%)`, padding: "32px 24px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 200, height: "100%", background: `repeating-linear-gradient(135deg,transparent,transparent 20px,${C.gold}08 20px,${C.gold}08 40px)`, pointerEvents: "none" }} />
        <div style={{ fontSize: 10, letterSpacing: ".2em", color: C.gold, marginBottom: 6, opacity: 0.9 }}>深掘りシート / 日本史① 古代〜中世</div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#F0F4F0", margin: "0 0 6px", lineHeight: 1.2 }}>{TOPIC.title}</h1>
        <div style={{ fontSize: 13, color: "#C0D0C0", marginBottom: 12, lineHeight: 1.5, fontStyle: "italic" }}>{TOPIC.tagline}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: C.gold + "30", color: "#E0C870" }}>📅 {TOPIC.period}</span>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#ffffff18", color: "#aaaaaa" }}>🎙 コテン＋ Claude補完</span>
        </div>
      </div>
      <div style={{ borderBottom: `1px solid ${C.border}`, background: C.stone, display: "flex", overflowX: "auto" }}>
        {SECTIONS.map(s => (
          <button key={s.id} onClick={() => setSection(s.id)} style={{ fontSize: 12, padding: "10px 16px", border: "none", background: "transparent", cursor: "pointer", whiteSpace: "nowrap", color: section === s.id ? C.main : C.inkLt, fontWeight: section === s.id ? 700 : 400, borderBottom: section === s.id ? `2.5px solid ${C.main}` : "2.5px solid transparent", transition: "all .15s" }}>{s.label}</button>
        ))}
      </div>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 20px 60px" }}>
        {section === "timeline"    && <><SL color={C.inkLt}>4世紀 → 1333年（{TIMELINE.length}イベント）</SL><Timeline /></>}
        {section === "persons"     && <><SL color={C.inkLt}>主要人物 {PERSONS.length}名</SL><PersonMap /></>}
        {section === "structure"   && <><SL color={C.inkLt}>権力構造の変遷</SL><StructureAnalysis /></>}
        {section === "connections" && <><SL color={C.inkLt}>他のコテントピックとの接続</SL><ConnectionMap /></>}
        {section === "talking"     && <><SL color={C.inkLt}>話せるポイント {TALKING_POINTS.length}本</SL><TalkingPoints /></>}
      </div>
    </div>
  );
}
