/* Part 6 長文穴埋め（オリジナル 8セット）
   本文の {1}〜{4} が空所。qs[i].n が空所番号。t: 型（sentence = 文挿入）
   ev: 解説で色をつける本文の手がかり */
window.P6 = [
{ id: 'p6-01', lv: 1, kind: 'E-mail',
  text: `To: Martin Cole <mcole@brightmail.com>
From: Customer Service <support@homelineoutfitters.com>
Date: May 12
Subject: Your order #48213

Dear Mr. Cole,

Thank you for your recent order from Homeline Outfitters. We regret to inform you that the oak bookshelf you ordered is currently out of stock. {1}

We expect to receive a new shipment from our manufacturer by May 25. Your bookshelf will be shipped {2} it arrives at our warehouse. {3}, if you would prefer not to wait, you may cancel your order at no charge.

To make up for the delay, we have {4} a 15 percent discount to your next purchase.

Sincerely,
Homeline Outfitters Customer Service`,
  qs: [
    { n: 1, t: 'sentence', c: ['We apologize for any inconvenience this may cause.', 'Our store is located on Main Street.', 'The bookshelf comes in three colors.', 'Please submit your payment by May 15.'], a: 0,
      ev: ['is currently out of stock.'], ex: '直前は「在庫切れ」という悪い知らせ。お詫びの文が自然につながる。在庫がないのに支払いを求める文は合わない。' },
    { n: 2, t: 'conj', c: ['as soon as', 'as well as', 'so that', 'in case'], a: 0,
      ev: ['will be shipped {2} it arrives'], ex: '後ろが「主語＋動詞」なので接続詞。「倉庫に届いたらすぐに発送」→ as soon as。' },
    { n: 3, t: 'conj', c: ['Alternatively', 'Therefore', 'Similarly', 'For example'], a: 0,
      ev: ['if you would prefer not to wait, you may cancel'], ex: '「待って受け取る」に対して「待ちたくなければキャンセルも可」という別の選択肢 → Alternatively（あるいは）。' },
    { n: 4, t: 'verb', c: ['apply', 'applied', 'applying', 'application'], a: 1,
      ev: ['we have {4}'], ex: 'have の後ろで現在完了を作る → 過去分詞 applied。apply A to B（A を B に適用する）。' },
  ],
  ja: '注文した本棚が在庫切れであることの連絡。5月25日までに入荷予定で、届き次第発送。待たずにキャンセルも可能。お詫びに次回15％引き。' },

{ id: 'p6-02', lv: 1, kind: 'Notice',
  text: `NOTICE TO ALL TENANTS

The elevators in the Harbor View Building will be {1} for routine maintenance on Saturday, June 8, from 8:00 A.M. to 4:00 P.M. During this time, tenants will need to use the stairs located at either end of the building. {2}

Deliveries scheduled for that day should be {3} to Friday or Monday if possible. Building management {4} for any inconvenience and appreciates your cooperation.

Questions may be directed to the management office at extension 210.`,
  qs: [
    { n: 1, t: 'vocab', c: ['unavailable', 'unaware', 'unlikely', 'unable'], a: 0,
      ev: ['will need to use the stairs'], ex: '点検の間は階段を使う → エレベーターは「使えない」unavailable。unable は人が主語で「～できない」。' },
    { n: 2, t: 'sentence', c: ['Tenants with mobility concerns may contact the management office for assistance.', 'The building was designed by a famous architect.', 'The parking garage will open next month.', 'Thank you for choosing our moving service.'], a: 0,
      ev: ['tenants will need to use the stairs'], ex: '「階段を使う必要がある」の直後なので、階段が使いにくい人への手助けの案内がつながる。' },
    { n: 3, t: 'pos', c: ['rescheduled', 'rescheduling', 'reschedule', 'reschedules'], a: 0,
      ev: ['should be {3}'], ex: 'should be の後ろで「変更される」という受動態 → 過去分詞 rescheduled。' },
    { n: 4, t: 'verb', c: ['apologizes', 'apologized', 'will be apologizing', 'apologize'], a: 0,
      ev: ['and appreciates'], ex: '主語 Building management は単数。and の後ろの appreciates と形をそろえる → 現在形 apologizes。' },
  ],
  ja: 'ビルの入居者へのお知らせ。6月8日（土）8時〜16時はエレベーター点検で使えない。その日の配達は金曜か月曜へ変更を。問い合わせは内線210。' },

{ id: 'p6-03', lv: 2, kind: 'Article',
  text: `RIVERTON (April 3) — Greenleaf Foods, a Riverton-based producer of organic snacks, announced on Tuesday that it will open a second factory next year. The new facility, {1} will be located in the Westfield Industrial Park, is expected to create about 150 jobs.

Greenleaf's sales have grown {2} since the company was founded in 2015. "Demand for our products has increased every year," said CEO Laura Mendes. "{3}"

Construction is scheduled to begin in July. Once the factory is {4}, Greenleaf plans to add several new products to its line.`,
  qs: [
    { n: 1, t: 'rel', c: ['which', 'where', 'what', 'who'], a: 0,
      ev: ['The new facility, {1} will be located'], ex: 'コンマの後ろで facility（物）を説明し、後ろは主語が欠けている（will be located から始まる）→ which。' },
    { n: 2, t: 'pos', c: ['rapid', 'rapidly', 'rapidity', 'more rapid'], a: 1,
      ev: ['have grown {2}'], ex: '自動詞 have grown を説明する副詞 rapidly。' },
    { n: 3, t: 'sentence', c: ['The new factory will allow us to keep up with that demand.', 'Our office will be closed for the holidays.', 'Many snacks contain too much sugar.', 'We have decided to reduce our workforce.'], a: 0,
      ev: ['Demand for our products has increased every year'], ex: '直前の「需要が毎年増えている」の demand を that demand で受けて、新工場の目的につなげる。人員削減は「150人の雇用」と矛盾する。' },
    { n: 4, t: 'vocab', c: ['operational', 'optional', 'occasional', 'original'], a: 0,
      ev: ['Construction is scheduled to begin', 'Once the factory is {4}'], ex: '工場が完成して「稼働する」→ operational（稼働中の）。' },
  ],
  ja: '有機スナックのグリーンリーフ社が来年第2工場を開く。約150人の雇用。創業以来売上は急成長。7月着工、稼働後に新商品を追加予定。' },

{ id: 'p6-04', lv: 2, kind: 'Memo',
  text: `To: All Staff
From: Kevin Shah, Finance Department
Date: September 2
Subject: New expense reporting system

Starting next Monday, all expense reports must be submitted through ExpensePro, our new online system. The paper forms we have been using {1} no longer be accepted.

ExpensePro allows you to photograph receipts with your phone and attach them directly to your report. {2}, reports will be processed much faster than before.

A training session will be held on Thursday at 3:00 P.M. in Conference Room A. {3} If you are unable to attend, a recorded version will be available on the company intranet.

Please contact me with any questions {4} the new system.`,
  qs: [
    { n: 1, t: 'verb', c: ['will', 'have', 'did', 'were'], a: 0,
      ev: ['Starting next Monday', '{1} no longer be accepted'], ex: '後ろが be（原形）なので助動詞が入る。「来週月曜から」の未来の話 → will。' },
    { n: 2, t: 'conj', c: ['As a result', 'Instead', 'Nevertheless', 'Otherwise'], a: 0,
      ev: ['photograph receipts with your phone', 'processed much faster'], ex: '「スマホで撮って直接添付できる」→ その結果「処理が速くなる」。因果の As a result。' },
    { n: 3, t: 'sentence', c: ['All employees who submit expense reports are encouraged to attend.', 'The conference room has recently been repainted.', 'Receipts should be mailed to the head office.', 'The finance department hired two new accountants.'], a: 0,
      ev: ['A training session will be held', 'If you are unable to attend'], ex: '前は研修の案内、後ろは「出席できない場合は」。間に「出席を勧める」文が入ると流れがつながる。レシート郵送は新システムの内容と矛盾する。' },
    { n: 4, t: 'pos', c: ['regarding', 'regard', 'regarded', 'regards'], a: 0,
      ev: ['questions {4} the new system'], ex: '名詞 questions と the new system をつなぐ前置詞 regarding（～について）。' },
  ],
  ja: '来週月曜から経費報告は新システム ExpensePro で提出。紙は受け付けない。スマホでレシートを撮って添付でき、処理が速くなる。木曜15時に研修、録画もあり。' },

{ id: 'p6-05', lv: 2, kind: 'Advertisement',
  text: `Join Peak Fitness This Month and Save!

For a limited time, new members can join Peak Fitness for only $25 a month. That is 30 percent {1} than our regular rate. Membership includes unlimited access to our gym, swimming pool, and group exercise classes.

{2} Our certified trainers will design a workout plan tailored to your goals and fitness level.

This offer is available only to those who sign up {3} May 31. Visit any of our five locations or register online at www.peakfitness.com. Don't miss this {4} to get in shape!`,
  qs: [
    { n: 1, t: 'comp', c: ['less', 'least', 'little', 'fewer'], a: 0,
      ev: ['{1} than our regular rate'], ex: 'than があるので比較級。金額（量）なので less。fewer は数えられる名詞に使う。' },
    { n: 2, t: 'sentence', c: ['In addition, every new member receives a free session with a personal trainer.', 'The pool will be closed for repairs.', 'Our locations are open on weekdays only.', 'Membership fees will increase next year.'], a: 0,
      ev: ['Our certified trainers will design a workout plan'], ex: '直後の文が「トレーナーが計画を作る」。トレーナーとの無料セッションを紹介する文が入ると、話がつながる。' },
    { n: 3, t: 'conj', c: ['by', 'until', 'within', 'since'], a: 0,
      ev: ['sign up {3} May 31'], ex: '申し込みは1回で終わる動作 →「～までに（期限）」の by。until は継続する動作に使う。' },
    { n: 4, t: 'vocab', c: ['opportunity', 'occupation', 'operation', 'objective'], a: 0,
      ev: ["Don't miss this {4} to get in shape"], ex: '「この機会をお見逃しなく」→ opportunity。opportunity to do（～する機会）。' },
  ],
  ja: 'ジムの入会キャンペーン広告。新規会員は月25ドル（通常の30％引き）。入会者はトレーナーとの無料セッション付き。5月31日までの申し込みが対象。' },

{ id: 'p6-06', lv: 2, kind: 'Letter',
  text: `Dear Ms. Romero,

Thank you for your letter of March 3 regarding your recent stay at the Lakeside Inn. I was sorry to learn that the air conditioning in your room was not working properly. {1}

Our maintenance staff has since inspected and repaired the unit. To prevent similar problems in the future, we {2} all of the air conditioners in the hotel by the end of this month.

As a token of our {3}, I have enclosed a voucher for a free one-night stay. The voucher is valid for one year and can be used at any of our locations.

We hope you will give us another chance to serve you. {4} you need anything during your next visit, please do not hesitate to contact me directly.

Sincerely,
Daniel Kim
General Manager`,
  qs: [
    { n: 1, t: 'sentence', c: ['Please accept my sincere apologies for the discomfort this caused.', 'Our restaurant serves breakfast from 7:00 A.M.', 'We look forward to seeing you at the conference.', 'Your room was upgraded at no extra cost.'], a: 0,
      ev: ['was not working properly.'], ex: '苦情の内容（エアコンの故障）を受けた直後なので、お詫びの文が入る。' },
    { n: 2, t: 'verb', c: ['will inspect', 'inspected', 'have inspected', 'were inspecting'], a: 0,
      ev: ['To prevent similar problems in the future', 'by the end of this month'], ex: '「今後の再発を防ぐため、今月末までに」→ これからの予定なので未来 will inspect。文脈の時制問題は前後の文から判断する。' },
    { n: 3, t: 'vocab', c: ['appreciation', 'appearance', 'admission', 'attendance'], a: 0,
      ev: ['As a token of our {3}'], ex: 'as a token of our appreciation（感謝のしるしとして）は決まった言い方。' },
    { n: 4, t: 'conj', c: ['Should', 'Would', 'Unless', 'Whether'], a: 0,
      ev: ['{4} you need anything'], ex: 'If you should need ～ の倒置。「万一何か必要でしたら」→ Should。手紙・メールの結びの定番。' },
  ],
  ja: 'ホテルの支配人から苦情への返事。部屋のエアコン故障のお詫び。修理済みで、今月末までに全館のエアコンを点検する。お詫びに無料宿泊券を同封。' },

{ id: 'p6-07', lv: 1, kind: 'E-mail',
  text: `To: Aisha Bello
From: Rachel Moore
Date: August 18
Subject: Welcome to Corvan Design

Dear Ms. Bello,

We are pleased to confirm your {1} as a graphic designer at Corvan Design. Your first day will be Monday, September 1.

On that day, please come to the reception desk on the third floor at 9:00 A.M. I will meet you there and show you to your workstation. {2}, you will attend an orientation session with other new employees.

Please bring a form of photo identification and your bank account details {3} we can set up your payroll. {4}

We look forward to working with you.

Best regards,
Rachel Moore
Human Resources Manager`,
  qs: [
    { n: 1, t: 'pos', c: ['appoint', 'appointed', 'appointment', 'appointing'], a: 2,
      ev: ['your {1} as a graphic designer'], ex: '所有格 your の後ろは名詞 appointment（任命・採用）。' },
    { n: 2, t: 'conj', c: ['Afterward', 'Otherwise', 'However', 'Instead'], a: 0,
      ev: ['show you to your workstation', 'you will attend an orientation session'], ex: '「席に案内する」→ その後で「オリエンテーションに参加」。時間の順を表す Afterward（その後）。' },
    { n: 3, t: 'conj', c: ['so that', 'even if', 'as though', 'in order'], a: 0,
      ev: ['{3} we can set up your payroll'], ex: '「給与の手続きができるように」→ 目的の so that ＋主語＋can。in order なら to が必要。' },
    { n: 4, t: 'sentence', c: ['If you have any questions before your start date, feel free to contact me.', 'The position has been filled by another candidate.', 'Our design team won an award in 2019.', 'Please return the company laptop on your last day.'], a: 0,
      ev: ['We look forward to working with you.'], ex: '入社前の案内メールの結び。質問を受け付ける一文が自然。「別の人に決まった」は採用確認と矛盾する。' },
  ],
  ja: '採用確定と初日の案内。9月1日9時に3階受付へ。席に案内した後オリエンテーション。給与手続きのため写真付き身分証と口座情報を持参。' },

{ id: 'p6-08', lv: 1, kind: 'Announcement',
  text: `Westbrook Public Library Announces Summer Reading Program

The Westbrook Public Library is excited to announce that its annual Summer Reading Program will begin on June 15. The program is open to readers of all ages and is free of {1}.

Participants who read at least ten books by August 15 will receive a certificate and a coupon for a local bookstore. {2} Last year, more than 600 residents took part.

This year, the library {3} several special events, including author talks and a book swap. A full schedule is available at the front desk and on the library's Web site.

To sign up, simply visit the library and fill out a short registration form. {4} must register in person.`,
  qs: [
    { n: 1, t: 'vocab', c: ['charge', 'change', 'chance', 'choice'], a: 0,
      ev: ['free of {1}'], ex: 'free of charge（無料で）は決まった言い方。' },
    { n: 2, t: 'sentence', c: ['The program has grown in popularity every year.', 'The library will close early on Fridays.', 'Books must be returned within two weeks.', 'Bookstores in the area are struggling.'], a: 0,
      ev: ['Last year, more than 600 residents took part.'], ex: '直後に「昨年は600人以上が参加」と人気の具体例が続く。「年々人気が高まっている」が前置きになる。' },
    { n: 3, t: 'verb', c: ['will also host', 'hosted', 'has hosted', 'was hosting'], a: 0,
      ev: ['will begin on June 15', 'This year'], ex: 'プログラムはこれから始まる（will begin）。今年これから開く催し → 未来 will also host。' },
    { n: 4, t: 'pos', c: ['Participants', 'Participate', 'Participation', 'Participated'], a: 0,
      ev: ['{4} must register in person'], ex: '動詞 must register の主語で、登録するのは「人」→ Participants（参加者）。' },
  ],
  ja: '図書館の夏の読書プログラムのお知らせ。6月15日開始、誰でも無料。8月15日までに10冊読むと修了証と書店のクーポン。今年は作家の講演なども開催。' },
];
