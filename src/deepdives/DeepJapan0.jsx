import { useState } from "react";

const C = {
  main:    "#5A3E78",
  mainLt:  "#EDE8FB",
  mainBg:  "#F7F5FB",
  accent:  "#A6521E",
  accentLt:"#F5E8DE",
  gold:    "#8B6914",
  goldLt:  "#FFF8E8",
  ink:     "#1C1C1A",
  inkMid:  "#444440",
  inkLt:   "#888880",
  border:  "#D8D4C8",
  stone:   "#F8F6F0",
};

const TOPIC = {
  title:    "日本史④　先史〜古代",
  subtitle: "縄文・弥生・卑弥呼——日本文明の夜明け",
  period:   "BC14000 〜 4世紀頃",
  tagline:  "「なぜ農業をしなかったのか」「なぜ農業が戦争を生んだのか」——二つの生き方の分岐点",
};

const TIMELINE = [
  { year: -14000, label: "BC14000頃",     title: "縄文時代の始まり——世界最古の土器文化", phase: "縄文早期", color: C.main,
    body: "世界最古級の土器（縄文土器）が作られ始める。狩猟採集民が土器を作るのは世界的に異例——通常は農耕定住民の技術とされる。日本列島は温暖で食料資源（ドングリ・栗・鮭・鹿・猪）が豊富だったため、定住しながら農業をしない「第三の道」を選んだ。" },
  { year: -3500,  label: "BC3500〜BC2000",title: "三内丸山遺跡の最盛期",                    phase: "縄文中期", color: C.main,
    body: "青森県で高さ15m以上の巨大な六本柱建物跡が発見された。建設には数十人の協力・専門技術・長期計画が必要で「縄文人は原始的な狩猟採集民」というイメージを覆す発見。翡翠（糸魚川）・黒曜石（長野）が出土し、日本列島規模の交易ネットワークが1万年前に存在した。" },
  { year: -300,   label: "BC300頃",        title: "稲作伝来——弥生時代の始まり",            phase: "弥生前期", color: C.accent,
    body: "朝鮮半島から稲作・金属器・渡来人が日本列島に到来。縄文の1万年に比べ550年という急速な社会変容期に入る。稲という「蓄積できる食料」の登場が、持つ者と持たない者の格差を生み始めた。" },
  { year: -200,   label: "BC2〜1世紀",     title: "戦争の始まり——吉野ヶ里遺跡の防御集落",  phase: "弥生中期", color: C.accent,
    body: "深さ3mの濠と柵で囲まれた巨大集落、矢じりが刺さったままの戦士の骨が発見される。縄文の集落になかった「防御」という概念が弥生時代に初めて登場。稲作による富の蓄積が組織的な戦争を生んだ。" },
  { year: 189,    label: "189年頃",        title: "倭国大乱——男王たちの争いが決着つかず",  phase: "邪馬台国", color: C.gold,
    body: "各地の小国が争う「倭国大乱」が勃発。戦争をしない・できない女性を選ぶことで、どの勢力にも属さない中立的な権威を作ろうとする動きが生まれる。" },
  { year: 239,    label: "239年",          title: "卑弥呼、魏に遣使——「親魏倭王」の称号",  phase: "邪馬台国", color: C.gold,
    body: "卑弥呼が中国・魏に使節を送り「親魏倭王」の称号と金印を得る。外交的権威を利用して国内支配を正統化する——「外部の権威を借りて国内を治める」パターンの先駆け。" },
  { year: 248,    label: "248年頃",        title: "卑弥呼の死と台与の即位",                phase: "邪馬台国", color: C.accent,
    body: "卑弥呼死去後に男王を立てたが反乱が起き、再び女王・台与（とよ）が即位して収拾。「女性の神秘的権威」が政治安定の鍵だったことを示す。" },
  { year: 300,    label: "4世紀頃",        title: "ヤマト王権の成立へ",                    phase: "転換点",   color: C.main,
    body: "邪馬台国の後、大和地方を中心とした豪族連合がヤマト王権を形成していく。ここから「日本史①」の天皇・仏教・武士の物語へと接続する。" },
];

const PERSONS = [
  { name: "卑弥呼",   role: "神秘の女王", period: "?〜248年頃",       icon: "👁️", desc: "生涯宮殿から出ず、弟だけが食事を運び言葉を伝えたとされる。「鬼道（シャーマニズム的な呪術）」を用い人々を惑わしたと魏志倭人伝に記述。「見えないことで権威を保つ」戦略の体現者。" },
  { name: "台与（とよ）", role: "後継の女王", period: "生没年不詳（3世紀）", icon: "🕊️", desc: "卑弥呼の死後の混乱を収めた若き女王。再び「女性の神秘的権威」が擁立されることで政治が安定した。" },
  { name: "難升米（なしめ）", role: "外交使者", period: "3世紀",       icon: "⛵", desc: "卑弥呼の命で魏に派遣された使者。「親魏倭王」の称号と金印を持ち帰り、卑弥呼の権威を外部から補強した。" },
];

