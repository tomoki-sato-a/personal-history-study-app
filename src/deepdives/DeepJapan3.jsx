import { useState } from "react";

const C = {
  main:    "#1A3A5A",
  mainLt:  "#E5EEF5",
  mainBg:  "#F2F5F8",
  accent:  "#8B3A1A",
  accentLt:"#F5E8E0",
  gold:    "#6B7A14",
  goldLt:  "#F5F8E0",
  ink:     "#0C1820",
  inkMid:  "#304050",
  inkLt:   "#607080",
  border:  "#C8D4DC",
  stone:   "#F0F4F6",
};

const TOPIC = {
  title:    "日本史③　近代〜現代",
  subtitle: "明治維新・帝国・敗戦・復興——150年で世界を驚かせた国の軌跡",
  period:   "1868年 〜 現代",
  tagline:  "西洋化・帝国主義・戦争・民主主義——100年で4つの体制を経験した世界史的な異例",
};

const TIMELINE = [
  { year: 1868, label: "1868年",     title: "明治維新——「国ごとOSの入れ替え」",   phase: "明治前期", color: C.gold,
    body: "薩長中心の新政府が「王政復古」を宣言。天皇を頂点に据えた近代国家の建設へ。廃藩置県・四民平等・徴兵制・学制——封建制度を根本から解体し西洋型の中央集権国家に作り替えた。まさに「国ごとOSの入れ替え」。" },
  { year: 1877, label: "1877年",     title: "西南戦争——旧体制の最後の抵抗",         phase: "明治前期", color: C.accent,
    body: "西郷隆盛が鹿児島の士族を率いて蜂起。近代的な徴兵軍に敗北。「刀で戦う武士 vs 銃を持つ農民兵」——維新の英雄が維新後の時代に滅ぼされた悲劇。" },
  { year: 1889, label: "1889年",     title: "大日本帝国憲法の発布",               phase: "明治中期", color: C.main,
    body: "プロイセン（ドイツ）をモデルに制定。天皇主権・議会の限定的権限・軍の独立（統帥権）。民主主義的要素を取り込みながら、軍と天皇の権威を温存した「折衷設計」が後の矛盾を生む。" },
  { year: 1894, label: "1894〜1895年", title: "日清戦争——アジアの覇権交代",      phase: "帝国主義", color: C.accent,
    body: "中国（清）に勝利し台湾・遼東半島を獲得（三国干渉で遼東は返還）。アジアで最初に近代化した国として「白人の覇権」に挑む最初の一歩。アジアの植民地に「白人は無敵ではない」という希望を与えた。" },
  { year: 1904, label: "1904〜1905年", title: "日露戦争——白人大国ロシアに勝った衝撃", phase: "帝国主義", color: C.gold,
    body: "ロシアに勝利したことは世界に衝撃を与えた。アジア・アフリカの植民地の人々に「西洋列強は倒せる」という希望を与えた。しかしこの成功体験が軍部の過信を育て40年後の悲劇へつながる。" },
  { year: 1910, label: "1910年",     title: "韓国併合——帝国主義の頂点",            phase: "帝国主義", color: C.accent,
    body: "大韓帝国を植民地化。中国・台湾・朝鮮……日本は西洋列強の帝国主義モデルをそのまま追った。「被害者が加害者になる」という植民地支配の連鎖。" },
  { year: 1923, label: "1923年",     title: "関東大震災——都市の壊滅と暗部",        phase: "大正",     color: C.accent,
    body: "死者・行方不明者約10万5千人。震災直後に「朝鮮人が暴動を起こす」というデマが広まり虐殺事件が起きた。危機が差別と暴力を顕在化させる——社会の平時には隠れているものが緊急時に露わになる。" },
  { year: 1931, label: "1931年",     title: "満州事変——軍部の暴走が始まる",        phase: "昭和戦前", color: C.accent,
    body: "関東軍が独断で満州を占領。政府や天皇の意向を無視した「現地での既成事実化」。組織が統制を失い末端が暴走し始めた転換点。以降、軍部が政府を制御できなくなっていく。" },
  { year: 1941, label: "1941年",     title: "太平洋戦争開戦——無謀な賭け",          phase: "昭和戦中", color: C.accent,
    body: "アメリカへの真珠湾攻撃。石油禁輸で追い詰められた日本の「崖っぷちの決断」。しかし国力差（GDP比約12倍）を分かっていながら開戦した。「負けるとわかっていてなぜ戦ったのか」は今も議論が続く。" },
  { year: 1945, label: "1945年",     title: "敗戦——価値観の全面的な転換",          phase: "昭和戦後", color: C.main,
    body: "広島・長崎への原爆投下・ソ連参戦を経てポツダム宣言受諾。死者約310万人（日本人）。8月15日の玉音放送。「神の国・天皇絶対・武士道」から「民主主義・平和憲法・基本的人権」への価値観の180度転換。" },
  { year: 1946, label: "1946〜1952年", title: "GHQ占領と新憲法——外から与えられた民主主義", phase: "昭和戦後", color: C.main,
    body: "マッカーサー率いるGHQが日本を占領。日本国憲法（1947年）・農地改革・財閥解体・教育改革。「外から与えられた民主主義」が内発的なものになるのか——これは今も続く問い。" },
  { year: 1955, label: "1955〜1973年", title: "高度経済成長——廃墟からの奇跡",     phase: "昭和戦後", color: C.gold,
    body: "年平均10%のGDP成長。1968年には世界第2位の経済大国に。焼け野原から20年でここまで復活した要因：教育水準の高さ・朝鮮戦争特需・政府主導の産業政策・勤勉な労働文化。" },
  { year: 1964, label: "1964年",     title: "東京オリンピック——「復活」の象徴",    phase: "昭和戦後", color: C.gold,
    body: "戦後の復興と近代化を世界に示したオリンピック。新幹線・首都高速・カラーテレビ……インフラが一気に整備された。「もう戦争の国ではない」という自己証明としての意味を持った。" },
  { year: 1989, label: "1989年",     title: "バブル崩壊と「失われた30年」の始まり", phase: "平成",     color: C.accent,
    body: "土地・株式の異常な高騰が崩壊。以降30年以上、日本経済は停滞した。「失われた30年」の要因は複合的——少子高齢化・企業の変革の遅さ・デフレマインド・政治の機能不全。" },
  { year: 2011, label: "2011年",     title: "東日本大震災——現代日本の分岐点",      phase: "平成",     color: C.main,
    body: "死者・行方不明者約2万2千人、福島第一原発事故。「想定外」という言葉が問われた。大組織・官僚制・縦割り構造の限界が露わになる一方、ボランティアや地域コミュニティの力が再評価された。" },
];

