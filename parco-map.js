/* PARCO CITY（サンエー浦添西海岸パルコシティ）樓層地圖導覽
 * 店名、樓層、區域（橘／綠／藍）、免稅：照官方樓層導覽 https://www.parcocity.jp/floorguide/ （2026-12-11 查）。
 * 圖上位置：照官方樓層圖 img_floor-1f/2f/3f.png 目測，座標是那張圖縮成 1280 寬時的位置，約略位置，到現場以館內指標為準。
 * 細分類和「高單價」是整理的，官網只分流行、生活雜貨、美食、服務四類。
 * 高單價：精品、珠寶婚戒、名牌包、專櫃保養、家電，以及高價燒肉；依品牌一般售價判斷。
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
  blocks:[[155,525,497,715,'サンエー食品館','超市'],[512,525,727,715,'ハンズ','HANDS'],[65,525,155,605,'マツキヨ',''],[855,235,1230,385,'エディオン','EDION 家電']],
  marks:[[260,256,'美食區 Food Terrace'],[205,412,'マーケットプラザ']]},
 '2F':{vb:[0,196,1280,505],cut:[358,755],
  body:[['M0,313H133V250H540V240H630V250H1188V550H612L603,560V690H105V543H0Z']],
  extra:'',annex:'',
  blocks:[[1040,252,1188,373,'H&M',''],[1040,392,1188,550,'ZARA',''],[412,600,603,690,'ジーユー','GU']],
  marks:[[648,276,'美食廣場 FOOD HALL'],[703,438,'中央廣場']]},
 '3F':{vb:[0,196,1280,505],cut:[358,755],
  body:[['M0,313H133V250H540V240H770V250H1188V550H640V625H603V690H105V550H0Z']],
  extra:'',annex:'',
  blocks:[[0,313,133,430,'ユニクロ','UNIQLO'],[0,430,133,550,'無印良品','MUJI'],[848,365,1188,550,'ユナイテッドシネマ','電影院'],[1040,252,1188,345,'namco','遊樂場']],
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
var LABEL_W=function(t){var w=0;for(var i=0;i<t.length;i++)w+=/[\x00-\x7f]/.test(t[i])?9.5:17;return w;};
function svgFloor(f,st){
 var v=VIEW[f],vb=v.vb,o='';
 var x0=vb[0],y0=vb[1],W=vb[2],H=vb[3],bandY=y0+8;
 o+='<svg class="pm-svg" viewBox="'+vb.join(' ')+'" role="img" aria-label="PARCO CITY '+f+' 平面示意圖">';
 o+='<defs><clipPath id="pmclip'+f+'"><path d="'+v.body[0][0]+'"/>'+(v.annex?'<path d="'+v.annex+'"/>':'')+'</clipPath></defs>';
 /* 區域色帶（和官方圖一樣在上方） */
 var c=v.cut;
 o+='<g class="pm-band"><rect class="zo" x="0" y="'+bandY+'" width="'+c[0]+'" height="12"/><rect class="zg" x="'+c[0]+'" y="'+bandY+'" width="'+(c[1]-c[0])+'" height="12"/><rect class="zb" x="'+c[1]+'" y="'+bandY+'" width="'+(1280-c[1])+'" height="12"/>'
  +'<text x="'+(c[0]/2)+'" y="'+(bandY+28)+'">橘區</text><text x="'+((c[0]+c[1])/2)+'" y="'+(bandY+28)+'">綠區</text><text x="'+((c[1]+1280)/2)+'" y="'+(bandY+28)+'">藍區</text></g>';
 o+=v.extra;
 o+='<path class="pm-body" d="'+v.body[0][0]+'"/>'+(v.annex?'<path class="pm-body" d="'+v.annex+'"/>':'');
 o+='<g clip-path="url(#pmclip'+f+')"><rect class="pm-zt zo" x="0" y="'+y0+'" width="'+c[0]+'" height="'+H+'"/><rect class="pm-zt zg" x="'+c[0]+'" y="'+y0+'" width="'+(c[1]-c[0])+'" height="'+H+'"/><rect class="pm-zt zb" x="'+c[1]+'" y="'+y0+'" width="'+(1280-c[1])+'" height="'+H+'"/></g>';
 o+='<path class="pm-edge" d="'+v.body[0][0]+'"/>'+(v.annex?'<path class="pm-edge" d="'+v.annex+'"/>':'');
 v.blocks.forEach(function(b){
  var cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;
  o+='<rect class="pm-blk" x="'+b[0]+'" y="'+b[1]+'" width="'+(b[2]-b[0])+'" height="'+(b[3]-b[1])+'" rx="4"/>';
  o+='<text class="pm-blkt" x="'+cx+'" y="'+(cy+(b[5]?-4:6))+'">'+h(b[4])+'</text>'+(b[5]?'<text class="pm-blks" x="'+cx+'" y="'+(cy+18)+'">'+h(b[5])+'</text>':'');
 });
 v.marks.forEach(function(m){o+='<text class="pm-mark" x="'+m[0]+'" y="'+m[1]+'">'+h(m[2])+'</text>';});
 if(PARK_NOTE[f])o+='<text class="pm-note" x="1262" y="'+(f==='2F'?412:384)+'" text-anchor="end" transform="rotate(-90 1262 '+(f==='2F'?412:384)+')">'+PARK_NOTE[f]+'</text>';
 /* 設施 */
 FAC.forEach(function(a){if(a[0]!==f)return;
  o+='<g class="pm-fac '+a[3]+'" transform="translate('+a[1]+','+a[2]+')"><title>'+FAC_NAME[a[3]]+'</title><rect x="-10" y="-10" width="20" height="20" rx="5"/>'+FAC_ICON[a[3]]+'</g>';
 });
 /* 店家點 */
 var list=SHOPS.filter(function(s){return s.f===f;}),pins='',labs='',boxes=[];
 function hit(b){for(var i=0;i<boxes.length;i++){var q=boxes[i];if(b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1])return true;}return false;}
 function lab(s,force){
  var t=s.zh||s.ja;if(t.length>12)t=t.slice(0,11)+'…';
  var w=LABEL_W(t),hh=20,cands=[[s.x+14,s.y+7,'start',[s.x+12,s.y-10,s.x+14+w,s.y+10]],[s.x-14,s.y+7,'end',[s.x-14-w,s.y-10,s.x-12,s.y+10]],[s.x,s.y-15,'middle',[s.x-w/2,s.y-32,s.x+w/2,s.y-12]],[s.x,s.y+29,'middle',[s.x-w/2,s.y+12,s.x+w/2,s.y+12+hh]]];
  for(var k=0;k<cands.length;k++){var cd=cands[k],b=cd[3];if(b[0]<x0+2||b[2]>x0+W-2)continue;if(!force&&hit(b))continue;boxes.push(b);
   labs+='<text class="pm-lab'+(s.i===st.sel?' sel':'')+'" x="'+cd[0]+'" y="'+cd[1]+'" text-anchor="'+cd[2]+'">'+h(t)+'</text>';return;}
 }
 var active=st.active;
 /* 先把點佔的位置記下，標籤盡量不壓點 */
 list.forEach(function(s){if(!active||st.match[s.i])boxes.push([s.x-9,s.y-9,s.x+9,s.y+9]);});
 list.forEach(function(s){
  var m=!active||st.match[s.i],sel=s.i===st.sel;
  pins+='<g class="pm-pin '+s.g+(s.hi?' hi':'')+(s.cat==='tax'?' tax':'')+(m?'':' dim')+(sel?' sel':'')+'" data-i="'+s.i+'" transform="translate('+s.x+','+s.y+')">'
   +'<circle class="hit" r="17"/>'+(s.hi?'<circle class="ring" r="13.5"/>':'')+(sel?'<circle class="halo" r="20"/>':'')
   +(s.cat==='tax'?'<rect class="dot" x="-17" y="-11" width="34" height="22" rx="6"/><text class="tx" y="5">TAX</text>':'<circle class="dot" r="'+(sel?11:8.5)+'"/>')+'</g>';
 });
 var selS=st.sel!=null?SHOPS[st.sel]:null;
 if(selS&&selS.f===f)lab(selS,true);
 if(active){list.forEach(function(s){if(st.match[s.i]&&s.i!==st.sel)lab(s,false);});}
 else list.forEach(function(s){if((s.cat==='tax'||s.cat==='desk'&&/服務台/.test(s.zh))&&s.i!==st.sel)lab(s,false);});
 o+='<g class="pm-pins">'+pins+'</g><g class="pm-labs">'+labs+'</g></svg>';
 return o;
}

