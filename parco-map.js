/* PARCO CITY（サンエー浦添西海岸パルコシティ）樓層地圖導覽
 * 店名、樓層、區域（橘／綠／藍）、免稅：照官方樓層導覽 https://www.parcocity.jp/floorguide/ （2026-12-11 查）。
 * 圖上位置：照官方樓層圖 img_floor-1f/2f/3f.png 目測，座標是那張圖縮成 1280 寬時的位置，約略位置，到現場以館內指標為準。
 * 細分類和「高單價」是整理的，官網只分流行、生活雜貨、美食、服務四類。
 * 高單價：精品、珠寶婚戒、名牌包、專櫃保養、家電，以及高價燒肉；依品牌一般售價判斷。
 * 人氣：9 篇台灣人寫的 PARCO CITY 文章（清單在 POP_SRC），有 3 篇以上提到、而且還在官方導覽裡的店才標；數字是提到的篇數，不是排名。
 * 自成一體、不連網：parco.html 直接用。
 */
(function factory(root){
'use strict';

var CHECKED='2026-12-11';
var FLOORS=['1F','2F','3F'];
/* 每層的可視範圍與外框（官方圖縮成 1280 寬時的座標） */
var VIEW={
 '1F':{vb:[0,196,1280,530],cut:[370,853],
  body:[['M150,237H768V715H155V605H65V345H150Z']],
  extra:'<rect class="pm-road" x="778" y="235" width="67" height="480"/><text class="pm-note" x="811" y="480" transform="rotate(-90 811 480)">道路（過馬路到藍區 EDION）</text>'
   +'<rect class="pm-park" x="855" y="395" width="375" height="198" rx="6"/><text class="pm-note" x="1042" y="500" text-anchor="middle">平面停車場</text>',
  annex:'M855,235H1230V385H855Z',
  blocks:[[155,525,497,715,'サンエー食品館','超市'],[512,525,727,715,'ハンズ','HANDS'],[65,525,155,605,'マツキヨ',''],[855,235,1230,360,'エディオン','EDION 家電']],
  marks:[[260,256,'美食區 Food Terrace'],[205,412,'マーケットプラザ']]},
 '2F':{vb:[0,196,1280,505],cut:[358,755],
  body:[['M0,313H133V250H540V240H630V250H1188V550H612L603,560V690H105V543H0Z']],
  extra:'',annex:'',
  blocks:[[1040,252,1188,373,'H&M',''],[1040,392,1188,550,'ZARA',''],[412,600,603,690,'ジーユー','GU']],
  marks:[[648,276,'美食廣場 FOOD HALL'],[703,438,'中央廣場']]},
 '3F':{vb:[0,196,1280,505],cut:[358,755],
  body:[['M0,313H133V250H540V240H770V250H1188V550H640V625H603V690H105V550H0Z']],
  extra:'',annex:'',
  blocks:[[0,313,133,430,'ユニクロ','UNIQLO'],[0,430,133,550,'無印良品','MUJI'],[848,392,1188,550,'ユナイテッドシネマ','電影院'],[1040,252,1188,345,'namco','遊樂場']],
  marks:[[660,236,'餐廳街']]}
};

/* 分類：g = 大類（吃／買／玩／服務） */
var GROUPS=[['eat','吃'],['buy','買'],['fun','玩'],['svc','服務']];
var CATS=[
 ['meal','eat','正餐'],['fast','eat','速食輕食'],['sweet','eat','甜點咖啡'],
 ['mart','buy','超市超商'],['gift','buy','伴手禮'],['drug','buy','藥妝'],['beauty','buy','美妝保養'],
 ['wear','buy','綜合服飾'],['lady','buy','女裝'],['inner','buy','內衣'],['sport','buy','運動戶外'],['shoe','buy','鞋'],
 ['bag','buy','包包配件'],['jewel','buy','珠寶鐘錶'],['eye','buy','眼鏡隱眼'],['tech','buy','家電'],
 ['home','buy','生活雜貨'],['cheap','buy','均一價小物'],['kids','buy','童裝母嬰'],['book','buy','書籍樂器'],
 ['toy','fun','玩具動漫'],['capsule','fun','扭蛋'],['movie','fun','電影遊樂場'],
 ['tax','svc','免稅退稅'],['desk','svc','服務台 ATM 郵局'],['mobile','svc','手機門市'],['care','svc','美容按摩'],['clinic','svc','診所'],['other','svc','其他服務']
];
var CAT={};CATS.forEach(function(c,i){CAT[c[0]]={id:c[0],g:c[1],n:c[2],i:i};});
var ZONE={o:'橘區',g:'綠區',b:'藍區'};

/* 店：[樓層, x, y, 官方店名, 中文名（沒有就空）, 說明, 分類, 區域, 標記]
 * 標記：t = 官網標示 TAX FREE（可免稅），h = 高單價 */
var S=[
/* ---- 1F 橘區 ---- */
['1F',167,282,"PIER’S BAKERY",'','義式餐廳、麵包','meal','o',''],
['1F',205,282,'大阪王将','','餃子、中華料理','meal','o',''],
['1F',235,282,'丸亀製麺','丸龜製麵','讚岐烏龍麵','meal','o',''],
['1F',308,290,'ピッピのおにぎりセンター','','飯糰、定食','fast','o',''],
['1F',282,306,'ケンタッキー・フライド・チキン','肯德基','炸雞','fast','o',''],
['1F',351,276,'Soup Stock Tokyo','','湯品、輕食','fast','o',''],
['1F',90,387,'浦添パルコシティ郵便局','郵局','可寄明信片、包裹','desk','o',''],
['1F',121,330,'ATM・外貨両替機','ATM、外幣兌換機','官網寫海外卡可用的 ATM 在橘區、綠區','desk','o',''],
['1F',244,382,'インフォメーションカウンター','服務台','9:00–22:00，可借嬰兒車、輪椅','desk','o',''],
['1F',135,387,'カルディコーヒーファーム','卡爾迪','進口食品、咖啡豆','mart','o','t'],
['1F',197,355,'久世福商店','','日式高湯、調味料','gift','o','t'],
['1F',244,352,'ルピシア','LUPICIA','茶葉','gift','o','t'],
['1F',212,378,'杉養蜂園','','蜂蜜','gift','o','t'],
['1F',283,339,'旬果屋フルーツスタンド','','水果三明治、果昔、霜淇淋','sweet','o',''],
['1F',310,352,'ブルーシール','Blue Seal','沖繩冰淇淋','sweet','o',''],
['1F',336,350,'OKINAWA CERRADO COFFEE','','沖繩咖啡豆','gift','o',''],
['1F',360,350,'HAPPY BOWLS','','巴西莓碗','sweet','o',''],
['1F',287,380,'フラワーショップ はなまさ','花店','鮮花','other','o',''],
['1F',335,380,'沖縄宝島','沖繩寶島','沖繩伴手禮','gift','o','t'],
['1F',80,432,'クイックウォッシュ','','洗車','other','o',''],
['1F',106,432,'Ameri ジェラート','','義式冰淇淋','sweet','o',''],
['1F',139,434,'ミスタードーナツ','Mister Donut','甜甜圈、咖啡','sweet','o',''],
['1F',83,460,'アンティ・アンズ','Auntie Anne’s','椒鹽脆餅','fast','o',''],
['1F',81,488,'築地銀だこ','','章魚燒、鯛魚燒','fast','o',''],
['1F',142,486,'プーゾ＆檸檬とスパイス','','起司蛋糕、檸檬水、沖繩伴手禮','sweet','o','t'],
['1F',110,543,'マツモトキヨシ','松本清','藥妝','drug','o','t'],
['1F',326,560,'サンエー食品館','San-A 超市','超市，9:00 就開','mart','o','t'],
/* ---- 1F 綠區 ---- */
['1F',326,460,'サンエー化粧品コーナー','San-A 化妝品專櫃','開架與專櫃化妝品，分在通道兩側','beauty','g','t'],
['1F',428,298,'LITTLE MERMAID','小美人魚','麵包咖啡','sweet','g',''],
['1F',415,367,'ハウス オブ ローゼ','','保養品','beauty','g','t'],
['1F',415,386,'SuiSavon 首里石鹸','首里石鹼','沖繩手工皂、保養','gift','g','t'],
['1F',460,376,'Thingsly','','女裝、包包、雜貨','lady','g',''],
['1F',507,292,'3COINS＋plus','','300 日圓雜貨','cheap','g','t'],
['1F',575,280,'ペットショップ ワンラブ','寵物店','寵物用品','other','g',''],
['1F',675,282,'しゃぶしゃぶ美山','','涮涮鍋','meal','g',''],
['1F',719,282,'ちいかわレストラン','吉伊卡哇餐廳','主題餐廳、周邊','meal','g','t'],
['1F',523,351,'サンキューマート','','390 日圓雜貨','cheap','g','t'],
['1F',565,351,'LUNA EARTH','','女裝、飾品','lady','g','t'],
['1F',599,351,'Measis','','隱形眼鏡','eye','g',''],
['1F',633,352,'キャラトラステーション','','卡通角色、旅行雜貨','toy','g','t'],
['1F',675,353,'ガシャポンバンダイオフィシャルショップ','萬代扭蛋專賣店','扭蛋','capsule','g',''],
['1F',708,359,'TUTU wedding produce','','婚禮諮詢','other','g',''],
['1F',520,379,'P.R.S カトレアサックス','','包包、皮夾','bag','g','t'],
['1F',555,379,'琉球アスティーダ×ReCORE鍼灸接骨院','','針灸整骨','clinic','g',''],
['1F',585,380,'漢方みず堂薬局','','漢方藥局','drug','g','t'],
['1F',625,381,'スマートクール','','手機維修','mobile','g',''],
['1F',670,384,'アイプリモ','','婚戒、訂婚戒','jewel','g','th'],
['1F',709,383,'ESTELLE LUXURY','','珠寶飾品','jewel','g',''],
['1F',537,434,'GLOBAL TAX FREE','免稅櫃台','退稅：10:00–22:00，限購買當天，要帶護照','tax','g','t'],
['1F',582,436,'山城時計店','','鐘錶、珠寶','jewel','g','th'],
['1F',634,439,'F PREMIUM-PLAZA','','健康用品','other','g',''],
['1F',672,439,'BIJOUPIKO','','婚戒、訂婚戒','jewel','g','th'],
['1F',708,421,'ストーンマーケット','','天然石飾品','jewel','g','t'],
['1F',709,470,'ラフィネ','','按摩','care','g',''],
['1F',582,484,'studio CLIP','','女裝、生活雜貨','lady','g','t'],
['1F',633,483,'POLA THE BEAUTY','POLA','專櫃保養、美容','beauty','g','th'],
['1F',672,482,'ゲオモバイル','','二手手機','mobile','g','t'],
['1F',709,492,'JACKY select','','雜貨','home','g',''],
['1F',749,378,'ATM','ATM','綠區出入口旁','desk','g',''],
['1F',620,560,'ハンズ','HANDS','生活雜貨、文具、化妝品，9:00 就開','home','g','t'],
['1F',745,592,'Lounge-T','','汽車展示間','other','g',''],
/* ---- 1F 藍區（過馬路的另一棟） ---- */
['1F',905,265,'エディオン','EDION','家電、手機、手錶，9:00 就開','tech','b','th'],
['1F',880,376,'サンエーパルコシティチャンスセンター','彩券行','彩券','other','b',''],

/* ---- 2F 橘區 ---- */
['2F',209,288,'サンエー衣料館（メンズ）','San-A 服飾館・男裝','男裝','wear','o','t'],
['2F',91,430,'サンエー衣料館（インナー）','San-A 服飾館・內衣','內衣、睡衣','inner','o','t'],
['2F',97,535,'サンエー衣料館（文具・ホビー）','San-A 服飾館・文具玩具','文具、玩具','toy','o','t'],
['2F',186,540,'サンエー衣料館（ファッション雑貨）','San-A 服飾館・配件','包包、配件','bag','o','t'],
['2F',170,652,'サンエー衣料館（寝具・インテリア）','San-A 服飾館・寢具','寢具、家飾','home','o','t'],
['2F',270,652,'サンエー衣料館（シューズ）','San-A 服飾館・鞋','鞋','shoe','o','t'],
['2F',311,302,'珈琲待夢','','咖啡店','sweet','o',''],
['2F',30,432,'アカチャンホンポ','阿卡將','嬰幼兒用品、童裝','kids','o','t'],
['2F',189,366,'フルーツギャザリング','','化妝品','beauty','o','t'],
['2F',261,376,'２３区','','女裝','lady','o','t'],
['2F',299,376,'Gready Brilliant','','女裝、配件','lady','o','t'],
['2F',349,376,'MEDOC','','女裝、配件','lady','o','t'],
['2F',260,416,'ヘアカラー専門店fufu','','染髮','care','o','t'],
['2F',316,435,'Francfranc','','家居雜貨','home','o',''],
['2F',261,450,'AIMER','','女裝、禮服','lady','o','t'],
['2F',263,511,'anySiS','','女裝','lady','o','t'],
['2F',301,511,'AVO.HANDMADE','','手作飾品、童裝','bag','o',''],
['2F',333,511,'RE:ALLY','','女裝','lady','o','t'],
['2F',263,551,'WHITECLOSET','','飾品配件','bag','o','t'],
['2F',302,551,'マイまくら','','訂製枕頭','home','o',''],
['2F',348,551,'CHELSEA New York','','飾品配件','bag','o','t'],
['2F',117,591,'ママのリフォーム','','改衣服、修鞋修包','other','o',''],
/* ---- 2F 綠區 ---- */
['2F',380,281,'BAYFLOW','','男女服飾、雜貨','wear','g','t'],
['2F',443,283,'niko and ...','','男女服飾、雜貨','wear','g','t'],
['2F',503,283,'STARRY HOME','','家居雜貨','home','g','t'],
['2F',549,259,'A&W','','漢堡、麥根沙士','fast','g',''],
['2F',580,253,'ステーキハウス88Jr.','','牛排','meal','g',''],
['2F',612,253,'タコライスcafé きじむなぁ','','塔可飯','meal','g',''],
['2F',544,303,'サーティワンアイスクリーム','31 冰淇淋','冰淇淋','sweet','g',''],
['2F',621,310,'仙台牛たん物語','','牛舌、蕎麥麵','meal','g',''],
['2F',647,306,'極味や','','漢堡排','meal','g',''],
['2F',673,309,'オ肉ヤ YOSHIMI','','肉料理','meal','g',''],
['2F',621,335,'Sucre','','可麗餅','sweet','g',''],
['2F',647,333,'Lindt','瑞士蓮','巧克力、咖啡','sweet','g',''],
['2F',673,335,'一風堂','','拉麵','meal','g',''],
['2F',744,285,'博多めんたい やまや食堂','','明太子定食','meal','g',''],
['2F',744,309,'麦とろヘルシー村','','麥飯、山藥泥','meal','g',''],
['2F',744,338,'鳥と卵の専門店 鳥玉','','雞肉、雞蛋料理','meal','g',''],
['2F',399,376,'EPOCHGATE','','飾品配件','bag','g','t'],
['2F',400,408,'銀座ダイヤモンドシライシ','','婚戒、鑽石','jewel','g','th'],
['2F',365,434,'サンマルクカフェ','聖瑪克咖啡','咖啡、巧克力可頌','sweet','g',''],
['2F',400,444,'intimissimi','','內衣','inner','g','t'],
['2F',365,511,"BIBI'S BOUTIQUE",'','女裝、童裝','lady','g',''],
['2F',399,511,'RANDA','','女鞋','shoe','g','t'],
['2F',400,551,"SAC'S BAR",'','包包','bag','g','t'],
['2F',363,647,'ムラサキスポーツ','','衝浪、滑板、運動','sport','g','t'],
['2F',427,637,'OWNDAYS','','眼鏡、太陽眼鏡','eye','g','t'],
['2F',474,371,"FREAK'S STORE",'','男女服飾','wear','g','t'],
['2F',480,416,'docomo howlive','','共享辦公室','other','g',''],
['2F',480,451,'VIS／ROPÉ PICNIC','','女裝','lady','g','t'],
['2F',537,384,'PLAZA','','進口美妝、零食、雜貨','beauty','g','t'],
['2F',585,388,"'47 OKINAWA",'','棒球帽','bag','g','t'],
['2F',616,376,'SWAROVSKI','施華洛世奇','水晶飾品、手錶','jewel','g','th'],
['2F',616,396,'SABON','','身體保養','beauty','g','t'],
['2F',522,442,'Calvin Klein','','服飾、內衣','wear','g','th'],
['2F',553,444,'PEACH JOHN','','內衣','inner','g','t'],
['2F',585,440,'Dr.Martens／OKI★ROCK','','靴子、鞋','shoe','g','th'],
['2F',616,452,'GODIVA','','巧克力','sweet','g',''],
['2F',491,510,'PARIS MIKI','','眼鏡','eye','g','t'],
['2F',523,511,'SLY','','女裝','lady','g','t'],
['2F',566,509,'MOUSSY','','女裝','lady','g','t'],
['2F',485,555,'ABC-MART','','鞋','shoe','g','t'],
['2F',552,542,'HUF','','街頭服飾','wear','g','t'],
['2F',655,521,'URBAN RESEARCH DOORS','','男女服飾、童裝、雜貨','wear','g','t'],
['2F',709,521,'SORA','','運動戶外','sport','g','t'],
['2F',462,625,'ジーユー','GU','平價服飾','wear','g','t'],
/* ---- 2F 藍區 ---- */
['2F',760,523,'THE NORTH FACE／HELLY HANSEN','','戶外服飾','sport','b','t'],
['2F',767,324,'コスメテリア','','化妝品','beauty','b','t'],
['2F',804,321,'ALBION DRESSER','ALBION','專櫃保養','beauty','b','th'],
['2F',834,324,'POTR','','吉田包系列','bag','b','th'],
['2F',871,292,'Bianca','','美甲、睫毛','care','b',''],
['2F',871,323,'Pandora','潘朵拉','手鍊串飾','jewel','b','th'],
['2F',912,306,'SENSE OF PLACE','','男女服飾','wear','b','t'],
['2F',770,392,'MICHAEL KORS','','包包、配件','bag','b','th'],
['2F',803,392,'GRACE CONTINENTAL','','女裝','lady','b','t'],
['2F',834,392,'atmos','','球鞋','shoe','b','t'],
['2F',867,392,'A|X ARMANI EXCHANGE','','男女服飾','wear','b','th'],
['2F',908,378,'4℃','','珠寶、手錶','jewel','b','th'],
['2F',908,417,'festaria VOYAGE','','珠寶','jewel','b','th'],
['2F',770,441,'COACH','','包包、配件','bag','b','th'],
['2F',817,446,'ポロ ラルフ ローレン','Polo Ralph Lauren','男女童服飾','wear','b','th'],
['2F',867,443,"LEVI'S® STORE",'','牛仔褲','wear','b','t'],
['2F',908,452,'Lunetterie','','太陽眼鏡','eye','b','t'],
['2F',959,407,'SHOETELIER','','鞋','shoe','b','t'],
['2F',948,443,'Esthe Pro Labo','','美容保健食品','beauty','b','t'],
['2F',962,461,'THE KISS','','對戒、飾品','jewel','b','th'],
['2F',990,435,'タリーズコーヒー＆TEA','塔利咖啡','咖啡','sweet','b',''],
['2F',1114,276,'H&M','','平價服飾','wear','b','t'],
['2F',1114,420,'ZARA','','服飾','wear','b','t'],
['2F',923,506,'Chocolate Jesus','','男裝、配件','wear','b','t'],
['2F',877,525,'WONDER CUBE','','男女服飾','wear','b','t'],

/* ---- 3F 橘區 ---- */
['3F',66,336,'ユニクロ','UNIQLO','平價服飾','wear','o','t'],
['3F',66,456,'無印良品','MUJI','生活雜貨、服飾、食品','home','o','t'],
['3F',199,281,'GLOBAL WORK','','男女童服飾','wear','o','t'],
['3F',272,278,'銀座グラティア・ラココ','','美容、除毛','care','o',''],
['3F',314,297,'ALBA歯科＆矯正歯科','','牙醫','clinic','o',''],
['3F',193,372,"nana’s green tea",'','抹茶甜點','sweet','o',''],
['3F',263,381,'SKECHERS','','鞋','shoe','o','t'],
['3F',302,390,'crocs','','鞋','shoe','o','t'],
['3F',350,390,'Top of the hill','','男女服飾','wear','o','t'],
['3F',263,435,'2nd STREET','','二手服飾','wear','o','t'],
['3F',298,442,'DIFFERENCE','','訂製西裝','wear','o','t'],
['3F',330,442,'SUIT SELECT','','西裝','wear','o','t'],
['3F',175,511,'JINS','','眼鏡','eye','o','t'],
['3F',212,511,'サーモス ストア','膳魔師','保溫瓶、便當盒','home','o','t'],
['3F',174,546,'shoes shop MATSUMOTO／REGAL SHOES','','鞋','shoe','o','t'],
['3F',212,546,'Style','','家具家飾','home','o',''],
['3F',264,511,'Hare no hi','','生活雜貨','home','o',''],
['3F',303,511,'スーモカウンター','','買房諮詢','other','o',''],
['3F',350,511,'Ludic Park','','女裝、配件','lady','o',''],
['3F',264,547,'aimerfeel','','內衣','inner','o','t'],
['3F',303,547,'ネイス体操教室','','兒童體操','other','o',''],
['3F',335,547,'HUND RED JAPAN','','包包、行李箱','bag','o','t'],
['3F',150,653,'ローソン浦添西海岸','Lawson 便利商店','超商，裡面有 ATM','mart','o',''],
['3F',190,662,'スタジオアリス','','兒童照相館','other','o',''],
['3F',205,627,'KOMEHYO買取センター','','名牌收購','other','o',''],
['3F',248,652,'Standard Products','','300 日圓起生活雜貨','cheap','o',''],
['3F',292,638,'DAISO','大創','百元商店','cheap','o',''],
/* ---- 3F 綠區 ---- */
['3F',367,268,'うみそら眼科','','眼科','clinic','g',''],
['3F',377,296,'中央コンタクト','','隱形眼鏡','eye','g','t'],
['3F',398,283,'ドコモショップ','docomo','手機門市','mobile','g',''],
['3F',429,283,'ソフトバンク／ワイモバイル','SoftBank','手機門市','mobile','g',''],
['3F',461,283,'au Style','','手機門市','mobile','g',''],
['3F',502,266,'コムサイズム','COMME ÇA ISM','男女童服飾','wear','g','t'],
['3F',517,293,'楽天モバイル','樂天行動','手機門市','mobile','g',''],
['3F',554,302,'ゴンチャ','貢茶','手搖茶','sweet','g',''],
['3F',402,379,'サンエーNintendo Area','任天堂專區','任天堂遊戲、周邊','toy','g','t'],
['3F',402,435,'POP MART','泡泡瑪特','盲盒公仔','toy','g','t'],
['3F',366,441,'JAY AMAMI','','男女服飾','wear','g',''],
['3F',461,379,'どんぐり共和国','橡子共和國','吉卜力周邊','toy','g','t'],
['3F',492,379,'シーサーのおみやげやさん','','沖繩角色伴手禮','gift','g','t'],
['3F',536,388,'Hobby shop G-SouL','','模型、公仔','toy','g','t'],
['3F',483,416,'PETI＆HEIM','','角色雜貨','toy','g','t'],
['3F',482,450,"MARKEY'S",'','童裝','kids','g','t'],
['3F',524,445,'MIKI HOUSE','','童裝、嬰兒用品','kids','g','t'],
['3F',586,388,'レゴ®ストア','樂高','樂高','toy','g','t'],
['3F',618,388,'petit main','','童裝','kids','g','t'],
['3F',570,431,'浦添市子育て支援センター てぃんさぐ','','育兒支援中心','other','g',''],
['3F',585,454,'シルバニアファミリー森のお家／マスターピース','森林家族','森林家族、拼圖','toy','g','t'],
['3F',618,451,'LOVETOXIC','','少女服飾','kids','g','t'],
['3F',570,270,'和風亭','','日式定食','meal','g',''],
['3F',627,258,'博多天ぷら たかお','','天婦羅','meal','g',''],
['3F',672,258,'北海道キッチンYOSHIMI','','洋食','meal','g',''],
['3F',731,258,'叙々苑','','高價燒肉','meal','g','h'],
['3F',642,317,'廻転寿司まぐろ問屋やざえもん','','迴轉壽司','meal','g',''],
['3F',684,317,'かつ乃屋','','炸豬排','meal','g',''],
['3F',724,317,'PANDA EXPRESS','熊貓快餐','美式中餐','fast','g',''],
['3F',457,511,'BABYDOLL','','童裝、親子裝','kids','g','t'],
['3F',492,511,'ベビーパーク／トイズアカデミー','','幼兒教室','other','g',''],
['3F',525,511,'BeBe Petits Pois Vert','','童裝','kids','g','t'],
['3F',561,511,'F.O.Store','','童裝','kids','g','t'],
['3F',457,547,'RETRO GIRL','','女裝','lady','g',''],
['3F',492,547,'Re:MAKE','','化妝品','beauty','g','t'],
['3F',525,547,'にしむらゆうじ購買部 出張所','','角色周邊','toy','g',''],
['3F',565,544,'NANTENuraraka','','男女服飾','wear','g','t'],
['3F',403,511,'illusie300','','300 日圓雜貨','cheap','g',''],
['3F',404,547,'GORGE','','女裝','lady','g',''],
['3F',367,547,'ほけんの110番','','保險諮詢','other','g',''],
['3F',445,655,'WEGO','','平價服飾','wear','g','t'],
['3F',509,655,'島村楽器','','樂器','book','g','t'],
['3F',573,654,'ヴィレッジヴァンガード','Village Vanguard','書、怪奇雜貨','book','g','t'],
['3F',391,634,'カプセルトイ専門店 オトナモ','扭蛋專賣店','扭蛋','capsule','g',''],
['3F',586,604,'月島もんじゃ くうや','','文字燒','meal','g',''],
['3F',648,532,'Nuna Baby Okinawa','','嬰兒用品','kids','g',''],
/* ---- 3F 藍區 ---- */
['3F',975,297,'HMV&BOOKS OKINAWA','','書、CD','book','b','t'],
['3F',1065,300,'namco','','遊樂場','movie','b',''],
['3F',1064,380,'バンダイナムコ オフィシャルショップ','萬代南夢宮','動漫周邊','toy','b',''],
['3F',790,314,'THE PLATINUM','','吃到飽自助餐','meal','b',''],
['3F',871,314,'ピッツェリア マリノ','','披薩','meal','b',''],
['3F',757,415,'スターバックス コーヒー','星巴克','咖啡，9:00 就開','sweet','b',''],
['3F',818,448,'ABC-MART GRANDSTAGE','','鞋、運動服','shoe','b','t'],
['3F',729,514,"OSHMAN’S",'','運動戶外','sport','b','t'],
['3F',1018,400,'ローソン・ユナイテッドシネマ','電影院','電影','movie','b','']
];

/* 設施圖示：[樓層, x, y, 種類]；esc 電扶梯、elv 電梯、wc 廁所、door 出入口、park 停車場 */
var FAC=[
 ['1F',175,440,'esc'],['1F',436,341,'esc'],['1F',503,458,'esc'],['1F',752,425,'esc'],['1F',1075,366,'esc'],
 ['1F',210,490,'elv'],['1F',708,447,'elv'],['1F',1135,336,'elv'],
 ['1F',418,256,'wc'],['1F',484,580,'wc'],['1F',1207,318,'wc'],
 ['1F',380,232,'door'],['1F',46,328,'door'],['1F',46,512,'door'],['1F',760,262,'door'],['1F',767,320,'door'],['1F',767,517,'door'],['1F',1236,366,'door'],
 ['2F',145,417,'esc'],['2F',376,329,'esc'],['2F',436,417,'esc'],['2F',657,418,'esc'],['2F',378,598,'esc'],['2F',973,362,'esc'],
 ['2F',180,466,'elv'],['2F',616,419,'elv'],['2F',1021,329,'elv'],['2F',1208,413,'elv'],
 ['2F',316,265,'wc'],['2F',790,265,'wc'],['2F',1210,325,'wc'],['2F',622,585,'wc'],['2F',120,622,'wc'],
 ['2F',1240,382,'park'],
 ['3F',148,417,'esc'],['3F',384,333,'esc'],['3F',437,415,'esc'],['3F',660,414,'esc'],['3F',384,590,'esc'],['3F',976,359,'esc'],
 ['3F',184,462,'elv'],['3F',619,418,'elv'],['3F',1024,330,'elv'],['3F',1207,385,'elv'],
 ['3F',308,265,'wc'],['3F',786,264,'wc'],['3F',1211,296,'wc'],['3F',622,585,'wc'],['3F',120,620,'wc'],
 ['3F',1240,354,'park']
];
/* 圖示用線條畫，不靠特殊字元（有些手機字型沒有箭頭符號） */
var FAC_ICON={esc:'<path class="ln" d="M-6,5H-2L4,-3H7M1,-6H7V0" transform="translate(-0.5,0.5)"/>',elv:'<path class="fl" d="M-4,-1.5L0,-6.5L4,-1.5ZM-4,1.5L0,6.5L4,1.5Z"/>',wc:'<text y="3.8">WC</text>',door:'<path class="ln" d="M-6.5,0H6.5M-3,-3.5L-6.5,0L-3,3.5M3,-3.5L6.5,0L3,3.5"/>',park:'<text y="5">P</text>'};
var FAC_NAME={esc:'電扶梯',elv:'電梯',wc:'廁所',door:'出入口',park:'往停車場'};
var PARK_NOTE={'2F':'往停車場 P3F・P4F','3F':'往停車場 P5F・P6F'};

var SHOPS=S.map(function(r,i){
 var c=CAT[r[6]]||CAT.other;
 return {i:i,f:r[0],x:r[1],y:r[2],ja:r[3],zh:r[4],d:r[5],cat:c.id,g:c.g,zone:r[7],tax:r[8].indexOf('t')>=0,hi:r[8].indexOf('h')>=0,
  key:(r[3]+' '+r[4]+' '+r[5]+' '+c.n).toLowerCase()};
});
function title(s){return s.zh&&s.zh!==s.ja?s.zh+'（'+s.ja+'）':s.ja;}

/* 圖上短名（台灣人常講的叫法優先；沒列的用中文名或官方名） */
var LAB={"サンエー食品館":"San-A 超市","ハンズ":"HANDS","マツモトキヨシ":"松本清","エディオン":"EDION 家電","ジーユー":"GU","ユニクロ":"UNIQLO","ローソン・ユナイテッドシネマ":"電影院","PIER’S BAKERY":"PIER’S BAKERY","ピッピのおにぎりセンター":"ピッピ飯糰","Soup Stock Tokyo":"Soup Stock","ATM・外貨両替機":"ATM 換匯","カルディコーヒーファーム":"KALDI","旬果屋フルーツスタンド":"旬果屋","OKINAWA CERRADO COFFEE":"CERRADO 咖啡","HAPPY BOWLS":"HAPPY BOWLS","クイックウォッシュ":"洗車","Ameri ジェラート":"Ameri 冰淇淋","アンティ・アンズ":"Auntie Anne’s","プーゾ＆檸檬とスパイス":"プーゾ","サンエー化粧品コーナー":"San-A 化妝品","ハウス オブ ローゼ":"HOUSE OF ROSE","3COINS＋plus":"3COINS","ペットショップ ワンラブ":"寵物店","しゃぶしゃぶ美山":"美山涮涮鍋","サンキューマート":"Thank you mart","キャラトラステーション":"キャラトラ","ガシャポンバンダイオフィシャルショップ":"萬代扭蛋","TUTU wedding produce":"TUTU","P.R.S カトレアサックス":"カトレアサックス","琉球アスティーダ×ReCORE鍼灸接骨院":"針灸接骨","漢方みず堂薬局":"みず堂薬局","スマートクール":"SMARTCOOL","アイプリモ":"I-PRIMO","F PREMIUM-PLAZA":"F PREMIUM","ゲオモバイル":"GEO 手機","サンエーパルコシティチャンスセンター":"彩券行",
"サンエー衣料館（メンズ）":"San-A 男裝","サンエー衣料館（インナー）":"San-A 內衣","サンエー衣料館（文具・ホビー）":"San-A 文具玩具","サンエー衣料館（ファッション雑貨）":"San-A 配件","サンエー衣料館（寝具・インテリア）":"San-A 寢具","サンエー衣料館（シューズ）":"San-A 鞋","フルーツギャザリング":"Fruit GATHERING","ヘアカラー専門店fufu":"fufu 染髮","AVO.HANDMADE":"AVO.","CHELSEA New York":"CHELSEA","ステーキハウス88Jr.":"88 牛排","タコライスcafé きじむなぁ":"きじむなぁ","サーティワンアイスクリーム":"31 冰淇淋","仙台牛たん物語":"仙台牛舌","オ肉ヤ YOSHIMI":"オ肉ヤ","Lindt":"Lindt","博多めんたい やまや食堂":"やまや食堂","麦とろヘルシー村":"麦とろ","鳥と卵の専門店 鳥玉":"鳥玉","銀座ダイヤモンドシライシ":"シライシ","サンマルクカフェ":"聖瑪克咖啡","BIBI'S BOUTIQUE":"BIBI’S","ムラサキスポーツ":"ムラサキ","docomo howlive":"docomo","VIS／ROPÉ PICNIC":"VIS / ROPÉ","SWAROVSKI":"SWAROVSKI","Dr.Martens／OKI★ROCK":"Dr.Martens","URBAN RESEARCH DOORS":"URBAN RESEARCH","THE NORTH FACE／HELLY HANSEN":"THE NORTH FACE","コスメテリア":"cosmeteria","ALBION DRESSER":"ALBION","Pandora":"Pandora","GRACE CONTINENTAL":"GRACE","A|X ARMANI EXCHANGE":"A|X","festaria VOYAGE":"festaria","ポロ ラルフ ローレン":"POLO","LEVI'S® STORE":"LEVI’S","タリーズコーヒー＆TEA":"TULLY’S","Chocolate Jesus":"Chocolate Jesus",
"銀座グラティア・ラココ":"ラココ","ALBA歯科＆矯正歯科":"ALBA 牙科","nana’s green tea":"nana’s green tea","サーモス ストア":"膳魔師","shoes shop MATSUMOTO／REGAL SHOES":"REGAL","スーモカウンター":"SUUMO","ネイス体操教室":"體操教室","HUND RED JAPAN":"HUND RED","ローソン浦添西海岸":"LAWSON","スタジオアリス":"照相館","KOMEHYO買取センター":"KOMEHYO","うみそら眼科":"眼科","中央コンタクト":"中央隱眼","ソフトバンク／ワイモバイル":"SoftBank","コムサイズム":"COMME ÇA ISM","楽天モバイル":"樂天行動","サンエーNintendo Area":"任天堂","POP MART":"POP MART","どんぐり共和国":"橡子共和國","シーサーのおみやげやさん":"シーサー伴手禮","Hobby shop G-SouL":"G-SouL","レゴ®ストア":"樂高","浦添市子育て支援センター てぃんさぐ":"育兒中心","シルバニアファミリー森のお家／マスターピース":"森林家族","博多天ぷら たかお":"天ぷら たかお","北海道キッチンYOSHIMI":"YOSHIMI","廻転寿司まぐろ問屋やざえもん":"やざえもん壽司","ベビーパーク／トイズアカデミー":"ベビーパーク","BeBe Petits Pois Vert":"BeBe","にしむらゆうじ購買部 出張所":"にしむらゆうじ","ほけんの110番":"保險諮詢","ヴィレッジヴァンガード":"Village Vanguard","カプセルトイ専門店 オトナモ":"オトナモ扭蛋","月島もんじゃ くうや":"もんじゃ くうや","Nuna Baby Okinawa":"Nuna Baby","HMV&BOOKS OKINAWA":"HMV&BOOKS","バンダイナムコ オフィシャルショップ":"萬代南夢宮","ピッツェリア マリノ":"マリノ披薩","スターバックス コーヒー":"星巴克","ABC-MART GRANDSTAGE":"ABC-MART","OSHMAN’S":"OSHMAN’S","GLOBAL TAX FREE":"免稅櫃台"};
/* 大型店：在圖上是整塊，店名寫在塊裡。官方店名 → VIEW.blocks 裡的字 */
var BLK={'サンエー食品館':'サンエー食品館','ハンズ':'ハンズ','マツモトキヨシ':'マツキヨ','エディオン':'エディオン','H&M':'H&M','ZARA':'ZARA','ジーユー':'ジーユー','ユニクロ':'ユニクロ','無印良品':'無印良品','ローソン・ユナイテッドシネマ':'ユナイテッドシネマ','namco':'namco'};
var BLOCK_SUB={'サンエー食品館':'サンエー食品館','ハンズ':'ハンズ','エディオン':'エディオン','ジーユー':'ジーユー','ユニクロ':'ユニクロ','無印良品':'MUJI','ローソン・ユナイテッドシネマ':'ユナイテッドシネマ','namco':'遊樂場'};
/* ---------- 台灣人氣 ----------
 * 依據：下面 9 篇台灣（繁中）旅遊文章／部落格。一家店有 3 篇以上點名推薦或介紹，就標「人氣」。
 * 只算現在官方樓層導覽上還有的店；數字是「幾篇有提到」。 */
var POP_SRC=[
 ['Japaholic（LINE TODAY）','坐擁無敵海景！沖繩必去最大的購物天堂PARCO CITY 讓你吃喝玩樂一次搞定','2023-12','https://today.line.me/tw/v3/article/oqrjpXN'],
 ['Klook 客路部落格','【沖繩自由行】沖繩最新購物中心登場！SAN-A 浦添西海岸 PARCO CITY 商家/美食/娛樂/交通完整情報','2023-05','https://www.klook.com/zh-TW/blog/tip-parco-city-shopping-mall-okinawa/'],
 ['ajunfun.tw','沖繩 PARCO CITY 攻略｜交通、樓層、退稅、海景美食與吉伊卡哇餐廳','2026-11','https://ajunfun.tw/parco-city/'],
 ['小企鵝生活趣','SAN-A浦添西海岸 PARCO CITY｜一日逛街指南：購物、美食、海景一次滿足','2025-11','https://pingu.blog/parco-city/'],
 ['stancylife.com','沖繩PARCO CITY攻略｜超市必買伴手禮附標價、吉伊卡哇店、美食與26號公車交通','2026-11','https://stancylife.com/parco-city-okinawa/'],
 ['ShixiNote','沖繩 PARCO CITY 逛街一整天','2025-05','https://shixinote.com/parcocity/'],
 ['cruisetraveljessica.com','2026最新二訪沖繩Parco City樓層攻略：大嘴鳥咖啡、沖繩衫、Blue Seal周邊必買','2026-09','https://cruisetraveljessica.com/journey/parcocity'],
 ['貝哥照玩誌','沖繩海景購物中心「San-A浦添西海岸PARCO CITY」逛街指南','2025-07','https://baygolee.com/san-a-parco-city/'],
 ['alwa1919（痞客邦）','【沖繩購物天堂】SAN-A 浦添西海岸PARCO CITY必逛攻略！','2024-09','https://alwa1919.pixnet.net/blog/posts/7122444897']
];
var POP={"ブルーシール":4,"OKINAWA CERRADO COFFEE":4,"マツモトキヨシ":8,"サンエー食品館":6,"SuiSavon 首里石鹸":3,"3COINS＋plus":7,"ちいかわレストラン":3,"ハンズ":7,"エディオン":8,"アカチャンホンポ":4,"niko and ...":3,"A&W":5,"ステーキハウス88Jr.":4,"サーティワンアイスクリーム":3,"一風堂":5,"鳥と卵の専門店 鳥玉":5,"PLAZA":3,"ジーユー":5,"THE NORTH FACE／HELLY HANSEN":5,"H&M":7,"ZARA":7,"ユニクロ":7,"無印良品":7,"Standard Products":4,"DAISO":6,"どんぐり共和国":3,"シーサーのおみやげやさん":5,"レゴ®ストア":4,"petit main":5,"叙々苑":5,"HMV&BOOKS OKINAWA":4,"namco":3,"ABC-MART GRANDSTAGE":7};
var POP_N=POP_SRC.length,POP_MIN=3;
SHOPS.forEach(function(s){
 s.lab=LAB[s.ja]||(s.zh&&s.zh.length<=7&&!/[、・]/.test(s.zh)?s.zh:s.ja);
 s.blk=BLK[s.ja]||'';s.pop=POP[s.ja]||0;
 s.key+=' '+s.lab.toLowerCase()+(s.pop?' 人氣':'');
});

/* ---------- 工具 ---------- */
function h(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function norm(s){return String(s||'').toLowerCase().replace(/\s+/g,'').replace(/[ァ-ヶ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-96);});}
SHOPS.forEach(function(s){s.nk=norm(s.key);});
/* 常見叫法：搜尋含左邊的字時，也找右邊這些 */
var ALIAS={'優衣庫':'ユニクロ','大創':'daiso','星巴克':'スターバックス','退稅':'免稅','tax':'免稅','扭蛋':'ガシャポン カプセル 扭蛋','吉伊卡哇':'ちいかわ','吉卜力':'どんぐり','龍貓':'どんぐり','樂高':'レゴ','任天堂':'nintendo','寶可夢':'nintendo','換錢':'外幣','換匯':'外幣','便利商店':'lawson','超商':'lawson','咖啡':'カフェ コーヒー 咖啡','名牌':'💎','精品':'💎'};
function terms(raw){
 var n=norm(raw),out=n?[n]:[];
 if(!n)return out;
 Object.keys(ALIAS).forEach(function(k){if(n.indexOf(norm(k))>=0)ALIAS[k].split(' ').forEach(function(a){out.push(norm(a));});});
 return out;
}

/* ---------- 地圖 ---------- */
/* ---------- 地圖：每家店直接寫店名 ---------- */
var FS=10;            /* 店名字級（地圖座標單位）；預設縮放讓手機上約 11.5px 以上 */
function emOf(c){var k=c.charCodeAt(0);
 if(k>0x2E80||(k>=0xFF00&&k<=0xFFEF))return 1;
 if(/[WM@%]/.test(c))return .92;if(c==='&')return .74;if(c===' ')return .3;
 if(/[A-Z0-9]/.test(c))return .7;if(/[iljtfr.,'’|!:;]/.test(c))return .34;if(/[a-z]/.test(c))return .58;
 if(c==='℃'||c==='®'||c==='★')return 1;return .55;}
function wOf(t){var w=0;for(var i=0;i<t.length;i++)w+=emOf(t[i]);return w*1.05;}
function polyOf(d){var pts=[],x=0,y=0,re=/([MLHVZ])([^MLHVZ]*)/g,m;while((m=re.exec(d))){var n=m[2].split(/[ ,]+/).filter(Boolean).map(Number);
 if(m[1]==='M'||m[1]==='L'){x=n[0];y=n[1];pts.push([x,y]);}else if(m[1]==='H'){x=n[0];pts.push([x,y]);}else if(m[1]==='V'){y=n[0];pts.push([x,y]);}}return pts;}
function inPoly(px,py,pts){var c=false;for(var i=0,j=pts.length-1;i<pts.length;j=i++){var a=pts[i],b=pts[j];if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))c=!c;}return c;}
/* 店面格子：每家店從官方樓層圖上的位置開始，往四周一格一格長大成長方形，碰到外牆、大型店、電梯廁所或別家店就停，
   長到一定大小也停（留下走道）。結果是一家一格、不重疊。只算一次，篩選時位置不變。 */
var LAYOUT={},GR=2,CMAXW=124,CMAXH=74,CGAP=1.6;
function wrapN(t,maxEm,maxL,hard){
 /* 斷行：英文在空白斷，中日文任何字之間都能斷；hard=0 時英文單字不准從中間切 */
 var words=[],cur='',i,c;
 for(i=0;i<t.length;i++){c=t[i];if(c===' '){if(cur)words.push(cur);cur='';words.push(' ');}
  else if(emOf(c)===1){if(cur)words.push(cur);cur='';words.push(c);}else cur+=c;}
 if(cur)words.push(cur);
 var L=[''],k;
 for(i=0;i<words.length;i++){var w=words[i],last=L[L.length-1];
  if(w===' '){if(last)L[L.length-1]+=' ';continue;}
  if(wOf((last+w).trim())<=maxEm){L[L.length-1]=last+w;continue;}
  if(last.trim()){L.push('');last='';}
  if(wOf(w)<=maxEm){L[L.length-1]=w;continue;}
  if(!hard)return null;
  for(k=0;k<w.length;k++){var ln=L[L.length-1];if(ln&&wOf(ln+w[k])>maxEm)L.push(w[k]);else L[L.length-1]=ln+w[k];}
 }
 L=L.map(function(x){return x.trim();}).filter(Boolean);
 return L.length<=maxL?L:null;
}
function fitOne(t,w,h,ic,hard,min){
 for(var fs=11;fs>=min;fs-=.5){
  var maxL=Math.floor((h-fs*.3)/(fs*1.12));if(maxL<1)continue;
  var em=(w-fs*.6)/fs-ic,L=wrapN(t,em,Math.min(maxL,3),hard);if(!L)continue;
  /* 行數不變的前提下把每行拉平均，避免「San-A 配／件」這種只剩一個字掉下去 */
  if(L.length>1){for(var e=em-.25;e>0;e-=.25){var M=wrapN(t,e,L.length,hard);if(!M||M.length!==L.length)break;L=M;}}
  return {fs:fs,L:L};
 }
 return null;
}
/* 店名放進格子：先橫寫不切英文單字；格子太窄就改直的寫；英文單字只有在完全放不下時才切開 */
function fitLab(t,w,h,ic){
 var a=fitOne(t,w,h,ic,0,5.5),r=h>w*1.2&&/[A-Za-z]{3}/.test(t)?fitOne(t,h,w,ic,0,5.5):null;
 if(r&&(!a||r.fs>a.fs+.5)){r.rot=1;return r;}
 if(a)return a;
 return fitOne(t,w,h,ic,1,5)||{fs:5,L:[t],over:true};
}
function layoutFloor(f){
 if(LAYOUT[f])return LAYOUT[f];
 var v=VIEW[f],polys=[polyOf(v.body[0][0])];if(v.annex)polys.push(polyOf(v.annex));
 var vb=v.vb,X0=vb[0],Y0=vb[1],NX=Math.ceil(vb[2]/GR),NY=Math.ceil(vb[3]/GR),free=new Uint8Array(NX*NY),own=new Int16Array(NX*NY).fill(-1),i,j,x,y;
 var obst=v.blocks.map(function(b){return [b[0]-3,b[1]-3,b[2]+3,b[3]+3];});
 FAC.forEach(function(a){if(a[0]===f)obst.push([a[1]-11,a[2]-11,a[1]+11,a[2]+11]);});
 for(j=0;j<NY;j++)for(i=0;i<NX;i++){x=X0+(i+.5)*GR;y=Y0+(j+.5)*GR;
  if(!polys.some(function(P){return inPoly(x,y,P);}))continue;
  if(obst.some(function(q){return x>q[0]&&x<q[2]&&y>q[1]&&y<q[3];}))continue;
  free[j*NX+i]=1;}
 /* 外牆往內縮 2 格，格子不貼牆 */
 var f2=free.slice();for(j=0;j<NY;j++)for(i=0;i<NX;i++){if(!free[j*NX+i])continue;
  for(var dj=-1;dj<=1;dj++)for(var di=-1;di<=1;di++){var ii=i+di,jj=j+dj;if(ii<0||jj<0||ii>=NX||jj>=NY||!free[jj*NX+ii]){f2[j*NX+i]=0;}}}
 free=f2;
 var shops=SHOPS.filter(function(s){return s.f===f&&!s.blk;}),R={};
 function okCell(i,j){return i>=0&&j>=0&&i<NX&&j<NY&&free[j*NX+i]&&own[j*NX+i]<0;}
 /* 起點：店的位置；被佔了就找最近的空格 */
 shops.forEach(function(s){
  var ci=Math.floor((s.x-X0)/GR),cj=Math.floor((s.y-Y0)/GR),best=null,bd=1e9,r,di,dj;
  for(r=0;r<40&&!best;r++)for(dj=-r;dj<=r;dj++)for(di=-r;di<=r;di++){
   if(Math.max(Math.abs(di),Math.abs(dj))!==r)continue;
   if(okCell(ci+di,cj+dj)){var d=di*di+dj*dj*1.6;if(d<bd){bd=d;best=[ci+di,cj+dj];}}}
  if(!best)return;
  R[s.i]=[best[0],best[1],best[0],best[1]];own[best[1]*NX+best[0]]=s.i;
 });
 function strip(r,dir){ /* 這個方向下一排全空才長 */
  var a,b,k;
  if(dir===0){if(r[2]+1>=NX)return false;for(k=r[1];k<=r[3];k++)if(!okCell(r[2]+1,k))return false;return true;}
  if(dir===1){if(r[0]-1<0)return false;for(k=r[1];k<=r[3];k++)if(!okCell(r[0]-1,k))return false;return true;}
  if(dir===2){if(r[3]+1>=NY)return false;for(k=r[0];k<=r[2];k++)if(!okCell(k,r[3]+1))return false;return true;}
  if(r[1]-1<0)return false;for(k=r[0];k<=r[2];k++)if(!okCell(k,r[1]-1))return false;return true;
 }
 function take(r,dir,id){var k;
  if(dir===0){r[2]++;for(k=r[1];k<=r[3];k++)own[k*NX+r[2]]=id;}
  else if(dir===1){r[0]--;for(k=r[1];k<=r[3];k++)own[k*NX+r[0]]=id;}
  else if(dir===2){r[3]++;for(k=r[0];k<=r[2];k++)own[r[3]*NX+k]=id;}
  else {r[1]--;for(k=r[0];k<=r[2];k++)own[r[1]*NX+k]=id;}}
 var ids=Object.keys(R).map(Number),grow=true,round=0;
 while(grow&&round<200){grow=false;round++;
  ids.sort(function(a,b){var p=R[a],q=R[b];return (p[2]-p[0]+1)*(p[3]-p[1]+1)-(q[2]-q[0]+1)*(q[3]-q[1]+1);});
  ids.forEach(function(id){var r=R[id],w=(r[2]-r[0]+1)*GR,h=(r[3]-r[1]+1)*GR;
   /* 先長寬（店名是橫的），寬:高 大約 1.7:1 */
   var dirs=w<h*1.7?[0,1,2,3]:[2,3,0,1];
   for(var k=0;k<4;k++){var d=dirs[k];
    if(d<2&&w+GR>CMAXW)continue;if(d>=2&&(h+GR>CMAXH||(h+GR>Math.max(w*.8,30)&&(w+GR<=CMAXW&&(strip(r,0)||strip(r,1))))))continue;
    if(strip(r,d)){take(r,d,id);grow=true;break;}}
  });
 }
 var out={};
 shops.forEach(function(s){var r=R[s.i];if(!r)return;
  var b=[X0+r[0]*GR+CGAP,Y0+r[1]*GR+CGAP,X0+(r[2]+1)*GR-CGAP,Y0+(r[3]+1)*GR-CGAP];
  var ic=(s.pop?1.15:0)+(s.cat==='tax'?2.3:0),fit=fitLab(s.lab,b[2]-b[0],b[3]-b[1],ic);
  out[s.i]={b:b,L:fit.L,fs:fit.fs,ic:ic,rot:!!fit.rot,over:!!fit.over};
 });
 LAYOUT[f]=out;return out;
}
var STAR='M0,-3.6L1.06,-1.15L3.6,-1.1L1.6,.55L2.3,3.2L0,1.75L-2.3,3.2L-1.6,.55L-3.6,-1.1L-1.06,-1.15Z';
function svgFloor(f,st){
 var v=VIEW[f],vb=v.vb,o='',lay=layoutFloor(f);
 var x0=vb[0],y0=vb[1],W=vb[2],H=vb[3],bandY=y0+8,c=v.cut;
 o+='<svg class="pm-svg" viewBox="'+vb.join(' ')+'" role="img" aria-label="PARCO CITY '+f+' 平面圖，每家店寫上店名">';
 o+='<defs><clipPath id="pmclip'+f+'"><path d="'+v.body[0][0]+'"/>'+(v.annex?'<path d="'+v.annex+'"/>':'')+'</clipPath></defs>';
 o+='<g class="pm-band"><rect class="zo" x="0" y="'+bandY+'" width="'+c[0]+'" height="12"/><rect class="zg" x="'+c[0]+'" y="'+bandY+'" width="'+(c[1]-c[0])+'" height="12"/><rect class="zb" x="'+c[1]+'" y="'+bandY+'" width="'+(1280-c[1])+'" height="12"/>'
  +'<text x="'+(c[0]/2)+'" y="'+(bandY+28)+'">橘區</text><text x="'+((c[0]+c[1])/2)+'" y="'+(bandY+28)+'">綠區</text><text x="'+((c[1]+1280)/2)+'" y="'+(bandY+28)+'">藍區</text></g>';
 o+=v.extra;
 o+='<path class="pm-body" d="'+v.body[0][0]+'"/>'+(v.annex?'<path class="pm-body" d="'+v.annex+'"/>':'');
 o+='<g clip-path="url(#pmclip'+f+')"><rect class="pm-zt zo" x="0" y="'+y0+'" width="'+c[0]+'" height="'+H+'"/><rect class="pm-zt zg" x="'+c[0]+'" y="'+y0+'" width="'+(c[1]-c[0])+'" height="'+H+'"/><rect class="pm-zt zb" x="'+c[1]+'" y="'+y0+'" width="'+(1280-c[1])+'" height="'+H+'"/></g>';
 o+='<path class="pm-edge" d="'+v.body[0][0]+'"/>'+(v.annex?'<path class="pm-edge" d="'+v.annex+'"/>':'');
 var active=st.active;
 /* 大型店：整塊就是那家店，可以點 */
 v.blocks.forEach(function(b){
  var s=SHOPS.filter(function(x){return x.f===f&&x.blk===b[4];})[0],cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;
  var m=!s||!active||st.match[s.i],sel=s&&s.i===st.sel,t1=s?s.lab:b[4],sub=s?BLOCK_SUB[s.ja]||'':b[5];
  var tw=wOf(t1)*19+(s&&s.pop?22:0);
  o+='<g class="pm-blkg'+(s?' '+s.g:'')+(m?'':' dim')+(sel?' sel':'')+'"'+(s?' data-i="'+s.i+'"':'')+'><title>'+h(s?title(s):b[4])+'</title><rect class="pm-blk" x="'+b[0]+'" y="'+b[1]+'" width="'+(b[2]-b[0])+'" height="'+(b[3]-b[1])+'" rx="5"/>';
  if(s&&s.pop)o+='<g class="pm-pop" transform="translate('+(cx-tw/2+9)+','+(cy-(sub?11:1))+') scale(1.9)"><circle r="4.6"/><path d="'+STAR+'"/></g>';
  o+='<text class="pm-blkt" x="'+(cx+(s&&s.pop?11:0))+'" y="'+(cy+(sub?-4:6))+'">'+h(t1)+'</text>'+(sub?'<text class="pm-blks" x="'+cx+'" y="'+(cy+17)+'">'+h(sub)+'</text>':'')+(s&&st.V&&st.V.count(s)?'<g class="pm-hv'+(m?'':' dim')+'" transform="translate('+(b[2]-10)+','+(b[1]+10)+') scale(1.5)"><circle r="5.8"/><text y="3">'+st.V.count(s)+'</text></g>':'')+'</g>';
 });
 var LY=layoutFloor(f),bx=Object.keys(LY).map(function(k){return LY[k].b;});
 v.marks.forEach(function(m){var w=wOf(m[2])*15/2,r=[m[0]-w,m[1]-13,m[0]+w,m[1]+4];
  if(bx.some(function(q){return r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1];}))return;
  o+='<text class="pm-mark" x="'+m[0]+'" y="'+m[1]+'">'+h(m[2])+'</text>';});
 if(PARK_NOTE[f])o+='<text class="pm-note" x="1262" y="'+(f==='2F'?412:384)+'" text-anchor="end" transform="rotate(-90 1262 '+(f==='2F'?412:384)+')">'+PARK_NOTE[f]+'</text>';
 FAC.forEach(function(a){if(a[0]!==f)return;
  o+='<g class="pm-fac '+a[3]+'" transform="translate('+a[1]+','+a[2]+')"><title>'+FAC_NAME[a[3]]+'</title><rect x="-10" y="-10" width="20" height="20" rx="5"/>'+FAC_ICON[a[3]]+'</g>';
 });
 /* 店名標籤 */
 var leads='',tags='',top='',hv='',V=st.V;
 function heart(x,y,n,m){return '<g class="pm-hv'+(m?'':' dim')+'" transform="translate('+x.toFixed(1)+','+y.toFixed(1)+')"><circle r="'+(n>9?6.6:5.8)+'"/><text y="3">'+n+'</text></g>';}
 SHOPS.forEach(function(s){
  if(s.f!==f||s.blk)return;var p=lay[s.i];if(!p)return;
  var m=!active||st.match[s.i],sel=s.i===st.sel,b=p.b,bw=b[2]-b[0],bh=b[3]-b[1];
  var cls='pm-tg '+s.g+(s.hi?' hi':'')+(s.pop?' pop':'')+(s.cat==='tax'?' tax':'')+(m?'':' dim')+(sel?' sel':'');
  var g='<g class="'+cls+'" data-i="'+s.i+'"><title>'+h(title(s))+'</title><rect x="'+b[0].toFixed(1)+'" y="'+b[1].toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="2.5"/>';
  var fs=p.fs,ih=p.L.length*fs*1.12,cy=(b[1]+b[3])/2,lw=Math.max.apply(null,p.L.map(wOf))*fs,iw=p.ic*fs,ix=(b[0]+b[2])/2-(lw+iw)/2,ccx=(b[0]+b[2])/2;
  if(p.rot)g+='<g transform="rotate(-90 '+ccx.toFixed(1)+' '+cy.toFixed(1)+')">';
  if(s.pop){g+='<g class="pm-pop" transform="translate('+(ix+fs*.5).toFixed(1)+','+cy.toFixed(1)+') scale('+(fs/9.5).toFixed(2)+')"><circle r="4.6"/><path d="'+STAR+'"/></g>';ix+=fs*1.15;}
  if(s.cat==='tax'){g+='<text class="tx" x="'+(ix+fs*1.05).toFixed(1)+'" y="'+(cy+fs*.32).toFixed(1)+'" style="font-size:'+(fs*.8).toFixed(1)+'px">TAX</text>';ix+=fs*2.3;}
  var cxm=ix+lw/2;
  p.L.forEach(function(ln,k){g+='<text x="'+cxm.toFixed(1)+'" y="'+(cy-ih/2+fs*1.12*(k+.5)+fs*.36).toFixed(1)+'" style="font-size:'+fs+'px">'+h(ln)+'</text>';});
  if(p.rot)g+='</g>';
  g+='</g>';
  if(sel)top=g;else tags+=g;
  if(V&&V.count(s))hv+=heart(b[2]-6,b[1]+6,V.count(s),m);
 });
 o+='<g class="pm-lds">'+leads+'</g><g class="pm-tgs">'+tags+top+'</g><g class="pm-hvs">'+hv+'</g></svg>';
 return o;
}

/* ---------- 介面 ---------- */
var CSS='\
.pm{--bg:#f4f0e8;--card:#fffdf9;--ink:#13263d;--muted:#6a665d;--line:#e2d9c8;--accent:#d9542b;--eat:#c8501f;--buy:#2b6a9c;--fun:#7c4aa3;--svc:#5d6873;--gold:#b98a16;--zo:#e8901a;--zg:#7ab030;--zb:#2e8cc9;--body:#fffdf9;--blk:#efe8da;--road:#e6e2da;--teat:#fbe4d8;--tbuy:#dde9f5;--tfun:#ece1f6;--tsvc:#e7eaed;--pop:#e0392b;--heart:#d6336c;\
color:var(--ink);font-family:-apple-system,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;max-width:1040px;margin:0 auto;padding:0 0 40px;-webkit-tap-highlight-color:transparent}\
.pm.dark{--bg:#0f1a26;--card:#16243a;--ink:#e8edf3;--muted:#9aa7b6;--line:#2a3a52;--accent:#ff8a5c;--eat:#ff8a5c;--buy:#6fb2e6;--fun:#c59af0;--svc:#a3afbd;--gold:#e7bd4c;--body:#182a40;--blk:#203550;--road:#22324a;--teat:#4a2a20;--tbuy:#1d3a57;--tfun:#3a2a52;--tsvc:#2c3846;--pop:#ff5a4a;--heart:#ff6b9a}\
.pm *{box-sizing:border-box}.pm button,.pm input{font:inherit;color:inherit}.pm button{cursor:pointer}\
.pm-search{margin:10px 12px 0;position:relative}\
.pm-search input{width:100%;height:46px;border:1px solid var(--line);border-radius:12px;background:var(--card);padding:0 40px 0 14px;font-size:16px;outline:none}\
.pm-search input:focus{border-color:var(--ink)}\
.pm-search button{position:absolute;right:4px;top:4px;width:38px;height:38px;border:0;background:none;font-size:18px;color:var(--muted)}\
.pm-search button[hidden]{display:none}\
.pm-row[hidden]{display:none}.pm-row{display:flex;gap:6px;overflow-x:auto;padding:8px 12px 0;scrollbar-width:none}.pm-row::-webkit-scrollbar{display:none}\
.pm-chip{flex:none;border:1px solid var(--line);background:var(--card);border-radius:20px;padding:7px 13px;font-size:14.5px;font-weight:600;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}\
.pm-chip i{width:9px;height:9px;border-radius:50%;display:inline-block}\
.pm-chip small{font-size:11.5px;font-weight:500;color:var(--muted)}\
.pm-chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}.pm-chip[aria-pressed=true] small{color:inherit;opacity:.75}\
.pm-sub .pm-chip{padding:5px 11px;font-size:13.5px}\
.pm-map{background:var(--bg);padding:8px 0 0;margin-top:8px;border-bottom:1px solid var(--line)}\
.pm-mw{position:relative}\
.pm-zoom{position:absolute;right:10px;bottom:14px;display:flex;gap:6px;z-index:2}\
.pm-zoom button{width:42px;height:42px;border:1px solid var(--line);background:var(--card);border-radius:12px;font-size:21px;font-weight:700;line-height:1;box-shadow:0 2px 8px rgba(0,0,0,.12);display:grid;place-items:center}\
.pm-zoom button.all{font-size:12px;font-weight:800}\
.pm-floors{display:flex;gap:6px;padding:0 12px 6px;align-items:center}\
.pm-floors button{flex:1;max-width:120px;height:38px;border:1px solid var(--line);background:var(--card);border-radius:10px;font-weight:800;font-size:15.5px}\
.pm-floors button small{font-weight:600;font-size:11.5px;color:var(--muted);margin-left:4px}\
.pm-floors button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}.pm-floors button[aria-pressed=true] small{color:inherit;opacity:.8}\
.pm-floors .pm-hint{margin-left:auto;font-size:11.5px;color:var(--muted);text-align:right;line-height:1.3}\
.pm-scroll{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:thin;touch-action:pan-x pan-y}\
.pm-svg{display:block;font-family:inherit}\
.pm-body{fill:var(--body)}.pm-edge{fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round}\
.pm-zt{opacity:.09}.pm.dark .pm-zt{opacity:.16}.zo{fill:var(--zo)}.zg{fill:var(--zg)}.zb{fill:var(--zb)}\
.pm-band text{font-size:17px;font-weight:800;fill:var(--muted);text-anchor:middle}\
.pm-road{fill:var(--road)}.pm-park{fill:none;stroke:var(--muted);stroke-dasharray:6 5;stroke-width:1.5}\
.pm-note{font-size:15px;fill:var(--muted);font-weight:600;text-anchor:middle}\
.pm-blk{fill:var(--blk);stroke:var(--line);stroke-width:1.5}\
.pm-blkt{font-size:19px;font-weight:800;fill:var(--ink);text-anchor:middle;opacity:.85}.pm-blks{font-size:14px;fill:var(--muted);text-anchor:middle;font-weight:600}\
.pm-mark{font-size:15px;font-weight:700;fill:var(--muted);text-anchor:middle;font-style:italic}\
.pm-fac rect{fill:var(--card);stroke:var(--svc);stroke-width:1.4}.pm-fac text{font-size:12px;font-weight:800;fill:var(--svc);text-anchor:middle}\
.pm-fac.wc text{font-size:9.5px}.pm-fac .ln{fill:none;stroke:var(--svc);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.pm-fac .fl{fill:var(--svc)}\
.pm.nofac .pm-fac{display:none}\
.pm-tg,.pm-blkg{cursor:pointer}\
.pm-tg rect{stroke-width:1;stroke:var(--svc)}\
.pm-tg.eat rect{fill:var(--teat);stroke:var(--eat)}.pm-tg.buy rect{fill:var(--tbuy);stroke:var(--buy)}.pm-tg.fun rect{fill:var(--tfun);stroke:var(--fun)}.pm-tg.svc rect{fill:var(--tsvc);stroke:var(--svc)}\
.pm-tg text{font-size:10px;font-weight:700;fill:var(--ink);text-anchor:middle;letter-spacing:-.01em}\
.pm-tg.hi rect{stroke:var(--gold);stroke-width:2.2}\
.pm-tg.tax rect{fill:#1f6b3a;stroke:#1f6b3a}.pm-tg.tax text{fill:#fff;font-weight:800}.pm-tg.tax .tx{font-weight:900;font-size:9px}\
.pm-pop circle{fill:var(--pop)}.pm-pop path{fill:#fff}\
.pm-tg.sel rect{fill:var(--accent);stroke:var(--ink);stroke-width:1.5}.pm-tg.sel text{fill:#fff}\
.pm-ld line{stroke:var(--muted);stroke-width:.9}.pm-ld circle{fill:var(--muted)}\
.pm-tg.dim,.pm-ld.dim,.pm-blkg.dim{opacity:.18}\
.pm-blkg.sel .pm-blk{stroke:var(--accent);stroke-width:3.5}\
.pm-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--muted);padding:6px 12px 8px;align-items:center}\
.pm-legend span{display:inline-flex;align-items:center;gap:4px}.pm-legend i{width:10px;height:10px;border-radius:50%;display:inline-block}\
.pm-legend i{border-radius:3px}.pm-legend .r{width:13px;height:11px;border:2.2px solid var(--gold);background:transparent}.pm-legend svg{width:13px;height:13px}\
.pm-legend button{border:1px solid var(--line);background:var(--card);border-radius:8px;padding:3px 8px;font-size:12px;margin-left:auto}\
.pm-hv circle{fill:var(--heart);stroke:var(--body);stroke-width:1.4}.pm-hv text{fill:#fff;font-size:8.4px;font-weight:800;text-anchor:middle}.pm-hv.dim{opacity:.2}\
.pm-chip.lk[aria-pressed=true]{background:var(--heart);border-color:var(--heart);color:#fff}.pm-chip .hrt{color:var(--heart);font-size:13px}.pm-chip.lk[aria-pressed=true] .hrt{color:#fff}\
.pm-like{margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}\
.pm-like button{border:1.5px solid var(--heart);color:var(--heart);background:var(--card);border-radius:20px;padding:6px 14px;font-size:14.5px;font-weight:700;min-height:38px}\
.pm-like button[aria-pressed=true]{background:var(--heart);color:#fff}\
.pm-like span{font-size:13px;color:var(--muted);line-height:1.45}\
.pm-tag.v{color:var(--heart);border-color:var(--heart)}\
.pm-card{margin:8px 12px 0;background:var(--card);border:1px solid var(--line);border-left:5px solid var(--accent);border-radius:12px;padding:10px 12px;display:flex;gap:10px;align-items:flex-start}\
.pm-card[hidden]{display:none}\
.pm-card .tx{flex:1;min-width:0}.pm-card b{display:block;font-size:16.5px;line-height:1.35}\
.pm-card p{margin:3px 0 0;font-size:13.5px;color:var(--muted);line-height:1.45}\
.pm-card .x{flex:none;width:34px;height:34px;border:1px solid var(--line);border-radius:50%;background:var(--bg);font-size:15px}\
.pm-tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:5px}\
.pm-tag{font-size:11.5px;font-weight:800;border-radius:6px;padding:1px 6px;border:1px solid var(--line);color:var(--muted)}\
.pm-tag.t{color:#1f6b3a;border-color:#1f6b3a}.pm.dark .pm-tag.t{color:#7fd39b;border-color:#7fd39b}\
.pm-tag.h{color:var(--gold);border-color:var(--gold)}\
.pm-tag.z.o{color:#b36a0a;border-color:#e8b870}.pm-tag.z.g{color:#557d1f;border-color:#a9cd7a}.pm-tag.z.b{color:#1d6fa3;border-color:#8bc0e3}\
.pm.dark .pm-tag.z.o{color:#f3b35e}.pm.dark .pm-tag.z.g{color:#a9d46e}.pm.dark .pm-tag.z.b{color:#7cc0ee}\
.pm-card .more{margin-top:6px;font-size:13px;line-height:1.5;color:var(--ink)}\
.pm-list{margin:6px 12px 0}\
.pm-other{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:13px;color:var(--muted);margin:10px 0 2px}\
.pm-other button{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:4px 10px;font-weight:700;font-size:13px}\
.pm-gh{display:flex;align-items:baseline;gap:6px;font-size:13px;font-weight:800;color:var(--muted);margin:14px 0 2px;letter-spacing:.02em}\
.pm-gh i{width:9px;height:9px;border-radius:50%;display:inline-block}.pm-gh small{font-weight:500}\
.pm-it{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;padding:9px 2px;min-height:48px}\
.pm-it .d{flex:none;width:10px;height:10px;border-radius:50%}\
.pm-it .d.hi{box-shadow:0 0 0 2.5px var(--bg),0 0 0 4.5px var(--gold)}\
.pm-it .tx{flex:1;min-width:0}.pm-it .tx b{display:block;font-size:15px;font-weight:700;line-height:1.3}\
.pm-it .tx small{display:block;font-size:12.5px;color:var(--muted);margin-top:1px}\
.pm-it .f{flex:none;font-size:12px;font-weight:800;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:0 5px}\
.pm-it.on{background:var(--card)}\
.pm-it .tg{flex:none;display:flex;gap:4px}\
.pm-none{margin:16px 0;padding:16px;border:1px dashed var(--line);border-radius:12px;color:var(--muted);font-size:14px;text-align:center;line-height:1.6}\
.pm-box{margin:18px 12px 0;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;font-size:13.5px;line-height:1.6}\
.pm-box h3{font-size:14.5px;margin:0 0 4px}\
.pm-box dl{margin:0}.pm-box div{display:grid;grid-template-columns:4.6em 1fr;gap:8px;padding:4px 0;border-top:1px solid var(--line)}.pm-box div:first-child{border-top:0}\
.pm-box dt{font-weight:800}.pm-box dd{margin:0}\
.pm-box a{color:var(--buy)}\
.pm-foot{font-size:12px;color:var(--muted);margin:14px 12px 0;line-height:1.65}.pm-foot a{color:var(--buy)}\
.d.eat,.pm-legend i.eat,.pm-chip i.eat,.pm-gh i.eat{background:var(--eat)}.d.buy,.pm-legend i.buy,.pm-chip i.buy,.pm-gh i.buy{background:var(--buy)}.d.fun,.pm-legend i.fun,.pm-chip i.fun,.pm-gh i.fun{background:var(--fun)}.d.svc,.pm-legend i.svc,.pm-chip i.svc,.pm-gh i.svc{background:var(--svc)}\
\
.pm-src{margin-top:8px}.pm-src summary{cursor:pointer;color:var(--ink);font-weight:700}.pm-src ol{margin:6px 0 0;padding-left:1.4em}.pm-src li{margin:2px 0}\
.pm-tag.p{color:var(--pop);border-color:var(--pop)}\
.pm-chip svg,.pm-it svg{width:13px;height:13px;flex:none}\
@media (min-width:760px){.pm-card,.pm-list,.pm-box,.pm-foot{margin-left:16px;margin-right:16px}}\
';

function mount(el,opt){
 opt=opt||{};
 if(!document.getElementById('pm-css')){var stl=document.createElement('style');stl.id='pm-css';stl.textContent=CSS;document.head.appendChild(stl);}
 var st={f:'1F',g:'',cat:'',q:'',hi:false,tax:false,pop:false,lk:false,sel:null,active:false,match:{},fac:true,z:0};
 var V=opt.votes||null;st.V=V;
 try{var saved=JSON.parse(sessionStorage.getItem('pm_state')||'null');if(saved&&VIEW[saved.f])st.f=saved.f;}catch(e){}
 var STAR_SVG='<svg viewBox="-5 -5 10 10" aria-hidden="true"><circle r="4.8" fill="var(--pop)"/><path d="'+STAR+'" fill="#fff"/></svg>';
 el.classList.add('pm');
 function syncDark(){var d=false;try{var v=localStorage.getItem('ok_it_dark');d=v==='1'||(v==null&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);}catch(e){}el.classList.toggle('dark',d);}
 syncDark();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncDark);}catch(e){}
 el.innerHTML='<div class="pm-search"><input type="search" id="pmq" placeholder="找店名，中文日文都可以（例：松本清、扭蛋、免稅）" aria-label="找店" autocomplete="off" enterkeyhint="search"><button type="button" id="pmqx" aria-label="清除" hidden>✕</button></div>'
  +'<div class="pm-row" id="pmg" role="group" aria-label="大分類"></div><div class="pm-row pm-sub" id="pmc" role="group" aria-label="細分類"></div>'
  +'<div class="pm-map"><div class="pm-floors" id="pmf" role="group" aria-label="選樓層"></div><div class="pm-mw"><div class="pm-scroll" id="pms"></div><div class="pm-zoom" role="group" aria-label="縮放"><button type="button" data-z="in" aria-label="放大">＋</button><button type="button" data-z="out" aria-label="縮小">－</button><button type="button" class="all" data-z="all" aria-label="看整層">全圖</button></div></div>'
  +'<div class="pm-legend"><span><i class="eat" style="background:var(--teat);border:1.5px solid var(--eat)"></i>吃</span><span><i class="buy" style="background:var(--tbuy);border:1.5px solid var(--buy)"></i>買</span><span><i class="fun" style="background:var(--tfun);border:1.5px solid var(--fun)"></i>玩</span><span><i class="svc" style="background:var(--tsvc);border:1.5px solid var(--svc)"></i>服務</span><span><i class="r"></i>高單價</span><span>'+STAR_SVG+'人氣</span><button type="button" id="pmfac" aria-pressed="true">電梯廁所</button></div></div>'
  +'<div class="pm-card" id="pmcard" hidden></div><div class="pm-list" id="pml"></div><div id="pmtax"></div><div class="pm-foot" id="pmfoot"></div>';
 var $=function(id){return el.querySelector('#'+id);};
 var q=$('pmq'),qx=$('pmqx');

 function compute(){
  var ts=terms(st.q),hiQ=ts.indexOf('💎')>=0;
  st.active=!!(st.g||st.cat||ts.length||st.hi||st.tax||st.pop||st.lk);
  st.match={};var cnt={'1F':0,'2F':0,'3F':0};
  SHOPS.forEach(function(s){
   var ok=true;
   if(st.g&&s.g!==st.g)ok=false;
   if(ok&&st.cat&&s.cat!==st.cat)ok=false;
   if(ok&&st.hi&&!s.hi)ok=false;
   if(ok&&st.tax&&!s.tax)ok=false;
   if(ok&&st.pop&&!s.pop)ok=false;
   if(ok&&st.lk&&!(V&&V.count(s)))ok=false;
   if(ok&&ts.length)ok=(hiQ&&s.hi)||ts.some(function(w){return w&&w!=='💎'&&s.nk.indexOf(w)>=0;});
   if(ok){st.match[s.i]=1;cnt[s.f]++;}
  });
  return cnt;
 }
 function paintChips(cnt){
  var all=SHOPS.length;
  var popN=SHOPS.filter(function(s){return s.pop;}).length,hiN=SHOPS.filter(function(s){return s.hi;}).length,txN=SHOPS.filter(function(s){return s.tax;}).length;
  $('pmg').innerHTML='<button type="button" class="pm-chip" data-g="" aria-pressed="'+(!st.g&&!st.hi&&!st.tax&&!st.pop&&!st.lk)+'">全部<small>'+all+'</small></button>'
   +GROUPS.map(function(g){var n=SHOPS.filter(function(s){return s.g===g[0];}).length;return '<button type="button" class="pm-chip" data-g="'+g[0]+'" aria-pressed="'+(st.g===g[0])+'"><i class="'+g[0]+'"></i>'+g[1]+'<small>'+n+'</small></button>';}).join('')
   +(V?'<button type="button" class="pm-chip lk" data-lk="1" aria-pressed="'+st.lk+'"><span class="hrt">❤</span>有興趣<small>'+SHOPS.filter(function(s){return V.count(s);}).length+'</small></button>':'')
   +'<button type="button" class="pm-chip" data-pop="1" aria-pressed="'+st.pop+'">'+STAR_SVG+'人氣<small>'+popN+'</small></button>'
   +'<button type="button" class="pm-chip" data-hi="1" aria-pressed="'+st.hi+'">💎 高單價<small>'+hiN+'</small></button>'
   +'<button type="button" class="pm-chip" data-tx="1" aria-pressed="'+st.tax+'">可免稅<small>'+txN+'</small></button>';
  var sub='';
  if(st.g){sub=CATS.filter(function(c){return c[1]===st.g;}).map(function(c){var n=SHOPS.filter(function(s){return s.cat===c[0];}).length;if(!n)return '';return '<button type="button" class="pm-chip" data-c="'+c[0]+'" aria-pressed="'+(st.cat===c[0])+'">'+c[2]+'<small>'+n+'</small></button>';}).join('');}
  $('pmc').innerHTML=sub;$('pmc').hidden=!sub;
  $('pmf').innerHTML=FLOORS.map(function(f){return '<button type="button" data-f="'+f+'" aria-pressed="'+(st.f===f)+'">'+f+(st.active?'<small>'+cnt[f]+'</small>':'')+'</button>';}).join('')
   +'<span class="pm-hint">左右滑、兩指縮放<br>點格子看介紹、按 ❤</span>';
 }
 function zFit(){var v=VIEW[st.f].vb,cw=$('pms').clientWidth||innerWidth;return cw/v[2];}
 function zDef(){var v=VIEW[st.f].vb;return Math.max(1.15,Math.min(innerHeight*.5,460)/v[3]);}
 function zClamp(z){return Math.min(3,Math.max(zFit(),z));}
 function sizeMap(){
  var box=$('pms'),v=VIEW[st.f].vb;
  if(!st.z)st.z=zDef();st.z=zClamp(st.z);
  var svg=box.querySelector('svg');if(svg){svg.setAttribute('width',Math.round(v[2]*st.z));svg.setAttribute('height',Math.round(v[3]*st.z));}
  return {k:st.z,v:v};
 }
 function zoomTo(z,cx,cy){
  var box=$('pms'),v=VIEW[st.f].vb,r=box.getBoundingClientRect(),old=st.z;
  if(cx==null){cx=box.clientWidth/2;cy=Math.min(r.height,innerHeight-Math.max(0,r.top))/2;}
  var mx=(box.scrollLeft+cx)/old,my=cy/old,top0=r.top;
  st.z=zClamp(z);sizeMap();
  box.scrollLeft=Math.max(0,mx*st.z-cx);
  var dy=my*st.z-cy;if(Math.abs(dy)>1&&top0<innerHeight)window.scrollBy(0,dy);
  save();
 }
 function centerOn(s,smooth){
  var box=$('pms'),m=sizeMap();var px=(s.x-m.v[0])*m.k-box.clientWidth/2;
  try{box.scrollTo({left:Math.max(0,px),behavior:smooth?'smooth':'auto'});}catch(e){box.scrollLeft=Math.max(0,px);}
  var r=box.getBoundingClientRect(),py=r.top+(s.y-m.v[1])*m.k;
  if(py<70||py>innerHeight-90)try{window.scrollBy({top:py-innerHeight*.42,behavior:smooth?'smooth':'auto'});}catch(e){window.scrollBy(0,py-innerHeight*.42);}
 }
 function paintMap(){
  var box=$('pms'),keep=box.scrollLeft;
  box.innerHTML=svgFloor(st.f,st);sizeMap();box.scrollLeft=keep;
 }
 function save(){try{sessionStorage.setItem('pm_state',JSON.stringify({f:st.f}));}catch(e){}}
 function tagsOf(s){
  return '<span class="pm-tag z '+s.zone+'">'+s.f+' '+ZONE[s.zone]+'</span>'+(s.tax?'<span class="pm-tag t">可免稅</span>':'')+(s.hi?'<span class="pm-tag h">💎 高單價</span>':'')+(s.pop?'<span class="pm-tag p">人氣：'+POP_N+' 篇台灣文章有 '+s.pop+' 篇提到</span>':'');
 }
 function paintCard(){
  var c=$('pmcard');
  if(st.sel==null){c.hidden=true;c.innerHTML='';return;}
  var s=SHOPS[st.sel],more='';
  if(s.cat==='tax')more='<div class="more">'+h(taxLine())+'</div>';
  c.hidden=false;
  c.innerHTML='<div class="tx"><b>'+h(title(s))+'</b><p>'+h(CAT[s.cat].n)+'・'+h(s.d)+'</p><div class="pm-tags">'+tagsOf(s)+'</div>'+more+likeHTML(s)+'</div><button type="button" class="x" aria-label="關閉">✕</button>';
 }
 function likeHTML(s){
  if(!V)return '';var who=V.who(s),on=V.mine(s);
  return '<div class="pm-like"><button type="button" data-like="1" aria-pressed="'+on+'">'+(on?'❤ 我有興趣':'♡ 有興趣')+'</button><span>'+(who.length?who.length+' 人：'+who.map(h).join('、'):'還沒有人標')+'</span></div>';
 }
 function itemHTML(s,showF){
  return '<button type="button" class="pm-it'+(s.i===st.sel?' on':'')+'" data-i="'+s.i+'"><span class="d '+s.g+(s.hi?' hi':'')+'"></span><span class="tx"><b>'+h(title(s))+'</b><small>'+h(s.d)+'</small></span><span class="tg">'+(s.tax?'<span class="pm-tag t">免稅</span>':'')+(s.hi?'<span class="pm-tag h">💎</span>':'')+(s.pop?'<span class="pm-tag p">人氣</span>':'')+(V&&V.count(s)?'<span class="pm-tag v">❤ '+V.count(s)+'</span>':'')+'</span>'+(showF?'<span class="f">'+s.f+'</span>':'')+'</button>';
 }
 function paintList(cnt){
  var mine=SHOPS.filter(function(s){return s.f===st.f&&(!st.active||st.match[s.i]);});
  var o='';
  if(st.active){
   var others=FLOORS.filter(function(f){return f!==st.f&&cnt[f];});
   if(others.length)o+='<div class="pm-other">其他樓層也有：'+others.map(function(f){return '<button type="button" data-f="'+f+'">'+f+' '+cnt[f]+' 家</button>';}).join('')+'</div>';
  }
  if(!mine.length){
   o+='<div class="pm-none">'+(st.active?(Object.keys(st.match).length?st.f+' 沒有符合的店，按上面其他樓層看。':'找不到「'+h(st.q)+'」。試試中文或日文店名的一部分，或清掉條件看全部。'):'這層沒有店家資料。')+'</div>';
  }else{
   var by={};mine.forEach(function(s){(by[s.cat]=by[s.cat]||[]).push(s);});
   Object.keys(by).sort(function(a,b){return CAT[a].i-CAT[b].i;}).forEach(function(k){
    var c=CAT[k];o+='<div class="pm-gh"><i class="'+c.g+'"></i>'+h(c.n)+'<small>'+by[k].length+' 家</small></div>'+by[k].map(function(s){return itemHTML(s,false);}).join('');
   });
  }
  $('pml').innerHTML=o;
 }
 function taxLine(){
  var e=root.TripIntro&&root.TripIntro.byId?root.TripIntro.byId('naha-parco'):null,r=e&&e.card?e.card.filter(function(x){return x[0]==='退稅';})[0]:null;
  return r?r[1]:'1F 綠區免稅櫃台，10:00–22:00，限購買當天辦，要帶護照。';
 }
 function paintTax(){
  var e=root.TripIntro&&root.TripIntro.byId?root.TripIntro.byId('naha-parco'):null,rows=e&&e.card?e.card:[['退稅',taxLine()]];
  $('pmtax').innerHTML='<div class="pm-box"><h3>退稅怎麼辦</h3><dl>'+rows.map(function(r){return '<div><dt>'+h(r[0])+'</dt><dd>'+h(r[1])+'</dd></div>';}).join('')
   +'<div><dt>營業</dt><dd>全館 10:00–22:00；超市、星巴克 9:00 開</dd></div></dl>'
   +'<p style="margin:8px 0 0"><a href="#" data-go="tax">在地圖上看免稅櫃台</a>　<a href="'+h(opt.cardHref||'final.html?day=2026-12-18')+'">回 12/18 那霸行程</a></p></div>';
 }
 function paintFoot(){
  $('pmfoot').innerHTML='店名、樓層、區域、可不可以免稅照 <a href="https://www.parcocity.jp/floorguide/index.html" target="_blank" rel="noopener">PARCO CITY 官方樓層導覽</a>（'+CHECKED+' 查）。圖上格子的位置照官方樓層圖目測，是大約位置；格子大小只是示意，不是實際店面大小，到現場看館內指標。'
   +'細分類和 💎 高單價是我整理的（官網沒有這兩種分類）：高單價指精品、珠寶婚戒、名牌包、專櫃保養、家電和高價燒肉，依品牌一般售價判斷。4F 是停車場，綠區頂樓有展望台。'
   +'<details class="pm-src"><summary>人氣標記怎麼來的</summary><p style="margin:6px 0 0">看了 '+POP_N+' 篇台灣人寫的 PARCO CITY 文章，一家店有 '+POP_MIN+' 篇以上提到、而且現在還在官方導覽裡，才標人氣（共 '+SHOPS.filter(function(s){return s.pop;}).length+' 家）。是「常被寫到」，不是銷量排名。</p><ol>'
   +POP_SRC.map(function(r){return '<li><a href="'+h(r[3])+'" target="_blank" rel="noopener">'+h(r[1])+'</a>（'+h(r[0])+'，'+h(r[2])+'）</li>';}).join('')+'</ol></details>';
 }
 function paint(scroll){
  var cnt=compute();paintChips(cnt);paintMap();paintCard();paintList(cnt);
  qx.hidden=!st.q;
  el.classList.toggle('nofac',!st.fac);$('pmfac').setAttribute('aria-pressed',String(st.fac));
  save();
 }
 function select(i,fromMap){
  var s=SHOPS[i];if(!s)return;
  if(st.sel===i&&fromMap){st.sel=null;paint();return;}
  var moved=s.f!==st.f;st.sel=i;if(moved)st.f=s.f;if(!fromMap&&st.z<zDef()*.8)st.z=zDef();paint();if(!fromMap||moved)centerOn(s,true);
  if(!fromMap){var mp=el.querySelector('.pm-map');var top=mp.getBoundingClientRect().top;if(top<-5||top>innerHeight*.5)mp.scrollIntoView({block:'start',behavior:'smooth'});}
 }
 function autoFloor(){
  var cnt=compute();
  if(st.active&&!cnt[st.f]){for(var k=0;k<FLOORS.length;k++)if(cnt[FLOORS[k]]){st.f=FLOORS[k];break;}}
 }
 el.addEventListener('click',function(ev){
  var t=ev.target.closest('button,a,.pm-tg,.pm-blkg');if(!t||!el.contains(t))return;
  if(t.classList.contains('pm-tg')||t.classList.contains('pm-blkg')){if(t.hasAttribute('data-i'))select(+t.getAttribute('data-i'),true);return;}
  if(t.hasAttribute('data-z')){var zz=t.getAttribute('data-z');zoomTo(zz==='all'?zFit():zz==='in'?st.z*1.4:st.z/1.4);return;}
  if(t.hasAttribute('data-go')){ev.preventDefault();var tx=SHOPS.filter(function(s){return s.cat==='tax';})[0];if(tx)select(tx.i,false);return;}
  if(t.hasAttribute('data-i')){select(+t.getAttribute('data-i'),false);return;}
  if(t.hasAttribute('data-f')){st.f=t.getAttribute('data-f');st.sel=st.sel!=null&&SHOPS[st.sel].f===st.f?st.sel:null;st.z=zClamp(st.z);paint();$('pms').scrollLeft=0;return;}
  if(t.hasAttribute('data-g')){var g=t.getAttribute('data-g');st.g=st.g===g?'':g;st.cat='';if(!g){st.hi=false;st.tax=false;st.pop=false;st.lk=false;}st.sel=null;autoFloor();paint();return;}
  if(t.hasAttribute('data-c')){var c=t.getAttribute('data-c');st.cat=st.cat===c?'':c;st.sel=null;autoFloor();paint();return;}
  if(t.hasAttribute('data-lk')){st.lk=!st.lk;st.sel=null;autoFloor();paint();return;}
  if(t.hasAttribute('data-like')){if(V&&st.sel!=null)V.toggle(SHOPS[st.sel]);return;}
  if(t.hasAttribute('data-pop')){st.pop=!st.pop;st.sel=null;autoFloor();paint();return;}
  if(t.hasAttribute('data-hi')){st.hi=!st.hi;st.sel=null;autoFloor();paint();return;}
  if(t.hasAttribute('data-tx')){st.tax=!st.tax;st.sel=null;autoFloor();paint();return;}
  if(t.id==='pmfac'){st.fac=!st.fac;paint();return;}
  if(t.id==='pmqx'){q.value='';st.q='';paint();q.focus();return;}
  if(t.classList.contains('x')&&t.closest('#pmcard')){st.sel=null;paint();return;}
 });
 var tm;
 q.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){st.q=q.value.trim();st.sel=null;autoFloor();paint();},120);});
 addEventListener('resize',function(){sizeMap();});
 (function(){var box=$('pms'),p0=null;
  function d(t){return Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);}
  function mid(t){var r=box.getBoundingClientRect();return [(t[0].clientX+t[1].clientX)/2-r.left,(t[0].clientY+t[1].clientY)/2-r.top];}
  box.addEventListener('touchstart',function(e){if(e.touches.length===2){p0={d:d(e.touches),z:st.z};}},{passive:true});
  box.addEventListener('touchmove',function(e){if(p0&&e.touches.length===2){e.preventDefault();var m=mid(e.touches);var nz=p0.z*d(e.touches)/p0.d;if(Math.abs(nz-st.z)/st.z>.015)zoomTo(nz,m[0],m[1]);}},{passive:false});
  box.addEventListener('touchend',function(e){if(e.touches.length<2)p0=null;},{passive:true});
  box.addEventListener('wheel',function(e){if(e.ctrlKey){e.preventDefault();var r=box.getBoundingClientRect();zoomTo(st.z*Math.exp(-e.deltaY*.01),e.clientX-r.left,e.clientY-r.top);}},{passive:false});
 })();
 addEventListener('storage',function(e){if(e.key==='ok_it_dark')syncDark();});
 paint();paintTax();paintFoot();
 if(opt.focus==='tax'){var tx=SHOPS.filter(function(s){return s.cat==='tax';})[0];if(tx)select(tx.i,true);}
 return {state:st,select:select,refresh:function(){paint();}};
}

var API={mount:mount,svg:svgFloor,shops:SHOPS,cats:CATS,floors:FLOORS,fac:FAC,title:title,checked:CHECKED,_view:VIEW,_layout:layoutFloor};
root.ParcoMap=API;
})(typeof window!=='undefined'?window:globalThis);
