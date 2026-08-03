import { useState } from "react";

const C = {
  main:    "#7A4520",
  mainLt:  "#F5EDE5",
  mainBg:  "#FAF6F2",
  accent:  "#3A5A78",
  accentLt:"#E5EFF5",
  gold:    "#8B6914",
  goldLt:  "#FFF8E8",
  ink:     "#1C1810",
  inkMid:  "#444030",
  inkLt:   "#888060",
  border:  "#DDD0C0",
  stone:   "#F8F4EE",
};

const TOPIC = {
  title:    "日本史②　近世",
  subtitle: "南北朝・室町・戦国・江戸——「日本らしさ」が形成された500年",
  period:   "1333 〜 1868年",
  tagline:  "分裂と統一を繰り返しながら、独自の文化・制度・価値観が結晶化した時代",
};

const TIMELINE = [
  { year: 1333, label: "1333年",    title: "建武の新政——天皇親政の失敗",      phase: "南北朝",   color: C.accent,
    body: "後醍醐天皇が鎌倉幕府を倒し天皇親政（建武の新政）を試みた。しかし武士への論功行賞に失敗し足利尊氏が離反。わずか3年で崩壊。「理念だけでは組織は動かない」の典型。" },
  { year: 1336, label: "1336〜1392年", title: "南北朝の分裂",                phase: "南北朝",   color: C.accent,
    body: "足利尊氏が京都に北朝を立て、後醍醐天皇が吉野に南朝を開く。56年間、2人の天皇が並立する異常事態。最終的に南朝が統一するが、「どちらが正統か」という問いは明治維新まで尾を引く。" },
  { year: 1338, label: "1338年",    title: "室町幕府の成立",                  phase: "室町時代", color: C.main,
    body: "足利尊氏が征夷大将軍に就任。しかし鎌倉幕府と異なり守護大名の力が強く、将軍の権力は最初から不安定だった。「連合政権」的な性格が戦国時代を生む素地になった。" },
  { year: 1467, label: "1467〜1477年", title: "応仁の乱——全てが変わった11年",phase: "戦国前夜", color: C.accent,
    body: "室町幕府の後継者争いから勃発した内乱が11年続き、京都は廃墟に。中央権力が完全に崩壊し「下剋上の時代」が始まった。守護大名が弱体化し、戦国大名という新勢力が台頭する転換点。" },
  { year: 1543, label: "1543年",    title: "鉄砲伝来——技術が戦争を変えた",  phase: "戦国時代", color: C.gold,
    body: "ポルトガル人がオランダ種子島に火縄銃を伝来。信長はすぐにその価値に気づき大量調達。長篠の戦い（1575年）で武田の騎馬軍団を火縄銃三段撃ちで壊滅させた。「技術が既存の強者を倒す」典型。" },
  { year: 1560, label: "1560年",    title: "桶狭間の戦い——奇跡の逆転",      phase: "戦国時代", color: C.main,
    body: "今川義元2万 vs 織田信長2000。信長の奇襲で義元が討ち取られ信長が一躍注目を集めた。「兵力の差を戦略で覆す」戦国のハイライト。" },
  { year: 1573, label: "1573年",    title: "室町幕府の滅亡",                  phase: "戦国時代", color: C.accent,
    body: "信長が足利義昭を追放し室町幕府滅亡。権威の器だった将軍を不要と切り捨てた信長の合理主義。以降、天下人の正統性は「実力」だけに依存するようになった。" },
  { year: 1582, label: "1582年",    title: "本能寺の変——天下統一目前の急死",  phase: "戦国時代", color: C.accent,
    body: "明智光秀が信長を本能寺で討つ。「なぜ光秀は謀反を起こしたのか」は今も諸説あり歴史最大の謎の一つ。天下統一まであと一歩だった信長の死が豊臣・徳川の時代を生んだ。" },
  { year: 1590, label: "1590年",    title: "秀吉の天下統一",                  phase: "桃山時代", color: C.main,
    body: "農民出身から天下人へ。人たらしの天才・秀吉が信長死後わずか8年で天下統一。太閤検地・刀狩りで兵農分離を確立したが、朝鮮出兵という晩年の失策が豊臣政権の基盤を崩した。" },
  { year: 1600, label: "1600年",    title: "関ヶ原の戦い——東西の天下分け目",  phase: "江戸前夜", color: C.accent,
    body: "徳川家康（東軍）vs 石田三成（西軍・豊臣方）。わずか1日で勝敗が決した。家康の勝因は「関ヶ原より前の10年間」——各大名との関係を丁寧に積み上げていた。戦いは当日ではなく準備で決まる。" },
  { year: 1603, label: "1603年",    title: "江戸幕府の成立",                  phase: "江戸時代", color: C.main,
    body: "徳川家康が征夷大将軍に就任。「二度と戦国時代に戻さない」ための制度設計——参勤交代・武家諸法度・鎖国（海禁）・身分制度。すべてが「現状維持」を目的とした安定装置だった。" },
  { year: 1615, label: "1615年",    title: "大坂夏の陣——豊臣家の滅亡",       phase: "江戸時代", color: C.accent,
    body: "大坂城落城・淀殿と秀頼自害。徳川による豊臣の完全排除。「徳川の世」の安定のために「競合する正統性」を消した。" },
  { year: 1635, label: "1635年頃",  title: "鎖国体制の完成",                  phase: "江戸時代", color: C.gold,
    body: "オランダ・中国を除く外国との貿易・交流を禁止。キリスト教の禁止も背景に。「変化しないための装置」として鎖国は機能したが、同時に世界から取り残されるリスクを蓄積した。" },
  { year: 1688, label: "1688〜1704年", title: "元禄文化——町人文化の爛熟",    phase: "江戸時代", color: C.main,
    body: "松尾芭蕉・近松門左衛門・井原西鶴らが活躍。武士文化から町人文化へ。歌舞伎・浮世絵・俳句——「日本らしい」とされる多くの文化がこの時代に生まれた。" },
  { year: 1853, label: "1853年",    title: "ペリー来航——265年の安定の終わり",  phase: "幕末",     color: C.accent,
    body: "アメリカ艦隊が浦賀に来航し開国を迫った。「鎖国」という安定装置が外圧によって一気に崩れ始めた。この衝撃が幕府の権威を失墜させ明治維新への道を開いた。" },
  { year: 1868, label: "1868年",    title: "明治維新——近世の終わり",          phase: "転換点",   color: C.gold,
    body: "薩長を中心とした倒幕運動が成功し明治政府が誕生。265年続いた江戸幕府の終焉。「天皇を奉じて幕府を倒す」というロジックは鎌倉時代から続く権威利用の最終形。" },
];