/* ---------- 介面 ---------- */
var CSS='\
.pm{--bg:#f4f0e8;--card:#fffdf9;--ink:#13263d;--muted:#6a665d;--line:#e2d9c8;--accent:#d9542b;--eat:#c8501f;--buy:#2b6a9c;--fun:#7c4aa3;--svc:#5d6873;--gold:#b98a16;--zo:#e8901a;--zg:#7ab030;--zb:#2e8cc9;--body:#fffdf9;--blk:#efe8da;--road:#e6e2da;\
color:var(--ink);font-family:-apple-system,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;max-width:1040px;margin:0 auto;padding:0 0 40px;-webkit-tap-highlight-color:transparent}\
.pm.dark{--bg:#0f1a26;--card:#16243a;--ink:#e8edf3;--muted:#9aa7b6;--line:#2a3a52;--accent:#ff8a5c;--eat:#ff8a5c;--buy:#6fb2e6;--fun:#c59af0;--svc:#a3afbd;--gold:#e7bd4c;--body:#182a40;--blk:#203550;--road:#22324a}\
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
.pm-map{position:sticky;top:0;z-index:4;background:var(--bg);padding:8px 0 0;margin-top:8px;border-bottom:1px solid var(--line)}\
.pm-floors{display:flex;gap:6px;padding:0 12px 6px;align-items:center}\
.pm-floors button{flex:1;max-width:120px;height:38px;border:1px solid var(--line);background:var(--card);border-radius:10px;font-weight:800;font-size:15.5px}\
.pm-floors button small{font-weight:600;font-size:11.5px;color:var(--muted);margin-left:4px}\
.pm-floors button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}.pm-floors button[aria-pressed=true] small{color:inherit;opacity:.8}\
.pm-floors .pm-hint{margin-left:auto;font-size:11.5px;color:var(--muted);text-align:right;line-height:1.3}\
.pm-scroll{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:thin}\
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
.pm-pin{cursor:pointer}.pm-pin .hit{fill:transparent}\
.pm-pin .dot{stroke:var(--body);stroke-width:2.5}\
.pm-pin.eat .dot{fill:var(--eat)}.pm-pin.buy .dot{fill:var(--buy)}.pm-pin.fun .dot{fill:var(--fun)}.pm-pin.svc .dot{fill:var(--svc)}\
.pm-pin .ring{fill:none;stroke:var(--gold);stroke-width:3}\
.pm-pin.tax .dot{fill:#1f6b3a;stroke:#fff;stroke-width:2}.pm-pin.tax .tx{font-size:13px;font-weight:900;fill:#fff;text-anchor:middle;letter-spacing:.04em}\
.pm-pin .halo{fill:var(--accent);opacity:.22}\
.pm-pin.dim{opacity:.18}\
.pm-lab{font-size:16px;font-weight:700;fill:var(--ink);paint-order:stroke;stroke:var(--body);stroke-width:5px;stroke-linejoin:round}\
.pm-lab.sel{font-size:19px;font-weight:900;fill:var(--accent)}\
.pm-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--muted);padding:6px 12px 8px;align-items:center}\
.pm-legend span{display:inline-flex;align-items:center;gap:4px}.pm-legend i{width:10px;height:10px;border-radius:50%;display:inline-block}\
.pm-legend .r{width:12px;height:12px;border:2.5px solid var(--gold);background:transparent}\
.pm-legend button{border:1px solid var(--line);background:var(--card);border-radius:8px;padding:3px 8px;font-size:12px;margin-left:auto}\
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
@media (min-width:760px){.pm-card,.pm-list,.pm-box,.pm-foot{margin-left:16px;margin-right:16px}}\
';