const STRUCTURE = {
  theme: "定住×非農業 vs 農業×格差・戦争——二つの生き方の分岐",
  body: "縄文の1万年は農業をせずとも豊かな自然資源で平和に暮らせた社会だった。弥生はわずか550年で稲作が格差と戦争を生み出した。「生産性の向上は必ずしも幸福をもたらさない」という問いを古代から突きつけてくる対比。",
  axes: [
    {
      title: "縄文時代——定住×非農業の1万年",
      color: C.main,
      steps: [
        { label: "世界最古の土器",     period: "BC14000頃",      desc: "狩猟採集民が土器を作るのは世界的に異例" },
        { label: "戦争の痕跡がほぼない", period: "BC14000〜BC300", desc: "暴力死の痕跡が極めて少なく、防御施設もない" },
        { label: "余剰の創造性",       period: "BC3500〜BC2000", desc: "土偶・漆器・交易ネットワークなど生存に必須でない文化" },
        { label: "縄文人のDNA",       period: "現代へ",          desc: "沖縄・アイヌに濃く残る、現代日本人の起源の一つ" },
      ],
    },
    {
      title: "弥生時代——稲作がもたらした変化",
      color: C.accent,
      steps: [
        { label: "格差の誕生",           period: "BC300年〜",  desc: "稲＝蓄積できる食料が、持つ者と持たない者の差を生んだ" },
        { label: "戦争の始まり",         period: "BC2〜1世紀", desc: "矢じりが刺さった骨、濠と柵で囲まれた集落が急増" },
        { label: "渡来人との混血",       period: "BC300年〜",  desc: "稲作・青銅器・鉄器・機織り技術が伝来、現代日本人の原型へ" },
        { label: "倭国大乱→卑弥呼の共立", period: "189〜239年", desc: "戦争を止めるため神秘的な女性指導者を立てる政治的選択" },
      ],
    },
  ],
};

const CONNECTIONS = [
  { title: "天皇制（コテン）",       arrow: "外部権威を借りる正統化の元祖", color: C.gold,
    body: "卑弥呼が魏の「親魏倭王」の称号で国内支配を正統化したように、後の天皇制も中国の冊封や神話上の権威を「借りる」ことで正統性を確保した。同じ構造が800年後の日本史①でも繰り返される。" },
  { title: "クレオパトラ（コテン）", arrow: "記録した側が歴史を作る",       color: C.inkMid,
    body: "卑弥呼の物語は魏志倭人伝という中国側の記録でしか残っていない。クレオパトラがローマ側の視点で記録されたのと同じく、「記録者の視点」が歴史そのものを形作っている。" },
  { title: "ハンムラビ法典（コテン）", arrow: "農業革命が生む格差と統制",     color: C.accent,
    body: "弥生時代の稲作が格差と戦争を生んだように、メソポタミアでも農業による富の蓄積が階層社会と法による統制を必要とした。文明化の代償という普遍パターン。" },
  { title: "ギルガメシュ（コテン）", arrow: "世界最古の文明との対比",       color: C.main,
    body: "都市国家として組織化されたメソポタミア文明に対し、縄文は1万年間、定住しながらも国家を作らなかった。「文明化＝国家形成」ではない道があったことを示す対照例。" },
];

const TALKING_POINTS = [
  { icon: "🏺", title: "縄文時代はなぜ1万年も戦争がなかったのか",
    summary: "豊かな自然が「争う必要」をなくした",
    body: "縄文時代の遺骨には暴力死の痕跡がほとんどなく、集落を守る防御施設もない。ドングリ・鮭・鹿など豊かな自然資源が「奪い合う理由」自体を消していた。人間は本来争う生き物か、という問いへの強力なカウンター。" },
  { icon: "🌾", title: "農業革命は本当に人類を幸福にしたのか",
    summary: "生産性の向上が争いと格差を生んだ逆説",
    body: "稲作は蓄積できる食料をもたらしたが、その蓄積こそが「奪う価値のあるもの」となり、格差と戦争を生んだ。縄文の平和な1万年と弥生以降の争いの対比は、現代の「GDP成長＝幸福」という前提を問い直す。" },
  { icon: "👁️", title: "卑弥呼はなぜ姿を見せなかったのか",
    summary: "見えないことで権威を保つ戦略",
    body: "卑弥呼は生涯宮殿から出ず、弟だけが言葉を伝えたとされる。情報を出しすぎると権威が失われる——現代のブランド戦略やリーダーシップ論にも通じる「見えない権威」の設計。" },
  { icon: "🗺️", title: "邪馬台国はどこにあったのか——畿内説 vs 九州説",
    summary: "どちらが正しいかで「日本国家の起源」が変わる",
    body: "邪馬台国の所在地は今も未解明。近畿説なら大和朝廷への直接的な連続性、九州説なら別勢力だった可能性——論争の帰趨が日本国家の起源そのものを左右する。" },
  { icon: "📜", title: "歴史は記録した側が作る——魏志倭人伝しか証拠がない",
    summary: "外国の視点でしか残らなかった日本古代史",
    body: "卑弥呼に関する同時代の日本側記録は存在せず、3世紀の中国人が書いた魏志倭人伝が唯一の情報源。日本の古代史の原典が「外国のまなざし」だったという事実。" },
];

