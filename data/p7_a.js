/* Part 7 読解：1つの文書（オリジナル 13セット）
   qt: 設問の型 / ev: 根拠として色をつける本文の部分 */
window.P7 = (window.P7 || []).concat([
{ id: 'p7-01', lv: 1, kind: 'single',
  docs: [{ label: 'Text-message chain', text: `Laura Kim [10:12 A.M.]
Hi, Tom. I'm at the print shop picking up the brochures for tomorrow's trade show. They only have 300 ready. We ordered 500.

Tom Becker [10:14 A.M.]
That's a problem. We'll need all of them on the first day.

Laura Kim [10:15 A.M.]
The manager says the rest will be ready by 4 P.M. today.

Tom Becker [10:16 A.M.]
I can live with that. Could you take the 300 to the convention center now? I'll pick up the rest on my way home.` }],
  qs: [
    { q: 'Why did Ms. Kim write to Mr. Becker?', qt: 'main',
      c: ['To report a problem with an order', 'To ask for directions to a print shop', 'To suggest changing the design of a brochure', 'To confirm the date of a trade show'], a: 0,
      ev: ['They only have 300 ready. We ordered 500.'], ex: '500部注文したのに300部しかできていない → 注文の問題を知らせている。目的は最初のメッセージに出ることが多い。' },
    { q: 'At 10:16 A.M., what does Mr. Becker most likely mean when he writes, "I can live with that"?', qt: 'intent',
      c: ['He accepts the new pickup time.', 'He wants to cancel the order.', 'He plans to move closer to the office.', 'He thinks the price is reasonable.'], a: 0,
      ev: ['the rest will be ready by 4 P.M. today.'], ex: '意図問題は直前の発言を見る。「残りは今日の16時にできる」に対して「それなら大丈夫」→ 受け取り時間を受け入れた。live の「住む」につられない。' },
  ],
  ja: '展示会用パンフレットが300部しかできていない。残りは16時に完成。ベッカーさんは了承し、300部を会場へ運ぶよう頼み、残りは帰りに自分で取りに行く。' },

{ id: 'p7-02', lv: 1, kind: 'single',
  docs: [{ label: 'Advertisement', text: `Clearview Window Cleaning
Serving the Dayton area for over 20 years

• Residential and commercial buildings
• Interior and exterior windows
• Fully insured, experienced staff

Spring Special: Book any service before April 30 and receive 20% off your first cleaning. Customers who sign up for monthly service will also receive a free gutter cleaning.

Call 555-0148 for a free estimate. Please note that we do not offer services on Sundays.` }],
  qs: [
    { q: 'What is indicated about Clearview Window Cleaning?', qt: 'detail',
      c: ['It has been in business for more than two decades.', 'It cleans homes only.', 'It recently moved to Dayton.', 'It is hiring new staff.'], a: 0,
      ev: ['Serving the Dayton area for over 20 years'], ex: 'over 20 years が more than two decades（20年以上）に言い換えられている。本文の語句がそのまま選択肢に出ることは少ない。' },
    { q: 'How can customers receive a free gutter cleaning?', qt: 'detail',
      c: ['By booking before April 30', 'By signing up for monthly service', 'By referring a friend', 'By paying in advance'], a: 1,
      ev: ['Customers who sign up for monthly service will also receive a free gutter cleaning.'], ex: '4月30日までの予約でもらえるのは「初回20％引き」。雨どい掃除が無料になるのは毎月契約の場合。条件と特典の組み合わせを取り違えない。' },
    { q: 'When is the business closed?', qt: 'detail',
      c: ['On Saturdays', 'On Sundays', 'On national holidays', 'In April'], a: 1,
      ev: ['we do not offer services on Sundays'], ex: '最後の注意書き。広告の「Please note」の後ろは設問になりやすい。' },
  ],
  ja: '窓掃除業者の広告。20年以上の実績、住宅と事業用。4月30日までの予約で初回20％引き、毎月契約なら雨どい掃除無料。日曜は休み。' },

{ id: 'p7-03', lv: 1, kind: 'single',
  docs: [{ label: 'E-mail', text: `To: All Employees
From: Facilities Department
Date: October 7
Subject: Parking lot resurfacing

Please be aware that the north parking lot will be closed from October 14 to October 18 while it is being resurfaced. During this period, employees may park in the south lot or at the Green Street garage. The company will cover the cost of parking at the garage; simply show your employee ID card to the attendant when you leave.

Because the south lot fills quickly, we encourage employees to carpool or take public transportation if possible. The north lot is expected to reopen on the morning of October 19. We apologize for any inconvenience and thank you for your patience.` }],
  qs: [
    { q: 'What is the purpose of the e-mail?', qt: 'main',
      c: ['To announce a temporary closure', 'To introduce a new parking fee', 'To request volunteers for a project', 'To explain a change in office hours'], a: 0,
      ev: ['the north parking lot will be closed from October 14 to October 18'], ex: '件名と最初の文で目的がわかる。期間つきの閉鎖 → temporary closure。' },
    { q: 'What are employees asked to do at the garage?', qt: 'detail',
      c: ['Pay a reduced fee', 'Present an identification card', 'Park on the top floor', 'Arrive before 8:00 A.M.'], a: 1,
      ev: ['simply show your employee ID card to the attendant'], ex: 'show your employee ID card → present an identification card と言い換え。' },
    { q: 'The word "cover" in paragraph 1 is closest in meaning to', qt: 'synonym',
      c: ['hide', 'pay for', 'report on', 'protect'], a: 1,
      ev: ['The company will cover the cost of parking'], ex: 'cover the cost で「費用を負担する」。同義語問題は、その単語の一般的な意味ではなく、文の中での意味で選ぶ。' },
  ],
  ja: '北駐車場が10月14〜18日に舗装工事で閉鎖。南駐車場かグリーン通りの立体駐車場を使える。立体駐車場の料金は会社負担で、出るときに社員証を見せる。' },

{ id: 'p7-04', lv: 2, kind: 'single',
  docs: [{ label: 'Article', text: `Local Bakery Expands Online

SPRINGFIELD — Miller's Bakery, a family-owned business on Elm Street, has launched an online ordering service. Customers can now order cakes, bread, and pastries through the bakery's Web site and pick them up at the store or have them delivered. — [1] —

"Many of our regular customers asked for this," said owner Grace Miller. "They love our bread, but they don't always have time to wait in line in the morning." — [2] —

Ms. Miller's grandfather opened the bakery in 1968. Since then, it has become one of the most popular shops in the neighborhood. — [3] — The bakery now employs 25 people, and Ms. Miller plans to hire five more to handle online orders.

Delivery is currently available only within the city limits, but the bakery hopes to expand the service to nearby towns next year. — [4] —` }],
  qs: [
    { q: 'What is the article mainly about?', qt: 'main',
      c: ['A new service offered by a business', 'The history of a neighborhood', 'A recipe for a popular bread', 'The opening of a second store'], a: 0,
      ev: ['has launched an online ordering service'], ex: '記事の主題は最初の段落。オンライン注文を始めた → 新しいサービス。' },
    { q: 'According to Ms. Miller, why did the bakery start the service?', qt: 'detail',
      c: ['To reduce costs', 'Because customers requested it', 'Because a competitor did the same', 'To attract tourists'], a: 1,
      ev: ['Many of our regular customers asked for this'], ex: 'asked for this → requested it の言い換え。' },
    { q: 'What is NOT mentioned about Miller\'s Bakery?', qt: 'not',
      c: ["It was founded by Ms. Miller's grandfather.", 'It plans to hire more employees.', 'It currently delivers to nearby towns.', 'It sells cakes and pastries.'], a: 2,
      ev: ['Delivery is currently available only within the city limits', "Ms. Miller's grandfather opened the bakery in 1968", 'plans to hire five more', 'cakes, bread, and pastries'], ex: 'NOT問題は、選択肢を1つずつ本文と照らし合わせて消す。近隣の町への配達は「来年の希望」で、今はしていない。' },
    { q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n"Its sourdough bread, made from a family recipe, has won several regional awards."', qt: 'insert',
      c: ['[1]', '[2]', '[3]', '[4]'], a: 2,
      ev: ['one of the most popular shops in the neighborhood'], ex: 'Its は店を指し、family recipe（家族のレシピ）は祖父の創業の話とつながる。「近所で最も人気の店」の後に、人気の理由として受賞歴が続く。' },
  ],
  ja: 'ミラーズ・ベーカリーがオンライン注文を開始。常連客の要望から。1968年に祖父が創業し、近所で人気の店。従業員25人、さらに5人採用予定。配達は今は市内のみ。' },

{ id: 'p7-05', lv: 1, kind: 'single',
  docs: [{ label: 'Invoice', text: `INVOICE
Brightway Office Supplies
Invoice No. 7735 / Date: March 3
Bill to: Harlow Accounting, 52 Pine Avenue

| Item | Quantity | Unit price | Total
| Printer paper (box) | 10 | $28.00 | $280.00
| Black ink cartridge | 6 | $35.00 | $210.00
| Desk organizer | 4 | $15.00 | $60.00

Subtotal: $550.00
Delivery: Free (orders over $500)
Total due: $550.00

Payment is due within 30 days. A 2% discount applies to payments made within 10 days of the invoice date.` }],
  qs: [
    { q: 'Why was delivery free?', qt: 'detail',
      c: ['The customer has a membership.', 'The order exceeded a certain amount.', 'The items were picked up.', 'It was a promotional month.'], a: 1,
      ev: ['Free (orders over $500)'], ex: '小計550ドルで、500ドルを超えた注文は配送無料 → ある金額を超えた。' },
    { q: 'What is suggested about Harlow Accounting?', qt: 'infer',
      c: ['It can receive a discount by paying by March 13.', 'It ordered more ink cartridges than boxes of paper.', 'It has already paid the invoice.', 'It is located next to Brightway Office Supplies.'], a: 0,
      ev: ['A 2% discount applies to payments made within 10 days of the invoice date.', 'Date: March 3'], ex: '請求日3月3日から10日以内（3月13日まで）に払えば2％引き。日付の計算が必要な推測問題。' },
  ],
  ja: '事務用品の請求書。用紙10箱・インク6個・整理用品4個で550ドル。500ドル超で配送無料。支払いは30日以内、請求日から10日以内なら2％引き。' },

{ id: 'p7-06', lv: 2, kind: 'single',
  docs: [{ label: 'Online chat discussion', text: `Sara Lin [2:03 P.M.]: Hi team. The client from Hanover Motors wants to move Thursday's meeting to Wednesday afternoon. Does that work for everyone?
Mike Owens [2:05 P.M.]: I'm visiting the Austin office on Wednesday. I won't be back until Thursday morning.
Priya Nair [2:06 P.M.]: I'm free after 1:00 P.M. on Wednesday.
Sara Lin [2:08 P.M.]: Mike, could you join by video call?
Mike Owens [2:09 P.M.]: Sure thing. I'll just need the slides ahead of time.
Priya Nair [2:10 P.M.]: I'll send them to you tonight. I'm finishing the last section now.
Sara Lin [2:12 P.M.]: Great. I'll tell the client 2:00 P.M. on Wednesday works for us.` }],
  qs: [
    { q: 'What is the main topic of the discussion?', qt: 'main',
      c: ['Rescheduling a meeting', 'Hiring a new client manager', 'Planning a trip to Austin', 'Choosing a video call service'], a: 0,
      ev: ["wants to move Thursday's meeting to Wednesday afternoon"], ex: '木曜の会議を水曜に移したい → 日程の変更（reschedule）。' },
    { q: 'At 2:09 P.M., what does Mr. Owens mean when he writes, "Sure thing"?', qt: 'intent',
      c: ['He will take part in the meeting remotely.', 'He will return early from Austin.', 'He is sure the client will agree.', 'He will prepare the slides himself.'], a: 0,
      ev: ['could you join by video call?'], ex: '直前の「ビデオ通話で参加できる？」への返事。by video call → remotely（離れた場所から）の言い換え。' },
    { q: 'What will Ms. Nair most likely do tonight?', qt: 'infer',
      c: ['Call the client', 'Send a presentation to a coworker', 'Travel to Austin', 'Book a meeting room'], a: 1,
      ev: ["I'll send them to you tonight."], ex: 'them はスライド。同僚のオーエンスさんに送る。slides → presentation の言い換え。' },
  ],
  ja: '顧客が木曜の会議を水曜午後に移したい。オーエンスさんは水曜はオースティンにいるのでビデオで参加し、事前にスライドが欲しい。ネアさんが今夜送る。水曜14時に決定。' },

{ id: 'p7-07', lv: 2, kind: 'single',
  docs: [{ label: 'Letter', text: `Dear Mr. Alvarez,

Thank you for applying for the position of sales associate at Northgate Electronics. We were impressed by your background in retail and would like to invite you for an interview.

The interview will take place on Friday, June 6, at 10:00 A.M. at our Main Street store. It will last approximately one hour and will include a short product demonstration, in which you will explain the features of one of our laptops to an interviewer playing the role of a customer. Please bring two copies of your résumé, a list of three references, and copies of any sales certificates you hold.

If this time is not convenient, please call me at 555-0192 by Wednesday so that we can arrange another time. Note that the store's staff entrance is located at the back of the building.

Sincerely,
Helen Carter
Store Manager` }],
  qs: [
    { q: 'Why was the letter sent?', qt: 'main',
      c: ['To schedule an interview', 'To offer a job', 'To request a product return', 'To announce a store opening'], a: 0,
      ev: ['would like to invite you for an interview'], ex: '面接への招待。まだ採用（offer a job）ではない点に注意。' },
    { q: 'What will Mr. Alvarez be asked to do during the interview?', qt: 'detail',
      c: ['Repair a laptop', 'Take a written test', 'Present a product to a mock customer', 'Give a tour of the store'], a: 2,
      ev: ['you will explain the features of one of our laptops to an interviewer playing the role of a customer'], ex: '「客役の面接官に製品の特徴を説明」→ 模擬の客（mock customer）に製品を紹介。' },
    { q: 'What is Mr. Alvarez NOT asked to bring?', qt: 'not',
      c: ['Copies of his résumé', 'A list of references', 'A form of photo identification', 'Copies of certificates'], a: 2,
      ev: ['two copies of your résumé, a list of three references, and copies of any sales certificates you hold'], ex: '持ち物は履歴書・推薦者の一覧・資格証の写しの3つ。写真付き身分証は書かれていない。' },
    { q: 'The word "arrange" in paragraph 3 is closest in meaning to', qt: 'synonym',
      c: ['set up', 'decorate', 'put in order', 'adapt'], a: 0,
      ev: ['so that we can arrange another time'], ex: 'arrange another time で「別の日時を設定する」→ set up。「並べる（put in order）」という意味もあるが、この文では合わない。' },
  ],
  ja: '販売員への応募者に面接の案内。6月6日（金）10時、約1時間で、客役にノートパソコンを説明する実演あり。持ち物は履歴書2部・推薦者3名の一覧・資格の写し。都合が悪ければ水曜までに電話。' },

{ id: 'p7-08', lv: 1, kind: 'single',
  docs: [{ label: 'Customer review', text: `Rating: 4 out of 5
Product: Voyager 3 Carry-On Suitcase
Reviewer: J. Patel

I bought this suitcase for a two-week business trip to Europe, and it performed well. It fits in the overhead bin on every airline I flew, and the wheels roll smoothly even on uneven streets. The front pocket is perfect for a laptop and travel documents.

My only complaint is the color. I ordered the navy model, but the one I received looks almost black. I contacted customer service, and they offered to exchange it, but I decided to keep it because I needed it right away.

Overall, I'd recommend the Voyager 3 to anyone who travels frequently.` }],
  qs: [
    { q: 'Why did Mr. Patel buy the suitcase?', qt: 'detail',
      c: ['For a business trip', 'As a gift', 'For a family vacation', 'To replace a damaged bag'], a: 0,
      ev: ['for a two-week business trip to Europe'], ex: '最初の文に目的がある。' },
    { q: 'What problem did Mr. Patel have?', qt: 'detail',
      c: ['The wheels were damaged.', 'It was too large for overhead bins.', 'The color was different from what he expected.', 'It arrived late.'], a: 2,
      ev: ['I ordered the navy model, but the one I received looks almost black.'], ex: '紺を注文したのにほぼ黒 → 思っていた色と違う。My only complaint（唯一の不満）の後ろを見る。' },
    { q: 'What is indicated about the company\'s customer service?', qt: 'detail',
      c: ['It offered a replacement.', 'It did not respond.', 'It charged a fee for exchanges.', 'It is open 24 hours.'], a: 0,
      ev: ['they offered to exchange it'], ex: 'offered to exchange → offered a replacement（交換品を申し出た）。' },
  ],
  ja: 'スーツケースのレビュー。2週間の欧州出張で使い、機内持ち込みもでき、車輪も快適。不満は色で、紺のはずがほぼ黒。交換を提案されたが、すぐ必要だったのでそのまま使った。' },

{ id: 'p7-09', lv: 2, kind: 'single',
  docs: [{ label: 'Article', text: `Hollis Airlines to Add Routes

DENVER (May 2) — Hollis Airlines announced yesterday that it will begin offering direct flights from Denver to three new destinations this fall: Boise, Tucson, and Omaha. — [1] — The flights will be operated using the airline's new fleet of smaller, fuel-efficient jets.

"These cities have been underserved by direct flights," said Hollis spokesperson Ben Ortiz. "Travelers there have had to connect through larger airports, which adds time to their journey." — [2] —

The airline will celebrate the launch with introductory fares as low as $59 one way. — [3] — Tickets go on sale on June 1 through the airline's Web site and mobile app.

Hollis Airlines, founded in 2004, currently serves 42 cities in North America. — [4] —` }],
  qs: [
    { q: 'What is the article mainly about?', qt: 'main',
      c: ["An airline's new routes", 'The merger of two airlines', 'Delays at an airport', 'A change in baggage rules'], a: 0,
      ev: ['it will begin offering direct flights from Denver to three new destinations'], ex: '見出しと最初の文。新しい行き先への直行便 → 新路線。' },
    { q: 'According to Mr. Ortiz, what is a problem for travelers in the new destination cities?', qt: 'detail',
      c: ['High ticket prices', 'Having to change planes', 'Limited parking at airports', 'Frequent flight cancellations'], a: 1,
      ev: ['Travelers there have had to connect through larger airports'], ex: 'connect through larger airports（大きな空港で乗り継ぐ）→ change planes の言い換え。' },
    { q: 'How can travelers purchase tickets?', qt: 'detail',
      c: ['Only at airport counters', 'Through travel agencies', 'Online or with a mobile app', 'By phone'], a: 2,
      ev: ["through the airline's Web site and mobile app"], ex: 'Web site → Online の言い換え。' },
    { q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n"These special prices will be available for flights taken before December 15."', qt: 'insert',
      c: ['[1]', '[2]', '[3]', '[4]'], a: 2,
      ev: ['introductory fares as low as $59 one way'], ex: 'These special prices が指すものが直前に必要。「記念の運賃59ドルから」の直後の [3]。文挿入は、指示語（these, this, such）や代名詞が指すものを探す。' },
  ],
  ja: 'ホリス航空が秋からデンバー発の直行便3路線を開設。これらの都市は直行便が少なく乗り継ぎが必要だった。記念運賃は片道59ドルから、6月1日にサイトとアプリで発売。' },

{ id: 'p7-10', lv: 1, kind: 'single',
  docs: [{ label: 'Notice', text: `ATTENTION SHOPPERS

The Westfield Mall food court is being renovated and will be closed from July 1 to July 31.

During this time, a temporary dining area with limited seating will be available on the second floor, near the cinema entrance. Several food court restaurants will continue to serve customers from food carts in this area.

We appreciate your understanding. The renovated food court will feature twice as many seats and five new restaurants.` }],
  qs: [
    { q: 'Where is the notice most likely posted?', qt: 'infer',
      c: ['At a shopping mall', 'In a cinema', 'In a restaurant kitchen', 'In an office building'], a: 0,
      ev: ['ATTENTION SHOPPERS', 'The Westfield Mall food court'], ex: 'Shoppers（買い物客）への呼びかけで、Mall のフードコート → ショッピングモール。' },
    { q: 'What is suggested about the renovated food court?', qt: 'infer',
      c: ['It will be larger than before.', 'It will be on the second floor.', 'It will close earlier in the evening.', 'It will offer free meals.'], a: 0,
      ev: ['twice as many seats and five new restaurants'], ex: '席が2倍、店が5つ増える → 以前より大きくなる。2階にあるのは「仮の」飲食スペース。' },
  ],
  ja: 'モールのフードコートが7月中は改装で閉鎖。2階の映画館入口近くに仮の飲食スペース。改装後は席が2倍、新しい店が5つ。' },

{ id: 'p7-11', lv: 2, kind: 'single',
  docs: [{ label: 'Memo', text: `MEMO
To: Sales Staff
From: Olivia Grant, Sales Director
Re: Product training schedule

Our new line of wireless headphones will be available in stores from March 20. To make sure everyone can answer customer questions confidently, we will hold training sessions next week. Each session covers the same content, so you need to attend only one. Please sign up on the sheet outside my office by Friday.

| Session | Date | Time | Room
| 1 | Monday, March 10 | 9:00–11:00 A.M. | 204
| 2 | Tuesday, March 11 | 2:00–4:00 P.M. | 204
| 3 | Thursday, March 13 | 9:00–11:00 A.M. | 310

Staff working the evening shift on March 11 should choose Session 1 or Session 3.` }],
  qs: [
    { q: 'Why are the sessions being held?', qt: 'main',
      c: ['To prepare staff for a product launch', 'To introduce a new sales director', 'To review annual sales figures', 'To train staff on a new register system'], a: 0,
      ev: ['will be available in stores from March 20', 'can answer customer questions confidently'], ex: '新製品の発売に備えて、客の質問に答えられるようにする研修。' },
    { q: 'What are staff asked to do by Friday?', qt: 'detail',
      c: ['Write their names on a list', 'Submit a sales report', 'Test the headphones', 'Reserve a room'], a: 0,
      ev: ['Please sign up on the sheet outside my office by Friday.'], ex: 'sign up on the sheet（用紙に申し込む）→ 名前を書く。' },
    { q: 'What is indicated about Session 3?', qt: 'detail',
      c: ['It is held in a different room from the other sessions.', 'It is longer than the other sessions.', 'It is held in the afternoon.', 'It is only for staff on the evening shift.'], a: 0,
      ev: ['310', '204'], ex: '表を見る。1と2は204号室、3だけ310号室。時間はほかと同じ2時間で午前。' },
  ],
  ja: '3月20日発売のワイヤレスヘッドホンの研修案内。内容は同じなので1回だけ出ればよい。金曜までに申込用紙に記入。3月11日の夜勤の人は1か3を選ぶ。' },

{ id: 'p7-12', lv: 2, kind: 'single',
  docs: [{ label: 'E-mail', text: `To: support@cloudnest.com
From: d.fischer@fischerdesign.com
Date: January 15
Subject: Account #55120

Hello,

I have been a CloudNest customer for three years and use your service to store files for my design studio. Last week, I upgraded from the Basic plan to the Business plan, which, according to your Web site, includes 2 terabytes of storage and priority customer support.

However, my account still shows a storage limit of 500 gigabytes. In addition, I was charged $30 for the month instead of the $24 listed on your pricing page.

Could you please correct my storage limit and refund the difference? I need the extra space by January 20, when I begin a large project for a new client.

Thank you,
Daniel Fischer` }],
  qs: [
    { q: 'Why did Mr. Fischer write the e-mail?', qt: 'main',
      c: ['To cancel his account', 'To report problems with an upgraded service', 'To ask about a new client', 'To request a product demonstration'], a: 1,
      ev: ['However, my account still shows a storage limit of 500 gigabytes.', 'I was charged $30'], ex: 'プランを上げたのに容量が変わらず、料金も違う → 2つの問題の報告。目的は However の後ろにあることが多い。' },
    { q: 'What is indicated about Mr. Fischer?', qt: 'detail',
      c: ['He runs a design business.', 'He is a new CloudNest customer.', 'He works for CloudNest.', 'He prefers the Basic plan.'], a: 0,
      ev: ['store files for my design studio'], ex: 'my design studio → デザインの事業をしている。3年使っているので新規客ではない。' },
    { q: 'How much does Mr. Fischer most likely expect to be refunded?', qt: 'infer',
      c: ['$6', '$24', '$30', '$54'], a: 0,
      ev: ['charged $30 for the month instead of the $24'], ex: 'refund the difference（差額の返金）→ 30－24＝6ドル。' },
    { q: 'What will happen on January 20?', qt: 'detail',
      c: ['Mr. Fischer will start a project.', 'CloudNest will raise its prices.', "Mr. Fischer's plan will expire.", 'A new Web site will launch.'], a: 0,
      ev: ['by January 20, when I begin a large project for a new client'], ex: 'when 以下が1月20日の説明。' },
  ],
  ja: 'クラウド保存サービスへの問い合わせ。ビジネスプランに上げたのに容量が500GBのまま、料金も24ドルでなく30ドル請求された。容量の修正と差額返金を依頼。1月20日に大きな仕事が始まる。' },

{ id: 'p7-13', lv: 1, kind: 'single',
  docs: [{ label: 'Notice', text: `Hartford City Marathon — Volunteers Needed!

The 15th annual Hartford City Marathon will take place on Sunday, October 12. We are looking for 300 volunteers to help with registration, water stations, and the finish-line area.

Volunteers must be at least 16 years old and attend a one-hour orientation on October 5 or October 8. All volunteers will receive a free T-shirt and lunch on race day.

No experience is necessary. Those who speak a second language are especially welcome, as many runners come from overseas.

To register, visit www.hartfordmarathon.org/volunteer by September 30.` }],
  qs: [
    { q: 'What is the purpose of the notice?', qt: 'main',
      c: ['To recruit helpers for an event', 'To announce the results of a race', 'To sell T-shirts', 'To change the date of a marathon'], a: 0,
      ev: ['We are looking for 300 volunteers'], ex: 'ボランティア募集 → recruit helpers（手伝う人を募る）。' },
    { q: 'What is a requirement for volunteers?', qt: 'detail',
      c: ['Previous volunteer experience', 'Attending an orientation session', 'Speaking a foreign language', 'Running in the race'], a: 1,
      ev: ['attend a one-hour orientation on October 5 or October 8', 'No experience is necessary.'], ex: 'must（必須）の後ろを見る。経験は不要、外国語は「特に歓迎」で必須ではない。' },
    { q: 'Why are volunteers who speak a second language especially welcome?', qt: 'detail',
      c: ['Many participants are from other countries.', 'The event will be broadcast abroad.', 'The orientation is held in English.', 'The organizers are from overseas.'], a: 0,
      ev: ['as many runners come from overseas'], ex: 'as（～なので）の後ろが理由。overseas → other countries の言い換え。' },
  ],
  ja: '10月12日（日）のマラソン大会のボランティア300人募集。16歳以上、10月5日か8日の1時間の説明会に参加必須。経験不要、外国語ができる人は特に歓迎。9月30日までに登録。' },
]);