function mount(el,opt){
 opt=opt||{};
 if(!document.getElementById('pm-css')){var stl=document.createElement('style');stl.id='pm-css';stl.textContent=CSS;document.head.appendChild(stl);}
 var st={f:'1F',g:'',cat:'',q:'',hi:false,tax:false,sel:null,active:false,match:{},fac:true};
 try{var saved=JSON.parse(sessionStorage.getItem('pm_state')||'null');if(saved&&VIEW[saved.f])st.f=saved.f;}catch(e){}
 el.classList.add('pm');
 function syncDark(){var d=false;try{var v=localStorage.getItem('ok_it_dark');d=v==='1'||(v==null&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);}catch(e){}el.classList.toggle('dark',d);}
 syncDark();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncDark);}catch(e){}
 el.innerHTML='<div class="pm-search"><input type="search" id="pmq" placeholder="找店名，中文日文都可以（例：松本清、扭蛋、免稅）" aria-label="找店" autocomplete="off" enterkeyhint="search"><button type="button" id="pmqx" aria-label="清除" hidden>✕</button></div>'
  +'<div class="pm-row" id="pmg" role="group" aria-label="大分類"></div><div class="pm-row pm-sub" id="pmc" role="group" aria-label="細分類"></div>'
  +'<div class="pm-map"><div class="pm-floors" id="pmf" role="group" aria-label="選樓層"></div><div class="pm-scroll" id="pms"></div>'
  +'<div class="pm-legend"><span><i class="eat"></i>吃</span><span><i class="buy"></i>買</span><span><i class="fun"></i>玩</span><span><i class="svc"></i>服務</span><span><i class="r"></i>高單價</span><button type="button" id="pmfac" aria-pressed="true">電梯廁所</button></div></div>'
  +'<div class="pm-card" id="pmcard" hidden></div><div class="pm-list" id="pml"></div><div id="pmtax"></div><div class="pm-foot" id="pmfoot"></div>';
 var $=function(id){return el.querySelector('#'+id);};
 var q=$('pmq'),qx=$('pmqx');

 function compute(){
  var ts=terms(st.q),hiQ=ts.indexOf('💎')>=0;
  st.active=!!(st.g||st.cat||ts.length||st.hi||st.tax);
  st.match={};var cnt={'1F':0,'2F':0,'3F':0};
  SHOPS.forEach(function(s){
   var ok=true;
   if(st.g&&s.g!==st.g)ok=false;
   if(ok&&st.cat&&s.cat!==st.cat)ok=false;
   if(ok&&st.hi&&!s.hi)ok=false;
   if(ok&&st.tax&&!s.tax)ok=false;
   if(ok&&ts.length)ok=(hiQ&&s.hi)||ts.some(function(w){return w&&w!=='💎'&&s.nk.indexOf(w)>=0;});
   if(ok){st.match[s.i]=1;cnt[s.f]++;}
  });
  return cnt;
 }
 function paintChips(cnt){
  var all=SHOPS.length;
  var hiN=SHOPS.filter(function(s){return s.hi;}).length,txN=SHOPS.filter(function(s){return s.tax;}).length;
  $('pmg').innerHTML='<button type="button" class="pm-chip" data-g="" aria-pressed="'+(!st.g&&!st.hi&&!st.tax)+'">全部<small>'+all+'</small></button>'
   +GROUPS.map(function(g){var n=SHOPS.filter(function(s){return s.g===g[0];}).length;return '<button type="button" class="pm-chip" data-g="'+g[0]+'" aria-pressed="'+(st.g===g[0])+'"><i class="'+g[0]+'"></i>'+g[1]+'<small>'+n+'</small></button>';}).join('')
   +'<button type="button" class="pm-chip" data-hi="1" aria-pressed="'+st.hi+'">💎 高單價<small>'+hiN+'</small></button>'
   +'<button type="button" class="pm-chip" data-tx="1" aria-pressed="'+st.tax+'">可免稅<small>'+txN+'</small></button>';
  var sub='';
  if(st.g){sub=CATS.filter(function(c){return c[1]===st.g;}).map(function(c){var n=SHOPS.filter(function(s){return s.cat===c[0];}).length;if(!n)return '';return '<button type="button" class="pm-chip" data-c="'+c[0]+'" aria-pressed="'+(st.cat===c[0])+'">'+c[2]+'<small>'+n+'</small></button>';}).join('');}
  $('pmc').innerHTML=sub;$('pmc').hidden=!sub;
  $('pmf').innerHTML=FLOORS.map(function(f){return '<button type="button" data-f="'+f+'" aria-pressed="'+(st.f===f)+'">'+f+(st.active?'<small>'+cnt[f]+'</small>':'')+'</button>';}).join('')
   +'<span class="pm-hint">左右滑看整層<br>點圓點看店名</span>';
 }
 function sizeMap(){
  var box=$('pms'),v=VIEW[st.f].vb,ratio=v[2]/v[3];
  var hgt=Math.min(Math.max(innerHeight*.36,250),420),w=hgt*ratio,cw=box.clientWidth||innerWidth;
  if(w<cw){w=cw;hgt=w/ratio;}
  var svg=box.querySelector('svg');if(svg){svg.setAttribute('width',Math.round(w));svg.setAttribute('height',Math.round(hgt));}
  return {w:w,h:hgt,k:w/v[2],v:v};
 }
 function centerOn(s,smooth){
  var box=$('pms'),m=sizeMap();var px=(s.x-m.v[0])*m.k-box.clientWidth/2;
  try{box.scrollTo({left:Math.max(0,px),behavior:smooth?'smooth':'auto'});}catch(e){box.scrollLeft=Math.max(0,px);}
 }
 function paintMap(){
  var box=$('pms'),keep=box.scrollLeft;
  box.innerHTML=svgFloor(st.f,st);sizeMap();box.scrollLeft=keep;
 }
 function tagsOf(s){
  return '<span class="pm-tag z '+s.zone+'">'+s.f+' '+ZONE[s.zone]+'</span>'+(s.tax?'<span class="pm-tag t">可免稅</span>':'')+(s.hi?'<span class="pm-tag h">💎 高單價</span>':'');
 }
 function paintCard(){
  var c=$('pmcard');
  if(st.sel==null){c.hidden=true;c.innerHTML='';return;}
  var s=SHOPS[st.sel],more='';
  if(s.cat==='tax')more='<div class="more">'+h(taxLine())+'</div>';
  c.hidden=false;
  c.innerHTML='<div class="tx"><b>'+h(title(s))+'</b><p>'+h(CAT[s.cat].n)+'・'+h(s.d)+'</p><div class="pm-tags">'+tagsOf(s)+'</div>'+more+'</div><button type="button" class="x" aria-label="關閉">✕</button>';
 }
 function itemHTML(s,showF){
  return '<button type="button" class="pm-it'+(s.i===st.sel?' on':'')+'" data-i="'+s.i+'"><span class="d '+s.g+(s.hi?' hi':'')+'"></span><span class="tx"><b>'+h(title(s))+'</b><small>'+h(s.d)+'</small></span><span class="tg">'+(s.tax?'<span class="pm-tag t">免稅</span>':'')+(s.hi?'<span class="pm-tag h">💎</span>':'')+'</span>'+(showF?'<span class="f">'+s.f+'</span>':'')+'</button>';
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
  $('pmfoot').innerHTML='店名、樓層、區域、可不可以免稅照 <a href="https://www.parcocity.jp/floorguide/index.html" target="_blank" rel="noopener">PARCO CITY 官方樓層導覽</a>（'+CHECKED+' 查）。圖上位置照官方樓層圖目測，是大約位置，到現場看館內指標。'
   +'細分類和 💎 高單價是我整理的（官網沒有這兩種分類）：高單價指精品、珠寶婚戒、名牌包、專櫃保養、家電和高價燒肉，依品牌一般售價判斷。4F 是停車場，綠區頂樓有展望台。';
 }
 function paint(scroll){
  var cnt=compute();paintChips(cnt);paintMap();paintCard();paintList(cnt);
  qx.hidden=!st.q;
  el.classList.toggle('nofac',!st.fac);$('pmfac').setAttribute('aria-pressed',String(st.fac));
  try{sessionStorage.setItem('pm_state',JSON.stringify({f:st.f}));}catch(e){}
 }
 function select(i,fromMap){
  var s=SHOPS[i];if(!s)return;
  if(st.sel===i&&fromMap){st.sel=null;paint();return;}
  var moved=s.f!==st.f;st.sel=i;if(moved)st.f=s.f;paint();if(!fromMap||moved)centerOn(s,true);
  if(!fromMap){var mp=el.querySelector('.pm-map');var top=mp.getBoundingClientRect().top;if(top<-5||top>innerHeight*.5)mp.scrollIntoView({block:'start',behavior:'smooth'});}
 }
 function autoFloor(){
  var cnt=compute();
  if(st.active&&!cnt[st.f]){for(var k=0;k<FLOORS.length;k++)if(cnt[FLOORS[k]]){st.f=FLOORS[k];break;}}
 }
 el.addEventListener('click',function(ev){
  var t=ev.target.closest('button,a,.pm-pin');if(!t||!el.contains(t))return;
  if(t.classList.contains('pm-pin')){select(+t.getAttribute('data-i'),true);return;}
  if(t.hasAttribute('data-go')){ev.preventDefault();var tx=SHOPS.filter(function(s){return s.cat==='tax';})[0];if(tx)select(tx.i,false);return;}
  if(t.hasAttribute('data-i')){select(+t.getAttribute('data-i'),false);return;}
  if(t.hasAttribute('data-f')){st.f=t.getAttribute('data-f');st.sel=st.sel!=null&&SHOPS[st.sel].f===st.f?st.sel:null;paint();$('pms').scrollLeft=0;return;}
  if(t.hasAttribute('data-g')){var g=t.getAttribute('data-g');st.g=st.g===g?'':g;st.cat='';if(!g){st.hi=false;st.tax=false;}st.sel=null;autoFloor();paint();return;}
  if(t.hasAttribute('data-c')){var c=t.getAttribute('data-c');st.cat=st.cat===c?'':c;st.sel=null;autoFloor();paint();return;}
  if(t.hasAttribute('data-hi')){st.hi=!st.hi;st.sel=null;autoFloor();paint();return;}
  if(t.hasAttribute('data-tx')){st.tax=!st.tax;st.sel=null;autoFloor();paint();return;}
  if(t.id==='pmfac'){st.fac=!st.fac;paint();return;}
  if(t.id==='pmqx'){q.value='';st.q='';paint();q.focus();return;}
  if(t.classList.contains('x')&&t.closest('#pmcard')){st.sel=null;paint();return;}
 });
 var tm;
 q.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){st.q=q.value.trim();st.sel=null;autoFloor();paint();},120);});
 addEventListener('resize',function(){sizeMap();});
 addEventListener('storage',function(e){if(e.key==='ok_it_dark')syncDark();});
 paint();paintTax();paintFoot();
 if(opt.focus==='tax'){var tx=SHOPS.filter(function(s){return s.cat==='tax';})[0];if(tx)select(tx.i,true);}
 return {state:st,select:select};
}

var API={mount:mount,svg:svgFloor,shops:SHOPS,cats:CATS,floors:FLOORS,fac:FAC,title:title,checked:CHECKED};
root.ParcoMap=API;
})(typeof window!=='undefined'?window:globalThis);