const PERSONS = [
  { name: "足利尊氏",   role: "建国者",   period: "1305〜1358", icon: "🏯", desc: "後醍醐天皇の倒幕に協力した後に離反し室町幕府を開いた。「裏切り者」か「現実主義者」か評価が分かれる人物。" },
  { name: "足利義満",   role: "権力者",   period: "1358〜1408", icon: "👑", desc: "室町幕府最大の権力者。南北朝を統一し金閣寺を建立。明との勿貿易で「日本国王」を名乗った。" },
  { name: "織田信長",   role: "破壊者",   period: "1534〜1582", icon: "⚡", desc: "合理主義の権化。伝統・権威・慣習を無視して成果だけで判断した。天下統一目前に本能寺で斃れた。" },
  { name: "明智光秀",   role: "謀反人",   period: "1528〜1582", icon: "🗡️", desc: "本能寺の変の実行者。謀反の動機は「私怨」「野望」「信念」諸説あり未解明。日本史最大のミステリー。" },
  { name: "豊臣秀吉",   role: "天下人",   period: "1537〜1598", icon: "🌸", desc: "百姓から天下人へ。人たらしの天才。しかし晩年の朝鮮出兵が豊臣家滅亡の遠因になった。" },
  { name: "徳川家康",   role: "設計者",   period: "1543〜1616", icon: "🏛️", desc: "我慢の天才。信長・秀吉に仕えながら73歳まで待ち続けた。265年の安定を設計した制度の人。" },
  { name: "千利休",     role: "文化人",   period: "1522〜1591", icon: "🍵", desc: "茶道を「侘び茶」として完成させた美の革命家。秀吉の命令で切腹。権力と美の緊張関係を体現。" },
  { name: "松尾芭蕉",   role: "詩人",     period: "1644〜1694", icon: "🌸", desc: "「古池や蛙飛び込む水の音」——俳句を芸術の域に高めた。奥の細道で日本の原風景を記録した。" },
];

