/* Part 7 読解：複数の文書（オリジナル 2文書×5セット、3文書×2セット） */
window.P7 = (window.P7 || []).concat([
{ id: 'p7-14', lv: 2, kind: 'double',
  docs: [
    { label: 'Advertisement', text: `Riverside Conference Center
Meeting rooms for every occasion

| Room | Capacity | Half-day rate | Full-day rate
| Maple | 20 people | $150 | $250
| Cedar | 50 people | $300 | $500
| Oak | 120 people | $600 | $1,000

All rooms include free Wi-Fi and a projector. Catering is available for an additional fee. Book a full day in any room during November and receive a free coffee service.` },
    { label: 'E-mail', text: `To: events@riversidecc.com
From: Nina Brooks <nbrooks@talbotpharma.com>
Date: October 20
Subject: Room reservation

Hello,

I would like to reserve a room for a training workshop on November 14. We expect about 40 participants, and the workshop will run from 9:00 A.M. to 5:00 P.M. We will also need lunch for all attendees.

Could you send me a list of your catering options? Also, please let me know if parking is available for our participants.

Best regards,
Nina Brooks
Talbot Pharmaceuticals` }],
  qs: [
    { q: 'What is indicated about all the rooms?', qt: 'detail',
      c: ['They have a projector.', 'They include free lunch.', 'They hold at least 50 people.', 'They are available only in November.'], a: 0,
      ev: ['All rooms include free Wi-Fi and a projector.'], ex: 'All rooms（全室）の文を見る。昼食は別料金（additional fee）。' },
    { q: 'How much will Ms. Brooks most likely pay for the room?', qt: 'cross',
      c: ['$250', '$300', '$500', '$1,000'], a: 2,
      ev: ['about 40 participants', 'from 9:00 A.M. to 5:00 P.M.', '50 people', '$500'], ex: '2つの文書を合わせる。40人 → 50人入る Cedar、9時〜17時 → 1日料金。Cedar の1日料金は500ドル。' },
    { q: "What will Ms. Brooks' group most likely receive because of the date of the workshop?", qt: 'cross',
      c: ['Free lunch', 'Free coffee service', 'Free parking', 'A discounted room rate'], a: 1,
      ev: ['Book a full day in any room during November and receive a free coffee service.', 'November 14'], ex: '11月に1日予約するとコーヒーが無料。研修は11月14日の終日なので条件に合う。' },
    { q: 'What does Ms. Brooks ask about?', qt: 'detail',
      c: ['Parking for participants', 'Renting a projector', 'Hotel rooms nearby', 'Payment methods'], a: 0,
      ev: ['please let me know if parking is available for our participants'], ex: 'メールの質問は2つ：ケータリングの一覧と駐車場。' },
    { q: 'In the e-mail, the word "run" in paragraph 1 is closest in meaning to', qt: 'synonym',
      c: ['last', 'manage', 'hurry', 'compete'], a: 0,
      ev: ['the workshop will run from 9:00 A.M. to 5:00 P.M.'], ex: 'run from A to B で「A から B まで続く」→ last。「走る」や「経営する（manage）」ではない。' },
  ],
  ja: '会議場の広告（部屋ごとの定員と料金。全室プロジェクター付き。11月に終日予約でコーヒー無料）と、40人・終日の研修のための予約メール（ケータリングと駐車場を質問）。' },

{ id: 'p7-15', lv: 2, kind: 'double',
  docs: [
    { label: 'Job posting', text: `Assistant Manager — Bayside Café (Downtown location)

Bayside Café is seeking an assistant manager for our busy downtown location. Responsibilities include scheduling staff, ordering supplies, and training new employees.

Requirements:
• At least two years of experience in food service
• Supervisory experience preferred
• Availability to work weekends
• Food safety certification (can be obtained within 3 months of hire)

To apply, send your résumé to jobs@baysidecafe.com by April 15. Interviews will be held the week of April 21.` },
    { label: 'E-mail', text: `To: jobs@baysidecafe.com
From: Marco Ruiz
Date: April 10
Subject: Assistant Manager position

Dear Hiring Manager,

I am writing to apply for the assistant manager position at your downtown location. For the past three years, I have worked as a barista at Hilltop Coffee, where I have also been responsible for training new staff for the last year.

I am available to work any day of the week, including weekends. Although I do not yet have a food safety certificate, I have registered for a course that begins next month.

My résumé is attached. I am available for an interview at any time, except on April 23, when I will be attending a family event.

Sincerely,
Marco Ruiz` }],
  qs: [
    { q: 'What is NOT listed as a responsibility of the position?', qt: 'not',
      c: ['Creating staff schedules', 'Ordering supplies', 'Training employees', 'Designing the menu'], a: 3,
      ev: ['scheduling staff, ordering supplies, and training new employees'], ex: '仕事内容は3つ。メニュー作りは書かれていない。' },
    { q: 'What is suggested about Mr. Ruiz?', qt: 'cross',
      c: ['He meets the experience requirement.', 'He has managed a café.', 'He currently works at Bayside Café.', 'He already has a food safety certificate.'], a: 0,
      ev: ['At least two years of experience in food service', 'For the past three years, I have worked as a barista'], ex: '条件は飲食業2年以上。ルイスさんはバリスタ3年 → 条件を満たす。' },
    { q: 'Which requirement does Mr. Ruiz NOT currently meet?', qt: 'cross',
      c: ['Experience in food service', 'Weekend availability', 'Food safety certification', 'Training experience'], a: 2,
      ev: ['Although I do not yet have a food safety certificate'], ex: '食品衛生の資格はまだない（講座は来月から）。' },
    { q: 'What is indicated about the food safety certification?', qt: 'detail',
      c: ['It can be obtained after being hired.', 'It is required before the interview.', 'It is offered by Bayside Café.', 'It takes one year to complete.'], a: 0,
      ev: ['(can be obtained within 3 months of hire)'], ex: '採用後3か月以内に取ればよい。だから今なくても応募できる。' },
    { q: "What is implied about Mr. Ruiz's interview?", qt: 'cross',
      c: ['It cannot be held on one day of the interview week.', 'It will take place before April 15.', 'It will be conducted by phone.', 'It has already been scheduled.'], a: 0,
      ev: ['Interviews will be held the week of April 21.', 'except on April 23'], ex: '面接は4月21日の週。ルイスさんは23日だけ都合が悪い → その週の1日は面接できない。' },
  ],
  ja: 'カフェの副店長の求人（飲食業2年以上、週末勤務可、食品衛生の資格は採用後3か月以内でよい。面接は4月21日の週）と、バリスタ3年の応募者のメール（資格は来月から講座、23日は都合が悪い）。' },

{ id: 'p7-16', lv: 2, kind: 'double',
  docs: [
    { label: 'Web page', text: `Greenville Community Pool — Winter Schedule (January 6 – March 29)

| Day | Lap swimming | Open swim
| Monday–Friday | 6:00–9:00 A.M. | 3:00–8:00 P.M.
| Saturday | 7:00–10:00 A.M. | 11:00 A.M.–6:00 P.M.
| Sunday | Closed | 12:00–5:00 P.M.

Swimming lessons for children are held on Saturdays from 10:00 to 11:00 A.M. Registration is required.

Members may bring one guest per visit for $5. The pool will be closed on February 17 for maintenance.` },
    { label: 'E-mail', text: `To: Greenville Community Pool
From: Hannah Lee
Date: January 20
Subject: Question

Hello,

I recently became a member, and I am planning to swim laps before work. I usually leave home at 8:30 A.M., so I would like to swim early on weekdays. I was hoping to swim on Monday, February 17, as I have the day off, and to bring my sister along with me.

Also, is it possible to sign up my son for swimming lessons? He is seven years old.

Thanks,
Hannah Lee` }],
  qs: [
    { q: 'What is the purpose of the Web page?', qt: 'main',
      c: ['To announce seasonal hours', 'To advertise a new pool', 'To recruit swimming instructors', 'To explain membership fees'], a: 0,
      ev: ['Winter Schedule (January 6 – March 29)'], ex: '冬の期間の利用時間表 → 季節ごとの営業時間の案内。' },
    { q: 'What problem will Ms. Lee have on February 17?', qt: 'cross',
      c: ['The pool will be closed.', 'Lap swimming will start late.', 'Her guest will not be allowed in.', 'Lessons will be canceled.'], a: 0,
      ev: ['The pool will be closed on February 17 for maintenance.', 'Monday, February 17'], ex: '行きたい日（2月17日）は点検で休み。日付は2つの文書で照らし合わせる。' },
    { q: 'How much would Ms. Lee pay to bring her sister?', qt: 'cross',
      c: ['Nothing', '$5', '$10', '$15'], a: 1,
      ev: ['Members may bring one guest per visit for $5.', 'bring my sister along'], ex: '会員は1回につき1人まで5ドルで同伴できる。リーさんは会員。' },
    { q: "When can Ms. Lee's son take swimming lessons?", qt: 'cross',
      c: ['On Saturday mornings', 'On Sunday afternoons', 'On weekday evenings', 'On Monday mornings'], a: 0,
      ev: ['Swimming lessons for children are held on Saturdays from 10:00 to 11:00 A.M.'], ex: '子どもの水泳教室は土曜10〜11時。' },
    { q: 'What is indicated about Ms. Lee?', qt: 'detail',
      c: ['She has recently joined the pool.', 'She works on weekends.', 'She is a swimming instructor.', 'She lives near the pool.'], a: 0,
      ev: ['I recently became a member'], ex: 'recently became a member → recently joined の言い換え。' },
  ],
  ja: '市民プールの冬の時間表（平日の朝6〜9時は往復泳、土曜10〜11時は子ども教室、同伴者1人5ドル、2月17日は点検で休み）と、新会員の問い合わせメール（2月17日に妹と行きたい、7歳の息子を教室に）。' },

{ id: 'p7-17', lv: 2, kind: 'double',
  docs: [
    { label: 'E-mail', text: `To: orders@greenthumbsupply.com
From: Ellen Park, Park Landscaping
Date: April 2
Subject: Order

Hello,

I would like to order the following items for a project that starts on April 10:
• 30 bags of potting soil
• 12 ceramic planters (large, white)
• 5 garden hoses (50 ft)

Please deliver them to our office at 18 Birch Road. If the white planters are not available, gray is also acceptable. Please let me know the total cost before shipping.

Thank you,
Ellen Park` },
    { label: 'E-mail', text: `To: Ellen Park
From: Victor Hale, Green Thumb Supply
Date: April 3
Subject: RE: Order

Dear Ms. Park,

Thank you for your order. Unfortunately, we have only 8 large white ceramic planters in stock. As you requested, we will substitute gray ones for the rest. Everything else is available.

Your total comes to $1,240, including delivery. Since this is your first order of over $1,000, you are eligible for a 10% discount, which has already been applied.

The items will be delivered on April 8. Please reply to confirm the order.

Best regards,
Victor Hale` }],
  qs: [
    { q: 'Why did Ms. Park write the first e-mail?', qt: 'main',
      c: ['To place an order', 'To complain about a delivery', 'To ask for a catalog', 'To change an address'], a: 0,
      ev: ['I would like to order the following items'], ex: '最初の文で注文とわかる。' },
    { q: 'How many gray planters will Ms. Park most likely receive?', qt: 'cross',
      c: ['2', '4', '8', '12'], a: 1,
      ev: ['12 ceramic planters (large, white)', 'we have only 8 large white ceramic planters in stock'], ex: '12個注文して、白の在庫は8個。残りの4個を灰色で代わりに送る。' },
    { q: 'What is indicated about Park Landscaping?', qt: 'detail',
      c: ['It has not placed an order of over $1,000 with Green Thumb before.', 'It has a project starting on April 8.', 'It is located on Pine Road.', 'It asked for express delivery.'], a: 0,
      ev: ['Since this is your first order of over $1,000'], ex: '「1,000ドルを超える初めての注文」→ 以前に1,000ドル超の注文はない。' },
    { q: 'What is suggested about the delivery date?', qt: 'cross',
      c: ['It is before the project begins.', 'It was changed at Ms. Park\'s request.', 'It depends on the weather.', 'It is later than Ms. Park wanted.'], a: 0,
      ev: ['a project that starts on April 10', 'delivered on April 8'], ex: '配達は4月8日、仕事の開始は4月10日 → 始まる前に届く。' },
    { q: 'What does Mr. Hale ask Ms. Park to do?', qt: 'detail',
      c: ['Confirm the order', 'Pay in advance', 'Choose a different color', 'Pick up the items'], a: 0,
      ev: ['Please reply to confirm the order.'], ex: 'メールの最後の依頼。最後の Please ～ は設問になりやすい。' },
  ],
  ja: '造園会社の注文メール（土30袋、白い大きな鉢12個、ホース5本。白がなければ灰色でよい。発送前に金額を知らせて）と、店の返事（白は8個だけで残りは灰色。合計1,240ドル、初の1,000ドル超で10％引き済み。4月8日配達）。' },

{ id: 'p7-18', lv: 2, kind: 'double',
  docs: [
    { label: 'Schedule', text: `Westlake Small Business Seminar — Saturday, September 20
Venue: Westlake City Hall

| Time | Session | Speaker
| 9:30 A.M. | Opening remarks | Mayor Linda Shaw
| 10:00 A.M. | Marketing on a small budget | Raj Mehta
| 11:15 A.M. | Hiring your first employee | Carla Diaz
| 1:30 P.M. | Managing cash flow | Tom Whitfield
| 2:45 P.M. | Panel discussion: Growing your business | All speakers

Admission is free, but registration is required. Lunch will be provided to registered participants.` },
    { label: 'Feedback form', text: `Participant Feedback
Name: Grace Owusu
Business: Owusu Flowers

Which session did you find most useful?
The session on hiring. I am planning to hire my first assistant next month, and the speaker explained the legal requirements very clearly.

What could be improved?
The room for the afternoon sessions was too small, and some people had to stand. Also, the panel discussion started 20 minutes late, so I had to leave before it ended.

Would you attend next year's seminar? Yes.` }],
  qs: [
    { q: 'What is indicated about the seminar?', qt: 'detail',
      c: ['Participants needed to register.', 'It charged an admission fee.', 'It lasted two days.', 'It was held at a hotel.'], a: 0,
      ev: ['Admission is free, but registration is required.'], ex: '入場は無料だが登録が必要。会場は市役所。' },
    { q: 'Who most likely led the session Ms. Owusu found most useful?', qt: 'cross',
      c: ['Linda Shaw', 'Raj Mehta', 'Carla Diaz', 'Tom Whitfield'], a: 2,
      ev: ['The session on hiring.', 'Hiring your first employee', 'Carla Diaz'], ex: '役に立ったのは採用の回 → 表で Hiring your first employee の講師を探す。' },
    { q: 'Why is Ms. Owusu interested in hiring?', qt: 'detail',
      c: ['She plans to employ an assistant soon.', 'She wants to open a second shop.', 'She recently lost an employee.', 'She is a recruitment consultant.'], a: 0,
      ev: ['I am planning to hire my first assistant next month'], ex: 'next month → soon の言い換え。' },
    { q: 'What time did the panel discussion most likely start?', qt: 'cross',
      c: ['2:25 P.M.', '2:45 P.M.', '3:05 P.M.', '3:20 P.M.'], a: 2,
      ev: ['2:45 P.M.', 'started 20 minutes late'], ex: '予定は14時45分で、20分遅れた → 15時5分。' },
    { q: 'What does Ms. Owusu say about the afternoon sessions?', qt: 'detail',
      c: ['The room was not large enough.', 'The speakers were difficult to hear.', 'They ended too early.', 'They were the most useful.'], a: 0,
      ev: ['The room for the afternoon sessions was too small'], ex: 'too small → not large enough の言い換え。' },
  ],
  ja: '中小企業セミナーの予定表（入場無料・要登録、昼食付き）と参加者の感想（採用の回が役立った。午後の部屋が狭く、パネル討論は20分遅れて始まり最後まで聞けなかった）。' },

{ id: 'p7-19', lv: 3, kind: 'triple',
  docs: [
    { label: 'Web page', text: `Coastal Rail Tours — Autumn Packages

| Tour | Route | Length | Price per person
| Seaside Explorer | Portland – Seaside | 1 day | $95
| Lighthouse Trail | Portland – Newport | 2 days | $240
| Grand Coast | Portland – Brookings | 4 days | $620

All tours include train fare and a guided walking tour. The two-day and four-day tours also include hotel accommodations. Groups of six or more receive a 10% discount. Tours depart every Friday from Portland Union Station.` },
    { label: 'E-mail', text: `To: bookings@coastalrailtours.com
From: Leo Martins
Date: September 3
Subject: Booking request

Hello,

I would like to book a tour for my family of four. We would prefer a trip that includes an overnight stay but no longer than two nights, as my children have school the following Monday. We would like to depart on Friday, September 19.

Could you also tell me whether meals are included?

Thank you,
Leo Martins` },
    { label: 'E-mail', text: `To: Leo Martins
From: Amy Tran, Coastal Rail Tours
Date: September 4
Subject: RE: Booking request

Dear Mr. Martins,

Thank you for your interest. I have reserved four seats for you on the tour that best fits your request, departing on September 19. Breakfast is included at the hotel, but lunch and dinner are not.

Please note that the train will depart at 7:45 A.M. rather than the usual 8:30 A.M. because of track repairs. I recommend arriving at the station 20 minutes before departure.

Best regards,
Amy Tran` }],
  qs: [
    { q: 'What is indicated about all the tours?', qt: 'detail',
      c: ['They include a guided walk.', 'They include hotel stays.', 'They depart on Saturdays.', 'They include all meals.'], a: 0,
      ev: ['All tours include train fare and a guided walking tour.'], ex: '全ツアー共通は「運賃と案内つきの散策」。ホテルは2日と4日のツアーだけ。' },
    { q: 'Which tour did Mr. Martins most likely book?', qt: 'cross',
      c: ['Seaside Explorer', 'Lighthouse Trail', 'Grand Coast', 'None of the listed tours'], a: 1,
      ev: ['includes an overnight stay but no longer than two nights', '2 days'], ex: '泊まりがあり、2泊以内 → 1日（泊まりなし）でも4日（3泊）でもない → 2日の Lighthouse Trail。' },
    { q: "Why will Mr. Martins' family most likely not receive a discount?", qt: 'cross',
      c: ['The group is too small.', 'They booked too late.', 'The tour is already discounted.', 'They are not members.'], a: 0,
      ev: ['Groups of six or more receive a 10% discount.', 'my family of four'], ex: '割引は6人以上。家族は4人。' },
    { q: 'What does Ms. Tran tell Mr. Martins about meals?', qt: 'detail',
      c: ['Only breakfast is provided.', 'All meals are included.', 'Meals cost extra on the train only.', 'Lunch is served on the walking tour.'], a: 0,
      ev: ['Breakfast is included at the hotel, but lunch and dinner are not.'], ex: '朝食のみ含まれる。' },
    { q: "What time should Mr. Martins' family arrive at the station?", qt: 'cross',
      c: ['7:25 A.M.', '7:45 A.M.', '8:10 A.M.', '8:30 A.M.'], a: 0,
      ev: ['the train will depart at 7:45 A.M.', 'arriving at the station 20 minutes before departure'], ex: '当日は7時45分発（いつもの8時30分ではない）。その20分前 → 7時25分。8時10分は「いつもの時刻の20分前」のひっかけ。' },
  ],
  ja: '鉄道ツアーの一覧（1日・2日・4日。全ツアーに散策付き、2日と4日はホテル付き、6人以上で10％引き）、4人家族の予約依頼（1泊以上2泊以内）、返信（朝食のみ付き。当日は工事で7時45分発、20分前に来て）。' },

{ id: 'p7-20', lv: 3, kind: 'triple',
  docs: [
    { label: 'Memo', text: `MEMO
To: All Kessler Insurance Staff
From: Building Services
Date: February 10

As announced last month, the third and fourth floors will be renovated beginning March 3. Staff currently working on these floors will move to temporary workspaces according to the schedule below. Please pack your personal items in the boxes provided by the day before your move.

| Department | Current floor | Temporary location | Moving date
| Accounting | 3 | 6th floor, east wing | March 1
| Customer Service | 3 | 2nd floor | March 1
| Marketing | 4 | 6th floor, west wing | March 2
| Legal | 4 | Ashford Building (across the street) | March 2` },
    { label: 'E-mail', text: `To: Building Services
From: Rebecca Holt
Date: February 12
Subject: Moving date

Hello,

I work in the Marketing Department and am scheduled to move with my team. However, I will be on a business trip from February 27 until the day of the move and won't be able to pack my things beforehand. Would it be possible for someone to pack my desk for me? My items are not fragile, and my desk is next to the window in the northwest corner.

Thank you,
Rebecca Holt` },
    { label: 'E-mail', text: `To: Rebecca Holt
From: Jason Lim, Building Services
Date: February 13
Subject: RE: Moving date

Hi Rebecca,

No problem. One of our staff will pack your items on February 26 and move them with the rest of your department. Your new desk will be next to the elevators. When you return, please check that everything has arrived and let us know if anything is missing.

Also, please remember that the 6th-floor kitchen is closed until March 10, so you may want to use the one on the 2nd floor.

Best,
Jason` }],
  qs: [
    { q: 'What is the purpose of the memo?', qt: 'main',
      c: ['To explain temporary office moves', 'To announce a new department', 'To request renovation ideas', 'To introduce new staff'], a: 0,
      ev: ['will move to temporary workspaces according to the schedule below'], ex: '改装のための一時的な引っ越しの案内。' },
    { q: "Where will Ms. Holt's temporary workspace most likely be?", qt: 'cross',
      c: ['On the 2nd floor', 'In the east wing of the 6th floor', 'In the west wing of the 6th floor', 'In the Ashford Building'], a: 2,
      ev: ['I work in the Marketing Department', '6th floor, west wing'], ex: 'ホルトさんはマーケティング部 → 表でマーケティングの行を見る。' },
    { q: 'Why is Ms. Holt unable to pack her items?', qt: 'detail',
      c: ['She will be away on business.', 'Her items are too heavy.', 'She has not received any boxes.', 'She is moving to a different department.'], a: 0,
      ev: ['I will be on a business trip from February 27 until the day of the move'], ex: 'business trip → away on business の言い換え。' },
    { q: "When will Ms. Holt's items most likely be moved?", qt: 'cross',
      c: ['February 26', 'March 1', 'March 2', 'March 3'], a: 2,
      ev: ['move them with the rest of your department', 'March 2'], ex: '「部署のほかの人と一緒に運ぶ」→ マーケティング部の引っ越し日は3月2日。2月26日は荷造りの日。3つの文書を合わせて解く問題。' },
    { q: 'What does Mr. Lim suggest Ms. Holt do?', qt: 'detail',
      c: ['Use a kitchen on a different floor', 'Pack fragile items herself', 'Return from her trip early', 'Keep her desk near the window'], a: 0,
      ev: ['you may want to use the one on the 2nd floor'], ex: 'you may want to ～（～するとよい）は提案の言い方。6階の給湯室は閉鎖中なので2階を使う。' },
  ],
  ja: '保険会社の社内メモ（3・4階の改装で部署ごとに一時移転。マーケティング部は6階西側へ3月2日）、出張で荷造りできない社員の依頼、総務の返事（2月26日に代わりに荷造りし部署と一緒に運ぶ。6階の給湯室は3月10日まで閉鎖）。' },
]);
