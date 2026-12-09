// Retailer quotes checked 2026-11-18. Each row compares one exact pack or model.
const OkinawaPriceList = [
  [["大正百保能 Gold A 微粒"], "44 包", [
    ["Fines Pharma", 1879, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987306045156.html"],
  ]],
  [["大正百保能 Gold A 錠"], "210 錠", [
    ["Fines Pharma", 1879, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987306045132.html"],
    ["Yodobashi Camera", 2210, "online", "https://www.yodobashi.com/product/100000001003437686/"],
  ]],
  [["新 Lulu A Gold DXα 感冒錠"], "60 錠", [
    ["Fines Pharma", 1698, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987107625458.html"],
  ]],
  [["Lulu Attack EX Premium 感冒錠"], "36 錠", [
    ["Manmaru Store", 2190, "online", "https://store.shopping.yahoo.co.jp/manmaru-store/4987107632395-m.html", "該商品頁標示指定寄送免運"],
    ["Drug Pure", 2798, "online", "https://store.shopping.yahoo.co.jp/drugpure/4987107632395-1pkyu.html", "該商品頁標示指定寄送免運"],
  ]],
  [["ツムラ葛根湯", "津村葛根湯"], "顆粒 A・20 包", [
    ["SUNDRUG", 1777, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987138390011.html"],
    ["鶴羽藥妝", 1357, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10118010.html"],
  ]],
  [["ビオスリーHi錠（アサヒ）", "Asahi Bio-Three Hi 錠劑"], "270 錠", [
    ["SUNDRUG", 2836, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987910710594.html"],
    ["鶴羽藥妝", 2558, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10127081.html"],
  ]],
  [["スマイル40プレミアムDX", "Smile 40 Premium DX 眼藥水"], "15 mL", [
    ["SUNDRUG", 1650, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4903301290377.html"],
    ["鶴羽藥妝", 817, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10131314.html"],
  ]],
  [["チョコラBBプラス", "Chocola BB Plus 錠劑"], "120 錠", [
    ["SUNDRUG", 2280, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987028123385.html"],
    ["鶴羽藥妝", 2498, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10007234.html"],
  ]],
  [["ロキソニンSプレミアム", "Loxonin S Premium 錠劑"], "24 錠", [
    ["SUNDRUG", 1009, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987107619013.html"],
    ["Fines Pharma", 1098, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987107619013.html"],
    ["クスリのアオキ", 1408, "online", "https://store.shopping.yahoo.co.jp/kusuriaoki/4987107619013.html"],
  ]],
  [["イブA錠", "EVE A 錠劑"], "60 錠", [
    ["SUNDRUG", 808, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987300028483.html"],
    ["鶴羽藥妝", 958, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10087138.html"],
  ]],
  [["命の母A", "命之母 A 錠劑"], "420 錠", [
    ["SUNDRUG", 2090, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987072067727.html"],
    ["鶴羽藥妝", 2109, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10082442.html"],
  ]],
  [["ロキソニンS", "Loxonin S 錠劑"], "12 錠", [
    ["SUNDRUG", 559, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987107610867.html"],
    ["クスリのアオキ", 768, "online", "https://store.shopping.yahoo.co.jp/kusuriaoki/4987107610867.html"],
  ]],
  [["アレジオン20", "Alesion 20 錠劑"], "24 錠", [
    ["SUNDRUG", 1981, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987300060063.html"],
    ["鶴羽藥妝", 1875, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10126232.html"],
  ]],
  [["酸化マグネシウムE便秘薬", "氧化鎂 E 便秘藥"], "健榮製藥・90 錠", [
    ["SUNDRUG", 881, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987286315492.html"],
    ["鶴羽藥妝", 764, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10105215.html"],
  ]],
  [["ナザールスプレー", "Nazal 鼻用噴霧"], "按壓瓶・30 mL", [
    ["SUNDRUG", 598, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987316018775.html"],
    ["鶴羽藥妝", 548, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10124452.html"],
  ]],
  [["ハイチオールCプラス2", "Hythiol C Plus 2 錠劑"], "180 錠", [
    ["SUNDRUG", 2228, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987300067017.html"],
    ["鶴羽藥妝", 2838, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10135752.html"],
  ]],
  [["ソフトサンティア", "Soft Santear 眼藥水"], "人工淚液型・5 mL × 4 瓶", [
    ["鶴羽藥妝", 476, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10058496.html"],
    ["クスリのアオキ", 658, "online", "https://store.shopping.yahoo.co.jp/kusuriaoki/4987084416902.html"],
  ]],
  [["トランシーノ ホワイトCプレミアム"], "180 錠", [
    ["SUNDRUG", 3279, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987107631978.html"],
    ["鶴羽藥妝", 3278, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10157355.html"],
  ]],
  [["カロナールA"], "24 錠", [
    ["SUNDRUG", 1078, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987107634122.html"],
    ["Fines Pharma", 979, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987107634122.html"],
  ]],
  [["アレグラFX"], "28 錠", [
    ["SUNDRUG", 1248, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987188166048.html"],
    ["松本清／Cocokara Fine", 2074, "online", "https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4987300060612"],
  ]],
  [["太田胃散A錠", "太田胃散 A 錠劑"], "A 錠劑・120 錠", [
    ["SUNDRUG", 1030, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987033811055.html"],
    ["鶴羽藥妝", 1000, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10083045.html"],
  ]],
  [["キューピーコーワゴールドαプレミアム", "Q&P Kowa Gold α Premium 錠劑"], "160 錠", [
    ["SUNDRUG", 2879, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987067327508.html"],
    ["鶴羽藥妝", 3938, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10147764.html"],
  ]],
  [["ロイヒつぼ膏 RT156 156枚", "Roihi Tsuboko 貼布 RT156 156片", "ROIHI 穴位貼布"], "標準圓片・156 片", [
    ["SUNDRUG", 680, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987167007263.html"],
    ["鶴羽藥妝", 798, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10000500.html"],
  ]],
  [["フェイタスZαジクサス 21枚入", "Feitas Zα Zixxas 貼布 21片"], "21 片", [
    ["鶴羽藥妝", 1598, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10101784.html", "該商品頁標示免運"],
    ["Fines Pharma", 1728, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987188123829.html"],
  ]],
  [["ロキソニンEXテープ 21枚", "Loxonin EX 貼布 21片"], "標準片・21 片", [
    ["SUNDRUG", 2371, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987107637000.html"],
    ["クスリのアオキ", 2948, "online", "https://store.shopping.yahoo.co.jp/kusuriaoki/4987107637000.html"],
    ["Fines Pharma", 2497, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987107637000.html"],
  ]],
  [["ロキソニンSテープ 21枚", "Loxonin S 貼布 21片"], "標準片・21 片", [
    ["SUNDRUG", 2171, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987107636973.html"],
    ["クスリのアオキ", 2728, "online", "https://store.shopping.yahoo.co.jp/kusuriaoki/4987107636973.html"],
    ["Fines Pharma", 2297, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987107636973.html"],
  ]],
  [["バンテリンコーワ液α 90g", "Vantelin Kowa 外用液 α 90g"], "90 g", [
    ["SUNDRUG", 1799, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987067292103.html"],
    ["鶴羽藥妝", 1848, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10136181.html"],
  ]],
  [["バンテリンコーワパットEX 56枚", "Vantelin Kowa EX 貼布 56片"], "56 片", [
    ["SUNDRUG", 4104, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987067264308.html"],
    ["鶴羽藥妝", 3048, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10127345.html"],
  ]],
  [["フェイタス5.0 50枚", "Feitas 5.0 貼布 50片"], "標準片・50 片", [
    ["SUNDRUG", 2580, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987188124437.html"],
    ["クスリのアオキ", 3828, "online", "https://store.shopping.yahoo.co.jp/kusuriaoki/4987188124437.html"],
    ["Fines Pharma", 2849, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987188124437.html"],
  ]],
  [["サロンパスローション 85mL", "撒隆巴斯液 85ml"], "85 mL", [
    ["鶴羽藥妝", 661, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10048090.html"],
    ["クスリのアオキ", 878, "online", "https://store.shopping.yahoo.co.jp/kusuriaoki/4987188155059.html"],
    ["Fines Pharma", 658, "online", "https://store.shopping.yahoo.co.jp/finespharma/4987188155059.html"],
  ]],
  [["ロキソニンSハードゲル 41g", "Loxonin S 凝膠 41g"], "41 g", [
    ["SUNDRUG", 1468, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987107632081.html"],
    ["鶴羽藥妝", 1848, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10168031.html"],
  ]],
  [["サロンパスAe 240枚", "撒隆巴斯 Ae 貼布 240片"], "Ae・240 片", [
    ["SUNDRUG", 2379, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987188100332.html"],
    ["鶴羽藥妝", 2578, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10008480.html"],
  ]],
  [["フェイタス大判 20枚", "Feitas 大片貼布 20片"], "5.0 大片・20 片", [
    ["SUNDRUG", 2180, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987188124475.html"],
    ["鶴羽藥妝", 2303, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10146937.html"],
  ]],
  [["タイガーバーム 19.4g", "虎標萬金油 19.4g"], "白色軟膏・19.4 g", [
    ["SUNDRUG", 813, "online", "https://store.shopping.yahoo.co.jp/sundrugec/45208218.html"],
    ["鶴羽藥妝", 871, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10138827.html"],
  ]],
  [["Wakamoto 若元錠"], "強力わかもと・1,000 錠", [
    ["SUNDRUG", 3300, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987243114373.html"],
    ["鶴羽藥妝", 2938, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10173778.html"],
  ]],
  [["正露丸糖衣款"], "大幸藥品糖衣 A・84 錠", [
    ["SUNDRUG", 2150, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987110004370.html"],
    ["Yodobashi Camera", 1950, "online", "https://www.yodobashi.com/product/100000001008402005/"],
  ]],
  [["參天 Sante FX Neo 眼藥水"], "FX Neo・12 mL", [
    ["SUNDRUG", 330, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987084410443.html"],
    ["鶴羽藥妝", 518, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10073576.html"],
  ]],
  [["樂敦 Digi Eye 眼藥水"], "Digi Eye a・12 mL", [
    ["SUNDRUG", 698, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987241194889.html"],
    ["鶴羽藥妝", 710, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10179629.html"],
  ]],
  [["LuLuLun High Dra EX 面膜 28片"], "Hydra EX・28 片", [
    ["LuLuLun 官方網店", 2750, "online", "https://lululun.com/shop/pages/hydra"],
  ]],
  [["CareCera AP 臉部／身體乳補充包 370ml"], "補充包・370 mL", [
    ["クスリのアオキ", 1534, "online", "https://store.shopping.yahoo.co.jp/kusuriaoki/4987241192694.html"],
    ["ASKUL", 1980, "online", "https://www.askul.co.jp/p/EP50821/"],
  ]],
  [["FANCL 溫和卸妝油 120ml"], "原版・120 mL", [
    ["鶴羽藥妝", 1980, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10187064.html"],
    ["FANCL 官方網店", 1980, "online", "https://www.fancl.co.jp/beauty/micle/index.html"],
  ]],
  [["Curel 泡沫洗面乳補充包 130ml"], "潤浸保濕補充包・130 mL", [
    ["SUNDRUG", 980, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4901301272140.html"],
    ["Fines Pharma", 1047, "online", "https://store.shopping.yahoo.co.jp/finespharma/4901301272140.html"],
    ["クスリのアオキ", 1320, "online", "https://store.shopping.yahoo.co.jp/kusuriaoki/4901301272140.html"],
  ]],
  [["Melano CC 集中滲透美容液 20ml"], "金色 Premium・20 mL", [
    ["SUNDRUG", 1360, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987241168583.html"],
    ["鶴羽藥妝", 1357, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10147851.html"],
  ]],
  [["ONE BY KOSE 毛孔卸妝油 180ml"], "正裝・180 mL", [
    ["SUNDRUG", 1980, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4971710561395.html"],
    ["鶴羽藥妝", 1980, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10156562.html"],
  ]],
  [["ANESSA パーフェクトUV スキンケアミルク NA", "ANESSA Perfect UV 防曬乳 NA"], "金瓶 NA・60 mL", [
    ["SUNDRUG", 3058, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4909978147105.html"],
    ["Fines Pharma", 2599, "online", "https://store.shopping.yahoo.co.jp/finespharma/4909978147105.html"],
  ]],
  [["ビオレUV アクアリッチ ウォータリーエッセンス", "Biore UV Aqua Rich 水感防曬精華"], "防曬精華・70 g", [
    ["SUNDRUG", 1089, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4901301447647.html"],
    ["鶴羽藥妝", 980, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10175277.html"],
  ]],
  [["ヒロインメイク ロング＆カールマスカラ", "Heroine Make 長捲翹睫毛膏"], "Advanced Film・01 漆黑・6 g", [
    ["SUNDRUG", 1320, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4901433036962.html"],
    ["鶴羽藥妝", 1320, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10105173.html"],
  ]],
  [["Nature Made 綜合維生素＋礦物質 120粒"], "Super Multi・120 粒", [
    ["SUNDRUG", 2036, "online", "https://store.shopping.yahoo.co.jp/sundrugec/4987035513711.html"],
    ["鶴羽藥妝", 2198, "online", "https://store.shopping.yahoo.co.jp/tsuruha/10060387.html"],
  ]],
  [["Shokz OpenRun Pro 2", "Shokz OpenRun Pro 2 骨傳導耳機"], "SKZ-EP-000030・黑色", [
    ["Bic Camera", 27880, "online", "https://www.biccamera.com/bc/item/13274957/"],
    ["山田電機", 27880, "online", "https://www.yamada-denkiweb.com/1593556011/"],
    ["Yodobashi Camera", 27880, "online", "https://www.yodobashi.com/product/100000001008680356/"],
  ]],
  [["AirPods Pro 3", "AirPods Pro 3 降噪耳機"], "MFHP4J/A・白色", [
    ["Yodobashi Camera", 42800, "online", "https://www.yodobashi.com/product/100000001009390590/"],
    ["山田電機", 42801, "online", "https://www.yamada-denkiweb.com/7924284011/"],
  ]],
  [["AirPods 4", "AirPods 4 無線耳機"], "MXP63J/A・白色・無主動降噪", [
    ["Bic Camera", 23800, "online", "https://www.biccamera.com/bc/item/13384597/"],
    ["Joshin", 23800, "online", "https://joshinweb.jp/kaden/33760/4549995519860.html", "官網標示每人限購一件"],
  ]],
  [["SONY WH-1000XM6", "Sony WH-1000XM6 耳罩式耳機"], "WH-1000XM6・黑色（B／BM）", [
    ["Bic Camera", 59400, "online", "https://www.biccamera.com/bc/item/14085202/"],
    ["Yodobashi Camera", 59400, "online", "https://www.yodobashi.com/product/100000001009096616/", "官網標示庫存偏低"],
  ]],
  [["Beats Studio Pro", "Beats Studio Pro 耳罩式耳機"], "MQTP3PA/A・黑色", [
    ["Bic Camera", 49800, "online", "https://www.biccamera.com/bc/item/11609858/"],
    ["Yodobashi Camera", 49800, "online", "https://www.yodobashi.com/product/100000001007891311/", "官網標示庫存偏低"],
  ]],
  [["Bose QuietComfort Ultra Earbuds 2", "Bose QuietComfort Ultra Earbuds 2 降噪耳機"], "QuietComfort Ultra Earbuds 第 2 代・黑色", [
    ["Bic Camera", 39600, "online", "https://www.biccamera.com/bc/item/14236386/"],
    ["Yodobashi Camera", 39600, "online", "https://www.yodobashi.com/product/100000001009227103/"],
  ]],
  [["DJI Osmo Pocket 3"], "OP9923・標準組", [
    ["Bic Camera", 58960, "online", "https://www.biccamera.com/bc/item/12256567/"],
    ["Yodobashi Camera", 58360, "online", "https://www.yodobashi.com/product/100000001008130710/"],
  ]],
  [["Panasonic EH-SR86 美容儀"], "EH-SR86-T・棕色", [
    ["Bic Camera", 79200, "online", "https://www.biccamera.com/bc/item/13398951/"],
    ["Yodobashi Camera", 79200, "online", "https://www.yodobashi.com/product/100000001008723882/", "官網標示庫存偏低"],
  ]],
  [["SONY WF-C510", "Sony WF-C510 真無線耳機"], "WF-C510・黑色（B／BC）", [
    ["Bic Camera", 8782, "online", "https://www.biccamera.com/bc/item/13298739/"],
    ["Yodobashi Camera", 8860, "online", "https://www.yodobashi.com/product/100000001008682930/"],
  ]],
  [["Panasonic 奈米水離子吹風機 EH-NA0J", "ナノケア EH-NA0J"], "EH-NA0J-P・薰衣草粉色", [
    ["ECJOY!", 31311, "online", "https://www.ecjoy.com/U1301.doit?goods=19393917", "一般付款價格，運費依配送地區計算"],
    ["Daiki 官方網店", 38000, "online", "https://daikico.shop/view/item/000000001135?category_page_id=ct276", "商品頁列有多個顏色，選薰衣草粉 EH-NA0J-P"],
  ]],
  [["Panasonic nanoe 吹風機", "Panasonic Nanocare 吹風機", "パナソニック ナノケア 吹風機"], "EH-NA0K-K・炭黑色", [
    ["Bic Camera", 34650, "online", "https://www.biccamera.com/bc/item/14268607/"],
    ["Yodobashi Camera", 34650, "online", "https://www.yodobashi.com/product/100000001009237628/"],
  ]],
  [["Anker Soundcore Liberty 5", "Anker Soundcore Liberty 5 真無線耳機"], "A3957N11・午夜黑", [
    ["Bic Camera", 14520, "online", "https://www.biccamera.com/bc/item/14092380/"],
    ["Yodobashi Camera", 14520, "online", "https://www.yodobashi.com/product/100000001009102696/"],
  ]],
  [["Anker Soundcore P42i", "Anker Soundcore P42i 真無線耳機"], "D1205N11・黑色", [
    ["Bic Camera", 9990, "online", "https://www.biccamera.com/bc/item/15230010/"],
    ["Anker Japan 官方網店", 9990, "online", "https://www.ankerjapan.com/products/d1205", "官網標示庫存偏低"],
  ]],
  [["Anker Soundcore Q30i", "Anker Soundcore Q30i 耳罩式耳機"], "A3028N14・黑色", [
    ["Yodobashi Camera", 7640, "online", "https://www.yodobashi.com/product/100000001009082386/", "官網標示庫存偏低"],
    ["Anker Japan 官方網店", 8990, "online", "https://www.ankerjapan.com/products/a3028n14", "官網標示庫存偏低"],
  ]],
  [["Anker Soundcore K20i", "Anker Soundcore K20i 真無線耳機"], "A3994N11・黑色", [
    ["Yodobashi Camera", 3310, "online", "https://www.yodobashi.com/product/100000001008656174/", "官網標示庫存偏低"],
    ["Anker Japan 官方網店", 4990, "online", "https://www.ankerjapan.com/products/a3994", "官網標示庫存偏低"],
  ]],
  [["Anker Soundcore AeroClip", "Anker Soundcore AeroClip 耳夾式耳機"], "A3388N11・午夜黑", [
    ["Bic Camera", 17990, "online", "https://www.biccamera.com/bc/item/13962620/"],
    ["Anker Japan 官方網店", 17990, "online", "https://www.ankerjapan.com/products/a3388", "官網標示庫存偏低"],
  ]],
  [["JBL TOUR PRO 3", "JBL TOUR PRO 3 真無線耳機"], "JBLTOURPRO3BLK・黑色", [
    ["Bic Camera", 39598, "online", "https://www.biccamera.com/bc/item/13341365/"],
    ["Yodobashi Camera", 39600, "online", "https://www.yodobashi.com/product/100000001008730641/"],
  ]],
  [["Victor HA-A6T", "Victor HA-A6T 真無線耳機"], "HA-A6T-B・黑色", [
    ["Bic Camera", 4870, "online", "https://www.biccamera.com/bc/item/13544809/"],
    ["Yodobashi Camera", 4870, "online", "https://www.yodobashi.com/product/100000001008796105/", "官網標示庫存偏低"],
  ]],
  [["SONY MDR-EX155", "Sony MDR-EX155 有線耳機"], "MDR-EX155・黑色（B／BQ）", [
    ["Bic Camera", 1420, "online", "https://www.biccamera.com/bc/item/3691635/"],
    ["Yodobashi Camera", 1420, "online", "https://www.yodobashi.com/product/100000001003599752/"],
  ]],
  [["Panasonic RP-HZ47", "Panasonic RP-HZ47 耳夾式耳機"], "RP-HZ47-K・黑色", [
    ["山田電機", 798, "online", "https://www.yamada-denkiweb.com/243519031/"],
    ["Yodobashi Camera", 798, "online", "https://www.yodobashi.com/product/100000001000755217/"],
  ]],
  [["Shokz OpenRun Air 2", "Shokz OpenRun Air 2 骨傳導耳機"], "SKZ-EP-000079・黑色・標準尺寸", [
    ["Bic Camera", 19880, "online", "https://www.biccamera.com/bc/item/15441210/"],
    ["Yodobashi Camera", 19680, "online", "https://www.yodobashi.com/product/100000001010167088/"],
  ]],
  [["Shokz OpenComm2", "Shokz OpenComm2 骨傳導通訊耳機"], "SKZ-EP-000039・2025 升級版・黑色・耳機單體", [
    ["山田電機", 21340, "online", "https://www.yamada-denkiweb.com/1594082014/"],
    ["K’s Denki", 22880, "online", "https://www.ksdenki.com/item?sku=4571604940697"],
  ]],
  [["Shokz OpenDots 2", "Shokz OpenDots 2 耳夾式耳機"], "SKZ-EP-000069・黑色", [
    ["Bic Camera", 29590, "online", "https://www.biccamera.com/bc/item/15136763/"],
    ["Yodobashi Camera", 29880, "online", "https://www.yodobashi.com/product/100000001009916077/"],
  ]],
  [["EarFun Clip 2", "EarFun Clip 2 耳夾式耳機"], "黑色・JAN 6974173980978", [
    ["e☆イヤホン", 9990, "online", "https://www.e-earphone.jp/products/735308?variant=48202343776497"],
    ["Fujiya Avic", 9990, "online", "https://www.fujiya-avic.co.jp/shop/g/g200000074641/"],
  ]],
  [["EarFun Air Pro 4i", "EarFun Air Pro 4i 真無線降噪耳機"], "黑色・JAN 6974173980831", [
    ["e☆イヤホン", 7990, "online", "https://www.e-earphone.jp/products/629497?variant=46910423138545"],
    ["Fujiya Avic", 7990, "online", "https://www.fujiya-avic.co.jp/shop/g/g200000072525/"],
  ]],
  [["雪鹽金楚糕", "雪鹽金楚糕（南風堂）", "雪塩ちんすこう（南風堂）"], "12 袋", [
    ["琉球民藝中心", 702, "store", "https://www.rm-c.co.jp/specialtygoods/yukishio-chinsukou.html", "門市業者商品目錄列價，實際分店售價與庫存待確認"],
    ["沖繩おみやげ市場", 810, "online", "https://okinawa-miyage.com/products/detail/31", "選擇 12 袋裝（共 24 枚）"],
  ]],
  [["ROYCE’ 石垣島鹽味巧克力洋芋片"], "190 g", [
    ["ANA FESTA 那霸機場店", 1188, "store", "https://www.anafesta.com/airports/oka/23_0739/", "國內線大廳 1、2 號店"],
    ["JAL PLAZA 那霸機場店", 1188, "store", "https://jalplaza-airport.jalux.com/product/detail/9200907241440/"],
  ]],
  [["雪鹽白巧克力夾心餅", "雪塩ラングドシャ"], "20 片", [
    ["宮古島の雪塩官方網店", 2900, "online", "https://miyakojima-yukishio.com/products/4529448320922?variant=45115811070148"],
  ]],
  [["宮古島雪鹽", "雪塩（宮古島の雪塩）"], "粉末型 120 g", [
    ["宮古島の雪塩官方網店", 864, "online", "https://miyakojima-yukishio.com/products/4529448220147?variant=39791272689860"],
    ["WASHITA SHOP 官方網店", 907, "online", "https://www.washita.co.jp/products/detail/836"],
  ]],
  [["雪鹽白巧克力夾心餅乾", "雪塩さんど"], "原味 6 入", [
    ["ANA FESTA 那霸機場店", 1200, "store", "https://www.anafesta.com/airports/oka/23_0149/"],
    ["JAL PLAZA 那霸機場店", 1200, "store", "https://jalplaza-airport.jalux.com/product/detail/9200907241788/"],
    ["宮古島の雪塩官方網店", 1200, "online", "https://miyakojima-yukishio.com/products/4529448320731?variant=40457411428548"],
  ]],
  [["南風堂島辣椒蝦餅", "島辣椒蝦餅", "唐辛子えびせんべい"], "14 片", [
    ["ANA FESTA 那霸機場店", 756, "store", "https://www.anafesta.com/airports/oka/23_1441/", "國內線大廳 1、2 號店"],
    ["沖繩いちば", 756, "online", "https://okinawa-ichiba.net/products/detail/405"],
    ["JTB Shopping", 756, "online", "https://shopping.jtb.co.jp/item/205007050/", "另計運費 ¥1,650"],
  ]],
  [["雪鹽費南雪"], "5 入", [
    ["雪鹽菓房直營門市", 1100, "store", "https://www.yukishio.com/products/sweets/finan/", "品牌公布售價，商品頁列國際通本店等直營取扱店"],
    ["沖繩いちば", 1099, "online", "https://okinawa-ichiba.net/products/detail/684"],
  ]],
  [["ROYCE' 石垣島黑糖巧克力", "ロイズ石垣島 黒糖チョコレート"], "32 片", [
    ["ANA FESTA 那霸機場店", 1350, "store", "https://www.anafesta.com/airports/oka/23_0742/"],
    ["JAL PLAZA 那霸機場店", 1350, "store", "https://jalplaza-airport.jalux.com/product/detail/4903379042007/"],
  ]],
  [["newQ 鳳梨塔巧克力（8入）", "パパパパパインタルト（newQ）"], "8 入", [
    ["newQ 那霸機場店", 1900, "store", "https://prtimes.jp/main/html/rd/p/000000013.000016298.html", "壽製菓 2026 年 6 月開幕公告標價"],
    ["國際通商店街官方網店", 1900, "online", "https://webshop.kokusaidoori.jp/products/newq-papapapa-pine-tart-8"],
  ]],
  [["嗨啾芒果軟糖", "ハイチュウ マンゴー"], "沖繩限定・12 粒 × 5 條", [
    ["サンエー官方網店", 864, "online", "https://onlineshop.san-a.co.jp/shop/g/g4902888233685/"],
    ["沖繩いちば", 864, "online", "https://okinawa-ichiba.net/products/detail/620"],
    ["琉球村共同賣店網店", 900, "online", "https://www.ryukyumura.co.jp/shop/products/detail/499", "琉球村門市亦販售，頁面標示網購價格"],
  ]],
  [["沖繩限定 Puccho 鳳梨軟糖", "沖縄限定 ぷっちょ パイン"], "10 粒 × 5 條", [
    ["沖繩いちば", 864, "online", "https://okinawa-ichiba.net/products/detail/622"],
    ["沖繩おみやげ市場", 972, "online", "https://okinawa-miyage.com/products/detail/303"],
  ]],
  [["邊銀食堂石垣島辣油", "辺銀食堂 石垣島辣油", "石垣島ラー油（辺銀食堂）"], "原味 100 g", [
    ["サンエー官方網店", 1209, "online", "https://onlineshop.san-a.co.jp/shop/g/g4544994000012/"],
    ["沖繩石垣島のお土産屋", 1100, "online", "https://store.shopping.yahoo.co.jp/u-ishigakijima/4544994000012.html", "另計運費 ¥900"],
    ["Fusaki Beach Resort 石垣島店", 1110, "history", "https://www.fusaki.com/guide/F_Vol12.pdf", "2024 年 3 月飯店刊物店頭價格"],
  ]],
  [["Calbee 沖繩海苔鹽薯塊"], "アーサマース味・20 g × 8 袋", [
    ["Calbee+ 沖繩國際通店", 1077, "history", "https://prtimes.jp/main/html/rd/p/000001740.000030525.html", "2025 年秋冬門市官方標價"],
    ["Calbee 官方網店", 1125, "online", "https://shop.calbee.jp/marche/shop/g/gMT31348/"],
  ]],
  [["Calbee 沖繩黑糖薯塊"], "ちゅらぽて黑糖味・18 g × 8 袋", [
    ["Calbee+ 沖繩國際通店", 998, "history", "https://prtimes.jp/main/html/rd/p/000001740.000030525.html", "2025 年秋冬門市官方標價"],
    ["Calbee 官方網店", 1043, "online", "https://shop.calbee.jp/marche/shop/g/gPL17151/"],
  ]],
  [["O'HACORTE 香檬蛋糕", "ヒラミーレモンケーキ（オハコルテ）"], "5 入", [
    ["oHacorté 直營門市", 1850, "store", "https://lemoncake.ohacorte.com/", "品牌公布 2026 年 7 月起門市調價"],
    ["樂園百貨店官方網店", 1851, "online", "https://www.resort-dept.okinawa/c/brand/ohacorte/25RA901598"],
  ]],
  [["島辣椒美乃滋蝴蝶餅", "島とうがらしマヨプレッツェル"], "45 g × 4 盒", [
    ["沖繩いちば", 864, "online", "https://okinawa-ichiba.net/products/detail/1716"],
    ["沖繩おみやげ市場", 864, "online", "https://okinawa-miyage.com/products/detail/345"],
  ]],
  [["風獅爺造型巧克力夾心餅", "今日のシーサーもよう（シーサー餅乾）"], "巧克力夾心 8 入", [
    ["沖繩いちば", 810, "online", "https://okinawa-ichiba.net/products/detail/987", "頁面標示藍盒"],
    ["三洋堂", 810, "online", "https://www.isanyodo.com/item/42010072.html", "外盒顏色由賣家安排，另計運費 ¥1,500"],
  ]],
  [["宮古島警察吉祥物周邊", "まもる君グッズ"], "まもる君存錢筒・500 日圓硬幣款（可存 10 萬日圓）", [
    ["宮古島唐吉訶德／島の駅みやこ等", 3850, "history", "https://www.miyakoisland-f.com/post/%E5%AE%AE%E5%8F%A4%E5%B3%B6%E3%81%BE%E3%82%82%E3%82%8B%E5%90%9B%E8%B2%AF%E9%87%91%E7%AE%B1", "2025 年 1 月製造商公告售價，並列門市通路"],
    ["美ら島伴手禮商店", 4000, "online", "https://miyakoisland.base.shop/items/113737391", "含日本國內指定寄送運費"],
    ["Island Mall 宮古島", 4200, "online", "https://miyakojimacoms.stores.jp/items/62cba9950046075104c117d6", "三種包裝色，內部公仔相同"],
  ]],
  [["Bourbon Alfort 紅芋巧克力餅乾", "ブルボン アルフォート 紅いも"], "沖繩限定迪士尼版・14 片", [
    ["沖繩おみやげ市場", 972, "online", "https://www.okinawa-miyage.com/products/detail/325"],
    ["しーさーどっとこむ", 972, "online", "https://shi-sa.com/?pid=160013954", "另計運費 ¥1,500"],
  ]],
  [["3COINS 環保購物袋"], "商品編號 2623-PSEB01-000", [
    ["3COINS 官方網店", 1100, "online", "https://www.palcloset.jp/display/item/2623-PSEB01-000/?b=3coins"],
  ]],
  [["3COINS 摺疊旅行袋"], "商品編號 2622-PSTKBAG-00", [
    ["3COINS 官方網店", 3300, "reference", "https://www.palcloset.jp/display/item/2622-PSTKBAG-00/?b=3coins", "官網查閱時缺貨"],
  ]],
  [["3COINS 自動壓縮袋 3 入"], "商品編號 2524-3C7B177-00", [
    ["3COINS 官方網店", 330, "online", "https://www.palcloset.jp/display/item/2524-3C7B177-00/?b=3coins"],
  ]],
  [["3COINS 電動壓縮機"], "商品編號 2524-3C7B176-00", [
    ["3COINS 官方網店", 1100, "online", "https://www.palcloset.jp/display/item/2524-3C7B176-00/?b=3coins"],
  ]],
  [["3COINS 旅行吊掛衣物收納"], "商品編號 2622-EC-M05-000", [
    ["3COINS 官方網店", 1320, "reference", "https://www.palcloset.jp/display/item/2622-EC-M05-000/?b=3coins", "僅網路販售 · 官網查閱時缺貨"],
  ]],
  [["3COINS 有機棉迷你浴巾"], "商品編號 2611-OCMINI01-0", [
    ["3COINS 官方網店", 880, "online", "https://www.palcloset.jp/display/item/2611-OCMINI01-0/?b=3coins"],
  ]],
  [["3COINS 摺疊頸枕"], "商品編號 2424-KTNP01-000", [
    ["3COINS 官方網店", 550, "online", "https://www.palcloset.jp/display/item/2424-KTNP01-000/?b=3coins"],
  ]],
  [["3COINS 防潑水迷你斜背包"], "商品編號 2612-C3-0000000", [
    ["3COINS 官方網店", 880, "online", "https://www.palcloset.jp/display/item/2612-C3-0000000/?b=3coins"],
  ]],
  [["3COINS 防潑水輕量摺疊包"], "商品編號 2622-TR-ST-06-0", [
    ["3COINS 官方網店", 550, "reference", "https://www.palcloset.jp/display/item/2622-TR-ST-06-0/?b=3coins", "官網查閱時缺貨"],
  ]],
  [["3COINS 多功能小物收納包"], "商品編號 2621-3C7B486-00", [
    ["3COINS 官方網店", 1100, "online", "https://www.palcloset.jp/display/item/2621-3C7B486-00/?b=3coins"],
  ]],
  [["3COINS 多隔層 3C 收納包"], "商品編號 2622-3C7B546-00", [
    ["3COINS 官方網店", 880, "online", "https://www.palcloset.jp/display/item/2622-3C7B546-00/?b=3coins"],
  ]],
  [["3COINS 透明收納箱包 L"], "商品編號 2414-M02-000000", [
    ["3COINS 官方網店", 330, "online", "https://www.palcloset.jp/display/item/2414-M02-000000/?b=3coins"],
  ]],
  [["3COINS 透明收納箱包 LL"], "商品編號 2414-M01-000000", [
    ["3COINS 官方網店", 550, "online", "https://www.palcloset.jp/display/item/2414-M01-000000/?b=3coins"],
  ]],
  [["3COINS 附蓋透明收納盒"], "商品編號 2414-M03-000000", [
    ["3COINS 官方網店", 330, "online", "https://www.palcloset.jp/display/item/2414-M03-000000/?b=3coins"],
  ]],
  [["3COINS 可拆隔板三層收納盒"], "商品編號 2622-SKRBOX-000", [
    ["3COINS 官方網店", 770, "online", "https://www.palcloset.jp/display/item/2622-SKRBOX-000/?b=3coins"],
  ]],
  [["3COINS 壁掛式文件收納"], "商品編號 2611-PSKFILE-00", [
    ["3COINS 官方網店", 880, "online", "https://www.palcloset.jp/display/item/2611-PSKFILE-00/?b=3coins", "僅網路販售"],
  ]],
  [["3COINS 壁掛式繪本收納"], "商品編號 2623-KRJD02-000", [
    ["3COINS 官方網店", 880, "online", "https://www.palcloset.jp/display/item/2623-KRJD02-000/?b=3coins"],
  ]],
  [["3COINS 有機棉洗臉毛巾"], "商品編號 2611-OCFACE01-0", [
    ["3COINS 官方網店", 550, "online", "https://www.palcloset.jp/display/item/2611-OCFACE01-0/?b=3coins"],
  ]],
  [["3COINS 吸水乾髮帽"], "商品編號 2325-HDCAP-0000", [
    ["3COINS 官方網店", 330, "online", "https://www.palcloset.jp/display/item/2325-HDCAP-0000/?b=3coins"],
  ]],
  [["3COINS 2D 立體口罩 30 枚"], "商品編號 2511-SC01-00000", [
    ["3COINS 官方網店", 330, "online", "https://www.palcloset.jp/display/item/2511-SC01-00000/?b=3coins"],
  ]],
  [["3COINS 藥品手冊收納包"], "商品編號 2611-KHT-12-000", [
    ["3COINS 官方網店", 550, "online", "https://www.palcloset.jp/display/item/2611-KHT-12-000/?b=3coins"],
  ]],
  [["3COINS 分裝小盒 4 入"], "商品編號 2622-KWKCASE-00", [
    ["3COINS 官方網店", 330, "online", "https://www.palcloset.jp/display/item/2622-KWKCASE-00/?b=3coins"],
  ]],
  [["3COINS 鑰匙圈展示架"], "商品編號 2614-CHYD-00000", [
    ["3COINS 官方網店", 660, "online", "https://www.palcloset.jp/display/item/2614-CHYD-00000/?b=3coins"],
  ]],
  [["3COINS 圖案襪（混色）"], "商品編號 2623-KN1-KNIT-0", [
    ["3COINS 官方網店", 330, "online", "https://www.palcloset.jp/display/item/2623-KN1-KNIT-0/?b=3coins"],
  ]],
  [["3COINS 微波調理器（6 合一）"], "商品編號 2416-HCMWP01-00", [
    ["3COINS 官方網店", 2200, "online", "https://www.palcloset.jp/display/item/2416-HCMWP01-00/?b=3coins"],
  ]],
  [["3COINS 2WAY 油噴瓶"], "商品編號 2417-EC-3C7U322", [
    ["3COINS 官方網店", 550, "reference", "https://www.palcloset.jp/display/item/2417-EC-3C7U322/?b=3coins", "官網查閱時缺貨"],
  ]],
  [["3COINS 2WAY 迷你噴瓶"], "商品編號 2522-3C7U007-00", [
    ["3COINS 官方網店", 330, "online", "https://www.palcloset.jp/display/item/2522-3C7U007-00/?b=3coins"],
  ]],
  [["3COINS 微波玻璃蒸籠鍋"], "商品編號 2623-ROKT01-000", [
    ["3COINS 官方網店", 1980, "online", "https://www.palcloset.jp/display/item/2623-ROKT01-000/?b=3coins"],
  ]],
  [["3COINS 衛生用品壓縮收納包 L"], "商品編號 2622-M03-000000", [
    ["3COINS 官方網店", 770, "reference", "https://www.palcloset.jp/display/item/2622-M03-000000/?b=3coins", "官網查閱時缺貨"],
  ]],
  // 2026-12-09 補查（子代理查價，僅收實際抓到頁面的價格）
  [["沖繩雪鹽白巧克力夾心"], "12個入", [["rank-king 比價頁（最安値）", 2319, "online", "https://rank-king.jp/product/583215", "2026-12-09 查價，購買前再核對；比價頁最低價；頁面未註明稅込"], ["rank-king 比價頁（Amazon 價）", 3200, "online", "https://rank-king.jp/product/583215", "2026-12-09 查價，購買前再核對；比價頁 Amazon 價；頁面未註明稅込"]]],
  [["石垣鹽金楚糕"], "", [["LINE 公式ショップ（石垣の塩ちんすこう）", 540, "online", "https://page.line.me/288aagig/showcase/1162192335508171", "2026-12-09 查價，購買前再核對；頁面未註明入數與稅込"], ["LINE 公式ショップ（石垣の塩ちんすこう 箱）", 378, "online", "https://page.line.me/288aagig/showcase/1162192335508171", "2026-12-09 查價，購買前再核對；箱裝；入數與稅制未註明"]]],
  [["ROYCE’ 石垣島黑糖巧克力"], "32枚入", [["GLTJP 觀光目錄（ロイズ石垣島 黒糖チョコレート 32枚入）", 1350, "reference", "https://www.gltjp.com/ja/directory/item/16645/", "2026-12-09 查價，購買前再核對；頁面未註明稅込；觀光目錄非官方店頁"], ["GLTJP 觀光目錄（大容量バリューボックス）", 2916, "reference", "https://www.gltjp.com/ja/directory/item/16645/", "2026-12-09 查價，購買前再核對；約72枚大容量；頁面未註明稅込"]]],
  [["香檸潤喉糖"], "1袋（頁面未註明內容量）", [["クリエイトSD ネット通販（龍角散 のどすっきり飴 シークヮーサー）", 289, "online", "https://netshop.create-sd.co.jp/shop/g/g4987240618720/", "2026-12-09 查價，購買前再核對；頁面標示本體價格 ¥268、税込 ¥289；內容量頁面未註明"]]],
  [["比嘉酒造 殘波白"], "720ml 25度", [["楽天 shochuya-doragon", 1540, "online", "https://item.rakuten.co.jp/shochuya-doragon/awa-005/", "2026-12-09 查價，購買前再核對；分類頁顯示 awa-005（殘波 ホワイト 720ml）價格 1,540；商品頁未擷取到價格，稅制未標示"]]],
  [["菊之露 あかり"], "1800ml 25度 紙包", [["楽天 菊之露酒造 公式通販", 2032, "online", "https://www.rakuten.co.jp/kikunotsuyu/", "2026-12-09 查價，購買前再核對；頁面列 akari 25度 1,800ml 紙包 2,032円；未標示稅制；同頁有閉店通知，需再確認"]]],
  [["菊之露 ブラウン"], "720ml 30度", [["楽天 ichiishop", 1198, "online", "https://item.rakuten.co.jp/ichiishop/10000575/", "2026-12-09 查價，購買前再核對；分類頁顯示商品代碼 49311518 價格 1,198（頁面日圓符號亂碼，未標示稅制）；商品頁未擷取到價格"]]],
  [["今帰仁酒造 千年の響"], "720ml 43度", [["楽天 今帰仁酒造 公式通販", 4800, "online", "https://item.rakuten.co.jp/nakijinshuzo/compass1737295588/", "2026-12-09 查價，購買前再核對；店舖排行頁顯示 4,800円～（起價），未標示稅制"]]],
  [["7-11 直火燒布丁"], "70g×4個", [["ranking.net（第三方整理頁，標示公式價格）", 224, "reference", "https://ranking.net/items/990920", "2026-12-09 查價，購買前再核對；頁面標示 セブンプレミアム 直火焼プリン 70g×4個 公式価格 224円（税込）；非 7-Eleven 官網；輸入稿寫約 300 日圓，與此不符，待修正"]]],
  [["7-11 石垣鹽味厚切洋芋片"], "150g", [["ranking.net（第三方整理頁，標示公式價格）", 213, "reference", "https://ranking.net/items/045e04", "2026-12-09 查價，購買前再核對；頁面標示 セブンプレミアム 厚切りポテト 石垣の塩味 150g 公式価格 213円（税込）；非 7-Eleven 官網"]]],
  [["虎牌電子鍋"], "JRX-S100（5.5合，土鍋ご泡火炊き）", [["Kakaku.com", 76356, "online", "https://kakaku.com/item/J0000047939/", "2026-12-09 查價，購買前再核對；最低價店：アーチ（ミストホワイト）；頁面未標價格日期"]]],
  [["Panasonic 掌上型五刀頭刮鬍刀"], "ES-PV6A（ラムダッシュ パームイン）", [["Kakaku.com", 31680, "online", "https://kakaku.com/item/J0000041950/", "2026-12-09 查價，購買前再核對；最低價店：ヤマダ・ウェブコム；頁面未標價格日期"]]],
  [["ReFa 吹風機／電棒"], "ReFa BEAUTECH DRYER SMART W RE-AX-02A（ホワイト）", [["Kakaku.com", 33699, "online", "https://kakaku.com/item/J0000044041/", "2026-12-09 查價，購買前再核對；最低價店：店名亂碼（keitaispace.jp）；頁面未標價格日期"]]],
  [["Shokz 骨傳導運動耳機"], "OpenRun SKZ-EP-000003（コズミックブラック）", [["Kakaku.com", 12979, "reference", "https://kakaku.com/item/K0001426406/", "2026-12-09 查價，購買前再核對；最低價店：ディーライズ；頁面未明確標示稅含，價格日期未標示"]]],
  [["DOSHISHA 猩猩之握腿部按摩器"], "ゴリラのふたつかみ GRM-2501（ドウシシャ；與「猩猩之握」是否同款未確認）", [["Kakaku.com", 6148, "reference", "https://kakaku.com/item/J0000047836/", "2026-12-09 查價，購買前再核對；最低價店：liveshop.co.jp（店名亂碼）；稅含標示亂碼，價格日期未標示"]]],
  [["Vitantonio 鬆餅機"], "VWH-600-I（ワッフル&ホットサンドベーカー，アイボリー）", [["Kakaku.com", 8500, "online", "https://kakaku.com/item/J0000041790/", "2026-12-09 查價，購買前再核對；最低價店：Qoo10 EVENT（同價另有 Dshopone）；頁面未標價格日期；希望小売価格 9,900"]]],
  [["CIO 充電器"], "SMARTCOBY Pro PLUG II CIO-MB67W3C-10K-P2（ブラック，插頭一體型行動電源）", [["Kakaku.com", 6980, "online", "https://kakaku.com/item/K0001665564/", "2026-12-09 查價，購買前再核對；最低價店：ヨドバシ.com（店名由亂碼推定）；頁面未標價格日期"]]],
  [["Sony WH-1000XM5 降噪耳機"], "WH-1000XM5", [["Kakaku.com", 30428, "reference", "https://kakaku.com/item/J0000038619/", "2026-12-09 查價，購買前再核對；最低價店：店名亂碼（kaikyou-onlineshop.com）；稅含標示亂碼，價格日期未標示"]]],
  [["Insta360 GO 3S 迷你相機"], "Insta360 GO 3S (64GB) アークティックホワイト", [["Kakaku.com", 36700, "reference", "https://kakaku.com/item/J0000044989/", "2026-12-09 查價，購買前再核對；最低價店：Qoo10 EVENT；稅含標示亂碼，價格日期未標示"]]],
  [["BRUNO 電熱盤"], "BOE021-RD（レッド）", [["Kakaku.com", 8436, "online", "https://kakaku.com/item/K0000747401/", "2026-12-09 查價，購買前再核對；最低價店：店名亂碼（shop ID 2649）；頁面未標價格日期"]]],
  [["Sony ZV-E10 相機"], "ZV-E10M2 ボディ（ブラック）", [["Kakaku.com", 110300, "online", "https://kakaku.com/item/K0001638457/", "2026-12-09 查價，購買前再核對；最低價店：ディーライズ；頁面未標價格日期；僅機身價"]]],
  [["ReFa FINGER IRON ST 離子夾"], "ReFa BEAUTECH FINGER IRON ST RE-AS-02A（ホワイト）", [["Kakaku.com", 12997, "reference", "https://kakaku.com/item/J0000044528/", "2026-12-09 查價，購買前再核對；最低價店：Kaago（店名亂碼）；頁面未明確標示稅含，價格日期未標示"]]],
  [["YA-MAN EMS 美容儀"], "ミーゼ ニードルヘッドスパ EMS MS-33W（系列型號為推定，需再確認）", [["Kakaku.com", 21000, "online", "https://kakaku.com/item/K0001686583/", "2026-12-09 查價，購買前再核對；最低價店：yas（Kaago 平台）；頁面未標價格日期；為頭部 EMS 機型"]]],
  [["KINUJO 電棒"], "KINUJO CURL IRON KC32N", [["Kakaku.com", 16480, "reference", "https://kakaku.com/item/K0001638831/", "2026-12-09 查價，購買前再核對；最低價店：onHOME（店名亂碼）；稅含標示亂碼，價格日期未標示"]]],
  [["MYTREX 手持按摩槍"], "MYTREX REBIVE MINI XS MT-RMXS21B（ブラック）", [["Kakaku.com", 11880, "online", "https://kakaku.com/item/K0001419662/", "2026-12-09 查價，購買前再核對；最低價店：ポパイネット；頁面未標價格日期"]]],
  [["SIXPAD Power Gun 筋膜槍"], "SIXPAD Power Gun Slim SE-BX", [["Kakaku.com", 8800, "online", "https://kakaku.com/item/J0000044052/", "2026-12-09 查價，購買前再核對；最低價：Joshin、ヨドバシ.com、ビックカメラ.com 同價；頁面未標價格日期"]]],
  [["ATEX 腿部按摩器"], "ルルド ふとももぎゅ AX-HJ363", [["Kakaku.com", 8500, "online", "https://kakaku.com/item/J0000050616/", "2026-12-09 查價，購買前再核對；最低價：ヨドバシ.com、ヤマダウェブコム、コジマネット、ビックカメラ.com 同價；頁面未標價格日期"]]],
  [["Panasonic 燙睫毛器"], "まつげくるん ナチュラルカール EH-SE11-E（型號為推定，與影片「筆形加熱梳」描述是否相符未確認）", [["Kakaku.com", 1182, "online", "https://kakaku.com/item/K0001227230/", "2026-12-09 查價，購買前再核對；最低價店：Amazon.co.jp；頁面未標價格日期"]]],
  [["Dyson Airstrait 二合一直髮器"], "Dyson Airstrait ストレートナー HT01", [["Kakaku.com", 29206, "online", "https://kakaku.com/item/J0000046093/", "2026-12-09 查價，購買前再核對；最低價店：ディスリーズ；頁面未標價格日期；同款各色價格不同"]]],
  [["Panasonic 離子夾"], "パナソニック ストレートアイロン ナノケア EH-HS0J-K（黒）（型號為推定，離子夾型別未確認）", [["Kakaku.com", 12800, "reference", "https://kakaku.com/item/K0001430933/", "2026-12-09 查價，購買前再核對；最低價：ヤマダウェブコム（由網址推定）、コジマネット 同價；稅含未明確標示，價格日期未標示"]]],
  [["象印炎舞炊電子鍋"], "NW-NB10（炎舞炊き，2025年7月發售）", [["Kakaku.com", 66443, "online", "https://kakaku.com/item/J0000048236/", "2026-12-09 查價，購買前再核對；最低價店：R・DBストア（BZ 色）；頁面未標價格日期"]]],
  [["Sony WF-1000XM5 降噪耳機"], "WF-1000XM5（ブラック）", [["Kakaku.com", 20606, "online", "https://kakaku.com/item/J0000041936/", "2026-12-09 查價，購買前再核對；最低價店：shop ID 3172（店名亂碼）；另 liveshop.co.jp 同價；頁面未標價格日期"]]],
  [["DJI Osmo Nano 運動相機"], "DJI OSMO NANO スタンダードコンボ(64GB)（ONWA04）", [["Kakaku.com", 41199, "reference", "https://kakaku.com/item/K0001712120/", "2026-12-09 查價，購買前再核對；最低價店：Kaago（店名亂碼）；稅含標示亂碼，價格日期未標示"]]],
  [["ReFa Beautech Dryer Smart W 吹風機"], "ReFa BEAUTECH DRYER SMART W RE-AX-02A（ホワイト）", [["Kakaku.com", 33699, "online", "https://kakaku.com/item/J0000044041/", "2026-12-09 查價，購買前再核對；最低價店：店名亂碼（keitaispace.jp）；頁面未標價格日期"]]],
  [["太田胃散 S"], "150g", [["ドラッグセイムス", 1408, "online", "https://www.seims.co.jp/shop/g/g4987033000626/", "2026-12-09 查價，購買前再核對；太田胃散S 150g（第2類）；頁面未標示含稅，同頁 1,280 與 1,408 相差 1.1 倍，判定 1,408 為含稅價"]]],
  [["Gaspitan A 整腸錠"], "36錠", [["Green Beans", 1958, "online", "https://greenbeans.com/products/14987072011253/details", "2026-12-09 查價，購買前再核對；頁面為「ガスピタン 36錠」，18錠（ガスピタンa）價格未取得；頁面標示稅込"]]],
  [["EVE A 錠 EX"], "40錠", [["ドラッグセイムス", 1078, "online", "https://www.seims.co.jp/shop/g/g4987300058510/", "2026-12-09 查價，購買前再核對；イブA錠EX 40錠（指定第2類）；頁面未標示含稅，同頁 980 與 1,078 相差 1.1 倍，判定 1,078 為含稅價"]]],
  [["第一三共口內炎貼片"], "枚數未標示", [["ドラッグセイムス", 1628, "reference", "https://www.seims.co.jp/shop/g/g4987306019508/", "2026-12-09 查價，購買前再核對；品牌為大正製藥（口内炎パッチ大正クイックケア），非第一三共；頁面未標示含稅，1,480 與 1,628 相差 1.1 倍，判定 1,628 為含稅價"]]],
  [["Travelmin Family 暈車口含錠"], "6錠", [["Create SD（ドラッグストア クリエイト）", 712, "online", "https://netshop.create-sd.co.jp/shop/g/g4987028110521/", "2026-12-09 查價，購買前再核對；頁面標示 712 円（本体 648 円）；另列通常價 688 円未釐清；頁面有期間特價標示，期限文字亂碼無法確認"]]],
  [["龍角散喉部用藥"], "43g", [["ドラッグセイムス", 1408, "online", "https://www.seims.co.jp/shop/g/g4987240210252/", "2026-12-09 查價，購買前再核對；龍角散 43g 粉末（第3類，非錠劑）；頁面未標示含稅，1,280 與 1,408 相差 1.1 倍，判定 1,408 為含稅價"]]],
  [["小林退熱貼"], "16枚", [["Green Beans", 548, "reference", "https://greenbeans.com/products/14987072087722/details", "2026-12-09 查價，購買前再核對；頁面為小林製藥「熱さまシート 大人用 16枚」，同類退熱貼片，非同名商品；頁面標示稅込"]]],
  [["無比止癢 EX"], "15g", [["Green Beans", 1188, "online", "https://greenbeans.com/products/14987426002135/details", "2026-12-09 查價，購買前再核對；ムヒアルファEX 15g（指定第2類）；頁面標示稅込；另有液體 35mL 款未取價"]]],
  [["APAGARD 牙膏"], "105g", [["ドラッグセイムス", 1793, "online", "https://www.seims.co.jp/shop/g/g4987643122183/", "2026-12-09 查價，購買前再核對；アパガード プレミオ 105g（醫藥部外品）；標題未指定系列，此為 Premio 款；頁面未標示含稅，1,630 與 1,793 相差 1.1 倍，判定 1,793 為含稅價"]]],
  [["休足時間舒緩貼片"], "18枚", [["ドラッグセイムス", 968, "online", "https://www.seims.co.jp/shop/g/g4903301138525/", "2026-12-09 查價，購買前再核對；ライオン 足すっきりシート 休足時間 18枚；頁面未標示含稅，880 與 968 相差 1.1 倍，判定 968 為含稅價；頁面顯示缺貨"]]],
  [["Deonatulle 止汗膏"], "45g", [["ドラッグセイムス", 1078, "online", "https://www.seims.co.jp/shop/g/g4971825016650/", "2026-12-09 查價，購買前再核對；デオナチュレ 男さらさらクリーム 45g（醫藥部外品）；標題未指定款式，此為男用款；頁面未標示含稅，980 與 1,078 相差 1.1 倍，判定 1,078 為含稅價"]]],
  [["樂敦 Pansiron Cure 胃藥"], "30錠", [["Green Beans", 988, "online", "https://greenbeans.com/products/14987241138989/details", "2026-12-09 查價，購買前再核對；パンシロンキュアSP 30錠（第2類）；頁面標示稅込"]]],
  [["白兔新 ESTAC 顆粒感冒藥"], "2g×36包", [["ドラッグセイムス", 1980, "online", "https://www.seims.co.jp/shop/g/g4987300054246/", "2026-12-09 查價，購買前再核對；新エスタック顆粒 2g×36包（指定第2類）；頁面未標示含稅，1,800 與 1,980 相差 1.1 倍，判定 1,980 為含稅價；頁面顯示缺貨"]]],
  [["大正漢方胃散"], "60錠", [["Green Beans", 1078, "reference", "https://greenbeans.com/products/14987306009780/details", "2026-12-09 查價，購買前再核對；頁面為「大正漢方胃腸薬 60錠」（第2類），名稱近似但非完全相同；頁面標示稅込"]]],
  [["DHC 維生素 C"], "60日分（120粒）", [["ドラッグセイムス", 529, "online", "https://www.seims.co.jp/shop/g/g4511413404133/", "2026-12-09 查價，購買前再核對；DHC ビタミンC（ハードカプセル）60日分；頁面未標示含稅，490 與 529 相差食品稅率 1.08 倍，判定 529 為含稅價"]]],
  [["合利他命 EX PLUS α"], "24錠", [["ドラッグセイムス", 990, "online", "https://www.seims.co.jp/shop/g/g4987910001210/", "2026-12-09 查價，購買前再核對；アリナミンEXプラスα 24錠（第3類）；頁面未標示含稅，900 與 990 相差 1.1 倍，判定 990 為含稅價；頁面 140/280 錠未顯示價格"]]],
  [["Chocola BB Plus"], "60錠", [["ドラッグセイムス", 1398, "online", "https://www.seims.co.jp/shop/g/g4987028123378/", "2026-12-09 查價，購買前再核對；チョコラBBプラス 60錠（第3類）；頁面未標示含稅，1,271 與 1,398 相差 1.1 倍，判定 1,398 為含稅價"]]],
  [["Q&P Kowa Gold Premium"], "90錠", [["ドラッグセイムス", 2728, "online", "https://www.seims.co.jp/shop/g/g4987067327409/", "2026-12-09 查價，購買前再核對；キューピーコーワゴールドαプレミアム 90錠（第3類）；頁面未標示含稅，2,480 與 2,728 相差 1.1 倍，判定 2,728 為含稅價"]]],
  [["明治膠原蛋白粉"], "196g", [["ドラッグセイムス", 3218, "online", "https://www.seims.co.jp/shop/g/g4902777313696/", "2026-12-09 查價，購買前再核對；明治 アミノコラーゲン 196g（食品）；頁面未標示含稅，2,980 與 3,218 相差食品稅率 1.08 倍，判定 3,218 為含稅價"]]],
  [["FUJIFILM 葛花精華腰腹瘦身片"], "120粒", [["ドラッグセイムス", 3456, "reference", "https://www.seims.co.jp/shop/g/g4547410424041/", "2026-12-09 查價，購買前再核對；富士フイルム メタバリアプレミアムEX 120粒（機能性表示食品）；名稱不完全相同，未確認是否為同款；頁面未標示含稅，3,200 與 3,456 相差食品稅率 1.08 倍，判定 3,456 為含稅"]]],
  [["KIRIN iMUSE 免疫乳酸菌錠"], "30日分（120粒）", [["ドラッグセイムス", 3780, "reference", "https://www.seims.co.jp/shop/g/g4589859280154/", "2026-12-09 查價，購買前再核對；キリン iMUSE 免疫ケアサプリメント 30日分（機能性表示食品，120粒）；標題為「錠」，產品為「粒」；頁面未標示含稅，3,500 與 3,780 相差食品稅率 1.08 倍，判定 3,780 "]]],
  [["DHC 亞鉛（鋅）"], "60日分（60粒）", [["ドラッグセイムス", 565, "online", "https://www.seims.co.jp/shop/g/g4511413403730/", "2026-12-09 查價，購買前再核對；DHC 亜鉛 60日分（栄養機能食品）；頁面未標示含稅，524 與 565 約相差食品稅率 1.08 倍，判定 565 為含稅價"]]],
  [["CANMAKE 精緻濃密睫毛膏 V01"], "V01 ブラック（メタルックマスカラ〜ボリュームルック〜）", [["@cosme（cosme.net）", 990, "reference", "https://www.cosme.net/variations/1197096/", "2026-12-09 查價，購買前再核對；頁面價格欄 990 円，未註明稅込"]]],
  [["Melano CC 酵素洗面乳"], "130g（ディープクリア酵素洗顔）", [["MAQUIA 商品資料", 715, "reference", "https://maquia.hpplus.jp/cosme/179224/", "2026-12-09 查價，購買前再核對；本體價格(稅込) 715 円，頁面註明編集部調べ"]]],
  [["Melano CC 保養美容液"], "20ml（薬用しみ集中対策プレミアム美容液）", [["@cosme SHOPPING", 1813, "online", "https://www.cosme.com/products/detail.php?product_id=222449", "2026-12-09 查價，購買前再核對；頁面為 Premium 款，標題為『保養』款，品項對應需確認；標示販售價 税込"]]],
  [["安耐曬金鑽防曬露"], "90g（パーフェクトUV スキンケアジェル N）", [["@cosme（cosme.net）", 2640, "reference", "https://www.cosme.net/variations/1109722/", "2026-12-09 查價，購買前再核對；頁面標示編集部調べ 2,640 円，未註明稅込；頁面標示生產終了；品項對應未確認"]]],
  [["Quality 1st Super VC100 面膜"], "7枚入（ダーマレーザー スーパーVC100マスク）；8枚入 770円", [["@cosme（cosme.net）", 880, "reference", "https://www.cosme.net/products/10218748/", "2026-12-09 查價，購買前再核對；頁面『容量・税込価格』7枚 880 円；8枚入 770 円"]]],
  [["LuLuLun 面膜"], "32枚入（ルルルンプレシャス 單品 GREEN）等；價格依款式不同", [["LuLuLun 楽天市場店", 2090, "online", "https://www.rakuten.co.jp/lululun-shop/", "2026-12-09 查價，購買前再核對；列價 2,090 円～（起價），頁面未註明稅込；款式不同"]]],
  [["CANMAKE 棉花糖蜜粉餅"], "10g 補充芯 MB マットベージュオークル", [["@cosme SHOPPING", 770, "online", "https://www.cosme.com/products/detail.php?product_id=43391", "2026-12-09 查價，購買前再核對；頁面標示 ￥770 税込（補充芯）；完整粉盒價未驗證"]]],
  [["D-UP Hyper Lift 睫毛膏"], "25g ブラウンブラック", [["@cosme SHOPPING", 1650, "online", "https://www.cosme.com/products/detail.php?product_id=358634", "2026-12-09 查價，購買前再核對；頁面標示 ￥1,650 税込"]]],
  [["資生堂 d program CC 潤色飾底乳"], "25g（薬用 スキンケアベース CC；3色）", [["@cosme（cosme.net）", 2750, "reference", "https://www.cosme.net/products/10155373/", "2026-12-09 查價，購買前再核對；頁面價格欄 2,750 円，未註明稅込；品名為近似對應（CC 飾底乳）"]]],
  [["SKIN AQUA Tone Up UV 防曬"], "70g（スキンアクア ネクスタ トーンアップUVエッセンス）", [["@cosme（cosme.net）", 1760, "reference", "https://www.cosme.net/variations/1135514/", "2026-12-09 查價，購買前再核對；頁面標示 1,760 円（編集部調べ），未註明稅込"]]],
  [["RMK 無拘單色眼影"], "21 インソムニア プラム（インフィニフェイド シングル アイシャドウ）", [["@cosme（cosme.net）", 2530, "reference", "https://www.cosme.net/variations/1199410/", "2026-12-09 查價，購買前再核對；頁面標示 各2,530円(税込)；單色，容量未標示"]]],
  [["Enamor 光澤腮紅"], "06 Eternal nude", [["@cosme（cosme.net）", 2420, "reference", "https://www.cosme.net/variations/1204606/", "2026-12-09 查價，購買前再核對；頁面標示 2,420 円，未註明稅込；頁名亂碼，品名對應未確認"]]],
  [["DECORTÉ 恆潤緞采唇膏"], "13G my theory 3.5g（ルージュデコルテ クリームグロウ）", [["@cosme SHOPPING", 5500, "online", "https://www.cosme.com/products/detail.php?product_id=355950", "2026-12-09 查價，購買前再核對；頁面標示 ￥5,500 税込；品名對應為推定"]]],
  [["CEZANNE 超細芯眉筆"], "超細芯ソフトアイブロウ 03 ナチュラルブラウン", [["@cosme SHOPPING", 693, "online", "https://www.cosme.com/products/detail.php?product_id=422109", "2026-12-09 查價，購買前再核對；頁面標示 ￥693 税込；品名為『超細芯ソフトアイブロウ』，與標題近似，未確認為同一商品"]]],
  [["琉球玻璃杯"], "價格依款式不同", [["琉球ガラス専門店 kubagasaya（楽天）", 2750, "online", "https://item.rakuten.co.jp/kubagasaya/c/0000000127/", "2026-12-09 查價，購買前再核對；LOVE★STARハートグラス 列價，頁面未註明稅込；非典型杯款，價格依款式不同"]]],
  [["3COINS 磁吸掛勾"], "2個入（ネオジムステンレスマグネットフック，廚房用，近似品）", [["PAL CLOSET（3COINS）", 330, "online", "https://www.palcloset.jp/3coins/", "2026-12-09 查價，購買前再核對；品項列 ネオジムステンレスマグネットフック：2個セット ¥330，未註明稅込；近似品"]]],
  // 2026-12-09 第二輪補查（日本網路平台，含第三方賣家與摘要價）
  [["黑船長崎蛋糕"], "詰合せ 8 個（非單包）", [["高島屋網路商店（詰合せ）", 3834, "online", "https://www.takashimaya.co.jp/shopping/food/0400006024/item_list.html", "2026-12-09 網路平台參考價，購買前再核對；摘要價，標示税込；黒船詰合せ（カステラbebe 3 個＋クアルトバウム 5 個），非單包、非楽天，僅供參考"]]],
  [["石垣之鹽"], "500g 1個", [["Qoo10 第三方賣家", 1672, "online", "https://www.qoo10.jp/item/%e7%9f%b3%e5%9e%a3%e3%81%ae%e5%a1%a9-%e7%9f%b3%e5%9e%a3%e3%81%ae%e5%a1%a9-500G/1071001071", "2026-12-09 網路平台參考價，購買前再核對；第三方賣家；摘要價，未註明稅込；頁面抓取被 Qoo10 IP 限制擋下未能驗證；同為 500G 單包另有網址 1070977465，摘要未逐一對應"]]],
  [["菊之露 VIP Gold"], "720ml", [["Yodobashi.com", 2610, "online", "https://www.yodobashi.com/maker/5000004181/", "2026-12-09 網路平台參考價，購買前再核對；搜尋摘要價，連結為廠商頁非單品頁；在庫殘少；頁面未重新驗證"], ["楽天市場（菊之露 官方店 kikunotsuyu）", 2497, "online", "https://www.rakuten.co.jp/kikunotsuyu/", "2026-12-09 網路平台參考價，購買前再核對；搜尋摘要價；抓取店頁時顯示閉店公告，價格未在頁面驗證；税込狀態未確認"]]],
  [["瑞泉酒造 青龍 3 年古酒"], "1800ml（720ml 未找到價格）", [["Bic Camera", 3080, "online", "https://www.biccamera.com/bc/item/1521234/", "2026-12-09 網路平台參考價，購買前再核對；1800ml 規格價，非 720ml；搜尋摘要價，頁面抓取逾時未驗證；税込依摘要"]]],
  [["多良川 琉球泡盛"], "720ml", [["Wowma（琉球王朝 30度 720ml×1本）", 2600, "online", "https://wowma.jp/item/580561214", "2026-12-09 網路平台參考價，購買前再核對；搜尋摘要價；頁面抓取未見價格故未驗證；本款為 720ml 琉球王朝，輸入註記為 600ml"]]],
  [["仲間酒造 宮之鶴"], "600ml（720ml 未找到）", [["Yodobashi.com", 1800, "online", "https://www.yodobashi.com/maker/5000041668/", "2026-12-09 網路平台參考價，購買前再核對；600ml 規格，非 720ml；搜尋摘要價，廠商頁連結，未頁面驗證"]]],
  [["忠孝酒造 夢航海"], "1800ml（720ml 未找到）", [["Yodobashi.com", 2310, "online", "https://www.yodobashi.com/maker/5000004348/", "2026-12-09 網路平台參考價，購買前再核對；1800ml 規格，非 720ml；搜尋摘要價，廠商頁連結，未頁面驗證"]]],
  [["まさひろ酒造 島唄"], "720ml", [["Yodobashi.com", 1100, "online", "https://www.yodobashi.com/maker/5000004136/", "2026-12-09 網路平台參考價，購買前再核對；搜尋摘要價，在庫有；頁面抓取逾時未驗證；未標稅込（摘要註明税込税抜表記未確認）"]]],
  [["菊之露 古酒 サザンバレル"], "720ml", [["楽天市場（菊之露 官方店 kikunotsuyu）", 1573, "online", "https://www.rakuten.co.jp/kikunotsuyu/", "2026-12-09 網路平台參考價，購買前再核對；搜尋摘要價（25度 720ml，摘要引用排行快照 11/04〜11/10）；店頁顯示閉店公告，價格未在頁面驗證；税込狀態未確認"]]],
  [["新里酒造 かりゆし"], "720ml", [["Yodobashi.com", 1360, "online", "https://www.yodobashi.com/maker/5000004285/", "2026-12-09 網路平台參考價，購買前再核對；搜尋摘要價（泡盛 30度 720ml，在庫少）；快取頁配送日為 2026年7月8日已過期，抓取逾時未驗證，需再確認"]]],
  [["今帰仁酒造 美しき古里"], "720ml", [["Yodobashi.com", 942, "online", "https://www.yodobashi.com/maker/5000004225/", "2026-12-09 網路平台參考價，購買前再核對；搜尋摘要價（泡盛 20度 720ml，在庫殘少）；頁面配送日為 2026年10月，抓取逾時未驗證，需再確認"]]],
  [["やんばる酒造 まるた"], "1800ml（720ml 未找到）", [["Yodobashi.com", 2490, "online", "https://www.yodobashi.com/maker/5000027030/", "2026-12-09 網路平台參考價，購買前再核對；1800ml 規格，非 720ml；搜尋摘要價，在庫殘少；頁面配送日為 2026年8月，未頁面驗證"]]],
  [["山川酒造 さんご礁ブラック"], "720ml", [["品評會資料庫 kuramaster", 990, "reference", "https://kuramaster.com/search/fr/hsa/n4944412350239", "2026-12-09 網路平台參考價，購買前再核對；品評會登錄資料記載 990 円（720ml，30%），頁面未註明為現行售價，非通路價，需再確認"]]],
  [["全家 雙層奶油卡士達蛋糕"], "未確認", [["FamilyMart 官網商品頁（ダブルクリームサンド）", 198, "reference", "https://www.family.co.jp/goods/dessert/1940336.html", "2026-12-09 網路平台參考價，購買前再核對；官網商品頁，税込198円（本體184円，軽減稅率8%）；疑似同款需確認，頁面未標示實際販售地區"]]],
  [["FUJIFILM Instax mini Evo"], "instax mini Evo（ジェントルローズ，USB Type-C 対応版；kakaku K0001709710）", [["Kakaku.com 最安（摘要）", 31533, "online", "https://kakaku.com/item/K0001709710/spec/", "2026-12-09 網路平台參考價，購買前再核對；摘要價；kakaku 最安 稅込，價格帶 31,533～35,500，15 店"], ["Amazon.co.jp（經 Kakaku.com 顯示，信用卡支付價）", 31900, "online", "https://kakaku.com/item/K0001709710/spec/", "2026-12-09 網路平台參考價，購買前再核對；摘要價；稅込"]]],
  [["Kindle 電子書閱讀器"], "Kindle Paperwhite 16GB 標準款（2026 年 10 月刷新，graphite）", [["Amazon.co.jp（經 gori.me 報導）", 39980, "online", "https://gori.me/amazon/amazon-devices/170858/", "2026-12-09 網路平台參考價，購買前再核對；摘要價；2026-10-02 報導價，非即時現價；稅込"]]],
  [["Sony LinkBuds S 耳機"], "LinkBuds S WF-LS900N（白色；黑色為 WF-LS900NBC）", [["Amazon.co.jp（經 Kakaku.com 最安，白色）", 20600, "online", "https://kakaku.com/item/K0001443413/", "2026-12-09 網路平台參考價，購買前再核對；摘要價；價格帶 20,600～26,561，24 店"], ["Bic Camera.com（黑色 WF-LS900NBC）", 26400, "online", "https://www.biccamera.com/bc/item/10160487", "2026-12-09 網路平台參考價，購買前再核對；摘要價；黑色款；稅込；點數 10%"]]],
  [["Sony WH-CH720N 頭戴降噪耳機"], "WH-CH720N（黑色；2023-03 發售）", [["Amazon.co.jp（經 Kakaku.com 最安，黑色）", 16440, "online", "https://review.kakaku.com/review/J0000040788/", "2026-12-09 網路平台參考價，購買前再核對；摘要價；連結為 kakaku 評論頁，價格取自比價資料"]]],
  [["Braun 電動刮鬍刀"], "ブラウン シリーズ9 Pro+ 9587cc（マットシルバー；kakaku K0001557153）", [["楽天市場店舗（經 Kakaku.com 顯示）", 52799, "online", "https://kakaku.com/item/K0001557153", "2026-12-09 網路平台參考價，購買前再核對；摘要價；在庫あり；稅込標示未確認"]]],
  [["JBL Flip 7 藍牙喇叭"], "JBL Flip 7", [["Amazon.co.jp（經 All About 報導）", 14900, "online", "https://news.allabout.co.jp/articles/o/124726/", "2026-12-09 網路平台參考價，購買前再核對；摘要價；原文 403 無法開啟，報導日期未確認；通常價 19,800"]]],
  [["AirPods 耳機"], "AirPods Pro 3（input 寫「AirPods」，依比較文推定；AirPods 5 未核實）", [["Amazon.co.jp（經 PhileWeb 報導）", 36800, "online", "https://www.phileweb.com/news/hobby/202610/16/8626.html", "2026-12-09 網路平台參考價，購買前再核對；摘要價；2026-10 プライム感謝祭特價；稅込"], ["ヨドバシ.com（經 PhileWeb 報導）", 40480, "online", "https://www.phileweb.com/news/hobby/202610/16/8626.html", "2026-12-09 網路平台參考價，購買前再核對；摘要價；2026-10 報導；稅込"]]],
  [["第一三共腸胃藥"], "第一三共胃腸薬〔錠剤〕320錠", [["Kakaku.com 最安（僅 1 店）", 3199, "online", "https://kakaku.com/item/K0000840920/", "2026-12-09 網路平台參考價，購買前再核對；摘要價；僅 1 店，店家未明"]]],
  [["大正 SEMPER PRO 暈車錠"], "センパア PRO 6錠（大正製薬，第2類医薬品；JAN 4987306028852）", [["マツモトキヨシ オンラインストア", 880, "online", "https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4987306028852", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込（本體 800 稅抜）"], ["クリエイトSD ネットショップ", 767, "online", "https://netshop.create-sd.co.jp/shop/g/g4987306028852/", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込（本體 698 稅抜）"]]],
  [["明治氨基膠原蛋白 NMN"], "明治 アミノコラーゲン NMN 196g", [["ツルハオンラインショップ", 12498, "online", "https://shop.tsuruha.co.jp/10180781.html", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込；頁面顯示在庫あり"]]],
  [["Bio-Three Hi 益生菌"], "ビオスリーHi錠 42錠（指定医薬部外品）", [["ツルハオンラインショップ", 931, "online", "https://shop.tsuruha.co.jp/10127079.html", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込"]]],
  [["DHC 速攻藍莓 V-MAX"], "DHC 速攻ブルーベリーエキス V-MAX 20日分（40粒）", [["クリエイトSD ネットショップ", 2006, "online", "https://netshop.create-sd.co.jp/shop/g/g4511413408506/", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込"]]],
  [["Asahi EBIOS 啤酒酵母錠"], "エビオス錠 2000錠", [["マツモトキヨシ オンラインストア", 2178, "online", "https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4946842100019", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込；每人限 2 點"], ["ジョーシン（會員 web 價）", 2398, "online", "https://joshinweb.jp/drug/22420103/4946842100019.html", "2026-12-09 網路平台參考價，購買前再核對；會員價；稅込"]]],
  [["UHA 味覺糖鐵軟糖"], "UHA味覚糖 グミサプリ 鉄&葉酸 30日分（60粒）", [["ツルハオンラインショップ", 795, "online", "https://shop.tsuruha.co.jp/10103034.html", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込"]]],
  [["樂敦 V5 眼睛×睡眠保健品"], "ロートV5 目×睡眠Wケア（30粒，機能性表示食品）", [["マツモトキヨシ オンラインストア", 2808, "online", "https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4987241194803", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込"], ["ジョーシン（會員 web 價）", 2808, "online", "https://joshinweb.jp/cg/30001714/4987241194803.html", "2026-12-09 網路平台參考價，購買前再核對；會員價；稅込"]]],
  [["Nature Made 超級維他命D"], "ネイチャーメイド スーパービタミンD 90粒（1000 IU）", [["マツモトキヨシ オンラインストア", 1134, "online", "https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4987035528616", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込；每人限 9 點"], ["ふじや薬品（イーフジ薬品）", 1134, "online", "https://www.e-fujiyakuhin.jp/smp/item/4987035528616.html", "2026-12-09 網路平台參考價，購買前再核對；藥妝線上店；稅込"]]],
  [["Dear-Natura 鈣鎂"], "ディアナチュラ カルシウム＆マグネシウム 120粒（30日分）", [["ジョーシン（會員 web 價）", 568, "online", "https://joshinweb.jp/cg/30000304/4946842634835.html", "2026-12-09 網路平台參考價，購買前再核對；會員價；稅込"]]],
  [["Dear-Natura 葉黃素"], "ディアナチュラ ルテイン 30日分（30粒）", [["ジョーシン（會員 web 價）", 1090, "online", "https://joshinweb.jp/liquor/30000443/4946842635474.html", "2026-12-09 網路平台參考價，購買前再核對；會員價；稅込"]]],
  [["KATE 怪獸級持色唇膏"], "リップモンスター 3g（抓取頁為 クリアトーン C03；色號依款式不同）", [["KAO 官網 KATE", 1540, "reference", "https://www.kao-kirei.com/ja/item/kbb/kate/4973167556092/", "2026-12-09 網路平台參考價，購買前再核對；官網公告 クリアトーン C01～C04 參考價由 1,320 改為 1,540 円（2026-04-21 起販售）；抓取頁面未顯示價格；此為透明色系，非一般色號，一般款價格未找到"]]],
  [["CANMAKE 眼線膠筆"], "クリーミータッチライナー（色號依款式不同）", [["cosme.net 商品頁（最低價顯示）", 715, "online", "https://www.cosme.net/variations/1120218/", "2026-12-09 網路平台參考價，購買前再核對；頁面最低價 715 円（10 ココアオレンジ）；頁面亂碼，税込標示未完全確認；搜尋片段稱系列本體價格税込 715 円"]]],
  [["KATE 柔和棕調眼影盒 BR-7"], "メロウブラウンアイズ BR-7 ソフトピンクブラウン 4.2g（品名近似，待確認）", [["LIPS 通販", 1320, "online", "https://lips-shopping.com/commerce_products/781818", "2026-12-09 網路平台參考價，購買前再核對；搜尋片段稱税込 1,320 円；與『柔和棕調』是否同色未確認；BR-7 另有已停售版本"]]],
  [["SOFINA Primavista Ange 控油妝前隔離"], "プリマヴィスタ 皮脂くずれ防止 化粧下地 25ml（ベージュ；搜尋結果品名寫作アンジェ）", [["価格.com（カカクコム）最安値", 1925, "online", "https://kakaku.com/item/K0001446744", "2026-12-09 網路平台參考價，購買前再核對；比價頁最低價 1,925 円（僅 1 店家報價）；未顯示メーカー希望小売価格"]]],
  [["ReFa LOCK OIL LIGHT 護髮油"], "リファロックオイルブルームライト 100mL（Texture LIGHT）", [["cosme.net 商品頁", 2800, "reference", "https://www.cosme.net/variations/1179985/", "2026-12-09 網路平台參考價，購買前再核對；商品頁税込 2,800 円，品名 リファロックオイルブルームライト；與 ksdenki 的 RC-BE-00C『ReFa LOCK OIL LIGHT』是否同款未確認；ksdenki 頁面"]]],
  [["muice 遮瑕粉"], "スポットメンテパウダー 3.8g（依色號）", [["Yahoo!ショッピング BeautyFarm（頁面標題 ミュアイス 公式）", 1420, "online", "https://store.shopping.yahoo.co.jp/beautyfarm/mu-smp.html", "2026-12-09 網路平台參考價，購買前再核對；02 ビハダピンク 1,420 円（頁面預設色號）；頁面未標示税込，送料無料；頁面稱為局部お直しパウダー"], ["Yahoo!ショッピング BeautyFarm（同頁）", 1280, "online", "https://store.shopping.yahoo.co.jp/beautyfarm/mu-smp.html", "2026-12-09 網路平台參考價，購買前再核對；01 ソコアゲベージュ 與 03 ムラ消シイエロー 皆 1,280 円"]]],
  [["ALBION 雙色遮瑕盤"], "スタジオ レイヤードトリック コンシーラー 4.0g（2 色）", [["高島屋オンラインストア", 3850, "online", "https://www.takashimaya.co.jp/beauty/item/albion/830012/830019", "2026-12-09 網路平台參考價，購買前再核對；搜尋片段稱税込 3,850 円（MAQUIA 資料同價）；連結為高島屋 アルビオン コンシーラー 列表頁"]]],
  [["muice 打亮餅"], "うるみハイライター 3.9g（3 色；質地未確認）", [["cosme.net 商品頁", 968, "reference", "https://www.cosme.net/products/10235823/", "2026-12-09 網路平台參考價，購買前再核對；頁面容量・税込價格列 3.5g／3.9g 皆 968 円，另限定迷你款 858 円；頁面亂碼，質地（餅狀或液狀）未確認，需對照影片"]]],
  [["CANMAKE 水潤柔光打亮霜"], "クリームハイライター No.01（已停產；品名非完全對應）", [["cosme.net 商品頁", 660, "reference", "https://www.cosme.net/variations/931520/", "2026-12-09 網路平台參考價，購買前再核對；クリームハイライター No.01 ルミナスベージュ 税込 660 円，生產終了；『水潤柔光』名稱未找到"]]],
  [["Visee 光誘恆吻唇露"], "ネンマクフェイク リキッド BE330 したたるアプリコット 6mL（名稱待確認）", [["マツキヨココカラ&カンパニー オンラインストア", 1650, "online", "https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4971710579895", "2026-12-09 網路平台參考價，購買前再核對；税込 1,650 円（本体 1,500 円 税抜）；ANA Mall 同為 1,650 円；『恆吻』推測對應 粘膜（ネンマク）フェイク 系列，需確認"]]],
  [["沖繩風獅爺擺飾"], "カリーシーサー（黒）2 種類（尺寸與件數依款式）", [["楽天市場（レビュー頁）", 2750, "online", "https://review.rakuten.co.jp/item/1/301969_10000040/1.1/", "2026-12-09 網路平台參考價，購買前再核對；頁面顯示 2,750 円；未標示税込，未確認是單體或成組；依款式不同"]]],
  [["3COINS 旅行衣物壓縮袋"], "衣類圧縮袋（依 S／M／L 尺寸）", [["Rurubu 報導（3COINS 衣類圧縮袋）", 324, "reference", "https://rurubu.jp/andmore/article/7109", "2026-12-09 網路平台參考價，購買前再核對；報導稱税込 324 円（非店鋪售價）；另 2024 年報導稱 S 330 円、M 550 円（未附連結）；價格依尺寸與時期不同"]]],
  [["3COINS 透明行李袋 LL"], "シアーボックスバッグ LL（約 89L，半透明）", [["yomuno 報導（3COINS シアーボックスバッグ LL）", 550, "reference", "https://yomuno.jp/posts/114288", "2026-12-09 網路平台參考價，購買前再核對；報導頁明載 LL 税込 550 円（非店鋪售價）；品為半透明款，非全透明；報導稱 LL 已缺貨"]]],
  [["3COINS 多功能手機支架"], "フレキシブルマルチスタンド（330 円款）／スマホマグネットグリップ（磁吸款）", [["yomuno 報導（3COINS フレキシブルマルチスタンド）", 330, "reference", "https://yomuno.jp/posts/144487", "2026-12-09 網路平台參考價，購買前再核對；報導標題 330 円（非店鋪售價）；此款為可彎曲支架，非磁吸，與影片磁吸功能不同"], ["roomie 報導（3COINS スマホマグネットグリップ，2025-09）", 1650, "reference", "https://www.roomie.jp/2025/09/1594426/", "2026-12-09 網路平台參考價，購買前再核對；報導稱 スマホマグネットグリップ（MagSafe 對應）税込 1,650 円；依報導日期推定對應此連結，未逐頁確認"]]],
  [["3COINS 懶人曬衣架"], "マルチ物干しバー 2 個セット（室內晾衣，依款式不同）", [["yomuno 報導（3COINS マルチ物干しバー）", 550, "reference", "https://yomuno.jp/posts/106248", "2026-12-09 網路平台參考價，購買前再核對；報導標題稱 マルチ物干しバー 2 個セット 税込 550 円（非店鋪售價）；此為物干しバー，非折疊晾衣架本體；同報導另稱 ピンチハンガー 税込 550 円"]]],
  [["3COINS 耳環"], "樹脂イヤリング／ピアス（依款式不同）", [["yomuno 報導（スリコピアス）", 330, "reference", "https://yomuno.jp/posts/60158", "2026-12-09 網路平台參考價，購買前再核對；報導標題稱 300 円（稅別），換算税込 330 円（2023 年前後報導）；另一報導稱 樹脂イヤリング 税込 330 円（未附連結）；非店鋪即時價"]]],
  [["3COINS 多合一眼鏡盒"], "メガネ＆コンタクト 一體收納ケース（依款式）", [["yomuno 報導（メガネ＆コンタクト 1100 円ケース）", 1100, "reference", "https://yomuno.jp/posts/141525", "2026-12-09 網路平台參考價，購買前再核對；報導標題稱 1,100 円（非店鋪售價）；另 折りたたみ式メガネケース 税込 330 円（yomuno 111449 報導，款式不同）"]]],
  [["3COINS 防靜電梳"], "メタルコーム（依款式）", [["yomuno 報導（3COINS メタルコーム）", 2200, "reference", "https://yomuno.jp/posts/122666", "2026-12-09 網路平台參考價，購買前再核對；報導稱 メタルコーム 税込 2,200 円（2025 年 3 月前後，非店鋪即時價）；表面加工減少摩擦與靜電；與『防靜電梳』名稱對應需確認"]]],
  [["3COINS 吸水手腕帶"], "吸水アームバンド（洗顔用，約 8.5 × 5.5 cm）", [["yomuno 報導（3COINS 吸水アームバンド）", 330, "reference", "https://yomuno.jp/posts/106019", "2026-12-09 網路平台參考價，購買前再核對；多篇報導稱税込 330 円（非店鋪售價）；人氣款，線上常缺貨；價格可能變動"]]],
  [["3COINS 防曬袖套"], "冷感アームカバー（HIETEC，約 50cm 丈，依款式）", [["yomuno 報導（3COINS 冷感アームカバー）", 550, "reference", "https://yomuno.jp/posts/125936", "2026-12-09 網路平台參考價，購買前再核對；報導標題稱 550 円（税込，非店鋪售價）；報導稱 UV カット 99% 以上；同系列 ショート丈リボン款 税込 330 円（未附連結）"]]],
  [["3COINS 迷你玩具相機"], "ミニトイカメラ（2025 年 3 月發售）", [["GIZMODO Japan 報導（3COINS ミニトイカメラ）", 2750, "reference", "https://www.gizmodo.jp/2025/04/3coins-minitoycamera.html", "2026-12-09 網路平台參考價，購買前再核對；報導稱 2,750 円（非店鋪售價）；連結為標題『2000 円台』報導，價格與連結對應未逐篇確認"]]],
  [["3COINS 快速解凍盤"], "解凍プレート 直徑約 19.6 cm（鋁合金）", [["yomuno 報導（3COINS 解凍プレート）", 1100, "reference", "https://yomuno.jp/posts/115365", "2026-12-09 網路平台參考價，購買前再核對；搜尋片段稱税込 1,100 円（2024 年前後報導，非店鋪即時價）；報導稱曾缺貨；價格與連結對應未逐篇確認；DAISO 同類 770 円（報導）"]]],
  [["3COINS 兩用噴油瓶"], "2WAY オイルスプレーボトル 460ml（玻璃）／2WAY 液体ミニスプレーボトル 120ml", [["yomuno 報導（3COINS 2WAY オイルスプレー）", 550, "reference", "https://yomuno.jp/posts/142401", "2026-12-09 網路平台參考價，購買前再核對；報導稱税込 550 円，460ml，玻璃本體（非店鋪售價）"], ["allabout 報導（3COINS 液体ミニスプレーボトル）", 330, "reference", "https://news.allabout.co.jp/articles/o/107085/", "2026-12-09 網路平台參考價，購買前再核對；報導稱 2WAY 液体ミニスプレーボトル 120ml 税込 330 円（非店鋪售價）；報導稱公式站多缺貨"]]],
  [["3COINS 折疊旅行袋"], "《3WAY》キャリーオン折りたたみバッグ（舊款；新款另有）", [["yomuno 報導（3COINS 1,100 円 神バッグ）", 1100, "reference", "https://yomuno.jp/posts/118320", "2026-12-09 網路平台參考價，購買前再核對；報導標題稱 1,100 円（非店鋪售價）；3WAY 可掛於行李箱；搜尋片段稱新款（リニューアル）税込 1,650 円，連結未能對應；報導稱多店售罄"]]],
  [["3COINS 行李拉桿杯架"], "スーツケースカップホルダー（掛於拉桿）", [["部落格 macaro-ni（pomipomi 作者頁）", 330, "reference", "https://macaro-ni.jp/164861", "2026-12-09 網路平台參考價，購買前再核對；部落格稱税込 330 円（非店鋪售價）"]]],
  [["3COINS 半自動捲線器"], "半自動コード巻取りケース（アイボリー／グレー）", [["yomuno 報導（3COINS 半自動コード巻取りケース）", 330, "reference", "https://yomuno.jp/posts/126103", "2026-12-09 網路平台參考價，購買前再核對；報導稱税込 330 円（非店鋪售價）；報導稱多數店家售罄，店頭在庫可查公式線上商店"]]],
  [["3COINS 折疊椅"], "折りたたみチェア（ポーチ型，耐重 100kg）／折りたたみコンパクトチェア（ENJOY PARK，約 400g）", [["yomuno 報導（3COINS 折りたたみ チェア）", 880, "reference", "https://yomuno.jp/posts/127677", "2026-12-09 網路平台參考價，購買前再核對；報導稱 ポーチ型 折りたたみチェア 2026-05-25 發售 税込 880 円；報導稱公式站缺貨、店頭少量；價格與連結對應未逐篇確認"], ["yomuno 報導（ENJOY PARK 款，同上）", 660, "reference", "https://yomuno.jp/posts/127677", "2026-12-09 網路平台參考價，購買前再核對；折りたたみコンパクトチェア（ENJOY PARK）税込 660 円（同報導）；對應未逐篇確認"]]],
  [["3COINS 旅行延長線盤"], "2 コンセント 3 USB タップ（電源タップ，近似款）", [["yomuno 報導（3COINS 2コンセント3USBタップ）", 1650, "reference", "https://yomuno.jp/posts/107761", "2026-12-09 網路平台參考價，購買前再核對；報導標題稱 1,650 円（非店鋪售價）；2023 年報導曾稱 1,500 円；此為電源タップ，非延長線盤本體"]]],
  [["3COINS 水壺晾乾架"], "スピーディーボトルドライヤー（依款式）／折りたたみ類水筒架", [["yomuno 報導（3COINS 水筒置き場）", 330, "reference", "https://yomuno.jp/posts/122502", "2026-12-09 網路平台參考價，購買前再核對；報導標題稱 330 円（非店鋪售價）；報導稱 スピーディーボトルドライヤー 曾難購入；オープン款 税込 660 円（同系列報導，未附連結）"], ["yomuno 報導（3COINS 折りたたみスタンド）", 550, "reference", "https://yomuno.jp/posts/116316", "2026-12-09 網路平台參考價，購買前再核對；報導標題稱 550 円（非店鋪售價）；品名為 折りたたみスタンド，與輸入名稱對應需確認"]]],
  [["3COINS 磁吸環形補光燈"], "マグネットスマホリングライト（磁吸，可調色調光）", [["travel.watch 報導（3COINS 新製品）", 1980, "reference", "https://travel.watch.impress.co.jp/docs/news/2034551.html", "2026-12-09 網路平台參考價，購買前再核對；搜尋片段稱 マグネットスマホリングライト 1,980 円（2025-07-14 發售，報導時價，税込表示不明確）；連結為搜尋結果列出之報導，價格與連結對應未逐篇確認"]]],
  // 2026-12-10 逐頁核對後加入（子代理摘要價格有誤者以頁面為準）
  [["石垣鹽島堅果"], "16g×15袋×2（240g，三種味豆菓子）", [["au PAY マーケット（wowma）", 3647, "online", "https://wowma.jp/item/790530951", "2026-12-10 查頁，頁面標示 3,647 円（税込）"]]],
  [["紅芋脆片"], "60g 紅いもカリカリ（頁面稱選擇 9 種口味）", [["au PAY マーケット（wowma）", 548, "online", "https://wowma.jp/item/492390606", "2026-12-10 查頁，頁面 548 円（税込*）；各口味價差未逐一核對"]]],
  [["Nintendo Switch 2"], "Switch 2 本体（日本語・国内専用）", [["任天堂官方公告", 59980, "reference", "https://www.nintendo.co.jp/corporate/release/2026/260508.html", "2026/5/8 官方價格調整公告，新價 59,980 円；實售以通路為準"]]],
  [["Panasonic EH-SP86 刮痧美容儀"], "バイタリフト かっさ EH-SP86（黑）", [["au PAY マーケット（wowma）", 34000, "online", "https://wowma.jp/item/753624436", "2026-12-10 查頁，頁面 34,000 円（税込）"]]],
  [["DHC 葉黃素光對策"], "DHC ルテイン光対策 20日分（20粒）", [["ドラッグセイムス", 926, "online", "https://www.e-fujiyakuhin.jp/SHOP/4511413405253.html", "2026-12-10 查頁，926 円（税込）"]]],
];
