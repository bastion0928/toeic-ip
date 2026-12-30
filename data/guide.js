/* 解き方のコツ（アプリ内の「コツ」ページ） */
window.P5_TIPS = {
  pos: { spot: '選択肢が同じ語のいろいろな形（impress / impressive / impressively）', how: '空所の前後1〜2語だけを見る。a / the / 所有格 と名詞の間 → 形容詞。名詞の前後に何もない主語・目的語の場所 → 名詞。文の要素がそろっている所 → 副詞。', trap: '名詞が2つあるとき（representative / representatives、effect / effectiveness）は、動詞の形や意味まで確かめる。-ly でも形容詞の語（timely, friendly, costly）がある。' },
  verb: { spot: '選択肢が同じ動詞のいろいろな形（will be sent / sent / sending）', how: '①主語と数（単数・複数）②能動か受動か（後ろに目的語があるか）③時を表す語（yesterday, since, by the time, so far）の順に見る。', trap: 'Each of + 複数名詞 は単数。neither A nor B は B に合わせる。if / when の中は未来でも現在形。require / suggest that の後ろは原形。' },
  conj: { spot: '選択肢が because / because of / despite / although のような「つなぐ語」', how: '空所の後ろが「主語＋動詞」なら接続詞、名詞だけなら前置詞。セミコロン（;）の後ろは however / moreover などの副詞。形で2つに絞ってから意味で選ぶ。', trap: 'during（前置詞）と while（接続詞）、by（期限）と until（継続）、for（期間の長さ）と since（起点）。' },
  pron: { spot: '選択肢が he / his / him / himself', how: '名詞の前 → 所有格。動詞・前置詞の後ろ → 目的格。文がそろっていて「自分で」→ 再帰代名詞。', trap: '比べる対象をくり返さずに言う that / those（＋of ～）。Each は単数、Both は複数。' },
  rel: { spot: '選択肢が who / whom / whose / which / where / what', how: '空所の後ろに何が欠けているかを見る。主語がない → who / which / that。目的語がない → whom / which。名詞が直後にある → whose。欠けがない → where / when / how / whether。', trap: 'コンマの後ろには that を使えない。先行詞が場所でも、主語が欠けていれば where ではなく which / that。' },
  comp: { spot: '選択肢が more / most / much / as など比較の形', how: 'than があれば比較級、the ＋範囲（of all, in the department）なら最上級、as ～ as なら原級。', trap: '比較級を強めるのは much / far（very は不可）。量は less、数は fewer。' },
  usage: { spot: '選択肢が前置詞だけ（for / to / with / on）', how: '空所の前の語とのセットで決まる（responsible for, refrain from, regardless of）。訳さずにセットを思い出す。', trap: 'arrive at / in（arrive to は不可）、apologize for、admission to。' },
  vocab: { spot: '選択肢が意味の違う同じ品詞の語', how: '文全体の意味が必要。まず空所の前後の語との組み合わせ（reserve a room, wide range of）を探す。組み合わせで決まらなければ文の意味で選ぶ。', trap: '形が似た語（reserve / preserve / deserve）。自動詞は受動態にできない（appear, arrive）。' },
};

