/* 行程卡「介紹」資料（2026-12-11 查）
 * 卡片只多一行摘要，點開底部抽屜才看詳細。
 * 比對方式：行程項目標題（plan.json 的 t）含 match 裡任一字串，且港口相符。
 * 每筆資料都附來源與查詢日期；查不到的寫「查不到」，不要自己補。
 * sections.kind：menu（菜名＋價格）、floors（樓層店家）、facts（兩欄資訊）、text（段落）
 */
(function (root) {
  var TAXFREE_NOTE = '2026/11/1 起日本免稅改成「退稅制」：結帳先付含稅價，最後離開日本時（這趟是石垣港）拿護照給海關機台確認，確認後再退稅；同一家店同一天未稅滿 ¥5,000 才能辦，收據上的東西要全部帶著。退款方式請問店家。';
  var TAXFREE_SRC = { t: '觀光廳 退稅制說明', u: 'https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html' };

  var LIST = [
    /* ================= 宮古島 ================= */
    {
      id: 'miyako-jinja', place: 'miyako', type: 'spot', match: ['宮古神社'],
      label: '景點介紹', sum: '宮古島總鎮守・紅瓦社殿・御朱印約 ¥500',
      sections: [
        { tab: '介紹', kind: 'text', p: [
          '相傳 1590 年創建，是宮古島的總鎮守。紅瓦社殿很有沖繩味，旁邊有像風獅爺的守護像。',
          '晴天從山丘上看得到伊良部大橋，停留 15–30 分鐘就夠。'
        ] },
        { tab: '資訊', kind: 'facts', rows: [
          ['御朱印', '社務所，約 9:00–17:00，約 ¥500；祭典或婚禮時可能暫停'],
          ['御守', '家內安全、交通安全，也有貝殼造型的開運御守'],
          ['地址', '宮古島市平良西里 5-1'],
          ['停車', '免費']
        ] }
      ],
      src: [{ t: 'JEEPE 宮古神社介紹（2026-11-06 更新）', u: 'https://www.jeepe.jp/zh_TW/articles/miyako-jinja-miyakojima-2305' }]
    },
    {
      id: 'miyako-kaikobo', place: 'miyako', type: 'shop', match: ['海工房'],
      label: '買什麼', sum: '宮古珊瑚、鯊魚牙飾品・海洋手環 ¥1,080',
      warn: '資料寫 11:00 才開門，行程大約 10 點到，可能要先去別處再回來。',
      sections: [
        { tab: '買什麼', kind: 'menu', items: [
          { n: '海洋手環', p: '¥1,080' },
          { n: '珊瑚飾品', p: '¥1,080 起' },
          { n: '宮古鯊魚牙項鍊', p: '¥1,944 起' },
          { n: '貝殼項鍊', p: '¥4,320 起' },
          { n: '海玻璃作品', p: '¥7,560 起' },
          { n: '蜻蜓玉（とんぼ玉）手作體驗', p: '¥1,944', note: '約 15 分鐘，要預約' }
        ], tips: ['價格是舊稅率時期的資料，現場可能較高。也有自選天然石的手環。'] },
        { tab: '資訊', kind: 'facts', rows: [
          ['營業', '11:00–20:00，不定休'],
          ['地址', '宮古島市平良西里 160'],
          ['付款', '可刷卡'],
          ['停車', '3 台，免費']
        ] }
      ],
      src: [{ t: 'MAPPLE 海工房', u: 'https://www.mapple.net/spot/47000791/' }]
    },
    {
      id: 'miyako-gattsu', place: 'miyako', type: 'food', match: ['がっつ'],
      label: '營業時間', sum: '只開晚上 17:00 起・每週四公休',
      warn: '12/17 是週四，剛好公休；而且只開晚上，中午去不到。',
      sections: [
        { tab: '資訊', kind: 'facts', rows: [
          ['營業', '17:00–23:00（最後點餐 22:00）'],
          ['公休', '每週四'],
          ['預算', '晚餐平均約 ¥4,000'],
          ['地址', '宮古島市平良下里 760']
        ] },
        { tab: '點什麼', kind: 'menu', items: [
          { n: '內臟拼盤', ja: 'ホルモン盛り' },
          { n: '宮古牛五花', ja: '宮古牛カルビ' },
          { n: '石鍋拌飯', ja: '石焼ビビンバ' }
        ], tips: ['菜色是行程原有資料，官方網站查不到單品價格。'] }
      ],
      src: [{ t: 'Gurunavi 焼肉ホルモンがっつ 宮古島店', u: 'https://gurunavi.com/en/fc2u300/rst' }]
    },
    {
      id: 'miyako-yamato', place: 'miyako', type: 'food', match: ['麺や大和', '麵屋大和'],
      label: '推薦點餐', sum: '豚骨拉麵店・豆芽豚骨拉麵 ¥1,200',
      warn: '兩個訂位網站都寫只開晚上（Gurunavi 18:00–翌 3:00、Tabelog 21:00–翌 3:00），行程排中午可能沒開。這家是豚骨拉麵店，行程寫的軟骨排骨麵比較像沖繩麵店的菜。',
      sections: [
        { tab: '點什麼', kind: 'menu', items: [
          { n: '豆芽豚骨拉麵', ja: 'もやし豚骨ラーメン', p: '¥1,200', note: 'Tabelog 食記照片' },
          { n: '溏心蛋雪鹽拉麵', ja: '味玉雪塩ラーメン', p: '查不到價格' }
        ], tips: ['Tabelog 預算每人約 ¥1,000–1,999。'] },
        { tab: '中午替代', kind: 'text', p: [
          '想中午吃宮古麵，可以看「大和食堂」（だいわしょくどう，平良西里 819-3）：9:30–19:00，週二公休，12/17（四）有開。',
          '食記寫的價格：宮古麵 ¥500–650、排骨麵（ソーキそば）¥750、豬排丼 ¥850。這是網友口碑，不是官方菜單。'
        ] },
        { tab: '資訊', kind: 'facts', rows: [
          ['營業', 'Gurunavi：18:00–翌 3:00；Tabelog：21:00–翌 3:00'],
          ['地址', '宮古島市平良西里 143']
        ] }
      ],
      src: [
        { t: 'Gurunavi 琉球ラーメン 麺や大和', u: 'https://gurunavi.com/en/fbs1801/rst' },
        { t: 'Tabelog 琉球らーめん 麺や 大和', u: 'https://tabelog.com/en/okinawa/A4705/A470503/47031263/' },
        { t: 'Retty 大和食堂（口碑）', u: 'https://retty.me/restaurant/100000022452/' }
      ]
    },
    {
      id: 'miyako-sunset', place: 'miyako', type: 'spot', match: ['Sunset Beach', 'サンセットビーチ', '日落海灘'],
      label: '景點介紹', sum: '朝西的人工海灘・有廁所淋浴・離平良港車程 5 分',
      sections: [
        { tab: '介紹', kind: 'text', p: [
          '宮古島市管理的人工海灘，面向西邊，以夕陽出名。',
          '游泳期是 7/1–10/31，12 月不是游泳期、沒有救生員，散步拍照就好。'
        ] },
        { tab: '設施', kind: 'facts', rows: [
          ['廁所', '有'],
          ['淋浴', '有'],
          ['更衣室', '有，輪椅可用'],
          ['停車', '免費'],
          ['交通', '平良港開車約 5 分，市區約 10 分'],
          ['地址', '宮古島市平良久貝']
        ] }
      ],
      src: [{ t: 'surf-life 宮古サンセットビーチ', u: 'https://www.surf-life.blue/beach/okinawa/724/' }]
    },
    {
      id: 'miyako-irabu', place: 'miyako', type: 'spot', match: ['伊良部大橋'],
      label: '景點介紹', sum: '3,540m・日本最長的免費通行橋',
      sections: [
        { tab: '介紹', kind: 'text', p: [
          '全長 3,540 公尺，是日本最長的免費通行橋，坐車經過就能看海。來回約 1 小時，雨天也能去。'
        ] }
      ],
      src: [{ t: '站內三港攻略（GLTJP）', u: 'guide.html' }]
    },
    {
      id: 'miyako-donki', place: 'miyako', type: 'shop', match: ['宮古島店（ドン', 'ドン・キホーテ宮古', '唐吉訶德 宮古'],
      label: '買什麼', sum: '8:00–翌 2:00・雪鹽製品、芒果甜點、藥妝',
      sections: [
        { tab: '資訊', kind: 'facts', rows: [
          ['營業', '8:00–翌 2:00，全年營業'],
          ['地址', '宮古島市平良西里 1283'],
          ['宮古特產', '雪鹽（雪塩）製品、芒果甜點'],
          ['其他', '藥妝、零食、日用品'],
          ['退稅', TAXFREE_NOTE]
        ] }
      ],
      src: [
        { t: 'LIVE JAPAN 唐吉訶德宮古島店', u: 'https://livejapan.com/en/in-tokyo/in-pref-other/in-pref-okinawa/spot-lj0131468' },
        { t: 'NAVITIME 沖縄のドン・キホーテ', u: 'https://www.navitime.co.jp/category/0206006002/47/' },
        TAXFREE_SRC
      ]
    },

    /* ================= 那霸 ================= */
    {
      id: 'naha-tomari', place: 'naha', type: 'food', match: ['泊いゆまち', '泊港漁市場'],
      label: '推薦點餐', sum: '23 家鮮魚店・生鮪魚丼・買了可在場內吃',
      sections: [
        { tab: '點什麼', kind: 'menu', items: [
          { n: '鮪魚丼', ja: 'まぐろ丼', p: '¥500', note: 'まぐろや本舗，2019 年食記價格，現在可能較高' },
          { n: '湯三選一', ja: 'アラ汁／イカ墨汁／アーサ汁', note: '魚骨湯、墨魚汁、石蓴湯' },
          { n: '生鮪魚刺身、壽司', note: '各店價格不同，查不到統一價' },
          { n: '現炸天婦羅', note: '可在場內吃' }
        ], tips: ['鮪魚丼要先付錢。', '有的店賣完就收，早點去選擇最多。', 'Tabelog 預算每人約 ¥1,000–1,999。'] },
        { tab: '資訊', kind: 'facts', rows: [
          ['營業', '6:00–18:00（Tabelog；各店不同）'],
          ['店家', '23 家鮮魚店，含鮪魚和海蘊（もずく）專門店'],
          ['用餐', '場內有內用區'],
          ['地址', '那霸市港町 1-1-18（泊港附近）'],
          ['停車', '35 台']
        ] }
      ],
      src: [
        { t: 'Tabelog 泊いゆまち', u: 'https://tabelog.com/en/okinawa/A4701/A470101/47010966/' },
        { t: 'ちゅらとく 泊いゆまち', u: 'https://www.churatoku.net/info/0000262.aspx' },
        { t: 'good-okinawa 鮪魚丼食記', u: 'https://www.good-okinawa.com/tomari-iyumachi/' }
      ]
    },
    {
      id: 'naha-parco', place: 'naha', type: 'mall', match: ['PARCO CITY', 'パルコシティ'],
      label: '樓層導覽', sum: '1–3F 約 250 店・退稅 1F 綠區・置物櫃・ATM',
      sections: [
        { tab: '樓層', kind: 'floors', floors: [
          { f: '1F', g: [
            ['吃喝', 'サンエー食品館（超市）、ちいかわレストラン（吉伊卡哇餐廳）、Blue Seal 冰淇淋、丸亀製麺、大阪王将、肯德基、Soup Stock Tokyo、築地銀だこ、Mister Donut、HAPPY BOWLS、ピッピのおにぎり'],
            ['伴手禮食品', '沖縄宝島、カルディ、久世福商店、ルピシア、杉養蜂園、プーゾ＆檸檬とスパイス'],
            ['藥妝美妝', 'マツモトキヨシ、ハンズ、サンエー化粧品、SuiSavon 首里石鹸、ハウス オブ ローゼ'],
            ['電器雜貨', 'エディオン（家電）、3COINS＋plus、ガシャポンバンダイ（扭蛋）、サンキューマート'],
            ['服務', '郵局、服務台、退稅櫃台']
          ] },
          { f: '2F', g: [
            ['吃喝（美食廣場）', '一風堂、A&W、タコライスcafé きじむなぁ、ステーキハウス88Jr.、仙台牛たん物語、鳥玉、やまや食堂、GODIVA、Lindt、31 冰淇淋、塔利咖啡'],
            ['服飾鞋包', 'ZARA、H&M、GU、URBAN RESEARCH、niko and...、THE NORTH FACE、COACH、MICHAEL KORS、ABC-MART、atmos'],
            ['美妝雜貨', 'Francfranc、PLAZA、SABON、ALBION'],
            ['母嬰', 'アカチャンホンポ（阿卡將）']
          ] },
          { f: '3F', g: [
            ['吃喝（餐廳街）', '叙々苑、廻転寿司やざえもん、THE PLATINUM（自助餐）、かつ乃屋、和風亭、博多天ぷら たかお、PANDA EXPRESS、ゴンチャ、nana\'s green tea、星巴克'],
            ['玩具動漫', 'POP MART（11/6 新開）、LEGO、バンダイナムコ、どんぐり共和国、オトナモ（扭蛋）、シルバニア、Nintendo 區'],
            ['生活', 'ユニクロ、無印良品、DAISO、2nd STREET（二手）、HMV&BOOKS、ヴィレッジヴァンガード'],
            ['伴手禮', 'シーサーのおみやげやさん'],
            ['其他', 'Lawson 便利商店、電影院、namco 遊樂場']
          ] }
        ], tips: ['店家清單來自官方樓層導覽，只列一部分；完整清單看官網。'] },
        { tab: '設施', kind: 'facts', rows: [
          ['退稅', '1F 綠區（Green Zone），10:00–22:00，官方寫限購買當天辦理'],
          ['置物櫃', '橘、綠、藍三區都有（官網沒寫樓層）'],
          ['廁所', '1F–4F 各處'],
          ['哺乳室', '橘、綠、藍三區'],
          ['ATM', '1F 橘區、綠區；3F 橘區 Lawson 裡面。海外卡 ATM 在橘區、綠區和 Lawson'],
          ['換外幣', '橘區有外幣兌換機'],
          ['服務台', '1F 橘區，9:00–22:00，可借嬰兒車、輪椅，電話 098-871-1120'],
          ['Wi-Fi', '免費「PARCOCITY_Free_Wi-Fi」，要用 email 或社群帳號登入，有中文介面'],
          ['頂樓', '綠區頂樓展望台，可看西海岸夕陽（天候不佳會關）'],
          ['退稅制', TAXFREE_NOTE]
        ] },
        { tab: '時間交通', kind: 'facts', rows: [
          ['全館', '10:00–22:00'],
          ['提早開', '1F サンエー食品館、3F 星巴克 9:00–23:00；1F エディオン、マツキヨ、ハンズ 9:00–22:00'],
          ['餐飲', '1F Food Terrace、2F 美食廣場 10:00–22:00；3F 餐廳街 11:00–22:00'],
          ['地址', '浦添市西洲 3-1-1'],
          ['交通', '那霸機場開車約 15 分；公車官網只有時刻表圖片，沒有站名文字'],
          ['停車', '約 4,000 台，免費']
        ] }
      ],
      src: [
        { t: 'PARCO CITY 官方樓層導覽', u: 'https://www.parcocity.jp/floorguide/index.html' },
        { t: 'PARCO CITY 官方設施頁', u: 'https://www.parcocity.jp/facilities/' },
        { t: 'PARCO CITY 官方交通頁', u: 'https://www.parcocity.jp/access/index.html' },
        TAXFREE_SRC
      ]
    },
    {
      id: 'naha-potama', place: 'naha', type: 'food', match: ['ポークたまご', 'ポーたま', '豬肉蛋飯糰'],
      label: '推薦點餐', sum: '基本款 ¥450・苦瓜天婦羅等特製款 ¥750',
      sections: [
        { tab: '點什麼', kind: 'menu', items: [
          { n: '基本款午餐肉蛋飯糰', ja: 'ポーたま', p: '¥450', note: '第一次吃先點這個' },
          { n: '油味噌、高菜、明太子美乃滋、鮪魚美乃滋等', ja: '油みそ・高菜・明太マヨ・ツナマヨ', p: '¥550' },
          { n: '炸蝦塔塔', ja: 'エビタル', p: '¥750' },
          { n: '苦瓜天婦羅', ja: 'ゴーヤの天ぷら', p: '¥750' },
          { n: '厚炸島豆腐＋油味噌', ja: '島豆腐の厚揚げ油みそ', p: '¥750' },
          { n: '炸沖繩鯉魚', ja: 'グルクン揚げ', p: '¥850', note: '牧志店頁面列為限定' },
          { n: '黑糖燉軟骨排骨', ja: '軟骨ソーキ黒糖煮', p: '¥900', note: '牧志店限定' },
          { n: '海蘊湯', ja: 'もずくスープ', p: '¥350' },
          { n: '迷你沖繩麵', ja: 'ミニ沖縄そば', p: '¥400' }
        ], tips: ['價格來自官方網路菜單 PDF（沒標日期）。', '行程寫的「炸蝦」就是炸蝦塔塔（エビタル）。', '店內可內用，也有賣 Orion 啤酒。'] },
        { tab: '資訊', kind: 'facts', rows: [
          ['營業', '7:00–20:00，全年營業'],
          ['地址', '那霸市松尾 2-8-35'],
          ['電話', '098-867-9550']
        ] }
      ],
      src: [
        { t: 'ポーたま 牧志市場店 官方頁', u: 'https://porktamago.com/shop/001-mks/' },
        { t: 'ポーたま 官方菜單 PDF', u: 'https://porktamago.com/pdf/251006_PTO_webmenu.pdf' }
      ]
    },
    {
      id: 'naha-makishi', place: 'naha', type: 'food', match: ['牧志公設市場'],
      label: '怎麼點', sum: '一樓買海鮮、二樓代煮・調理費另計',
      sections: [
        { tab: '怎麼點', kind: 'text', p: [
          '「持ち上げ」代煮：① 一樓鮮魚或肉舖挑食材、付食材錢 → ② 拿到二樓食堂 → ③ 食堂煮好上桌，調理費在食堂付。',
          '調理費依料理方式不同，每家食堂也不一樣，下單前先問清楚總價和等多久。可以代煮的食材先問一樓店家。'
        ] },
        { tab: '推薦', kind: 'menu', items: [
          { n: '伊勢龍蝦刺身', note: '可請二樓做「半刺身半燒烤」' },
          { n: '夜光貝奶油燒' },
          { n: '石垣牛鹽燒' },
          { n: '海葡萄、島豆腐' }
        ], tips: ['站內攻略估每人約 ¥2,000–3,500，實際看挑的海鮮。'] },
        { tab: '資訊', kind: 'facts', rows: [
          ['營業', '8:00–22:00（各店不同）'],
          ['最後點餐', '一樓代煮食材 19:45，二樓食堂 20:00'],
          ['公休', '每月第 4 個週日；12 月每天營業'],
          ['交通', '單軌牧志站步行約 5 分']
        ] }
      ],
      src: [
        { t: '第一牧志公設市場 官方 持ち上げ說明', u: 'https://www.makishi-public-market.jp/about/howto/' },
        { t: '站內三港攻略', u: 'guide.html' }
      ]
    },
    {
      id: 'naha-ayumi', place: 'naha', type: 'food', match: ['歩のサーターアンダギー', '歩之沖繩甜甜圈'],
      label: '怎麼買', sum: '只有原味・6 顆 ¥750・只收現金',
      warn: '這家只賣原味，沒有黑糖、紅芋口味；11:00 開賣、賣完就收，週日和週三公休（12/18 週五有開）。',
      sections: [
        { tab: '怎麼買', kind: 'menu', items: [
          { n: '原味沖繩甜甜圈 6 顆裝', ja: 'サーターアンダギー', p: '¥750', note: '只收現金，一顆約 ¥125' }
        ], tips: ['常常提早賣完，早點去。', '已經不接電話預約。', '2026 年 6 月起，附近的小禄青果店 9:00 起也有賣。'] },
        { tab: '資訊', kind: 'facts', rows: [
          ['位置', '第一牧志公設市場 2F 一角'],
          ['營業', '11:00 起，賣完為止'],
          ['公休', '週日、週三，盂蘭盆、新年、舊曆新年']
        ] }
      ],
      src: [{ t: 'rikei-miler 歩のサーターアンダギー（2026-12-09 更新）', u: 'https://rikei-miler.com/travel/ayumi-sata-andagi/' }]
    },
    {
      id: 'naha-kokusai', place: 'naha', type: 'spot', match: ['國際通（国際通り）'],
      label: '街區介紹', sum: '全長 1.6km・沿路店家營業時間一覽',
      sections: [
        { tab: '介紹', kind: 'text', p: [
          '全長約 1.6 公里，人稱「奇蹟的一英里」，伴手禮、藥妝、餐廳一路排開。県庁前、美栄橋、牧志三個單軌站都能進出。'
        ] },
        { tab: '沿路店家', kind: 'facts', rows: [
          ['御菓子御殿', '松尾店 9:00–22:00，看得到紅芋塔生產線，2F 有咖啡廳'],
          ['唐吉訶德', '國際通店 9:00–翌 5:00；くもじ店 8:00–翌 1:00'],
          ['扭蛋專賣店', 'ハイサイ大樓 2F，9:30–22:00（行程原有資料）'],
          ['LITOR 漢堡', '11:00–23:00'],
          ['花商、南都製菓、大國、札幌藥妝', '營業時間查不到官方資料']
        ] }
      ],
      src: [
        { t: '站內三港攻略', u: 'guide.html' },
        { t: 'GLTJP 御菓子御殿 國際通松尾店', u: 'https://www.gltjp.com/ja/directory/item/17254/' },
        { t: 'NAVITIME 沖縄のドン・キホーテ', u: 'https://www.navitime.co.jp/category/0206006002/47/' }
      ]
    },
    {
      id: 'naha-okashigoten', place: 'naha', type: 'shop', match: ['御菓子御殿'],
      label: '買什麼', sum: '9:00–22:00・元祖紅芋塔・看得到生產線',
      sections: [
        { tab: '買什麼', kind: 'menu', items: [
          { n: '元祖紅芋塔', ja: '元祖紅いもタルト', note: '招牌，有單顆賣' },
          { n: '紅芋蛋糕捲', ja: '紅いもロール' },
          { n: '紅芋起司塔', ja: '紅いもチーズタルト' },
          { n: '金楚糕、黑糖點心、沖繩甜甜圈' }
        ], tips: ['官方店家頁沒有列價格。'] },
        { tab: '資訊', kind: 'facts', rows: [
          ['營業', '9:00–22:00，全年營業'],
          ['地址', '那霸市松尾 1-2-5，県庁前站步行約 5 分'],
          ['2F', '咖啡廳「ゆくら。」，免費 Wi-Fi'],
          ['付款', '可刷卡；退稅官網沒寫，請問店員']
        ] }
      ],
      src: [{ t: 'GLTJP 御菓子御殿 國際通松尾店', u: 'https://www.gltjp.com/ja/directory/item/17254/' }]
    },
    {
      id: 'naha-litor', place: 'naha', type: 'food', match: ['LITOR'],
      label: '推薦點餐', sum: '水果創意漢堡・招牌鳳梨漢堡・11:00–23:00',
      sections: [
        { tab: '點什麼', kind: 'menu', items: [
          { n: '招牌鳳梨漢堡', ja: 'Signature Pineapple Burger', note: '鳳梨莎莎醬' },
          { n: '酪梨漢堡', ja: 'Avocado Burger' },
          { n: '檸檬羅勒漢堡', ja: 'Lemon Basil Burger', note: '蜂蜜醃檸檬' }
        ], tips: ['查不到單品價格；byFood 寫午餐平均約 US$10。', '和法國主廚合作，Tabelog 漢堡百名店；有兒童餐盤、嬰兒車可進。'] },
        { tab: '資訊', kind: 'facts', rows: [
          ['營業', '11:00–23:00'],
          ['地址', '那霸市久茂地 3-25-20 NORTE 1F'],
          ['交通', '県庁前站步行約 4 分']
        ] }
      ],
      src: [{ t: 'byFood LITOR', u: 'https://www.byfood.com/restaurant/litor-24251' }]
    },
    {
      id: 'naha-donki', place: 'naha', type: 'shop', match: ['國際通店（ドン', '国際通り店（ドン', 'ドン・キホーテ 国際通り'],
      label: '店家資訊', sum: '9:00–翌 5:00・400m 外還有くもじ店',
      sections: [
        { tab: '資訊', kind: 'facts', rows: [
          ['國際通店', '松尾 2-8-19，9:00–翌 5:00，面積大、品項最齊'],
          ['くもじ店', '久茂地 3-29-66，8:00–翌 1:00，5 層樓，主打觀光客，4 個免稅櫃台、有會中文的店員'],
          ['退稅', TAXFREE_NOTE]
        ] }
      ],
      src: [
        { t: 'NAVITIME 沖縄のドン・キホーテ', u: 'https://www.navitime.co.jp/category/0206006002/47/' },
        { t: '琉球新報 くもじ店開幕（2025-06-25）', u: 'https://ryukyushimpo.jp/economics/entry-4374143.html' },
        TAXFREE_SRC
      ]
    },

    /* ================= 石垣島 ================= */
    {
      id: 'ishigaki-andagi', place: 'ishigaki', type: 'food', match: ['ゲンキクール'],
      label: '推薦點餐', sum: '公設市場現炸甜甜圈・配石垣乳酸飲料',
      sections: [
        { tab: '點什麼', kind: 'menu', items: [
          { n: '現炸沖繩甜甜圈', ja: 'サーターアンダギー', note: '公設市場內用區現做現賣' },
          { n: 'ゲンキクール', note: '八重山ゲンキ乳業的乳酸飲料，石垣在地口味' }
        ], tips: ['站內攻略寫乳酸飲料 ¥200，這次沒查到官方價格。'] }
      ],
      src: [
        { t: 'GLTJP 石垣市公設市場', u: 'https://www.gltjp.com/ja/directory/item/13820/' },
        { t: '琉球新報 ゲンキ乳業「クール」', u: 'https://ryukyushimpo.jp/news/entry-1390687.html' }
      ]
    },
    {
      id: 'ishigaki-market', place: 'ishigaki', type: 'mall', match: ['ユーグレナモール'],
      label: '樓層導覽', sum: '公設市場 1F 生鮮・2F 特產中心・3F 食堂',
      sections: [
        { tab: '樓層', kind: 'floors', floors: [
          { f: '1F', g: [['生鮮', '肉、鮮魚、魚板，還有內用區（現炸甜甜圈在這裡）']] },
          { f: '2F', g: [['伴手禮', '石垣市特產品販售中心、T 恤店'], ['體驗', '三線琴體驗']] },
          { f: '3F', g: [['吃飯', 'いちば食堂（沖繩料理）']] }
        ], tips: ['公設市場共 23 家店。'] },
        { tab: '買什麼', kind: 'text', p: [
          '泡盛（請福、白百合）、米薩織小物（ミンサー織）、黑糖、金楚糕、海鹽、苦瓜乾貨（站內攻略）。',
          'ユーグレナモール是公設市場周邊的商店街，T 恤、島上食材做的甜點、飾品都買得到。'
        ] },
        { tab: '資訊', kind: 'facts', rows: [
          ['公設市場', '9:00–20:00（各店不同），每月第 2、4 個週日公休；12/19 是週六'],
          ['地址', '市場：石垣市大川 208；商店街：大川 203'],
          ['交通', '離島碼頭步行約 9 分；商店街沒有停車場']
        ] }
      ],
      src: [
        { t: 'GLTJP 石垣市公設市場', u: 'https://www.gltjp.com/ja/directory/item/13820/' },
        { t: 'るるぶ ユーグレナモール', u: 'https://rurubu.jp/andmore/spot/80042761' },
        { t: '站內三港攻略', u: 'guide.html' }
      ]
    },
    {
      id: 'ishigaki-otsuka', place: 'ishigaki', type: 'food', match: ['おおつか', '大塚燒肉'],
      label: '推薦點餐', sum: '午餐定食 ¥780・石垣牛五花單點 ¥1,400',
      sections: [
        { tab: '點什麼', kind: 'menu', items: [
          { n: '午餐定食（三選一）', p: '¥780', note: '11:00–14:00；石垣牛燒肉／石垣牛內臟（味噌）／雞肉（味噌）' },
          { n: '定食加肉 50g', p: '¥150' },
          { n: '定食加肉 100g', p: '¥300' },
          { n: '生蛋', p: '¥100' },
          { n: '石垣牛五花', ja: '石垣牛カルビ', p: '¥1,400' },
          { n: '石垣牛里肌', ja: '石垣牛ロース', p: '¥1,400' },
          { n: '炙燒握壽司 2 貫', ja: '炙り寿司', p: '¥1,200' }
        ], tips: ['白飯加大免費。', '菜單是行程原有資料，這次沒有重新查證。'] },
        { tab: '資訊', kind: 'facts', rows: [['地址', '石垣市大川 270-2']] }
      ],
      src: [{ t: '行程原有資料', u: '' }]
    },
    {
      id: 'ishigaki-cave', place: 'ishigaki', type: 'spot', match: ['鍾乳洞'],
      label: '景點介紹', sum: '大人 ¥1,100・9:00–18:30・洞內有水琴窟',
      sections: [
        { tab: '介紹', kind: 'text', p: [
          '大型鐘乳石洞，洞內有無數鐘乳石，還有水琴窟的療癒聲音和燈光展示。',
          '園區內「石垣食堂」11:00–16:00，用石垣在地食材做家常菜。'
        ] },
        { tab: '資訊', kind: 'facts', rows: [
          ['門票', '大人 ¥1,100、小孩 ¥550'],
          ['營業', '9:00–18:30（最後入洞 18:00），全年無休'],
          ['地址', '石垣市石垣 1666'],
          ['公車', '「八重山自然村入口」下車步行約 15 分']
        ] }
      ],
      src: [{ t: 'るるぶ 石垣島鍾乳洞', u: 'https://rurubu.jp/andmore/spot/80042710' }]
    },
    {
      id: 'ishigaki-taxfree', place: 'ishigaki', type: 'spot', match: ['退稅'],
      label: '怎麼辦', sum: '11/1 起改退稅制・帶護照和全部商品',
      sections: [
        { tab: '怎麼辦', kind: 'text', p: [
          '2026/11/1 起日本免稅改成「退稅制」：買東西時先付含稅價，最後離開日本的港口（這趟是石垣港）再辦確認。',
          '① 拿護照到海關的機台或電子終端 → ② 綠燈就完成；紅燈要到檢查區給海關看商品 → ③ 海關確認帶出境後退稅。退款方式和時間請問購買的店家。'
        ] },
        { tab: '注意', kind: 'facts', rows: [
          ['金額', '同一家店同一天，未稅滿 ¥5,000'],
          ['期限', '購買後 90 天內，且要在登船手續截止前辦'],
          ['商品', '要全部隨身帶著；一張收據少一件，整張收據都不能退'],
          ['消耗品', '在日本吃掉、用掉的食品化妝品不能退，要主動跟海關說'],
          ['郵輪', '海港也能辦；從日本出發又回日本的郵輪，是在最後出境的機場辦']
        ] }
      ],
      src: [TAXFREE_SRC]
    }
  ];

  function norm(s) { return String(s || '').replace(/[✅⚠️🔥💚⭐\s]/g, ''); }
  function find(title, place) {
    var t = norm(title);
    if (!t) return null;
    for (var i = 0; i < LIST.length; i++) {
      var e = LIST[i];
      if (place && e.place && place !== e.place) continue;
      for (var j = 0; j < e.match.length; j++) {
        if (t.indexOf(norm(e.match[j])) >= 0) return e;
      }
    }
    return null;
  }
  function byId(id) { for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i]; return null; }

  /* 離線檔用：一張可收合的靜態介紹（不需要 JS，樓層全部列出） */
  var PLACE = { miyako: '宮古島', naha: '那霸', ishigaki: '石垣島' };
  function h(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function secHTML(sec) {
    var o = '';
    if (sec.kind === 'menu') {
      o += '<ul class="xi-menu">' + (sec.items || []).map(function (m) {
        return '<li><span>' + h(m.n) + (m.ja ? '<i>' + h(m.ja) + '</i>' : '') + (m.note ? '<i>' + h(m.note) + '</i>' : '') +
          '</span>' + (m.p ? '<b>' + h(m.p) + '</b>' : '') + '</li>';
      }).join('') + '</ul>';
    } else if (sec.kind === 'facts') {
      o += '<dl class="xi-facts">' + (sec.rows || []).map(function (r) {
        return '<div><dt>' + h(r[0]) + '</dt><dd>' + h(r[1]) + '</dd></div>';
      }).join('') + '</dl>';
    } else if (sec.kind === 'floors') {
      o += (sec.floors || []).map(function (f) {
        return '<div class="xi-floor"><b>' + h(f.f) + '</b>' + (f.g || []).map(function (g) {
          return '<p><span>' + h(g[0]) + '</span>' + h(g[1]) + '</p>';
        }).join('') + '</div>';
      }).join('');
    } else {
      o += (sec.p || []).map(function (t) { return '<p>' + h(t) + '</p>'; }).join('');
    }
    if (sec.tips && sec.tips.length) o += '<ul class="xi-tips">' + sec.tips.map(function (t) { return '<li>' + h(t) + '</li>'; }).join('') + '</ul>';
    return o;
  }
  function staticHTML(e, name) {
    if (!e) return '';
    var title = name ? String(name).replace(/✅/g, '').trim() : '';
    return '<details class="xintro"><summary><span class="xi-k">' + h(e.label || '介紹') + '</span>' +
      (title ? '<span class="xi-n">' + h(title) + '</span>' : '') +
      (e.warn ? '<span class="xi-w">要注意</span>' : '') + '<span class="xi-s">' + h(e.sum || '') + '</span></summary>' +
      '<div class="xi-body">' + (e.warn ? '<div class="xi-warn"><b>要注意：</b>' + h(e.warn) + '</div>' : '') +
      (e.sections || []).map(function (s) { return '<h4>' + h(s.tab) + '</h4>' + secHTML(s); }).join('') +
      '<p class="xi-src">來源（' + h(CHECKED) + ' 查，實際以現場為準）：' + (e.src || []).map(function (s) {
        return s.u ? '<a href="' + h(s.u) + '">' + h(s.t) + '</a>' : h(s.t);
      }).join('、') + '</p></div></details>';
  }
  var CHECKED = '2026-12-11';
  var CSS = '.xintro{margin:8px 0 0;border:1px solid #d8e0ea;border-radius:10px;background:#fff;color:#13263d;font-size:13px;line-height:1.55}' +
    '.xintro summary{cursor:pointer;padding:8px 10px;list-style:none;display:flex;flex-wrap:wrap;gap:4px 8px;align-items:baseline}' +
    '.xintro summary::-webkit-details-marker{display:none}.xintro summary::after{content:"展開 ▾";margin-left:auto;font-size:12px;color:#5b6b7c}' +
    '.xintro[open] summary::after{content:"收起 ▴"}.xi-k{font-weight:800}.xi-n{font-weight:700}.xi-s{color:#5b6b7c;flex-basis:100%}' +
    '.xi-w{font-size:11px;font-weight:800;color:#b42318;border:1px solid #b42318;border-radius:6px;padding:0 5px}' +
    '.xi-body{padding:0 10px 10px;border-top:1px solid #e3e8ef}.xi-body h4{margin:10px 0 4px;font-size:13px;color:#0e3a5d}.xi-body p{margin:4px 0}' +
    '.xi-warn{margin-top:8px;border:1px solid #b42318;border-left-width:4px;border-radius:8px;padding:6px 9px;background:#fdf1ea}.xi-warn b{color:#b42318}' +
    '.xi-menu{list-style:none;margin:0;padding:0}.xi-menu li{display:flex;gap:10px;align-items:baseline;padding:5px 0;border-bottom:1px solid #eef1f5}' +
    '.xi-menu li span{flex:1;font-weight:700}.xi-menu i{display:block;font-style:normal;font-weight:400;font-size:12px;color:#5b6b7c}.xi-menu li b{white-space:nowrap}' +
    '.xi-facts{margin:0}.xi-facts div{display:grid;grid-template-columns:5.2em 1fr;gap:8px;padding:4px 0;border-bottom:1px solid #eef1f5}.xi-facts dt{font-weight:800}.xi-facts dd{margin:0;overflow-wrap:anywhere}' +
    '.xi-floor{margin:6px 0}.xi-floor>b{display:inline-block;background:#0e3a5d;color:#fff;border-radius:6px;padding:0 7px;font-size:12px}.xi-floor p span{display:block;font-size:12px;color:#5b6b7c}' +
    '.xi-tips{margin:6px 0 0;padding-left:18px;font-size:12.5px;color:#5b6b7c}.xi-src{font-size:12px;color:#5b6b7c;overflow-wrap:anywhere}.xi-src a{color:#146b8c}' +
    '@media print{.xintro .xi-body{display:block}}';

  root.TripIntro = { list: LIST, find: find, byId: byId, checked: CHECKED, staticHTML: staticHTML, css: CSS };
})(typeof window !== 'undefined' ? window : globalThis);