const PERSONS = [
  { name: "伊藤博文",   role: "設計者",     period: "1841〜1909", icon: "🏛️", desc: "大日本帝国憲法の起草者。プロイセンをモデルに近代国家の制度を設計した。初代内閣総理大臣。" },
  { name: "福沢諭吉",   role: "啓蒙者",     period: "1835〜1901", icon: "📚", desc: "「天は人の上に人を造らず」——封建的身分制度への挑戦。慶應義塾を創設し「独立自尊」の精神を広めた。" },
  { name: "東郷平八郎", role: "英雄",       period: "1848〜1934", icon: "⚓", desc: "日本海海戦でロシアのバルチック艦隊を撃滅。「T字戦法」で世界的名声を得た海軍の英雄。" },
  { name: "夏目漱石",   role: "観察者",     period: "1867〜1916", icon: "✍️", desc: "「吾輩は猫である」「こころ」。西洋化と日本の伝統の間で引き裂かれた明治知識人の苦悩を描いた。" },
  { name: "昭和天皇",   role: "象徴",       period: "1901〜1989", icon: "👑", desc: "太平洋戦争の開戦・終戦・占領・復興・高度成長・バブルを生きた昭和という時代の象徴的存在。" },
  { name: "吉田茂",     role: "再建者",     period: "1878〜1967", icon: "🕊️", desc: "戦後日本の外交基盤「吉田ドクトリン」を確立。軽武装・経済優先・対米依存という戦後日本の路線を設計した。" },
  { name: "田中角栄",   role: "政治家",     period: "1918〜1993", icon: "🏗️", desc: "「日本列島改造論」で高度成長を牽引した一方、ロッキード事件で失脚。「金権政治」の象徴でもある。" },
];