const STRUCTURE = {
  theme: "「安定」の設計と「変化への耐性」",
  body: "この500年は「分裂→統一→安定→外圧による崩壊」のサイクルを2回繰り返した。室町の分裂から戦国を経て信長・秀吉・家康が統一。江戸幕府はその安定を265年持続させたが、外圧（ペリー来航）で一気に崩れた。安定のための制度が変化への適応力を削いでいった。",
  axes: [
    {
      title: "権力の性格の変遷",
      color: C.main,
      steps: [
        { label: "室町幕府",  period: "1338〜1573年", desc: "守護大名の連合体。将軍の権力は相対的に弱い" },
        { label: "戦国大名",  period: "15〜16世紀",   desc: "実力のみが正統性——下剋上の時代" },
        { label: "豊臣政権",  period: "1590〜1600年", desc: "カリスマ依存。後継者問題を解決できなかった" },
        { label: "徳川幕府",  period: "1603〜1868年", desc: "制度設計による安定。変化を拒否するシステム" },
      ],
    },
    {
      title: "文化の重心の移動",
      color: C.gold,
      steps: [
        { label: "武家文化",     period: "鎌倉〜室町", desc: "禅・武道・能楽——精神的緊張感のある文化" },
        { label: "公家・武家融合",period: "室町",       desc: "足利義満の北山文化・金閣寺" },
        { label: "戦国・桃山",   period: "16世紀",     desc: "豪華絢爛・南蛮文化の流入" },
        { label: "町人文化",     period: "江戸中期",   desc: "歌舞伎・浮世絵・俳句——庶民が文化を担う" },
      ],
    },
  ],
};

const CONNECTIONS = [
  { title: "織田信長（コテン）",  arrow: "イノベーターの宿命的矛盾",     color: C.accent,
    body: "既存秩序を破壊する能力と、破壊後の秩序を作る能力は別物。信長は前者の天才だったが本能寺で死んだ。スタートアップの創業者がスケールフェーズで交代するのと同じ構造。" },
  { title: "秀吉・家康（コテン）", arrow: "フェーズに合ったリーダーを選ぶ",color: C.main,
    body: "秀吉（攻め・速さ・カリスマ）と家康（守り・持続・制度設計）は正反対の資質を持つ。どちらが優れているのではなく、組織のフェーズによって必要なリーダーが変わる。" },
  { title: "フランス革命（コテン）",arrow: "安定装置が硬直化を生む",       color: C.gold,
    body: "フランスの絶対王政が「変化への適応力ゼロ」で革命を招いたように、江戸幕府の鎖国・身分制度が「変化への耐性ゼロ」でペリー来航に崩れた。完璧な安定システムは最大のリスクになる。" },
  { title: "スパルタ（コテン）",   arrow: "強みへの特化が衰退を招く",      color: C.inkMid,
    body: "「戦国を繰り返さない」ために設計した江戸幕府のシステムが、時代が変わったとき（近代化の波）に対応できなかった。スパルタの軍国主義と同じ「最適化が脆弱性を生む」パターン。" },
];

const TALKING_POINTS = [
  { icon: "⚔️", title: "応仁の乱は「なぜ起きたか」より「なぜ終わらなかったか」が面白い",
    summary: "誰も勝てない戦いが11年続いた理由",
    body: "応仁の乱は「後継者争い」で始まったが、戦ううちに誰も本来の目的を覚えていなくなった。将軍家の争いに大名が巻き込まれ、大名の争いに国人が巻き込まれ……「なぜ戦っているかわからない戦い」が11年続いた。組織の内紛が制御不能になるメカニズムの原型。" },
  { icon: "🎯", title: "関ヶ原の勝敗は当日ではなく前の10年間で決まっていた",
    summary: "家康は関ヶ原より前に勝っていた",
    body: "家康は秀吉の死後、各大名へ丁寧に根回しをし続けた。関ヶ原当日の東軍の勝利は、前の10年間の外交・人間関係の蓄積の結果。「決断の時」に勝てるかどうかは「準備の時」に決まる。" },
  { icon: "🍵", title: "千利休の切腹——美の革命家が権力に消された理由",
    summary: "「わびさび」は単なる美意識ではなく政治だった",
    body: "千利休は茶道を通じて大名に影響力を持ち、秀吉の権力に並ぶ存在になった。「茶室は身分を超えた平等の場」という思想は権力への挑戦でもあった。秀吉が切腹を命じた理由は「自分の木像を茶室の門に飾った」という形式的なものだったが、本質は権力への挑戦。" },
  { icon: "🔒", title: "鎖国は「孤立」ではなく「選択的開放」だった",
    summary: "長崎・対馬・薩摩・松前の4つの窓口は開いていた",
    body: "「鎖国」という言葉のイメージと異なり、オランダ・中国・朝鮮・琉球・アイヌとの交流は続いていた。ただし幕府が管理する4つの「窓口」に限定した。完全な孤立ではなく「コントロールされた開放」。江戸幕府は情報も貿易も「独占して管理」しようとした。" },
  { icon: "🌸", title: "江戸時代が「日本らしさ」を作った",
    summary: "265年の平和が独自の文化を結晶化させた",
    body: "歌舞伎・浮世絵・俳句・落語・相撲・寿司・天ぷら……「日本らしい」と思われる文化の多くが江戸時代に生まれた。265年間の鎖国と平和が、外来文化を消化して独自文化として結晶化させた。" },
];