const SECTIONS = [
  { id: "timeline",    label: "⏳ タイムライン" },
  { id: "persons",     label: "👤 キーパーソン" },
  { id: "structure",   label: "🔍 縄文vs弥生の構造比較" },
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
      <div style={{ position: "absolute", left: 18, top: 0, bottom: 0, width: 3, background: `linear-gradient(180deg,${C.main} 0%,${C.accent} 40%,${C.gold} 70%,${C.main} 100%)`, borderRadius: 2 }} />
      {TIMELINE.map((ev, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ position: "relative", paddingLeft: 40, marginBottom: 4 }}>
            <div style={{ position: "absolute", left: 12, top: 6, width: 13, height: 13, borderRadius: "50%", background: ev.color, border: `2px solid ${C.mainBg}`, boxShadow: `0 0 0 1px ${ev.color}` }} />
            <div onClick={() => setOpen(isOpen ? null : i)} style={{ cursor: "pointer", padding: "8px 12px", borderRadius: 8, background: isOpen ? C.mainLt : "transparent", transition: "background .15s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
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
        <p style={{ margin: 0, fontSize: 13, color: "#F0EAFA", lineHeight: 1.8, fontStyle: "italic" }}>{STRUCTURE.body}</p>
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

export default function DeepJapan0() {
  const [section, setSection] = useState("timeline");
  return (
    <div style={{ fontFamily: "system-ui,sans-serif", background: C.mainBg, minHeight: "100vh", color: C.ink }}>
      <div style={{ background: `linear-gradient(135deg,#2E1E3E 0%,#4A3060 60%,#3A2840 100%)`, padding: "32px 24px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 200, height: "100%", background: `repeating-linear-gradient(135deg,transparent,transparent 20px,${C.gold}08 20px,${C.gold}08 40px)`, pointerEvents: "none" }} />
        <div style={{ fontSize: 10, letterSpacing: ".2em", color: C.gold, marginBottom: 6, opacity: 0.9 }}>深掘りシート / 日本史④ 先史〜古代</div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#F4F0FA", margin: "0 0 6px", lineHeight: 1.2 }}>{TOPIC.title}</h1>
        <div style={{ fontSize: 13, color: "#D0C4E0", marginBottom: 12, lineHeight: 1.5, fontStyle: "italic" }}>{TOPIC.tagline}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: C.gold + "30", color: "#E0C870" }}>📅 {TOPIC.period}</span>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#ffffff18", color: "#aaaaaa" }}>✏️ Claude補完</span>
        </div>
      </div>
      <div style={{ borderBottom: `1px solid ${C.border}`, background: C.stone, display: "flex", overflowX: "auto" }}>
        {SECTIONS.map(s => (
          <button key={s.id} onClick={() => setSection(s.id)} style={{ fontSize: 12, padding: "10px 16px", border: "none", background: "transparent", cursor: "pointer", whiteSpace: "nowrap", color: section === s.id ? C.main : C.inkLt, fontWeight: section === s.id ? 700 : 400, borderBottom: section === s.id ? `2.5px solid ${C.main}` : "2.5px solid transparent", transition: "all .15s" }}>{s.label}</button>
        ))}
      </div>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 20px 60px" }}>
        {section === "timeline"    && <><SL color={C.inkLt}>BC14000年 → 4世紀頃（{TIMELINE.length}イベント）</SL><Timeline /></>}
        {section === "persons"     && <><SL color={C.inkLt}>主要人物 {PERSONS.length}名</SL><PersonMap /></>}
        {section === "structure"   && <><SL color={C.inkLt}>縄文 vs 弥生の構造比較</SL><StructureAnalysis /></>}
        {section === "connections" && <><SL color={C.inkLt}>他のコテントピックとの接続</SL><ConnectionMap /></>}
        {section === "talking"     && <><SL color={C.inkLt}>話せるポイント {TALKING_POINTS.length}本</SL><TalkingPoints /></>}
      </div>
    </div>
  );
}