const STRUCTURE = {
  theme: "「外圧→急速な変革→過適応→破綻→再建」のサイクル",
  body: "日本近代史は「外圧が変革を強制し、急速な適応が新たな矛盾を生む」サイクルを2回繰り返した。ペリー来航→明治維新→帝国主義への過適応→太平洋戦争敗北。GHQ占領→民主化→高度成長→バブル崩壊→停滞。外からの衝撃が変革を生み、変革への過適応が次の危機を準備する。",
  axes: [
    {
      title: "政治体制の変遷",
      color: C.main,
      steps: [
        { label: "明治国家",    period: "1868〜1912年", desc: "天皇主権・立憲君主制・富国強兵" },
        { label: "大正デモクラシー", period: "1912〜1926年", desc: "政党政治・普通選挙・大衆文化の台頭" },
        { label: "軍国主義",    period: "1931〜1945年", desc: "軍部の台頭・ファシズム・総力戦" },
        { label: "民主主義",    period: "1945年〜",    desc: "象徴天皇・平和憲法・議会制民主主義" },
      ],
    },
    {
      title: "経済の軌跡",
      color: C.gold,
      steps: [
        { label: "産業革命期",   period: "明治〜大正", desc: "欧米技術の導入・官営工場・財閥形成" },
        { label: "戦時経済",     period: "昭和戦前",   desc: "軍事優先・統制経済・植民地からの収奪" },
        { label: "高度経済成長", period: "1955〜73年", desc: "年平均10%成長・世界第2位の経済大国" },
        { label: "失われた30年", period: "1990年〜",   desc: "デフレ・少子化・構造改革の遅れ" },
      ],
    },
  ],
};

const CONNECTIONS = [
  { title: "西郷隆盛（コテン）",   arrow: "革命家が革命後の世界に適応できない",   color: C.accent,
    body: "維新の立役者が明治政府に反旗を翻した構造は、フランス革命でロベスピエールが処刑されたパターンと同じ。変革に必要なリーダーシップと、安定に必要なリーダーシップは根本的に違う。" },
  { title: "日露戦争（コテン）",   arrow: "成功体験が次の失敗を準備する",         color: C.gold,
    body: "日露戦争の勝利が「精神力と奇襲で大国に勝てる」という過信を生んだ。同じ戦略で40年後にアメリカに挑んだ。成功体験の分析は「どれだけ運に頼っていたか」まで含めないと危険。" },
  { title: "ヒトラー（コテン）",   arrow: "民主主義が暴走する構造",               color: C.accent,
    body: "ドイツがヴァイマール共和国から独裁へ移行したように、日本も大正デモクラシーから軍国主義へ移行した。民主的な制度があっても、経済危機・ナショナリズム・組織の暴走が重なると崩壊する。" },
  { title: "ケマル・アタテュルク（コテン）", arrow: "外からの近代化の光と影",      color: C.main,
    body: "トルコがオスマン帝国解体後に急速な西洋化を断行したように、日本も明治維新で急速な西洋化を断行した。外から与えられた近代化が内発的なものになるかどうかは100年単位の問い。" },
];