const SECTIONS = [
  { id: "timeline",    label: "⏳ タイムライン" },
  { id: "persons",     label: "👤 キーパーソン" },
  { id: "structure",   label: "🔍 構造分析" },
  { id: "connections", label: "🔗 他との接続" },
  { id: "talking",     label: "💬 話せるポイント" },
];

function SL({ children, color }) {
  return <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".12em", color: color || "#888", marginBottom: 10, textTransform: "uppercase" }}>{children}</div>;
}

function Timeline() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ position: "relative" }}>
      <div style={{ position: "absolute", left: 18, top: 0, bottom: 0, width: 3, background: `linear-gradient(180deg,${C.accent} 0%,${C.main} 35%,${C.gold} 65%,${C.accent} 100%)`, borderRadius: 2 }} />
      {TIMELINE.map((ev, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ position: "relative", paddingLeft: 46, marginBottom: isOpen ? 16 : 10 }}>
            <div style={{ position: "absolute", left: 11, top: 14, width: 16, height: 16, borderRadius: "50%", background: ev.color, border: `2.5px solid ${C.mainBg}`, boxShadow: `0 0 0 1.5px ${ev.color}`, zIndex: 1 }} />
            <div onClick={() => setOpen(isOpen ? null : i)} style={{ cursor: "pointer", background: isOpen ? C.stone : "transparent", border: `1px solid ${isOpen ? C.border : "transparent"}`, borderRadius: 8, padding: isOpen ? "12px 14px" : "4px 0", transition: "all .15s" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, color: C.inkLt, flexShrink: 0, minWidth: 90 }}>{ev.label}</span>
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
        <p style={{ margin: 0, fontSize: 13, color: "#F0E8D8", lineHeight: 1.8, fontStyle: "italic" }}>{STRUCTURE.body}</p>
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

export default function DeepJapan2() {
  const [section, setSection] = useState("timeline");
  return (
    <div style={{ fontFamily: "system-ui,sans-serif", background: C.mainBg, minHeight: "100vh", color: C.ink }}>
      <div style={{ background: `linear-gradient(135deg,#2A1A0A 0%,#4A2E10 60%,#1A2840 100%)`, padding: "32px 24px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 200, height: "100%", background: `repeating-linear-gradient(135deg,transparent,transparent 20px,${C.gold}08 20px,${C.gold}08 40px)`, pointerEvents: "none" }} />
        <div style={{ fontSize: 10, letterSpacing: ".2em", color: C.gold, marginBottom: 6, opacity: 0.9 }}>深掘りシート / 日本史② 近世</div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#F4EEE8", margin: "0 0 6px", lineHeight: 1.2 }}>{TOPIC.title}</h1>
        <div style={{ fontSize: 13, color: "#C8B898", marginBottom: 12, lineHeight: 1.5, fontStyle: "italic" }}>{TOPIC.tagline}</div>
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
        {section === "timeline"    && <><SL color={C.inkLt}>1333年 → 1868年（{TIMELINE.length}イベント）</SL><Timeline /></>}
        {section === "persons"     && <><SL color={C.inkLt}>主要人物 {PERSONS.length}名</SL><PersonMap /></>}
        {section === "structure"   && <><SL color={C.inkLt}>権力と文化の変遷</SL><StructureAnalysis /></>}
        {section === "connections" && <><SL color={C.inkLt}>他のコテントピックとの接続</SL><ConnectionMap /></>}
        {section === "talking"     && <><SL color={C.inkLt}>話せるポイント {TALKING_POINTS.length}本</SL><TalkingPoints /></>}
      </div>
    </div>
  );
}