window.GUIDE = [
{ title: 'IPテスト（オンライン）の形式と時間配分', html: `
<ul>
<li>全部で90問・約1時間。リスニング45問（約25分）、リーディング45問（37分）。</li>
<li>各セクションの<b>前半（UNIT ONE）25問は全員共通</b>。その正誤で<b>後半（UNIT TWO）20問</b>の問題が変わる。</li>
<li>リーディングは <b>UNIT ONE 約23分</b> と <b>UNIT TWO 約14分</b> に分かれ、<b>余った時間は持ち越せない</b>。UNIT TWO に進むと UNIT ONE には戻れない。</li>
<li>リーディングの内訳：UNIT ONE は Part 5 が5問・Part 6 が4問・Part 7 が16問。UNIT TWO は Part 5 が7問・Part 6 が4問・Part 7 が9問。</li>
</ul>
<div class="tip">45問のうち Part 7（読解）が25問。800点には「Part 5 を速く解いて、読解に時間を回す」ことが大切。</div>
<h3>時間配分の目安</h3>
<ul>
<li>UNIT ONE（23分）：穴埋め9問を約4分、読解16問を約16分、見直し約3分。</li>
<li>UNIT TWO（14分）：穴埋め11問を約5分、読解9問を約9分。</li>
<li>前半を急いで雑に解くと、後半がやさしい問題になり高い点が出にくいと考えられている。前半は1問ずつ確実に。</li>
<li>本番はPCの画面で解く。このアプリもPCのブラウザで開けるので、直前はPCで模試をする。</li>
</ul>
<p class="small sub">出典：<a href="https://momiji.hiroshima-u.ac.jp/momiji-top/learning/cf7cbedb1193e31760fe1d871a787e74e329b678.pdf" target="_blank" rel="noopener">IIBCの資料をもとにした大学の受験のしおり（広島大学）</a>、時間配分は <a href="https://eigohero.com/toeic-ip-online-taisaku/" target="_blank" rel="noopener">EigoHERO</a> の目安。団体から届く案内で最新の条件を確認すること。</p>` },

{ title: 'Part 5：まず選択肢を見て「型」を決める', html: `
<p>Part 5 は<b>問題文を全部読む前に、選択肢を3秒見て型を決める</b>のが速く解く基本。型によって見る場所が変わる。</p>
<ul>
<li><b>品詞・動詞の形・代名詞・関係詞・比較</b>：空所の前後だけで解けることが多い（10秒以内）。</li>
<li><b>前置詞・接続詞</b>：空所の後ろが「主語＋動詞」か「名詞だけ」かを見る。</li>
<li><b>語彙</b>：文の意味が必要。分からなければ20秒で見切って次へ。</li>
</ul>
<div class="tip">アプリの「型あて」で、選択肢だけを見て型を当てる練習ができる。</div>
<p>目安は<b>1問20秒</b>。迷ったら勘で選んで進み、Part 7 の時間を守る。</p>` },

{ title: 'Part 5：型ごとの解き方', html: '__P5_TIPS__' },

{ title: 'Part 6：文脈で決まる問題に注意', html: `
<ul>
<li>1つの文書に4問。<b>3問は語句、1問は文を入れる問題</b>。</li>
<li>Part 5 と同じ形の問題でも、<b>前後の文を見ないと決まらない</b>ことがある。特に動詞の時制（これからの予定か、もう終わったことか）と、つなぎの言葉（However / As a result / Alternatively）。</li>
<li>文を入れる問題は、<b>直前・直後の文とのつながり</b>で選ぶ。代名詞（it, they, this）が何を指すか、話題が続いているかを確かめる。本文の内容と矛盾する文はすぐ消せる。</li>
<li>目安は1セット約2分。</li>
</ul>` },

{ title: 'Part 7：設問の型と、答えのある場所', html: `
<p><b>先に設問を読み、何を探すか決めてから本文を読む</b>。1問1分が目安。</p>
<ul>
<li><b>目的・主題</b>（What is the purpose / mainly about）：最初の段落と件名。メールなら However や I am writing to の後ろ。</li>
<li><b>詳細</b>（What / When / How）：設問の固有名詞・数字を本文から探す。</li>
<li><b>NOT問題</b>（What is NOT ～）：選択肢を1つずつ本文と照らして消す。時間がかかるので後回しにしてよい。</li>
<li><b>推測</b>（suggested / implied / most likely）：本文に書いてあることを少しだけ言い換えたもの。書いていないことを想像しすぎない。</li>
<li><b>意図問題</b>（what does X mean when he writes "～"）：その発言の<b>直前のメッセージ</b>を見る。</li>
<li><b>文挿入</b>（[1]〜[4]）：入れる文の this / these / it / also などが指すものを探す。</li>
<li><b>同義語</b>（closest in meaning to）：辞書の意味ではなく、その文の中での意味（cover the cost → pay for）。</li>
<li><b>複数の文書</b>：1つの文書だけで答えが出ない設問が必ずある。人数・日付・料金など、表とメールの条件を組み合わせる。</li>
</ul>
<div class="tip">正解は本文の言葉をそのまま使わず、<b>言い換え</b>ていることが多い（over 20 years → more than two decades）。本文と同じ単語が入った選択肢は、ひっかけのことがある。</div>` },

{ title: 'リスニング Part 2：最初の1語と、ひっかけ', html: `
<ul>
<li><b>最初の1語（Where / When / Who / Why / How）を必ず聞き取る</b>。WH疑問文に Yes / No では答えない。</li>
<li>Why don't we ～? は理由ではなく<b>提案</b>（～しませんか）。Because で答える選択肢はひっかけ。</li>
<li>質問と<b>同じ単語・似た音</b>（contract と contractor、meeting と meet）が入った選択肢は、ひっかけのことが多い。</li>
<li><b>間接的な応答</b>が正解になる：「まだ決まっていない」「〇〇に聞いて」「確認します」と、質問で返す形。800点を狙うなら、このタイプを確実に取る。</li>
<li>否定疑問文（Isn't ～?）と付加疑問文（～, isn't it?）は、not を無視して普通の疑問文として考える。</li>
</ul>` },

{ title: 'リスニング Part 3・4：先読みと言い換え', html: `
<ul>
<li>音声が始まる前に<b>3問の設問を先に読む</b>。誰が（man / woman）何を聞かれているかに印をつけるつもりで。</li>
<li>答えはだいたい<b>設問の順番に</b>出てくる。1問目は最初の発言、3問目は最後の発言にあることが多い。</li>
<li>正解の選択肢は<b>言い換え</b>になっていることが多い（book a table → make a reservation、coffee → refreshments）。</li>
<li>3人の会話では、<b>誰が何をするか</b>を取り違えやすい。</li>
<li>図表問題（Look at the graphic）は、音声では「すぐ上の階」「3番目に多い」など<b>図と組み合わせないと答えにならない言い方</b>をする。</li>
<li>意図問題は、その発言の<b>直前の内容</b>で判断する。</li>
</ul>` },

{ title: '700点から800点へ：このアプリの使い方（提案）', html: `
<ul>
<li><b>毎日（10〜15分）</b>：Part 5 スピード10問 ＋ 復習。1問20秒を守れるようにする。遅い型・間違えやすい型は「記録」で確認できる。</li>
<li><b>週3〜4回</b>：Part 7 を1〜2セット。答えたら必ず色のついた根拠を見て、「どこを読めば解けたか」を確かめる。</li>
<li><b>週2〜3回</b>：リスニング Part 2 を10問、Part 3・4 を1〜2セット。答え合わせの後にスクリプトを見て、聞き取れなかった文をもう一度再生する。</li>
<li><b>週1回</b>：IP形式の模試（リーディング25問23分＋20問14分）で時間配分を練習する。</li>
</ul>
<p class="small sub">問題はすべてこのアプリのためのオリジナル。本番の形式に慣れるには、IIBC の公式問題集もあわせて使うとよい。</p>` },
];