const TALKING_POINTS = [
  { icon: "🏭", title: "日本の「明治維新」は世界史的に見て異例中の異例",
    summary: "植民地化されずに近代化した非西洋国家は日本だけ",
    body: "19世紀にアジア・アフリカ・ラテンアメリカのほとんどが植民地化された。植民地化されずに自力で近代化し、白人大国に勝利したのは日本だけ。なぜ日本だけが可能だったか——識字率の高さ・中央集権の素地（江戸幕府のシステム）・島国という地理的条件が重なった。" },
  { icon: "⚡", title: "「統帥権」が軍の暴走を制度的に許した",
    summary: "憲法が軍を誰の指揮下にも置かなかった",
    body: "大日本帝国憲法では軍の統帥権は天皇に直属し、内閣が関与できなかった。これが「政府は止められない、天皇は動かせない」という制度的な空白を生んだ。軍部が満州事変を起こしても政府が止められなかった理由がここにある。" },
  { icon: "🕊️", title: "「吉田ドクトリン」が現代日本の外交を設計した",
    summary: "軽武装・対米依存・経済優先——戦後日本の基本路線",
    body: "吉田茂は「日本はアメリカの核の傘の下で安全保障を任せ、経済発展に集中する」という戦略を選んだ。この選択が高度成長を可能にした一方で、独自外交の制約にもなった。このジレンマは今日も続いている。" },
  { icon: "📈", title: "高度経済成長は「奇跡」だったのか、「必然」だったのか",
    summary: "廃墟から20年で世界第2位の経済大国になった理由",
    body: "教育水準の高さ（江戸時代の寺子屋文化）・朝鮮戦争特需（アメリカの軍需が需要を生んだ）・政府主導の産業政策（通産省の役割）・農地改革で形成された中産階級の消費……複数の条件が重なった「必然的奇跡」。" },
  { icon: "❓", title: "「負けるとわかっていてなぜ太平洋戦争を始めたのか」",
    summary: "合理的な計算だけでは説明できない歴史の謎",
    body: "開戦時の日米GDPは約1:12。海軍の指導者は「負ける」とわかっていたという記録がある。「負けても戦わなければ国内政治が持たない」「アメリカが本気で反撃するとは思わなかった」「石油禁輸で詰められた崖っぷちの賭け」——複数の動機が重なった悲劇。" },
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
      <div style={{ position: "absolute", left: 18, top: 0, bottom: 0, width: 3, background: `linear-gradient(180deg,${C.gold} 0%,${C.accent} 30%,${C.main} 60%,${C.gold} 100%)`, borderRadius: 2 }} />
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
        <p style={{ margin: 0, fontSize: 13, color: "#C8DCF0", lineHeight: 1.8, fontStyle: "italic" }}>{STRUCTURE.body}</p>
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

export default function DeepJapan3() {
  const [section, setSection] = useState("timeline");
  return (
    <div style={{ fontFamily: "system-ui,sans-serif", background: C.mainBg, minHeight: "100vh", color: C.ink }}>
      <div style={{ background: `linear-gradient(135deg,#080E18 0%,#102030 60%,#1A2A10 100%)`, padding: "32px 24px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 200, height: "100%", background: `repeating-linear-gradient(135deg,transparent,transparent 20px,${C.gold}08 20px,${C.gold}08 40px)`, pointerEvents: "none" }} />
        <div style={{ fontSize: 10, letterSpacing: ".2em", color: C.gold, marginBottom: 6, opacity: 0.9 }}>深掘りシート / 日本史③ 近代〜現代</div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#E8F0F8", margin: "0 0 6px", lineHeight: 1.2 }}>{TOPIC.title}</h1>
        <div style={{ fontSize: 13, color: "#90A8C0", marginBottom: 12, lineHeight: 1.5, fontStyle: "italic" }}>{TOPIC.tagline}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: C.gold + "30", color: "#D0C860" }}>📅 {TOPIC.period}</span>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#ffffff18", color: "#aaaaaa" }}>🎙 コテン＋ Claude補完</span>
        </div>
      </div>
      <div style={{ borderBottom: `1px solid ${C.border}`, background: C.stone, display: "flex", overflowX: "auto" }}>
        {SECTIONS.map(s => (
          <button key={s.id} onClick={() => setSection(s.id)} style={{ fontSize: 12, padding: "10px 16px", border: "none", background: "transparent", cursor: "pointer", whiteSpace: "nowrap", color: section === s.id ? C.main : C.inkLt, fontWeight: section === s.id ? 700 : 400, borderBottom: section === s.id ? `2.5px solid ${C.main}` : "2.5px solid transparent", transition: "all .15s" }}>{s.label}</button>
        ))}
      </div>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 20px 60px" }}>
        {section === "timeline"    && <><SL color={C.inkLt}>1868年 → 現代（{TIMELINE.length}イベント）</SL><Timeline /></>}
        {section === "persons"     && <><SL color={C.inkLt}>主要人物 {PERSONS.length}名</SL><PersonMap /></>}
        {section === "structure"   && <><SL color={C.inkLt}>「外圧→変革→過適応→破綻→再建」のサイクル</SL><StructureAnalysis /></>}
        {section === "connections" && <><SL color={C.inkLt}>他のコテントピックとの接続</SL><ConnectionMap /></>}
        {section === "talking"     && <><SL color={C.inkLt}>話せるポイント {TALKING_POINTS.length}本</SL><TalkingPoints /></>}
      </div>
    </div>
  );
}
