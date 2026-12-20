// Cấu trúc mỗi dòng: chữ|pinyin|Hán Việt|nghĩa|bộ|số nét
const LESSONS = [
  { id: 1, title: "你好", py: "Nǐ hǎo", data: `
一|yī|nhất|một|一|1
五|wǔ|ngũ|năm|一|4
八|bā|bát|tám|八|2
大|dà|đại|to, lớn|大|3
不|bù|bất|không|一|4
口|kǒu|khẩu|miệng|口|3
白|bái|bạch|trắng|白|5
女|nǚ|nữ|nữ, con gái|女|3
马|mǎ|mã|con ngựa|马|3
你|nǐ|nễ|bạn, anh/chị|亻|7
好|hǎo|hảo|tốt|女|6` },
  { id: 2, title: "汉语不太难", py: "Hànyǔ bú tài nán", data: `
忙|máng|mang|bận|忄|6
吗|ma|ma|(trợ từ nghi vấn)|口|6
很|hěn|ngận|rất|彳|9
汉|hàn|hán|Hán (Trung Quốc)|氵|5
语|yǔ|ngữ|ngôn ngữ|讠|9
难|nán|nan|khó|又|10
太|tài|thái|quá|大|4
爸|bà|ba|bố|父|8
妈|mā|ma|mẹ|女|6
他|tā|tha|anh ấy, ông ấy|亻|5
她|tā|tha|cô ấy, bà ấy|女|6
男|nán|nam|nam, đàn ông|田|7
哥|gē|ca|anh trai|口|10
弟|dì|đệ|em trai|丷|7
妹|mèi|muội|em gái|女|8` },
  { id: 3, title: "明天见", py: "Míngtiān jiàn", data: `
学|xué|học|học|子|8
英|yīng|anh|Anh (nước)|艹|8
阿|ā|a|(tiền tố)|阝|7
拉|lā|lạp|kéo|扌|8
伯|bó|bá|bác, chú|亻|7
德|dé|đức|đức|彳|15
俄|é|nga|Nga|亻|9
法|fǎ|pháp|pháp luật, nước Pháp|氵|8
日|rì|nhật|ngày, mặt trời|日|4
韩|hán|hàn|Hàn Quốc|韦|12
国|guó|quốc|nước|囗|8
西|xī|tây|phía tây|覀|6
班|bān|ban|lớp|王|10
牙|yá|nha|răng|牙|4
对|duì|đối|đúng, đối với|又|5
明|míng|minh|sáng|日|8
天|tiān|thiên|trời, ngày|大|4
见|jiàn|kiến|gặp|见|4
去|qù|khứ|đi|厶|5
游|yóu|du|bơi, du lịch|阝|7
局|jú|cục|cục, bưu cục|尸|7
记|jì|kí|ghi nhớ|宀|11
信|xìn|tín|thư, tin|亻|9
银|yín|ngân|bạc, ngân hàng|钅|11
行|xíng|hành|đi, ngân hàng|彳|6
取|qǔ|thủ|lấy|又|8
钱|qián|tiền|tiền|钅|10
六|liù|lục|sáu|亠|4
七|qī|thất|bảy|一|2
九|jiǔ|cửu|chín|丿|2
北|běi|bắc|phương bắc|匕|5
京|jīng|kinh|kinh đô|亠|8` },
  { id: 4, title: "你去哪儿", py: "Nǐ qù nǎr", data: `
今|jīn|kim|hôm nay|人|4
昨|zuó|tạc|hôm qua|日|9
星|xīng|tinh|sao|日|9
期|qī|kì|kỳ, tuần|月|12
几|jǐ|kỉ|mấy|几|2
二|èr|nhị|hai|一|2
三|sān|tam|ba|一|3
四|sì|tứ|bốn|囗|5
哪|nǎ|na|nào|口|9
儿|ér|nhi|con trai, (hậu tố)|儿|2
那|nà|na|kia, đó|阝|6
我|wǒ|ngã|tôi|戈|7
回|huí|hồi|về, quay lại|囗|6
校|xiào|hiệu|trường học|木|10
在|zài|tại|ở, tại|一|6
起|qǐ|khởi|dậy|走|10
没|méi|một|không, chưa|氵|7
关|guān|quan|đóng, liên quan|丷|6
系|xì|hệ|hệ, phòng ban|糸|7
安|ān|an|yên ổn|宀|6
门|mén|môn|cửa|门|3` },
  { id: 5, title: "这是王老师", py: "Zhè shì Wáng lǎoshī", data: `
这|zhè|giá|này|辶|7
是|shì|thị|là|日|9
老|lǎo|lão|già, cũ|耂|6
师|shī|sư|thầy, sư phụ|巾|6
您|nín|nâm|ngài (kính ngữ)|心|11
请|qǐng|thỉnh|xin mời|讠|10
进|jìn|tiến|vào|辶|7
坐|zuò|tọa|ngồi|土|7
喝|hē|hát|uống|口|12
茶|chá|trà|trà|艹|9
谢|xiè|tạ|cảm ơn|讠|12
课|kè|khoá|bài học|宀|9
气|qì|khí|khí, hơi|气|4
工|gōng|công|công việc|工|3
作|zuò|tác|làm|亻|7
身|shēn|thân|thân thể|身|7
体|tǐ|thể|cơ thể|亻|7
十|shí|thập|mười|十|2
王|wáng|vương|vua, họ Vương|王|4` },
  { id: 6, title: "我学习汉语", py: "Wǒ xuéxí Hànyǔ", data: `
问|wèn|vấn|hỏi|门|6
贵|guì|quý|quý, đắt|贝|9
姓|xìng|tính|họ|女|8
叫|jiào|khiếu|gọi, tên là|口|5
名|míng|danh|tên|口|6
字|zì|tự|chữ|宀|6
中|zhōng|trung|giữa, trung|丨|4
人|rén|nhân|người|人|2
习|xí|tập|học tập|乛|3
发|fā|phát|phát ra|又|5
音|yīn|âm|âm thanh|音|9
什|shén|thập|gì, cái gì|亻|4
么|me|ma|(trợ từ)|丿|3
书|shū|thư|sách|乛|4
谁|shéi|thuỳ|ai|讠|10
的|de|đích|(trợ từ sở hữu)|白|8
杂|zá|tạp|tạp, lộn xộn|木|6
志|zhì|chí|chí hướng|心|7
文|wén|văn|văn, văn bản|文|4
朋|péng|bằng|bạn bè|月|8
有|yǒu|hữu|có|月|6` },
  { id: 7, title: "你吃什么", py: "Nǐ chī shénme", data: `
午|wǔ|ngọ|trưa|十|4
吃|chī|ngật|ăn|口|6
饭|fàn|phạn|cơm|饣|7
食|shí|thực|ăn, thức ăn|食|9
堂|táng|đường|sảnh, phòng ăn|土|11
馒|mán|man|màn thầu|饣|14
头|tóu|đầu|đầu|大|5
米|mǐ|mễ|gạo|米|6
要|yào|yếu|cần, muốn|覀|9
个|gè|cá|cái|人|3
碗|wǎn|oản|cái bát|石|13
鸡|jī|kê|gà|鸟|7
蛋|dàn|đản|trứng|虫|11
汤|tāng|thang|canh, súp|氵|6
啤|pí|ti|bia|口|11
酒|jiǔ|tửu|rượu|氵|10
些|xiē|ta|một vài|二|8
饺|jiǎo|giảo|sủi cảo|饣|9
子|zǐ|tử|con, hậu tố|子|3
包|bāo|bao|bao, bọc|勹|5
面|miàn|diện|mặt, mì|面|9
条|tiáo|điều|sợi, dải|木|7` },
  { id: 8, title: "苹果一斤多少钱", py: "Píngguǒ yì jīn duōshao qián", data: `
买|mǎi|mãi|mua|乛|6
卖|mài|mại|bán|十|8
水|shuǐ|thuỷ|nước|水|4
果|guǒ|quả|quả|木|8
苹|píng|bình|táo|艹|8
斤|jīn|cân|cân (500g)|斤|4
公|gōng|công|chung, công|八|4
了|le|liễu|(trợ từ)|乛|2
吧|ba|ba|nhé (trợ từ)|口|7
多|duō|đa|nhiều|夕|6
少|shǎo|thiểu|ít|小|4
块|kuài|khoái|đồng (tiền), cục|土|7
元|yuán|nguyên|đồng (tiền)|儿|4
毛|máo|mao|hào (tiền)|毛|4
分|fēn|phân|xu, chia|八|4
还|hái|hoàn|còn, vẫn|辶|7
别|bié|biệt|đừng|刂|7
怎|zěn|chẩm|thế nào|心|9
两|liǎng|lưỡng|hai, hai (lượng)|一|7
共|gòng|cộng|cộng, tổng|八|6
给|gěi|cấp|cho|纟|9
找|zhǎo|trảo|tìm, thối tiền|扌|7` },
  { id: 9, title: "我换人民币", py: "Wǒ huàn rénmínbì", data: `
上|shàng|thượng|trên|一|3
下|xià|hạ|dưới|一|3
图|tú|đồ|bản đồ, hình|囗|8
馆|guǎn|quán|quán, nhà hàng|饣|11
换|huàn|hoán|đổi|扌|10
小|xiǎo|tiểu|nhỏ|小|3
姐|jiě|thư|chị|女|8
营|yíng|doanh|kinh doanh|艹|11
业|yè|nghiệp|nghề, nghiệp|业|5
员|yuán|viên|nhân viên|口|7
民|mín|dân|dân|乛|5
币|bì|tệ|tiền tệ|巾|4
百|bǎi|bách|trăm|白|6
千|qiān|thiên|nghìn|十|3
万|wàn|vạn|vạn, mười nghìn|一|3
美|měi|mỹ|đẹp, Mỹ|羊|9
港|gǎng|cảng|cảng|氵|12
欧|ōu|âu|châu Âu|欠|8
等|děng|đẳng|đợi, đẳng|⺮|12
会|huì|hội|biết, sẽ, hội|人|6
先|xiān|tiên|trước|儿|6
生|shēng|sinh|sinh ra, sinh viên|生|5
数|shǔ|số|đếm, số|攵|13` },
  { id: 10, title: "他住哪儿", py: "Tā zhù nǎr", data: `
办|bàn|biện|làm, xử lý|力|4
室|shì|thất|phòng|宀|9
职|zhí|chức|chức vụ|耳|11
在|zài|tại|ở|土|6
呢|ne|ni|(trợ từ)|口|8
住|zhù|trú|ở, sống|亻|7
楼|lóu|lâu|tầng, toà nhà|木|13
房|fáng|phòng|phòng, nhà|户|8
间|jiān|gian|căn phòng|门|7
号|hào|hiệu|số, ngày|口|5
知|zhī|tri|biết|矢|8
到|dào|đáo|đến|辶|12
电|diàn|điện|điện|田|5
话|huà|thoại|lời nói|讠|8
码|mǎ|mã|mã số|石|8
零|líng|linh|số không|雨|13
手|shǒu|thủ|tay|手|4
机|jī|cơ|máy, cơ hội|木|6` },
  { id: 11, title: "我们都是留学生", py: "Wǒmen dōu shì liúxuéshēng", data: `
秘|mì|bí|bí mật|禾|10
介|jiè|giới|giới thiệu|人|4
绍|shào|thiệu|giới thiệu|纟|8
位|wèi|vị|vị trí, vị|亻|7
教|jiào|giáo|dạy|攵|11
授|shòu|thụ|trao, dạy|扌|11
长|zhǎng|trường|dài, lớn lên|丿|4
欢|huān|hoan|vui mừng|又|6
迎|yíng|nghênh|đón|辶|7
留|liú|lưu|ở lại, lưu|田|10
也|yě|dã|cũng|乛|3
们|men|môn|(hậu tố số nhiều)|亻|5
都|dōu|đô|đều, đô|阝|10
俩|liǎ|lưỡng|hai (người)|亻|9` },
  { id: 12, title: "你在哪儿学习汉语", py: "Nǐ zài nǎr xuéxí Hànyǔ", data: `
言|yán|ngôn|nói|言|7
样|yàng|dạng|kiểu, mẫu|木|10
觉|jué|giác|cảm thấy, ngủ|见|9
得|dé|đắc|đạt được|彳|11
听|tīng|thính|nghe|口|7
和|hé|hoà|và, hoà|禾|8
说|shuō|thuyết|nói|讠|9
比|bǐ|tỉ|so sánh|比|4
较|jiào|giảo|khá, so sánh|车|10
容|róng|dung|dung nạp, dung|宀|10
易|yì|dị|dễ|日|8
读|dú|độc|đọc|讠|10
写|xiě|tả|viết|冖|5
但|dàn|đãn|nhưng|亻|7
新|xīn|tân|mới|斤|13
同|tóng|đồng|cùng|冂|6
屋|wū|ốc|nhà, phòng|尸|9
林|lín|lâm|rừng|木|8` },
  { id: 13, title: "这是不是中药", py: "Zhè shì bu shì zhōngyào", data: `
有|yǒu|hữu|có|月|6
箱|xiāng|tương|cái hòm, rương|⺮|15
重|zhòng|trọng|nặng|里|9
轻|qīng|khinh|nhẹ|车|9
黑|hēi|hắc|đen|黑|12
红|hóng|hồng|đỏ|纟|6
旧|jiù|cựu|cũ|日|5
药|yào|dược|thuốc|艹|9
里|lǐ|lí|bên trong|里|7
件|jiàn|kiện|cái, chiếc|亻|6
衣|yī|y|áo, quần áo|衣|6
服|fú|phục|quần áo, phục vụ|月|8
把|bǎ|bả|cầm, nắm|扌|7
雨|yǔ|vũ|mưa|雨|8
伞|sǎn|tản|cái ô|人|6
瓶|píng|bình|cái chai|瓦|10
本|běn|bản|quyển, gốc|木|5
张|zhāng|trương|tờ, tấm|弓|7
支|zhī|chi|cái, chi (bút)|十|4
笔|bǐ|bút|bút|⺮|10` },
  { id: 14, title: "你的车是新的还是旧的", py: "Nǐ de chē shì xīn de háishi jiù de", data: `
经|jīng|kinh|kinh qua|纟|8
理|lǐ|lí|lý, lẽ|王|11
久|jiǔ|cửu|lâu|丿|3
虎|hǔ|hổ|con hổ|虍|8
最|zuì|tối|nhất|日|12
近|jìn|cận|gần|辶|7
刚|gāng|cương|vừa, vừa mới|刂|6
开|kāi|khai|mở|一|4
点|diǎn|điểm|chấm, giờ|灬|9
咖|kā|ca|ca (cà phê)|口|8
啡|fēi|phi|phê (cà phê)|口|11
杯|bēi|bôi|cái cốc|木|8
车|chē|xa|xe|车|4
自|zì|tự|tự, từ|自|6
汽|qì|khí|hơi, ô-tô|氵|7
摩|mó|ma|xoa, ma sát|手|15
托|tuō|thác|nhờ, đỡ|扌|6
出|chū|xuất|ra|凵|5
租|zū|tô|thuê|禾|10
颜|yán|nhan|màu, mặt|页|15
色|sè|sắc|màu, sắc|色|6
蓝|lán|lam|xanh lam|艹|13
辆|liàng|lượng|chiếc (xe)|车|11
啊|a|a|(trợ từ)|口|10` }
];

// Chuẩn hoá dữ liệu
LESSONS.forEach(L => {
  L.cards = L.data.trim().split("\n").map(line => {
    const [h, p, v, m, b, s] = line.split("|");
    return { h, p, v, m, b, s };
  });
});

const EXDATA = `
一|one|số một|一个人。|Yí gè rén.|Một người.
五|five|số năm|我有五个苹果。|Wǒ yǒu wǔ gè píngguǒ.|Tôi có năm quả táo.
八|eight|số tám|现在八点。|Xiànzài bā diǎn.|Bây giờ là tám giờ.
大|big; old (elder)|to, lớn; chỉ người lớn tuổi hơn|我哥哥比我大。|Wǒ gēge bǐ wǒ dà.|Anh trai tôi lớn hơn tôi.
不|no; not|phủ định, đứng trước động từ hoặc tính từ|我不喝咖啡。|Wǒ bù hē kāfēi.|Tôi không uống cà phê.
口|mouth; (đếm người trong nhà)|cái miệng; đếm số người trong gia đình|我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|Nhà tôi có bốn người.
白|white|màu trắng|她穿白色的衣服。|Tā chuān báisè de yīfu.|Cô ấy mặc áo màu trắng.
女|female; woman|giới tính nữ, con gái|她是女孩。|Tā shì nǚhái.|Cô ấy là con gái.
马|horse|con ngựa|马跑得很快。|Mǎ pǎo de hěn kuài.|Con ngựa chạy rất nhanh.
你|you|đại từ ngôi thứ hai|你好！|Nǐ hǎo!|Xin chào!
好|good; well|tốt; dùng khi chào hỏi, khen ngợi|你好吗？|Nǐ hǎo ma?|Bạn khỏe không?
忙|busy|bận rộn|我很忙。|Wǒ hěn máng.|Tôi rất bận.
吗|(question particle)|trợ từ nghi vấn cuối câu hỏi có/không|你是学生吗？|Nǐ shì xuésheng ma?|Bạn là học sinh phải không?
很|very|phó từ nhấn mạnh, thường đứng trước tính từ|汉语很有意思。|Hànyǔ hěn yǒu yìsi.|Tiếng Hán rất thú vị.
汉|Han (Chinese people, language)|liên quan đến người hoặc tiếng Hán|我学习汉语。|Wǒ xuéxí Hànyǔ.|Tôi học tiếng Hán.
语|language|ngôn ngữ|我的语言是越南语。|Wǒ de yǔyán shì Yuènányǔ.|Ngôn ngữ của tôi là tiếng Việt.
难|difficult|khó|汉字很难。|Hànzì hěn nán.|Chữ Hán rất khó.
太|too; extremely|quá, dùng với 太……了|太好了！|Tài hǎo le!|Tốt quá!
爸|father (informal)|bố|我爸爸是老师。|Wǒ bàba shì lǎoshī.|Bố tôi là giáo viên.
妈|mother (informal)|mẹ|我妈妈很好。|Wǒ māma hěn hǎo.|Mẹ tôi rất tốt.
他|he; him|anh ấy, ông ấy|他是我朋友。|Tā shì wǒ péngyou.|Anh ấy là bạn tôi.
她|she; her|cô ấy, bà ấy|她是老师。|Tā shì lǎoshī.|Cô ấy là giáo viên.
男|male; man|giới tính nam|他是男生。|Tā shì nánshēng.|Cậu ấy là nam sinh.
哥|older brother|anh trai|我哥哥很高。|Wǒ gēge hěn gāo.|Anh trai tôi rất cao.
弟|younger brother|em trai|我有一个弟弟。|Wǒ yǒu yí gè dìdi.|Tôi có một em trai.
妹|younger sister|em gái|我妹妹很可爱。|Wǒ mèimei hěn kě'ài.|Em gái tôi rất đáng yêu.
学|learn; study|học tập|我学习汉语。|Wǒ xuéxí Hànyǔ.|Tôi học tiếng Hán.
英|English; British|tiếng Anh; nước Anh|我学英语。|Wǒ xué Yīngyǔ.|Tôi học tiếng Anh.
阿|(prefix before names, kinship)|tiền tố thân mật trước tên hoặc cách xưng hô|阿姨好！|Āyí hǎo!|Chào dì!
拉|pull|kéo|请拉门。|Qǐng lā mén.|Xin kéo cửa.
伯|uncle (father's elder brother)|bác (anh của cha)|伯伯好。|Bóbo hǎo.|Chào bác.
德|virtue; (short for Germany)|đức hạnh; liên quan đến nước Đức|我是德国人。|Wǒ shì Déguó rén.|Tôi là người Đức.
俄|Russia (short form)|nước Nga|他是俄国人。|Tā shì Éguó rén.|Anh ấy là người Nga.
法|law; France (short form)|pháp luật; nước Pháp|我是法国人。|Wǒ shì Fǎguó rén.|Tôi là người Pháp.
日|sun; day|mặt trời; ngày|今日天气很好。|Jīnrì tiānqì hěn hǎo.|Hôm nay thời tiết rất đẹp.
韩|Korea (short form)|Hàn Quốc|他是韩国人。|Tā shì Hánguó rén.|Anh ấy là người Hàn Quốc.
国|country; nation|đất nước|中国很大。|Zhōngguó hěn dà.|Trung Quốc rất rộng.
西|west|phía tây|西边有一个公园。|Xībian yǒu yí gè gōngyuán.|Phía tây có một công viên.
班|class (school)|lớp học|我们班有二十个学生。|Wǒmen bān yǒu èrshí gè xuésheng.|Lớp chúng tôi có hai mươi học sinh.
牙|tooth|răng|我的牙很白。|Wǒ de yá hěn bái.|Răng tôi rất trắng.
对|correct; toward|đúng; đối với|对，你说得对。|Duì, nǐ shuō de duì.|Đúng, bạn nói đúng.
明|bright; (next, for days)|sáng; dùng cho ngày sắp tới|明天见。|Míngtiān jiàn.|Mai gặp lại.
天|day; sky|ngày; bầu trời|今天很热。|Jīntiān hěn rè.|Hôm nay rất nóng.
见|see; meet|gặp, nhìn thấy|很高兴见到你。|Hěn gāoxìng jiàndào nǐ.|Rất vui được gặp bạn.
去|go|đi (đến nơi nào đó)|我去学校。|Wǒ qù xuéxiào.|Tôi đi đến trường.
游|swim; travel|bơi; du lịch|我会游泳。|Wǒ huì yóuyǒng.|Tôi biết bơi.
局|office; bureau|cơ quan, bưu cục|邮局在哪儿？|Yóujú zài nǎr?|Bưu điện ở đâu?
记|remember; record|ghi nhớ|我记住了。|Wǒ jì zhù le.|Tôi nhớ rồi.
信|letter; trust|bức thư; tin tưởng|我收到一封信。|Wǒ shōudào yì fēng xìn.|Tôi nhận được một bức thư.
银|silver; bank (with 行)|bạc; ngân hàng|银行在哪儿？|Yínháng zài nǎr?|Ngân hàng ở đâu?
行|go; OK; bank (with 银)|đi; được; ngân hàng|行，没问题。|Xíng, méi wèntí.|Được, không vấn đề gì.
取|take; withdraw|lấy; rút (tiền)|我去银行取钱。|Wǒ qù yínháng qǔ qián.|Tôi đến ngân hàng rút tiền.
钱|money|tiền|多少钱？|Duōshao qián?|Bao nhiêu tiền?
六|six|số sáu|现在六点。|Xiànzài liù diǎn.|Bây giờ là sáu giờ.
七|seven|số bảy|一个星期有七天。|Yí gè xīngqī yǒu qī tiān.|Một tuần có bảy ngày.
九|nine|số chín|我九点去。|Wǒ jiǔ diǎn qù.|Tôi đi lúc chín giờ.
北|north|phía bắc|我去北京。|Wǒ qù Běijīng.|Tôi đi Bắc Kinh.
京|capital|kinh đô|北京是中国的首都。|Běijīng shì Zhōngguó de shǒudū.|Bắc Kinh là thủ đô của Trung Quốc.
今|today; now|hôm nay|今天我很忙。|Jīntiān wǒ hěn máng.|Hôm nay tôi rất bận.
昨|yesterday|hôm qua|昨天我在家。|Zuótiān wǒ zài jiā.|Hôm qua tôi ở nhà.
星|star; (with 期) week|ngôi sao; (星期) tuần|今天星期几？|Jīntiān xīngqī jǐ?|Hôm nay thứ mấy?
期|period; (with 星) week|kỳ; (星期) tuần|星期天我不上班。|Xīngqītiān wǒ bú shàngbān.|Chủ nhật tôi không đi làm.
几|how many (small number)|mấy (hỏi số lượng nhỏ)|你有几个朋友？|Nǐ yǒu jǐ gè péngyou?|Bạn có mấy người bạn?
二|two|số hai|我有二十块钱。|Wǒ yǒu èrshí kuài qián.|Tôi có hai mươi đồng.
三|three|số ba|我有三个苹果。|Wǒ yǒu sān gè píngguǒ.|Tôi có ba quả táo.
四|four|số bốn|四月很暖和。|Sì yuè hěn nuǎnhuo.|Tháng tư rất ấm áp.
哪|which|nào, ở đâu (hỏi)|你住哪儿？|Nǐ zhù nǎr?|Bạn ở đâu?
儿|child; (suffix 儿)|con trai; hậu tố 儿|我在这儿。|Wǒ zài zhèr.|Tôi ở đây.
那|that|kia, đó|那是我的书。|Nà shì wǒ de shū.|Kia là sách của tôi.
我|I; me|tôi|我是学生。|Wǒ shì xuésheng.|Tôi là học sinh.
回|return|quay về|我回家。|Wǒ huí jiā.|Tôi về nhà.
校|school|trường học|我在学校学习。|Wǒ zài xuéxiào xuéxí.|Tôi học ở trường.
在|be at; in|ở, tại|我今天在家。|Wǒ jīntiān zài jiā.|Hôm nay tôi ở nhà.
起|rise; get up|thức dậy, đứng lên|我七点起床。|Wǒ qī diǎn qǐchuáng.|Tôi dậy lúc bảy giờ.
没|not have; not yet|không có; chưa|我没有车。|Wǒ méiyǒu chē.|Tôi không có xe.
关|close; concern|đóng; liên quan|请关门。|Qǐng guān mén.|Xin đóng cửa.
系|department; relate|khoa, hệ|我在中文系。|Wǒ zài Zhōngwénxì.|Tôi học khoa tiếng Trung.
安|peaceful; safe|an toàn, yên ổn|一路平安！|Yílù píng'ān!|Thượng lộ bình an!
门|door; gate|cửa, cổng|门口有一个人。|Ménkǒu yǒu yí gè rén.|Ở cửa có một người.
这|this|này, đây|这是我的书。|Zhè shì wǒ de shū.|Đây là sách của tôi.
是|to be|là|我是越南人。|Wǒ shì Yuènán rén.|Tôi là người Việt Nam.
老|old; (honorific before surname)|già, cũ; tiền tố kính trọng|王老师是中国人。|Wáng lǎoshī shì Zhōngguó rén.|Thầy Vương là người Trung Quốc.
师|teacher; master|thầy, sư phụ|她是老师。|Tā shì lǎoshī.|Cô ấy là giáo viên.
您|you (polite)|ngài, ông/bà (lịch sự)|您好！|Nín hǎo!|Chào ông/bà!
请|please; invite|xin mời, làm ơn|请坐。|Qǐng zuò.|Mời ngồi.
进|enter|vào|请进！|Qǐng jìn!|Mời vào!
坐|sit|ngồi|请坐。|Qǐng zuò.|Mời ngồi.
喝|drink|uống|我喝茶。|Wǒ hē chá.|Tôi uống trà.
茶|tea|trà|我喜欢喝茶。|Wǒ xǐhuan hē chá.|Tôi thích uống trà.
谢|thank|cảm ơn|谢谢！|Xièxie!|Cảm ơn!
课|lesson; class|bài học, tiết học|我们九点上课。|Wǒmen jiǔ diǎn shàngkè.|Chúng tôi học lúc chín giờ.
气|air; gas (with 天)|không khí; khí|今天天气很好。|Jīntiān tiānqì hěn hǎo.|Hôm nay thời tiết rất đẹp.
工|work; job|công việc|我在公司工作。|Wǒ zài gōngsī gōngzuò.|Tôi làm việc ở công ty.
作|do; make (with 业)|làm (làm bài tập)|我做作业。|Wǒ zuò zuòyè.|Tôi làm bài tập.
身|body|thân thể|你身体好吗？|Nǐ shēntǐ hǎo ma?|Bạn khỏe không?
体|body (with 身)|cơ thể|我的身体很好。|Wǒ de shēntǐ hěn hǎo.|Sức khỏe của tôi rất tốt.
十|ten|số mười|班里有十个学生。|Bān lǐ yǒu shí gè xuésheng.|Lớp có mười học sinh.
王|king; surname Wang|vua; họ Vương|我叫王明。|Wǒ jiào Wáng Míng.|Tôi tên là Vương Minh.
问|ask|hỏi|我有一个问题。|Wǒ yǒu yí gè wèntí.|Tôi có một câu hỏi.
贵|expensive; honored|đắt; quý|这个很贵。|Zhè ge hěn guì.|Cái này rất đắt.
姓|surname|họ|你姓什么？|Nǐ xìng shénme?|Bạn họ gì?
叫|be called|tên là, gọi là|你叫什么名字？|Nǐ jiào shénme míngzi?|Bạn tên là gì?
名|name|tên|我的名字是李明。|Wǒ de míngzi shì Lǐ Míng.|Tên tôi là Lý Minh.
字|character; word|chữ|这个字是什么？|Zhè ge zì shì shénme?|Chữ này là gì?
中|middle; China|giữa; Trung (Trung Quốc)|我是中国人。|Wǒ shì Zhōngguó rén.|Tôi là người Trung Quốc.
人|person|người|他是好人。|Tā shì hǎo rén.|Anh ấy là người tốt.
习|practice|học, luyện tập|我每天学习汉语。|Wǒ měitiān xuéxí Hànyǔ.|Tôi học tiếng Hán mỗi ngày.
发|send; emit (with 音)|phát ra, gửi|你的发音很好。|Nǐ de fāyīn hěn hǎo.|Phát âm của bạn rất tốt.
音|sound|âm thanh|我喜欢音乐。|Wǒ xǐhuan yīnyuè.|Tôi thích âm nhạc.
什|what (with 么)|gì (với 么)|这是什么？|Zhè shì shénme?|Đây là cái gì?
么|(question particle with 什)|trợ từ nghi vấn (với 什)|你要什么？|Nǐ yào shénme?|Bạn muốn gì?
书|book|sách|这是我的书。|Zhè shì wǒ de shū.|Đây là sách của tôi.
谁|who|ai|他是谁？|Tā shì shéi?|Anh ấy là ai?
的|(possessive particle)|trợ từ sở hữu|这是我的书。|Zhè shì wǒ de shū.|Đây là sách của tôi.
杂|mixed; miscellaneous (with 志)|tạp, lộn xộn|我买了一本杂志。|Wǒ mǎi le yì běn zázhì.|Tôi mua một quyển tạp chí.
志|will; aim (with 杂)|chí hướng|他有远大的志向。|Tā yǒu yuǎndà de zhìxiàng.|Anh ấy có chí hướng lớn.
文|language; text|văn, chữ, văn bản|我学中文。|Wǒ xué Zhōngwén.|Tôi học tiếng Trung.
朋|friend (with 友)|bạn bè|他是我的朋友。|Tā shì wǒ de péngyou.|Anh ấy là bạn tôi.
有|have|có|我有一本书。|Wǒ yǒu yì běn shū.|Tôi có một quyển sách.
午|noon|buổi trưa|我中午吃午饭。|Wǒ zhōngwǔ chī wǔfàn.|Tôi ăn trưa vào buổi trưa.
吃|eat|ăn|我们吃饭吧。|Wǒmen chīfàn ba.|Chúng ta ăn cơm nhé.
饭|rice; meal|cơm; bữa ăn|我想吃米饭。|Wǒ xiǎng chī mǐfàn.|Tôi muốn ăn cơm.
食|food|thức ăn|这里的食物很好吃。|Zhèlǐ de shíwù hěn hǎochī.|Đồ ăn ở đây rất ngon.
堂|hall; canteen (with 食)|sảnh; nhà ăn|我在食堂吃饭。|Wǒ zài shítáng chīfàn.|Tôi ăn cơm ở nhà ăn.
馒|steamed bun (with 头)|màn thầu (với 头)|早饭吃馒头。|Zǎofàn chī mántou.|Bữa sáng ăn màn thầu.
头|head; (suffix)|đầu; hậu tố|我的头很疼。|Wǒ de tóu hěn téng.|Đầu tôi rất đau.
米|rice|gạo|中国人喜欢吃米饭。|Zhōngguó rén xǐhuan chī mǐfàn.|Người Trung Quốc thích ăn cơm.
要|want; need|muốn; cần|我要一碗面。|Wǒ yào yì wǎn miàn.|Tôi muốn một tô mì.
个|(general measure word)|lượng từ chung|三个苹果。|Sān gè píngguǒ.|Ba quả táo.
碗|bowl|cái bát, tô|我吃一碗饭。|Wǒ chī yì wǎn fàn.|Tôi ăn một bát cơm.
鸡|chicken|con gà|鸡很可爱。|Jī hěn kě'ài.|Con gà rất dễ thương.
蛋|egg|trứng|我早上吃鸡蛋。|Wǒ zǎoshang chī jīdàn.|Sáng tôi ăn trứng gà.
汤|soup|canh, súp|这个汤很好喝。|Zhè ge tāng hěn hǎo hē.|Món canh này rất ngon.
啤|beer (with 酒)|bia (với 酒)|我喝啤酒。|Wǒ hē píjiǔ.|Tôi uống bia.
酒|alcohol; wine|rượu|他不喝酒。|Tā bù hē jiǔ.|Anh ấy không uống rượu.
些|some; a few|một vài|我买了一些水果。|Wǒ mǎi le yìxiē shuǐguǒ.|Tôi mua một vài loại trái cây.
饺|dumpling (with 子)|sủi cảo (với 子)|过年吃饺子。|Guònián chī jiǎozi.|Ăn Tết ăn sủi cảo.
子|(suffix)|hậu tố|这些饺子很好吃。|Zhèxiē jiǎozi hěn hǎochī.|Những chiếc sủi cảo này rất ngon.
包|wrap; bun (with 子)|bọc; bánh bao (với 子)|我想吃包子。|Wǒ xiǎng chī bāozi.|Tôi muốn ăn bánh bao.
面|noodles; face (with 条)|mì; mặt|我喜欢吃面条。|Wǒ xǐhuan chī miàntiáo.|Tôi thích ăn mì sợi.
条|strip; item (measure word)|sợi, dải (lượng từ)|一条鱼。|Yì tiáo yú.|Một con cá.
买|buy|mua|我去商店买东西。|Wǒ qù shāngdiàn mǎi dōngxi.|Tôi đi cửa hàng mua đồ.
卖|sell|bán|他在卖苹果。|Tā zài mài píngguǒ.|Anh ấy đang bán táo.
水|water|nước|请给我一杯水。|Qǐng gěi wǒ yì bēi shuǐ.|Xin cho tôi một cốc nước.
果|fruit|quả, trái cây|我喜欢吃水果。|Wǒ xǐhuan chī shuǐguǒ.|Tôi thích ăn trái cây.
苹|apple (with 果)|táo (với 果)|这个苹果很甜。|Zhè ge píngguǒ hěn tián.|Quả táo này rất ngọt.
斤|jin (0.5 kg)|cân (500 gram)|苹果一斤多少钱？|Píngguǒ yì jīn duōshao qián?|Táo một cân bao nhiêu tiền?
公|public; common (with 司)|công, chung|我在一家公司工作。|Wǒ zài yì jiā gōngsī gōngzuò.|Tôi làm việc ở một công ty.
了|(particle of completion)|trợ từ hoàn thành|我吃了。|Wǒ chī le.|Tôi đã ăn rồi.
吧|(suggestion particle)|trợ từ gợi ý, nhé|我们走吧。|Wǒmen zǒu ba.|Chúng ta đi thôi.
多|many; much|nhiều|这个多少钱？|Zhè ge duōshao qián?|Cái này bao nhiêu tiền?
少|few; less|ít|人很少。|Rén hěn shǎo.|Người rất ít.
块|piece; yuan (colloquial)|cục; đồng (khẩu ngữ)|这个十块钱。|Zhè ge shí kuài qián.|Cái này mười đồng.
元|yuan (currency unit)|nguyên, đồng|一元等于十毛。|Yì yuán děngyú shí máo.|Một nguyên bằng mười hào.
毛|mao (0.1 yuan)|hào (0.1 nguyên)|一毛钱。|Yì máo qián.|Một hào.
分|cent; minute; divide|xu; phút; chia|我五分钟后到。|Wǒ wǔ fēnzhōng hòu dào.|Năm phút nữa tôi sẽ đến.
还|still; also; or|còn; vẫn|还要别的吗？|Hái yào biéde ma?|Còn cần gì khác không?
别|don't; other|đừng; khác|还要别的吗？|Hái yào biéde ma?|Còn cần cái khác không?
怎|how (with 么)|thế nào (với 么)|这个怎么样？|Zhè ge zěnmeyàng?|Cái này thế nào?
两|two; a couple|hai (đếm đồ vật)|我买两斤苹果。|Wǒ mǎi liǎng jīn píngguǒ.|Tôi mua hai cân táo.
共|together; altogether (with 一)|tổng cộng|一共多少钱？|Yígòng duōshao qián?|Tổng cộng bao nhiêu tiền?
给|give; for|cho, đưa|请给我一瓶水。|Qǐng gěi wǒ yì píng shuǐ.|Xin cho tôi một chai nước.
找|look for; give change|tìm; thối tiền|请找我钱。|Qǐng zhǎo wǒ qián.|Xin thối tiền lại cho tôi.
上|up; on; above|trên; lên|我上午有课。|Wǒ shàngwǔ yǒu kè.|Buổi sáng tôi có tiết học.
下|down; below|dưới; xuống|下午我去图书馆。|Xiàwǔ wǒ qù túshūguǎn.|Buổi chiều tôi đến thư viện.
图|picture; map|bản đồ; hình|图书馆在那儿。|Túshūguǎn zài nàr.|Thư viện ở đằng kia.
馆|building; hall (with 图书)|nhà, quán|这家饭馆很好。|Zhè jiā fànguǎn hěn hǎo.|Quán ăn này rất ngon.
换|exchange|đổi|我想换钱。|Wǒ xiǎng huàn qián.|Tôi muốn đổi tiền.
小|small; little|nhỏ; tiền tố thân mật|小姐，你好！|Xiǎojiě, nǐ hǎo!|Chào cô!
姐|older sister (with 小)|chị gái|我姐姐是老师。|Wǒ jiějie shì lǎoshī.|Chị tôi là giáo viên.
营|operate; run|kinh doanh, điều hành|商店营业到九点。|Shāngdiàn yíngyè dào jiǔ diǎn.|Cửa hàng mở cửa đến chín giờ.
业|business; trade|nghề, nghiệp vụ|他是营业员。|Tā shì yíngyèyuán.|Anh ấy là nhân viên bán hàng.
员|member; staff|nhân viên|她是公司员工。|Tā shì gōngsī yuángōng.|Cô ấy là nhân viên công ty.
民|people|nhân dân|我换人民币。|Wǒ huàn rénmínbì.|Tôi đổi nhân dân tệ.
币|currency|tiền tệ|人民币是中国的货币。|Rénmínbì shì Zhōngguó de huòbì.|Nhân dân tệ là tiền tệ của Trung Quốc.
百|hundred|trăm|这个一百块。|Zhè ge yìbǎi kuài.|Cái này một trăm đồng.
千|thousand|nghìn|这本书一千块钱。|Zhè běn shū yìqiān kuài qián.|Quyển sách này một nghìn đồng.
万|ten thousand|vạn, mười nghìn|他有一万块。|Tā yǒu yíwàn kuài.|Anh ấy có một vạn đồng.
美|beautiful; America (with 元)|đẹp; nước Mỹ|一美元换多少人民币？|Yì měiyuán huàn duōshao rénmínbì?|Một đô la Mỹ đổi được bao nhiêu nhân dân tệ?
港|harbor; Hong Kong (short form)|cảng; Hồng Kông|我去香港。|Wǒ qù Xiānggǎng.|Tôi đi Hồng Kông.
欧|Europe (short form)|châu Âu|我想去欧洲旅游。|Wǒ xiǎng qù Ōuzhōu lǚyóu.|Tôi muốn đi du lịch châu Âu.
等|wait|đợi|请等一下。|Qǐng děng yíxià.|Xin đợi một chút.
会|can; will; meeting|biết; sẽ; hội|我会说汉语。|Wǒ huì shuō Hànyǔ.|Tôi biết nói tiếng Hán.
先|first; before|trước|先生，请等一下。|Xiānsheng, qǐng děng yíxià.|Anh ơi, xin đợi chút.
生|be born; student (with 学)|sinh; sinh viên|他是学生。|Tā shì xuésheng.|Anh ấy là học sinh.
数|number; count|số; đếm|我喜欢数学。|Wǒ xǐhuan shùxué.|Tôi thích toán học.
办|do; handle|làm, xử lý|他在办公室工作。|Tā zài bàngōngshì gōngzuò.|Anh ấy làm việc ở văn phòng.
室|room|phòng|教室很大。|Jiàoshì hěn dà.|Phòng học rất rộng.
职|position; job|chức vụ|他是公司职员。|Tā shì gōngsī zhíyuán.|Anh ấy là nhân viên công ty.
在|be at; in|ở, tại|我今天在家。|Wǒ jīntiān zài jiā.|Hôm nay tôi ở nhà.
呢|(particle)|trợ từ hỏi lại|你呢？|Nǐ ne?|Còn bạn thì sao?
住|live; stay|sống, ở|我住在北京。|Wǒ zhùzài Běijīng.|Tôi sống ở Bắc Kinh.
楼|building; floor|toà nhà; tầng|办公室在三楼。|Bàngōngshì zài sān lóu.|Văn phòng ở tầng ba.
房|house; room (with 间)|nhà; phòng|我的房间很大。|Wǒ de fángjiān hěn dà.|Căn phòng của tôi rất rộng.
间|room (with 房); between|căn phòng; giữa|这间房间很干净。|Zhè jiān fángjiān hěn gānjìng.|Căn phòng này rất sạch.
号|number; date|số, ngày|我的电话号码是……|Wǒ de diànhuà hàomǎ shì…|Số điện thoại của tôi là…
知|know|biết|我知道了。|Wǒ zhīdào le.|Tôi biết rồi.
到|arrive|đến|我到学校了。|Wǒ dào xuéxiào le.|Tôi đến trường rồi.
电|electricity (with 话)|điện|请给我打电话。|Qǐng gěi wǒ dǎ diànhuà.|Xin gọi điện thoại cho tôi.
话|speech; words (with 电)|lời nói|他说的话很对。|Tā shuō de huà hěn duì.|Lời anh ấy nói rất đúng.
码|code; number (with 号)|mã số|我忘了密码。|Wǒ wàng le mìmǎ.|Tôi quên mật khẩu rồi.
零|zero|số không|一百零五。|Yìbǎi líng wǔ.|Một trăm lẻ năm.
手|hand|tay|我的手很冷。|Wǒ de shǒu hěn lěng.|Tay tôi rất lạnh.
机|machine (with 手)|máy|我买了一部手机。|Wǒ mǎi le yí bù shǒujī.|Tôi mua một chiếc điện thoại di động.
秘|secret (with 书)|bí mật|他是我的秘书。|Tā shì wǒ de mìshū.|Anh ấy là thư ký của tôi.
介|introduce (with 绍)|giới thiệu|请介绍一下。|Qǐng jièshào yíxià.|Xin giới thiệu một chút.
绍|introduce (with 介)|giới thiệu|我来介绍一下。|Wǒ lái jièshào yíxià.|Để tôi giới thiệu một chút.
位|measure word (polite, for people)|lượng từ lịch sự cho người|这位是王老师。|Zhè wèi shì Wáng lǎoshī.|Vị này là thầy Vương.
教|teach|dạy|他在大学教书。|Tā zài dàxué jiāoshū.|Anh ấy dạy học ở đại học.
授|teach; award (with 教)|dạy; trao|老师在授课。|Lǎoshī zài shòukè.|Thầy đang giảng bài.
长|long; grow|dài; lớn lên|长城很长。|Chángchéng hěn cháng.|Vạn Lý Trường Thành rất dài.
欢|happy (with 迎)|vui mừng|我很欢喜。|Wǒ hěn huānxǐ.|Tôi rất vui.
迎|welcome (with 欢)|đón, chào|欢迎你！|Huānyíng nǐ!|Chào mừng bạn!
留|stay; leave behind|ở lại; lưu|我是留学生。|Wǒ shì liúxuéshēng.|Tôi là du học sinh.
也|also|cũng|我也是学生。|Wǒ yě shì xuésheng.|Tôi cũng là học sinh.
们|(plural suffix)|hậu tố số nhiều|我们是朋友。|Wǒmen shì péngyou.|Chúng tôi là bạn bè.
都|all; both|đều|我们都是学生。|Wǒmen dōu shì xuésheng.|Chúng tôi đều là học sinh.
俩|two (people)|hai người|我们俩是朋友。|Wǒmen liǎ shì péngyou.|Hai chúng tôi là bạn bè.
言|speech; words|lời nói|汉语是一门语言。|Hànyǔ shì yì mén yǔyán.|Tiếng Hán là một ngôn ngữ.
样|kind; appearance|kiểu, dáng vẻ|你觉得怎么样？|Nǐ juéde zěnmeyàng?|Bạn thấy thế nào?
觉|feel|cảm thấy|我觉得很好。|Wǒ juéde hěn hǎo.|Tôi thấy rất tốt.
得|(feel, obtain; with 觉)|cảm thấy; đạt được|我觉得汉语很有意思。|Wǒ juéde Hànyǔ hěn yǒu yìsi.|Tôi thấy tiếng Hán rất thú vị.
听|listen|nghe|我听说他很忙。|Wǒ tīngshuō tā hěn máng.|Tôi nghe nói anh ấy rất bận.
和|and; with|và; với|我和朋友去公园。|Wǒ hé péngyou qù gōngyuán.|Tôi đi công viên với bạn.
说|speak; say|nói|你会说汉语吗？|Nǐ huì shuō Hànyǔ ma?|Bạn biết nói tiếng Hán không?
比|compare|so sánh|这个比较便宜。|Zhè ge bǐjiào piányi.|Cái này tương đối rẻ.
较|compare (with 比)|khá, tương đối|汉语比较难。|Hànyǔ bǐjiào nán.|Tiếng Hán khá khó.
容|allow; contain (with 易)|cho phép; dung|汉字不容易。|Hànzì bù róngyì.|Chữ Hán không dễ.
易|easy (with 容)|dễ|这个很容易。|Zhè ge hěn róngyì.|Cái này rất dễ.
读|read|đọc|我每天读书。|Wǒ měitiān dúshū.|Mỗi ngày tôi đọc sách.
写|write|viết|我会写汉字。|Wǒ huì xiě Hànzì.|Tôi biết viết chữ Hán.
但|but|nhưng|很难，但是很有意思。|Hěn nán, dànshì hěn yǒu yìsi.|Khó, nhưng rất thú vị.
新|new|mới|新年快乐！|Xīnnián kuàilè!|Chúc mừng năm mới!
同|same; together|cùng, giống|他是我的同学。|Tā shì wǒ de tóngxué.|Anh ấy là bạn học của tôi.
屋|room; house|nhà, phòng|屋子里很干净。|Wūzi lǐ hěn gānjìng.|Trong phòng rất sạch.
林|forest|rừng|树林里有很多鸟。|Shùlín lǐ yǒu hěn duō niǎo.|Trong rừng có rất nhiều chim.
有|have|có|我有两个朋友。|Wǒ yǒu liǎng gè péngyou.|Tôi có hai người bạn.
箱|box; trunk|cái hòm, rương|我的箱子很重。|Wǒ de xiāngzi hěn zhòng.|Vali của tôi rất nặng.
重|heavy|nặng|这个箱子很重。|Zhè ge xiāngzi hěn zhòng.|Cái vali này rất nặng.
轻|light|nhẹ|这个包很轻。|Zhè ge bāo hěn qīng.|Cái túi này rất nhẹ.
黑|black|màu đen|他穿黑衣服。|Tā chuān hēi yīfu.|Anh ấy mặc áo đen.
红|red|màu đỏ|中国的国旗是红色的。|Zhōngguó de guóqí shì hóngsè de.|Quốc kỳ Trung Quốc màu đỏ.
旧|old; used|cũ|这是旧书。|Zhè shì jiù shū.|Đây là sách cũ.
药|medicine|thuốc|我去药店买药。|Wǒ qù yàodiàn mǎi yào.|Tôi đến hiệu thuốc mua thuốc.
里|inside|bên trong|书在箱子里。|Shū zài xiāngzi lǐ.|Sách ở trong vali.
件|measure word (clothes, items)|lượng từ (quần áo, đồ vật)|这件衣服很漂亮。|Zhè jiàn yīfu hěn piàoliang.|Bộ quần áo này rất đẹp.
衣|clothes (with 服)|quần áo|我买了一件衣服。|Wǒ mǎi le yí jiàn yīfu.|Tôi mua một bộ quần áo.
服|clothes; serve (with 务)|quần áo; phục vụ|服务员，请给我水。|Fúwùyuán, qǐng gěi wǒ shuǐ.|Phục vụ ơi, cho tôi xin nước.
把|hold; measure word|cầm; lượng từ (vật có cán)|我有一把伞。|Wǒ yǒu yì bǎ sǎn.|Tôi có một cây ô.
雨|rain|mưa|今天下雨了。|Jīntiān xiàyǔ le.|Hôm nay trời mưa rồi.
伞|umbrella|ô, dù|带伞吧。|Dài sǎn ba.|Mang ô đi nhé.
瓶|bottle|cái chai, bình|我买了一瓶水。|Wǒ mǎi le yì píng shuǐ.|Tôi mua một chai nước.
本|measure word (books)|lượng từ (sách, vở)|我有一本词典。|Wǒ yǒu yì běn cídiǎn.|Tôi có một quyển từ điển.
张|measure word (flat things)|lượng từ (tờ, tấm)|桌子上有一张纸。|Zhuōzi shang yǒu yì zhāng zhǐ.|Trên bàn có một tờ giấy.
支|measure word (sticks, pens)|lượng từ (cây, cái)|我有一支笔。|Wǒ yǒu yì zhī bǐ.|Tôi có một cây bút.
笔|pen; pencil|bút|请用笔写。|Qǐng yòng bǐ xiě.|Xin dùng bút viết.
经|pass; experience (with 理)|trải qua|王经理在吗？|Wáng jīnglǐ zài ma?|Giám đốc Vương có ở đây không?
理|reason (with 经)|lý lẽ|你说得有道理。|Nǐ shuō de yǒu dàolǐ.|Bạn nói có lý.
久|long time|lâu|我等了很久。|Wǒ děng le hěn jiǔ.|Tôi đã đợi rất lâu.
虎|tiger|con hổ|老虎很大。|Lǎohǔ hěn dà.|Con hổ rất to.
最|most|nhất|他最高。|Tā zuì gāo.|Anh ấy cao nhất.
近|near|gần|我最近很忙。|Wǒ zuìjìn hěn máng.|Gần đây tôi rất bận.
刚|just|vừa mới|我刚到。|Wǒ gāng dào.|Tôi vừa mới đến.
开|open; drive|mở; lái|他开车去学校。|Tā kāichē qù xuéxiào.|Anh ấy lái xe đến trường.
点|dot; o'clock|chấm; giờ|现在七点。|Xiànzài qī diǎn.|Bây giờ là bảy giờ.
咖|coffee (with 啡)|cà phê (với 啡)|我喝咖啡。|Wǒ hē kāfēi.|Tôi uống cà phê.
啡|coffee (with 咖)|cà phê (với 咖)|咖啡很香。|Kāfēi hěn xiāng.|Cà phê rất thơm.
杯|cup|cốc, ly|请给我一杯水。|Qǐng gěi wǒ yì bēi shuǐ.|Xin cho tôi một cốc nước.
车|car; vehicle|xe|我的车是新的。|Wǒ de chē shì xīn de.|Xe của tôi là xe mới.
自|self|tự, bản thân|我自己做饭。|Wǒ zìjǐ zuò fàn.|Tôi tự nấu cơm.
汽|steam; (with 车) car|hơi; (汽车) ô tô|汽车很快。|Qìchē hěn kuài.|Ô tô chạy rất nhanh.
摩|rub (with 托)|cọ xát|他骑摩托车。|Tā qí mótuōchē.|Anh ấy đi xe máy.
托|support; entrust (with 摩)|nhờ, ký gửi|我托朋友买书。|Wǒ tuō péngyou mǎi shū.|Tôi nhờ bạn mua sách.
出|go out|ra ngoài|我坐出租车去。|Wǒ zuò chūzūchē qù.|Tôi đi bằng taxi.
租|rent|thuê|我租了一个房间。|Wǒ zū le yí gè fángjiān.|Tôi đã thuê một căn phòng.
颜|color (with 色)|màu|你喜欢什么颜色？|Nǐ xǐhuan shénme yánsè?|Bạn thích màu gì?
色|color (with 颜)|màu sắc|这是什么颜色？|Zhè shì shénme yánsè?|Đây là màu gì?
蓝|blue|màu xanh dương|天空是蓝色的。|Tiānkōng shì lánsè de.|Bầu trời màu xanh.
辆|measure word (vehicles)|lượng từ (xe cộ)|他有一辆自行车。|Tā yǒu yí liàng zìxíngchē.|Anh ấy có một chiếc xe đạp.
啊|ah (exclamation)|trợ từ cảm thán|好啊！|Hǎo a!|Được đấy!
`;
const EX = {};
EXDATA.trim().split("\n").forEach(line => {
  const [h, en, use, zh, py, vi] = line.split("|");
  EX[h] = { en, use, zh, py, vi };
});

const STORAGE_KEY = "han-ngu-1-known-v1";
let known = new Set();
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) known = new Set(JSON.parse(raw));
} catch (e) { /* lưu trữ không khả dụng: vẫn chạy bình thường */ }

function saveKnown() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...known])); } catch (e) {}
}

let scope = "all";     // "all" hoặc chỉ số bài (0-13)
let mode = "all";      // "all" hoặc "todo"
let deck = [];
let idx = 0;
let flipped = false;

const $ = id => document.getElementById(id);
const cardEl = $("card");

function keyOf(li, ci) { return LESSONS[li].id + "-" + ci; }

function lessonKnown(li) {
  return LESSONS[li].cards.filter((_, ci) => known.has(keyOf(li, ci))).length;
}

function buildDeck(shuffle = false) {
  const list = [];
  LESSONS.forEach((L, li) => {
    if (scope !== "all" && scope !== li) return;
    L.cards.forEach((c, ci) => {
      const key = keyOf(li, ci);
      if (mode === "todo" && known.has(key)) return;
      list.push({ ...c, li, key });
    });
  });
  if (shuffle) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }
  deck = list;
  idx = 0;
}

function speak(text) {
  try {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = 0.8;
    speechSynthesis.speak(u);
  } catch (e) {}
}

function setFlipped(v) {
  flipped = v;
  cardEl.classList.toggle("flipped", v);
  cardEl.setAttribute("aria-label", v ? "Mặt sau, nhấn để lật lại" : "Lật thẻ");
}

function renderLessons() {
  const wrap = $("lessons");
  wrap.innerHTML = "";
  const total = LESSONS.reduce((s, L) => s + L.cards.length, 0);
  const allBtn = document.createElement("button");
  allBtn.className = "chip" + (scope === "all" ? " on" : "");
  allBtn.innerHTML = `Tất cả <small>${known.size}/${total}</small>`;
  allBtn.onclick = () => { scope = "all"; buildDeck(); setFlipped(false); render(); };
  wrap.appendChild(allBtn);

  LESSONS.forEach((L, li) => {
    const k = lessonKnown(li), n = L.cards.length;
    const b = document.createElement("button");
    const done = k === n;
    b.className = "chip" + (scope === li ? " on" : "") + (done ? " done" : "");
    b.innerHTML = `Bài ${L.id} <small>${k}/${n}</small>`;
    b.title = `Bài ${L.id} · ${L.title} (${L.py})`;
    b.onclick = () => { scope = li; buildDeck(); setFlipped(false); render(); };
    wrap.appendChild(b);
  });
}

function render() {
  // Thống kê tổng
  const total = LESSONS.reduce((s, L) => s + L.cards.length, 0);
  $("statKnown").textContent = known.size;
  $("statTotal").textContent = total;

  renderLessons();

  // Thanh tiến độ theo phạm vi đang chọn
  let scopeTotal = 0, scopeKnown = 0;
  LESSONS.forEach((L, li) => {
    if (scope !== "all" && scope !== li) return;
    scopeTotal += L.cards.length;
    scopeKnown += lessonKnown(li);
  });
  $("bar").style.width = scopeTotal ? (scopeKnown / scopeTotal * 100) + "%" : "0%";

  $("scopeName").textContent = scope === "all"
    ? "Tất cả 14 bài"
    : `Bài ${LESSONS[scope].id} · ${LESSONS[scope].title}`;

  $("modeAll").classList.toggle("on", mode === "all");
  $("modeTodo").classList.toggle("on", mode === "todo");

  if (deck.length === 0) {
    $("scene").hidden = true;
    $("controls").hidden = true;
    $("pos").textContent = "";
    const e = $("empty");
    e.hidden = false;
    e.textContent = mode === "todo"
      ? "Bạn đã thuộc hết các chữ trong phạm vi này rồi! 🎉"
      : "Không có thẻ nào.";
    return;
  }

  $("scene").hidden = false;
  $("controls").hidden = false;
  $("empty").hidden = true;

  const c = deck[idx];
  const L = LESSONS[c.li];
  const isKnown = known.has(c.key);

  $("hanzi").textContent = c.h;
  $("py").textContent = c.p;
  $("vi").textContent = c.v.charAt(0).toUpperCase() + c.v.slice(1);
  $("mean").textContent = c.m;
  const ex = EX[c.h] || {};
  $("en").textContent = ex.en || "";
  $("use").textContent = ex.use ? "Dùng khi: " + ex.use : "";
  $("exz").textContent = ex.zh || "";
  $("exp").textContent = ex.py ? ex.py + "\n" + (ex.vi || "") : "";
  $("rad").textContent = "Bộ " + c.b;
  $("strokes").textContent = c.s + " nét";
  $("lessonTag").textContent = `Bài ${L.id} · ${L.title}`;
  $("knownBadge").classList.toggle("show", isKnown);

  const known_btn = $("known");
  known_btn.textContent = isKnown ? "↺ Bỏ đánh dấu" : "✓ Đánh dấu đã thuộc";
  known_btn.classList.toggle("is-known", isKnown);

  $("pos").textContent = `${idx + 1} / ${deck.length}`;
  $("prev").disabled = idx === 0;
  $("next").disabled = idx === deck.length - 1;
}

function go(delta) {
  const ni = idx + delta;
  if (ni < 0 || ni >= deck.length) return;
  idx = ni;
  setFlipped(false);
  render();
}

function toggleKnown() {
  if (deck.length === 0) return;
  const c = deck[idx];
  if (known.has(c.key)) {
    known.delete(c.key);
    saveKnown();
    render();
  } else {
    known.add(c.key);
    saveKnown();
    starBurst();
    if (mode === "todo") {
      deck.splice(idx, 1);
      if (idx >= deck.length) idx = Math.max(0, deck.length - 1);
      setFlipped(false);
      render();
    } else {
      render();
    }
  }
}

// Sự kiện
cardEl.addEventListener("click", () => setFlipped(!flipped));
cardEl.addEventListener("keydown", e => {
  if (e.key === "Enter") { e.preventDefault(); setFlipped(!flipped); }
});
$("speak").addEventListener("click", e => {
  e.stopPropagation();
  if (deck.length) speak(deck[idx].h);
});
$("prev").onclick = () => go(-1);
$("next").onclick = () => go(1);
$("known").onclick = toggleKnown;

$("modeAll").onclick = () => { mode = "all"; buildDeck(); setFlipped(false); render(); };
$("modeTodo").onclick = () => { mode = "todo"; buildDeck(); setFlipped(false); render(); };
$("shuffle").onclick = () => { buildDeck(true); setFlipped(false); render(); };
$("reset").onclick = () => {
  if (!confirm("Xoá toàn bộ đánh dấu đã thuộc?")) return;
  known = new Set();
  saveKnown();
  buildDeck();
  setFlipped(false);
  render();
};

document.addEventListener("keydown", e => {
  if (e.target.matches("input, textarea")) return;
  if (e.key === "ArrowLeft") go(-1);
  else if (e.key === "ArrowRight") go(1);
  else if (e.code === "Space") { e.preventDefault(); setFlipped(!flipped); }
  else if (e.key === "k" || e.key === "K") toggleKnown();
  else if (e.key === "s" || e.key === "S") { if (deck.length) speak(deck[idx].h); }
});

// Khởi tạo
buildDeck();
render();

// ===== Tab chuyển chế độ =====
function showView(v) {
  $("viewFlash").hidden = v !== "flash";
  $("viewType").hidden = v !== "type";
  $("viewRead").hidden = v !== "read";
  $("tabFlash").classList.toggle("on", v === "flash");
  $("tabType").classList.toggle("on", v === "type");
  $("tabRead").classList.toggle("on", v === "read");
  T.active = v === "type";
  if (v === "type") resetToSetup();
  if (v === "read") rdShowList();
}
$("tabFlash").onclick = () => showView("flash");
$("tabType").onclick = () => showView("type");
$("tabRead").onclick = () => showView("read");

// ===== Dữ liệu từ ghép: [chữ, pinyin, nghĩa], theo bài =====
const WORDS = {
  1: [["你好","nǐ hǎo","xin chào"],["大家","dàjiā","mọi người"],["不大","bú dà","không to"],["八十","bāshí","tám mươi"]],
  2: [["汉语","Hànyǔ","tiếng Hán"],["很难","hěn nán","rất khó"],["太难","tài nán","quá khó"],["爸爸","bàba","bố"],["妈妈","māma","mẹ"],["他们","tāmen","họ (nam)"],["她们","tāmen","họ (nữ)"],["哥哥","gēge","anh trai"],["弟弟","dìdi","em trai"],["妹妹","mèimei","em gái"],["男人","nánrén","đàn ông"],["很忙","hěn máng","rất bận"]],
  3: [["明天","míngtiān","ngày mai"],["再见","zàijiàn","tạm biệt"],["学生","xuésheng","học sinh"],["英国","Yīngguó","nước Anh"],["法国","Fǎguó","nước Pháp"],["北京","Běijīng","Bắc Kinh"],["日本","Rìběn","Nhật Bản"],["韩国","Hánguó","Hàn Quốc"]],
  4: [["今天","jīntiān","hôm nay"],["昨天","zuótiān","hôm qua"],["星期","xīngqī","tuần, thứ"],["哪儿","nǎr","ở đâu"],["我们","wǒmen","chúng tôi"],["学校","xuéxiào","trường học"],["回家","huíjiā","về nhà"],["没有","méiyǒu","không có"],["安全","ānquán","an toàn"],["关系","guānxi","quan hệ"]],
  5: [["老师","lǎoshī","thầy/cô giáo"],["请进","qǐng jìn","mời vào"],["谢谢","xièxie","cảm ơn"],["工作","gōngzuò","làm việc"],["身体","shēntǐ","sức khoẻ"],["十分","shífēn","rất, hết sức"],["喝茶","hē chá","uống trà"],["坐下","zuò xià","ngồi xuống"]],
  6: [["名字","míngzi","tên"],["贵姓","guìxìng","quý danh (họ)"],["叫什么","jiào shénme","tên là gì"],["中文","Zhōngwén","tiếng Trung"],["学习","xuéxí","học tập"],["朋友","péngyou","bạn bè"],["发音","fāyīn","phát âm"],["什么","shénme","cái gì"],["有名","yǒumíng","nổi tiếng"],["问好","wènhǎo","hỏi thăm"]],
  7: [["吃饭","chīfàn","ăn cơm"],["午饭","wǔfàn","cơm trưa"],["米饭","mǐfàn","cơm"],["食堂","shítáng","nhà ăn"],["馒头","mántou","màn thầu"],["鸡蛋","jīdàn","trứng gà"],["汤面","tāngmiàn","mì nước"],["啤酒","píjiǔ","bia"],["一些","yìxiē","một vài"],["饺子","jiǎozi","sủi cảo"],["面条","miàntiáo","mì sợi"],["包子","bāozi","bánh bao"]],
  8: [["买卖","mǎimài","mua bán"],["水果","shuǐguǒ","trái cây"],["苹果","píngguǒ","táo"],["公斤","gōngjīn","ki-lô-gam"],["多少","duōshao","bao nhiêu"],["块钱","kuài qián","đồng"],["毛钱","máo qián","hào"],["分钱","fēn qián","xu"],["还是","háishi","hay là"],["别的","biéde","cái khác"],["怎么","zěnme","thế nào"],["两个","liǎng gè","hai cái"],["一共","yígòng","tổng cộng"],["给我","gěi wǒ","đưa cho tôi"],["找钱","zhǎo qián","thối tiền"]],
  9: [["上午","shàngwǔ","buổi sáng"],["下午","xiàwǔ","buổi chiều"],["地图","dìtú","bản đồ"],["图书馆","túshūguǎn","thư viện"],["换钱","huànqián","đổi tiền"],["小姐","xiǎojiě","cô"],["营业员","yíngyèyuán","nhân viên bán hàng"],["人民币","rénmínbì","nhân dân tệ"],["美元","měiyuán","đô la Mỹ"],["欧洲","Ōuzhōu","châu Âu"],["等等","děngdeng","đợi một chút"],["先生","xiānsheng","anh, ông"],["数学","shùxué","toán học"],["一百","yìbǎi","một trăm"],["一千","yìqiān","một nghìn"],["一万","yíwàn","một vạn"]],
  10: [["办公室","bàngōngshì","văn phòng"],["在家","zàijiā","ở nhà"],["住在","zhùzài","sống ở"],["房间","fángjiān","căn phòng"],["楼房","lóufáng","toà nhà"],["电话","diànhuà","điện thoại"],["手机","shǒujī","điện thoại di động"],["号码","hàomǎ","số"],["知道","zhīdào","biết"],["零钱","língqián","tiền lẻ"]],
  11: [["介绍","jièshào","giới thiệu"],["教授","jiàoshòu","giáo sư"],["长城","Chángchéng","Vạn Lý Trường Thành"],["欢迎","huānyíng","hoan nghênh"],["留学生","liúxuéshēng","du học sinh"],["俩人","liǎ rén","hai người"],["秘书","mìshū","thư ký"],["也是","yěshì","cũng là"],["同学们","tóngxuémen","các bạn học"]],
  12: [["语言","yǔyán","ngôn ngữ"],["样子","yàngzi","hình dáng"],["觉得","juéde","cảm thấy"],["听说","tīngshuō","nghe nói"],["和平","hépíng","hoà bình"],["比较","bǐjiào","tương đối"],["容易","róngyì","dễ"],["读书","dúshū","đọc sách"],["写字","xiězì","viết chữ"],["但是","dànshì","nhưng"],["新年","xīnnián","năm mới"],["同学","tóngxué","bạn học"],["屋子","wūzi","căn phòng"],["树林","shùlín","rừng cây"]],
  13: [["有点","yǒudiǎn","hơi, một chút"],["轻重","qīngzhòng","nhẹ nặng"],["黑红","hēi hóng","đen đỏ"],["旧书","jiù shū","sách cũ"],["药店","yàodiàn","hiệu thuốc"],["里面","lǐmiàn","bên trong"],["衣服","yīfu","quần áo"],["把手","bǎshǒu","tay cầm"],["雨伞","yǔsǎn","ô, dù"],["瓶子","píngzi","cái chai"],["本子","běnzi","quyển vở"],["张口","zhāngkǒu","há miệng"],["笔记","bǐjì","ghi chép"]],
  14: [["经理","jīnglǐ","giám đốc"],["老虎","lǎohǔ","con hổ"],["最近","zuìjìn","gần đây"],["刚开","gāngkāi","vừa mở"],["开车","kāichē","lái xe"],["咖啡","kāfēi","cà phê"],["杯子","bēizi","cái cốc"],["汽车","qìchē","ô tô"],["自己","zìjǐ","bản thân"],["出租车","chūzūchē","taxi"],["颜色","yánsè","màu sắc"],["蓝色","lánsè","màu xanh lam"],["一辆","yí liàng","một chiếc (xe)"]]
};

// ===== Dữ liệu câu: [câu, pinyin, nghĩa], theo bài =====
const SENTS = {
  1: [["你好！","Nǐ hǎo!","Xin chào!"],["你好吗？","Nǐ hǎo ma?","Bạn khoẻ không?"],["大家好。","Dàjiā hǎo.","Mọi người khoẻ."],["八十不大。","Bāshí bú dà.","Tám mươi không to."]],
  2: [["汉语不太难。","Hànyǔ bú tài nán.","Tiếng Hán không quá khó."],["我妈妈很忙。","Wǒ māma hěn máng.","Mẹ tôi rất bận."],["他是我哥哥。","Tā shì wǒ gēge.","Anh ấy là anh trai tôi."],["她是我妹妹。","Tā shì wǒ mèimei.","Cô ấy là em gái tôi."]],
  3: [["明天见。","Míngtiān jiàn.","Mai gặp lại."],["我是学生。","Wǒ shì xuésheng.","Tôi là học sinh."],["我去北京。","Wǒ qù Běijīng.","Tôi đi Bắc Kinh."],["他是英国人。","Tā shì Yīngguó rén.","Anh ấy là người Anh."]],
  4: [["你去哪儿？","Nǐ qù nǎr?","Bạn đi đâu?"],["我昨天在学校。","Wǒ zuótiān zài xuéxiào.","Hôm qua tôi ở trường."],["今天星期几？","Jīntiān xīngqī jǐ?","Hôm nay thứ mấy?"],["我没有车。","Wǒ méiyǒu chē.","Tôi không có xe."]],
  5: [["这是王老师。","Zhè shì Wáng lǎoshī.","Đây là thầy Vương."],["请进，请坐。","Qǐng jìn, qǐng zuò.","Mời vào, mời ngồi."],["谢谢您。","Xièxie nín.","Cảm ơn ngài."],["我喝茶。","Wǒ hē chá.","Tôi uống trà."]],
  6: [["我学习汉语。","Wǒ xuéxí Hànyǔ.","Tôi học tiếng Hán."],["你叫什么名字？","Nǐ jiào shénme míngzi?","Bạn tên là gì?"],["你贵姓？","Nín guìxìng?","Ngài họ gì?"],["我的朋友很有名。","Wǒ de péngyou hěn yǒumíng.","Bạn tôi rất nổi tiếng."]],
  7: [["你吃什么？","Nǐ chī shénme?","Bạn ăn gì?"],["我吃米饭。","Wǒ chī mǐfàn.","Tôi ăn cơm."],["我要一碗面条。","Wǒ yào yì wǎn miàntiáo.","Tôi muốn một bát mì sợi."],["午饭吃包子。","Wǔfàn chī bāozi.","Bữa trưa ăn bánh bao."]],
  8: [["苹果一斤多少钱？","Píngguǒ yì jīn duōshao qián?","Táo một cân bao nhiêu tiền?"],["我买两斤水果。","Wǒ mǎi liǎng jīn shuǐguǒ.","Tôi mua hai cân trái cây."],["一共十块钱。","Yígòng shí kuài qián.","Tổng cộng mười đồng."],["别的还要吗？","Biéde hái yào ma?","Còn cần gì khác không?"]],
  9: [["我换人民币。","Wǒ huàn rénmínbì.","Tôi đổi nhân dân tệ."],["图书馆在哪儿？","Túshūguǎn zài nǎr?","Thư viện ở đâu?"],["今天上午我工作。","Jīntiān shàngwǔ wǒ gōngzuò.","Sáng nay tôi làm việc."],["一美元换多少人民币？","Yì měiyuán huàn duōshao rénmínbì?","Một đô la đổi được bao nhiêu nhân dân tệ?"]],
  10: [["他住哪儿？","Tā zhù nǎr?","Anh ấy ở đâu?"],["我住在三楼的房间。","Wǒ zhù zài sān lóu de fángjiān.","Tôi ở căn phòng tầng ba."],["你知道办公室在哪儿吗？","Nǐ zhīdào bàngōngshì zài nǎr ma?","Bạn có biết văn phòng ở đâu không?"],["我的手机号码是多少？","Wǒ de shǒujī hàomǎ shì duōshao?","Số điện thoại di động của tôi là bao nhiêu?"]],
  11: [["我们都是留学生。","Wǒmen dōu shì liúxuéshēng.","Chúng tôi đều là du học sinh."],["欢迎你们！","Huānyíng nǐmen!","Chào mừng các bạn!"],["她也是老师。","Tā yě shì lǎoshī.","Cô ấy cũng là giáo viên."],["我们俩都是同学。","Wǒmen liǎ dōu shì tóngxué.","Hai chúng tôi đều là bạn học."]],
  12: [["你在哪儿学习汉语？","Nǐ zài nǎr xuéxí Hànyǔ?","Bạn học tiếng Hán ở đâu?"],["我觉得汉语很容易。","Wǒ juéde Hànyǔ hěn róngyì.","Tôi thấy tiếng Hán rất dễ."],["我在家读书写字。","Wǒ zài jiā dúshū xiězì.","Tôi đọc sách viết chữ ở nhà."],["但是我听说很难。","Dànshì wǒ tīngshuō hěn nán.","Nhưng tôi nghe nói rất khó."]],
  13: [["这是不是中药？","Zhè shì bu shì zhōngyào?","Đây có phải thuốc Đông y không?"],["这把伞是新的还是旧的？","Zhè bǎ sǎn shì xīn de háishi jiù de?","Cây ô này mới hay cũ?"],["那瓶药是红色的。","Nà píng yào shì hóngsè de.","Chai thuốc kia màu đỏ."],["我有一支笔。","Wǒ yǒu yì zhī bǐ.","Tôi có một cây bút."]],
  14: [["你的车是新的还是旧的？","Nǐ de chē shì xīn de háishi jiù de?","Xe của bạn mới hay cũ?"],["我的车是蓝色的。","Wǒ de chē shì lánsè de.","Xe của tôi màu xanh lam."],["我最近开车。","Wǒ zuìjìn kāi chē.","Gần đây tôi lái xe."],["咖啡很好。","Kāfēi hěn hǎo.","Cà phê rất ngon."]]
};

// ===== Luyện gõ (Typing Practice) =====
const TP_WRONG_KEY = "hanzi-daily-typing-wrong-v1";
const DIR_LABEL = { hz2py: "Hanzi → Pinyin", py2hz: "Pinyin → Hanzi", vi2hz: "Tiếng Việt → Hanzi" };
const SCOPE_LABEL = { char: "Chữ đơn", word: "Từ ghép", sent: "Câu" };
const WHY_LABEL = { wrong: "sai", reveal: "xem đáp án", skip: "bỏ qua" };

const T = {
  active: false,
  dir: "hz2py",        // hz2py | py2hz | vi2hz
  mode: "char",        // char | word | sent (phạm vi nội dung)
  lesson: "all",
  count: 20,
  strict: false,       // false = Relaxed (không cần thanh), true = Strict (đúng thanh)
  items: [], i: 0,
  right: 0, wrong: 0, skipped: 0, hints: 0,
  answered: false,
  composing: false,    // đang trong bộ gõ IME (chưa chọn xong chữ)
  startedAt: 0,
  missed: [],          // [{it, why}]
  timer: null,
};

// Danh sách từ sai, lưu trên trình duyệt để ôn lại sau
// Mistake Notebook: mỗi mục có key, dữ liệu từ, số lần sai (count) và thời điểm sai gần nhất (last)
let TP_WRONG = [];
try {
  TP_WRONG = JSON.parse(localStorage.getItem(TP_WRONG_KEY) || "[]")
    .map(w => ({ ...w, count: w.count || 1, last: w.last || 0 }));
} catch (e) { TP_WRONG = []; }
function saveWrong() { try { localStorage.setItem(TP_WRONG_KEY, JSON.stringify(TP_WRONG)); } catch (e) {} }
// Tự động lưu mỗi lần trả lời sai, tăng số lần sai của từ đó
function addWrong(it) {
  const w = TP_WRONG.find(x => x.key === it.key);
  if (w) { w.count += 1; w.last = Date.now(); }
  else TP_WRONG.push({ ...it, count: 1, last: Date.now() });
  saveWrong();
}
function removeWrong(key) {
  const n = TP_WRONG.length;
  TP_WRONG = TP_WRONG.filter(w => w.key !== key);
  if (TP_WRONG.length !== n) saveWrong();
}

// ----- Xử lý pinyin -----
const TONE_OF = { "\u0304": "1", "\u0301": "2", "\u030C": "3", "\u0300": "4" };

// Chỉ giữ chữ cái a–z (bỏ dấu, khoảng trắng, số, dấu câu); ü/v đều thành u
function baseOf(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/v/g, "u").replace(/[^a-z]/g, "");
}
// Dãy thanh điệu theo thứ tự: từ dấu thanh (ā á ǎ à) hoặc số (1–4); thanh nhẹ (5) bỏ qua
function toneSeq(s) {
  let out = "";
  for (const ch of s.normalize("NFD")) {
    if (TONE_OF[ch]) out += TONE_OF[ch];
    else if (/[1-4]/.test(ch)) out += ch;
  }
  return out;
}
function pinyinOk(raw, exp) {
  if (baseOf(raw) !== baseOf(exp)) return false;
  if (T.strict) return toneSeq(raw) === toneSeq(exp);
  return true;
}

// ----- Dữ liệu cho phiên luyện -----
function shuffleArr(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function lessonIds() {
  return LESSONS.map(L => L.id).filter(id => T.lesson === "all" || id === T.lesson);
}

function pool() {
  const out = [];
  const ids = lessonIds();
  if (T.mode === "char") {
    LESSONS.forEach(L => {
      if (!ids.includes(L.id)) return;
      L.cards.forEach((c, ci) => out.push({ key: `c${L.id}-${ci}`, type: "char", h: c.h, p: c.p, hint: c.v, mean: c.m }));
    });
  } else {
    const src = T.mode === "word" ? WORDS : SENTS;
    const tag = T.mode === "word" ? "w" : "s";
    ids.forEach(id => (src[id] || []).forEach(([h, p, m], i) =>
      out.push({ key: `${tag}${id}-${i}`, type: T.mode, h, p, hint: "", mean: m })));
  }
  return out;
}

function uniqueMissed() {
  const seen = new Set(), out = [];
  T.missed.forEach(m => { if (!seen.has(m.it.key)) { seen.add(m.it.key); out.push(m); } });
  return out;
}

// ----- Hiển thị -----
function expDisplay(it) {
  return T.dir === "hz2py" ? it.p : `${it.h}  (${it.p})`;
}

function checkAnswer(raw, it) {
  if (T.dir === "hz2py") return pinyinOk(raw, it.p);
  return raw.replace(/\s+/g, "") === it.h;
}

function updateScore() {
  $("rScore").textContent = `✓ ${T.right}   ✗ ${T.wrong}   ⏭ ${T.skipped}`;
}

function renderQ() {
  const it = T.items[T.i];
  T.answered = false;
  clearTimeout(T.timer);

  $("tMode").textContent = `${DIR_LABEL[T.dir]} · ${SCOPE_LABEL[it.type]}`;

  const w = $("tWord");
  if (T.dir === "vi2hz") {
    w.textContent = it.mean;
    w.className = "tword vi";
    $("tHint").textContent = "";
    $("tMean").textContent = "";
  } else {
    w.textContent = T.dir === "hz2py" ? it.h : it.p;
    w.className = "tword" + (it.type === "sent" ? " long" : "") + (T.dir === "py2hz" ? " pyin" : "");
    $("tHint").textContent = it.hint || "";
    $("tMean").textContent = it.mean;
  }

  const input = $("tInput");
  input.value = "";
  input.disabled = false;
  input.placeholder = T.dir === "hz2py"
    ? "Gõ pinyin (VD: nǐ hǎo, ni3 hao3, hoặc nihao)"
    : "Gõ chữ Hán bằng bộ gõ tiếng Trung";
  $("tFeed").textContent = "";
  $("tFeed").className = "tfeed";

  $("rProg").textContent = `${T.i + 1} / ${T.items.length}`;
  updateScore();
  $("rBar").style.width = (T.i / T.items.length * 100) + "%";
  input.focus();
}

function showFeedback(ok, text) {
  T.answered = true;
  const f = $("tFeed");
  f.className = "tfeed " + (ok ? "ok" : "bad");
  f.textContent = text;
  updateScore();
  if (!ok) {
    const input = $("tInput");
    input.classList.remove("shake");
    void input.offsetWidth;
    input.classList.add("shake");
  }
}

// ----- Hành động -----
function submit() {
  if (T.answered) return next();
  const raw = $("tInput").value.trim();
  if (!raw) return;
  if (raw === "?") return reveal();
  const it = T.items[T.i];
  if (checkAnswer(raw, it)) {
    T.right++;
    showFeedback(true, "✓ Đúng! " + expDisplay(it));
    speak(it.h);
    T.timer = setTimeout(next, 800);
  } else {
    T.wrong++;
    addWrong(it);
    T.missed.push({ it, why: "wrong" });
    showFeedback(false, "✗ Chưa đúng. Đáp án: " + expDisplay(it) + " · Enter để tiếp tục");
  }
}

function reveal() {
  if (T.answered) return;
  const it = T.items[T.i];
  T.wrong++;
  addWrong(it);
  T.missed.push({ it, why: "reveal" });
  $("tInput").value = "";
  showFeedback(false, "👁 Đáp án: " + expDisplay(it) + " · Enter để tiếp tục");
}

function skip() {
  if (T.answered) return next();
  const it = T.items[T.i];
  T.skipped++;
  addWrong(it);
  T.missed.push({ it, why: "skip" });
  next();
}

function next() {
  clearTimeout(T.timer);
  T.i++;
  if (T.i >= T.items.length) return finish();
  renderQ();
}

function startItems(list) {
  if (!list.length) return;
  T.items = shuffleArr(list);
  T.i = 0; T.right = 0; T.wrong = 0; T.skipped = 0; T.hints = 0;
  T.missed = []; T.answered = false; T.composing = false;
  T.startedAt = Date.now();
  clearTimeout(T.timer);
  $("setup").hidden = true;
  $("nbPanel").hidden = true;
  $("done").hidden = true;
  $("round").hidden = false;
  renderQ();
}

function startRound() {
  startItems(shuffleArr(pool()).slice(0, T.count));
}

function startReview() {
  startItems(nbSorted());
}

function finish() {
  $("round").hidden = true;
  $("done").hidden = false;
  const total = T.items.length;
  const pct = total ? Math.round(T.right / total * 100) : 0;
  const secs = Math.round((Date.now() - T.startedAt) / 1000);
  const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;

  $("dScore").textContent = `${T.right} / ${total}`;
  $("dPct").textContent = `${pct}% chính xác · ${DIR_LABEL[T.dir]} · ${T.strict ? "Strict" : "Relaxed"}`;
  $("dMsg").textContent = pct >= 90 ? "Xuất sắc! 🎉"
    : pct >= 60 ? "Khá lắm, luyện thêm nhé 💪"
    : "Cố lên, ôn lại các từ sai nhé 🌸";

  $("dStats").innerHTML = [
    ["Đúng", T.right], ["Sai", T.wrong], ["Bỏ qua", T.skipped],
    ["Gợi ý", T.hints], ["Thời gian", time], ["Chính xác", pct + "%"],
  ].map(([k, v]) => `<div><b>${v}</b>${k}</div>`).join("");

  const missed = uniqueMissed();
  $("dMissed").innerHTML = missed.length
    ? missed.map(({ it, why }) => `<div><b>${it.h}</b> ${it.p} — ${it.mean}<span> · ${WHY_LABEL[why]}</span></div>`).join("")
    : `<div>Không có mục nào sai 🎉</div>`;
  $("dRedo").hidden = missed.length === 0;
}

function resetToSetup() {
  $("nbPanel").hidden = true;
  $("setup").hidden = false;
  $("round").hidden = true;
  $("done").hidden = true;
  clearTimeout(T.timer);
  renderSetup();
}

function renderSetup() {
  document.querySelectorAll("[data-dir]").forEach(b => b.classList.toggle("on", b.dataset.dir === T.dir));
  document.querySelectorAll("[data-tmode]").forEach(b => b.classList.toggle("on", b.dataset.tmode === T.mode));
  document.querySelectorAll("[data-strict]").forEach(b => b.classList.toggle("on", (b.dataset.strict === "strict") === T.strict));
  document.querySelectorAll("[data-count]").forEach(b => b.classList.toggle("on", +b.dataset.count === T.count));

  const lw = $("tLessons");
  lw.innerHTML = "";
  [["all", "Tất cả"], ...LESSONS.map(L => [L.id, `Bài ${L.id}`])].forEach(([v, label]) => {
    const b = document.createElement("button");
    b.className = "chip" + (T.lesson === v ? " on" : "");
    b.textContent = label;
    b.onclick = () => { T.lesson = v; renderSetup(); };
    lw.appendChild(b);
  });

  const n = pool().length;
  $("tAvail").textContent = n
    ? `Phạm vi này có ${n} mục. Lượt này: ${Math.min(T.count, n)} mục.`
    : "Bài này chưa có dữ liệu cho phạm vi đã chọn.";
  $("tStart").disabled = n === 0;
  $("tStart").textContent = n ? `Bắt đầu · ${Math.min(T.count, n)} mục →` : "Chưa có dữ liệu";
  $("tReview").textContent = `📓 Mistake Notebook (${TP_WRONG.length})`;
  $("tReview").disabled = TP_WRONG.length === 0;
}

// ----- Sự kiện -----
document.querySelectorAll("[data-dir]").forEach(b => { b.onclick = () => { T.dir = b.dataset.dir; renderSetup(); }; });
document.querySelectorAll("[data-tmode]").forEach(b => { b.onclick = () => { T.mode = b.dataset.tmode; renderSetup(); }; });
document.querySelectorAll("[data-strict]").forEach(b => { b.onclick = () => { T.strict = b.dataset.strict === "strict"; renderSetup(); }; });
document.querySelectorAll("[data-count]").forEach(b => { b.onclick = () => { T.count = +b.dataset.count; renderSetup(); }; });

$("tStart").onclick = startRound;
$("tReview").onclick = nbOpen;
$("rExit").onclick = resetToSetup;
$("dAgain").onclick = startRound;
$("dBack").onclick = resetToSetup;
$("dRedo").onclick = () => startItems(uniqueMissed().map(m => m.it));
$("revealBtn").onclick = reveal;
$("skipBtn").onclick = skip;

const tInput = $("tInput");
tInput.addEventListener("compositionstart", () => { T.composing = true; });
tInput.addEventListener("compositionend", () => { T.composing = false; });
tInput.addEventListener("keydown", e => {
  // Đang chọn chữ trong bộ gõ IME thì không kiểm tra, Enter chỉ dùng để chốt chữ
  if (e.isComposing || T.composing || e.keyCode === 229) return;
  if (e.key === "Enter") { e.preventDefault(); submit(); }
  else if (e.key === "Escape") { resetToSetup(); }
});
tInput.addEventListener("input", () => {
  if (T.composing) return;
  if (tInput.value.trim() === "?") reveal();
});

renderSetup();

// ===== Bài khóa (Reading Practice) =====
const READING = [
  {"id": 1, "title": "你好", "py": "Nǐ hǎo", "vi": "Xin chào", "lines": [{"zh": "你好！你好！", "py": "Nǐ hǎo! Nǐ hǎo!", "vi": "Xin chào! Xin chào!"}, {"zh": "你好吗？", "py": "Nǐ hǎo ma?", "vi": "Bạn khỏe không?"}, {"zh": "我很好。你呢？", "py": "Wǒ hěn hǎo. Nǐ ne?", "vi": "Tôi rất khỏe. Còn bạn?"}, {"zh": "我也很好。", "py": "Wǒ yě hěn hǎo.", "vi": "Tôi cũng rất khỏe."}]},
  {"id": 2, "title": "汉语不太难", "py": "Hànyǔ bú tài nán", "vi": "Tiếng Trung không quá khó", "lines": [{"zh": "你忙吗？", "py": "Nǐ máng ma?", "vi": "Bạn có bận không?"}, {"zh": "我不太忙。你呢？", "py": "Wǒ bú tài máng. Nǐ ne?", "vi": "Tôi không bận lắm. Còn bạn?"}, {"zh": "我很忙。我学习汉语。", "py": "Wǒ hěn máng. Wǒ xuéxí Hànyǔ.", "vi": "Tôi rất bận. Tôi học tiếng Trung."}, {"zh": "汉语难吗？", "py": "Hànyǔ nán ma?", "vi": "Tiếng Trung có khó không?"}, {"zh": "汉语不太难。", "py": "Hànyǔ bú tài nán.", "vi": "Tiếng Trung không quá khó."}, {"zh": "我哥哥和妹妹也学习汉语。", "py": "Wǒ gēge hé mèimei yě xuéxí Hànyǔ.", "vi": "Anh trai và em gái tôi cũng học tiếng Trung."}]},
  {"id": 3, "title": "明天见", "py": "Míngtiān jiàn", "vi": "Ngày mai gặp lại", "lines": [{"zh": "你明天去哪儿？", "py": "Nǐ míngtiān qù nǎr?", "vi": "Ngày mai bạn đi đâu?"}, {"zh": "我去邮局寄信。", "py": "Wǒ qù yóujú jì xìn.", "vi": "Tôi đến bưu điện gửi thư."}, {"zh": "你去银行吗？", "py": "Nǐ qù yínháng ma?", "vi": "Bạn có đến ngân hàng không?"}, {"zh": "对，我也去银行取钱。", "py": "Duì, wǒ yě qù yínháng qǔ qián.", "vi": "Đúng vậy, tôi cũng đến ngân hàng rút tiền."}, {"zh": "你什么时候去北京？", "py": "Nǐ shénme shíhou qù Běijīng?", "vi": "Khi nào bạn đi Bắc Kinh?"}, {"zh": "我明天去北京。", "py": "Wǒ míngtiān qù Běijīng.", "vi": "Ngày mai tôi đi Bắc Kinh."}, {"zh": "好，明天见！", "py": "Hǎo, míngtiān jiàn!", "vi": "Được, ngày mai gặp lại!"}]},
  {"id": 4, "title": "你去哪儿", "py": "Nǐ qù nǎr", "vi": "Bạn đi đâu?", "lines": [{"zh": "今天星期几？", "py": "Jīntiān xīngqī jǐ?", "vi": "Hôm nay là thứ mấy?"}, {"zh": "今天星期三。", "py": "Jīntiān xīngqī sān.", "vi": "Hôm nay là thứ tư."}, {"zh": "你去哪儿？", "py": "Nǐ qù nǎr?", "vi": "Bạn đi đâu?"}, {"zh": "我去学校学习汉语。", "py": "Wǒ qù xuéxiào xuéxí Hànyǔ.", "vi": "Tôi đến trường học tiếng Trung."}, {"zh": "你明天去哪儿？", "py": "Nǐ míngtiān qù nǎr?", "vi": "Ngày mai bạn đi đâu?"}, {"zh": "我明天去天安门。", "py": "Wǒ míngtiān qù Tiān'ānmén.", "vi": "Ngày mai tôi đến Thiên An Môn."}, {"zh": "对不起，我今天不能和你一起去。", "py": "Duìbuqǐ, wǒ jīntiān bù néng hé nǐ yìqǐ qù.", "vi": "Xin lỗi, hôm nay tôi không thể đi cùng bạn."}, {"zh": "没关系。", "py": "Méi guānxi.", "vi": "Không sao."}]},
  {"id": 5, "title": "这是王老师", "py": "Zhè shì Wáng lǎoshī", "vi": "Đây là thầy Vương", "lines": [{"zh": "这是王老师。", "py": "Zhè shì Wáng lǎoshī.", "vi": "Đây là thầy Vương."}, {"zh": "王老师，您好！", "py": "Wáng lǎoshī, nín hǎo!", "vi": "Em chào thầy Vương ạ!"}, {"zh": "你好！请进，请坐！", "py": "Nǐ hǎo! Qǐng jìn, qǐng zuò!", "vi": "Chào em! Mời vào, mời ngồi!"}, {"zh": "请喝茶。", "py": "Qǐng hē chá.", "vi": "Mời uống trà."}, {"zh": "谢谢老师！", "py": "Xièxie lǎoshī!", "vi": "Em cảm ơn thầy!"}, {"zh": "不客气。", "py": "Bú kèqi.", "vi": "Không có gì."}, {"zh": "老师，您工作忙吗？", "py": "Lǎoshī, nín gōngzuò máng ma?", "vi": "Thưa thầy, công việc của thầy có bận không ạ?"}, {"zh": "我工作很忙，但是身体很好。", "py": "Wǒ gōngzuò hěn máng, dànshì shēntǐ hěn hǎo.", "vi": "Công việc của tôi rất bận, nhưng sức khỏe rất tốt."}]},
  {"id": 6, "title": "我学习汉语", "py": "Wǒ xuéxí Hànyǔ", "vi": "Tôi học tiếng Trung", "lines": [{"zh": "请问，您贵姓？", "py": "Qǐngwèn, nín guìxìng?", "vi": "Xin hỏi, quý tính của bạn là gì?"}, {"zh": "我姓王，叫王明。", "py": "Wǒ xìng Wáng, jiào Wáng Míng.", "vi": "Tôi họ Vương, tên là Vương Minh."}, {"zh": "你叫什么名字？", "py": "Nǐ jiào shénme míngzi?", "vi": "Bạn tên là gì?"}, {"zh": "我叫李小红。我是越南人。", "py": "Wǒ jiào Lǐ Xiǎohóng. Wǒ shì Yuènán rén.", "vi": "Tôi tên là Lý Tiểu Hồng. Tôi là người Việt Nam."}, {"zh": "你学习什么？", "py": "Nǐ xuéxí shénme?", "vi": "Bạn học gì?"}, {"zh": "我学习汉语。", "py": "Wǒ xuéxí Hànyǔ.", "vi": "Tôi học tiếng Trung."}, {"zh": "这是谁的书？", "py": "Zhè shì shéi de shū?", "vi": "Đây là sách của ai?"}, {"zh": "这是我的汉语书。", "py": "Zhè shì wǒ de Hànyǔ shū.", "vi": "Đây là sách tiếng Trung của tôi."}, {"zh": "她是我的朋友，我们一起学习汉语。", "py": "Tā shì wǒ de péngyou, wǒmen yìqǐ xuéxí Hànyǔ.", "vi": "Cô ấy là bạn tôi, chúng tôi cùng học tiếng Trung."}]},
  {"id": 7, "title": "你吃什么", "py": "Nǐ chī shénme", "vi": "Bạn ăn gì?", "lines": [{"zh": "中午我们去食堂吃饭。", "py": "Zhōngwǔ wǒmen qù shítáng chī fàn.", "vi": "Buổi trưa chúng tôi đến nhà ăn ăn cơm."}, {"zh": "你吃什么？", "py": "Nǐ chī shénme?", "vi": "Bạn ăn gì?"}, {"zh": "我要一碗米饭、两个鸡蛋和一碗汤。", "py": "Wǒ yào yì wǎn mǐfàn, liǎng ge jīdàn hé yì wǎn tāng.", "vi": "Tôi muốn một bát cơm, hai quả trứng gà và một bát canh."}, {"zh": "你呢？", "py": "Nǐ ne?", "vi": "Còn bạn?"}, {"zh": "我要饺子和面条。", "py": "Wǒ yào jiǎozi hé miàntiáo.", "vi": "Tôi muốn sủi cảo và mì."}, {"zh": "你喝啤酒吗？", "py": "Nǐ hē píjiǔ ma?", "vi": "Bạn có uống bia không?"}, {"zh": "我不喝啤酒，我喝茶。", "py": "Wǒ bù hē píjiǔ, wǒ hē chá.", "vi": "Tôi không uống bia, tôi uống trà."}, {"zh": "好，我们一起吃饭吧！", "py": "Hǎo, wǒmen yìqǐ chī fàn ba!", "vi": "Được, chúng ta cùng ăn cơm nhé!"}]},
  {"id": 8, "title": "苹果一斤多少钱", "py": "Píngguǒ yì jīn duōshao qián", "vi": "Một cân táo bao nhiêu tiền?", "lines": [{"zh": "你好，你买什么？", "py": "Nǐ hǎo, nǐ mǎi shénme?", "vi": "Xin chào, bạn mua gì?"}, {"zh": "我买水果。", "py": "Wǒ mǎi shuǐguǒ.", "vi": "Tôi mua trái cây."}, {"zh": "苹果一斤多少钱？", "py": "Píngguǒ yì jīn duōshao qián?", "vi": "Một cân táo bao nhiêu tiền?"}, {"zh": "八块钱一斤。", "py": "Bā kuài qián yì jīn.", "vi": "Tám tệ một cân."}, {"zh": "太贵了，七块钱吧！", "py": "Tài guì le, qī kuài qián ba!", "vi": "Đắt quá, bảy tệ nhé!"}, {"zh": "好，你要几斤？", "py": "Hǎo, nǐ yào jǐ jīn?", "vi": "Được, bạn muốn mua mấy cân?"}, {"zh": "我要两斤。一共多少钱？", "py": "Wǒ yào liǎng jīn. Yígòng duōshao qián?", "vi": "Tôi muốn hai cân. Tổng cộng bao nhiêu tiền?"}, {"zh": "一共十四块钱。", "py": "Yígòng shísì kuài qián.", "vi": "Tổng cộng mười bốn tệ."}, {"zh": "给你二十块钱。", "py": "Gěi nǐ èrshí kuài qián.", "vi": "Gửi bạn hai mươi tệ."}, {"zh": "找你六块钱。谢谢！", "py": "Zhǎo nǐ liù kuài qián. Xièxie!", "vi": "Trả lại bạn sáu tệ. Cảm ơn!"}]},
  {"id": 9, "title": "我换人民币", "py": "Wǒ huàn rénmínbì", "vi": "Tôi đổi nhân dân tệ", "lines": [{"zh": "今天下午我去银行换钱。", "py": "Jīntiān xiàwǔ wǒ qù yínháng huàn qián.", "vi": "Chiều nay tôi đến ngân hàng đổi tiền."}, {"zh": "小姐，您好！我想换人民币。", "py": "Xiǎojiě, nín hǎo! Wǒ xiǎng huàn rénmínbì.", "vi": "Xin chào cô! Tôi muốn đổi sang nhân dân tệ."}, {"zh": "您换什么钱？", "py": "Nín huàn shénme qián?", "vi": "Quý khách muốn đổi loại tiền nào?"}, {"zh": "我换美元。", "py": "Wǒ huàn měiyuán.", "vi": "Tôi muốn đổi đô la Mỹ."}, {"zh": "您换多少美元？", "py": "Nín huàn duōshao měiyuán?", "vi": "Quý khách muốn đổi bao nhiêu đô la Mỹ?"}, {"zh": "我换一百美元。", "py": "Wǒ huàn yì bǎi měiyuán.", "vi": "Tôi muốn đổi một trăm đô la Mỹ."}, {"zh": "请等一下。", "py": "Qǐng děng yíxià.", "vi": "Xin vui lòng đợi một lát."}, {"zh": "好的，谢谢！", "py": "Hǎo de, xièxie!", "vi": "Được, cảm ơn!"}, {"zh": "不客气。", "py": "Bú kèqi.", "vi": "Không có gì."}]},
  {"id": 10, "title": "他住哪儿", "py": "Tā zhù nǎr", "vi": "Anh ấy sống ở đâu?", "lines": [{"zh": "王老师在办公室吗？", "py": "Wáng lǎoshī zài bàngōngshì ma?", "vi": "Thầy Vương có ở văn phòng không?"}, {"zh": "他不在办公室，在家呢。", "py": "Tā bú zài bàngōngshì, zài jiā ne.", "vi": "Thầy ấy không ở văn phòng, đang ở nhà."}, {"zh": "他住哪儿？", "py": "Tā zhù nǎr?", "vi": "Thầy ấy sống ở đâu?"}, {"zh": "他住在六号楼，三〇二房间。", "py": "Tā zhù zài liù hào lóu, sān líng èr fángjiān.", "vi": "Thầy ấy sống ở tòa nhà số sáu, phòng 302."}, {"zh": "你知道他的电话号码吗？", "py": "Nǐ zhīdào tā de diànhuà hàomǎ ma?", "vi": "Bạn có biết số điện thoại của thầy ấy không?"}, {"zh": "知道，他的手机号码是……", "py": "Zhīdào, tā de shǒujī hàomǎ shì……", "vi": "Biết, số điện thoại di động của thầy ấy là……"}, {"zh": "谢谢你！", "py": "Xièxie nǐ!", "vi": "Cảm ơn bạn!"}, {"zh": "不客气。", "py": "Bú kèqi.", "vi": "Không có gì."}]},
  {"id": 11, "title": "我们都是留学生", "py": "Wǒmen dōu shì liúxuéshēng", "vi": "Chúng tôi đều là du học sinh", "lines": [{"zh": "大家好！我介绍一下。", "py": "Dàjiā hǎo! Wǒ jièshào yíxià.", "vi": "Chào mọi người! Tôi xin giới thiệu một chút."}, {"zh": "这位是王教授，这位是学生李明。", "py": "Zhè wèi shì Wáng jiàoshòu, zhè wèi shì xuésheng Lǐ Míng.", "vi": "Vị này là giáo sư Vương, còn đây là sinh viên Lý Minh."}, {"zh": "李明是中国人。", "py": "Lǐ Míng shì Zhōngguó rén.", "vi": "Lý Minh là người Trung Quốc."}, {"zh": "那两位学生是美国人。", "py": "Nà liǎng wèi xuésheng shì Měiguó rén.", "vi": "Hai sinh viên kia là người Mỹ."}, {"zh": "我是越南人，她也是越南人。", "py": "Wǒ shì Yuènán rén, tā yě shì Yuènán rén.", "vi": "Tôi là người Việt Nam, cô ấy cũng là người Việt Nam."}, {"zh": "我们都是留学生。", "py": "Wǒmen dōu shì liúxuéshēng.", "vi": "Chúng tôi đều là du học sinh."}, {"zh": "欢迎你们来北京学习汉语！", "py": "Huānyíng nǐmen lái Běijīng xuéxí Hànyǔ!", "vi": "Chào mừng các bạn đến Bắc Kinh học tiếng Trung!"}]},
  {"id": 12, "title": "你在哪儿学习汉语", "py": "Nǐ zài nǎr xuéxí Hànyǔ", "vi": "Bạn học tiếng Trung ở đâu?", "lines": [{"zh": "你在哪儿学习汉语？", "py": "Nǐ zài nǎr xuéxí Hànyǔ?", "vi": "Bạn học tiếng Trung ở đâu?"}, {"zh": "我在北京语言大学学习汉语。", "py": "Wǒ zài Běijīng Yǔyán Dàxué xuéxí Hànyǔ.", "vi": "Tôi học tiếng Trung tại Đại học Ngôn ngữ Bắc Kinh."}, {"zh": "你觉得汉语怎么样？", "py": "Nǐ juéde Hànyǔ zěnmeyàng?", "vi": "Bạn cảm thấy tiếng Trung thế nào?"}, {"zh": "我觉得汉语很有意思。", "py": "Wǒ juéde Hànyǔ hěn yǒuyìsi.", "vi": "Tôi thấy tiếng Trung rất thú vị."}, {"zh": "我觉得听和说比较容易，但是读和写比较难。", "py": "Wǒ juéde tīng hé shuō bǐjiào róngyì, dànshì dú hé xiě bǐjiào nán.", "vi": "Tôi cảm thấy nghe và nói tương đối dễ, nhưng đọc và viết tương đối khó."}, {"zh": "我的同屋也学习汉语。", "py": "Wǒ de tóngwū yě xuéxí Hànyǔ.", "vi": "Bạn cùng phòng của tôi cũng học tiếng Trung."}, {"zh": "我们每天一起读书、写汉字、说汉语。", "py": "Wǒmen měitiān yìqǐ dú shū, xiě Hànzì, shuō Hànyǔ.", "vi": "Mỗi ngày chúng tôi cùng đọc sách, viết chữ Hán và nói tiếng Trung."}]},
  {"id": 13, "title": "这是不是中药", "py": "Zhè shì bu shì zhōngyào", "vi": "Đây có phải thuốc Đông y không?", "lines": [{"zh": "这是什么？", "py": "Zhè shì shénme?", "vi": "Đây là cái gì?"}, {"zh": "这是我的箱子。", "py": "Zhè shì wǒ de xiāngzi.", "vi": "Đây là chiếc vali của tôi."}, {"zh": "你的箱子里有什么？", "py": "Nǐ de xiāngzi li yǒu shénme?", "vi": "Trong vali của bạn có gì?"}, {"zh": "有两件衣服、一本书、三支笔和一把雨伞。", "py": "Yǒu liǎng jiàn yīfu, yì běn shū, sān zhī bǐ hé yì bǎ yǔsǎn.", "vi": "Có hai bộ quần áo, một quyển sách, ba cây bút và một chiếc ô."}, {"zh": "这是不是中药？", "py": "Zhè shì bu shì zhōngyào?", "vi": "Đây có phải thuốc Đông y không?"}, {"zh": "不是，这是茶。", "py": "Bú shì, zhè shì chá.", "vi": "Không phải, đây là trà."}, {"zh": "你的箱子重不重？", "py": "Nǐ de xiāngzi zhòng bu zhòng?", "vi": "Vali của bạn có nặng không?"}, {"zh": "不太重，很轻。", "py": "Bú tài zhòng, hěn qīng.", "vi": "Không quá nặng, rất nhẹ."}, {"zh": "这件红衣服是你的吗？", "py": "Zhè jiàn hóng yīfu shì nǐ de ma?", "vi": "Bộ quần áo màu đỏ này là của bạn à?"}, {"zh": "对，那件黑衣服也是我的。", "py": "Duì, nà jiàn hēi yīfu yě shì wǒ de.", "vi": "Đúng vậy, bộ quần áo màu đen kia cũng là của tôi."}]},
  {"id": 14, "title": "你的车是新的还是旧的", "py": "Nǐ de chē shì xīn de háishi jiù de", "vi": "Xe của bạn là mới hay cũ?", "lines": [{"zh": "最近你忙吗？", "py": "Zuìjìn nǐ máng ma?", "vi": "Gần đây bạn có bận không?"}, {"zh": "我不太忙。", "py": "Wǒ bú tài máng.", "vi": "Tôi không bận lắm."}, {"zh": "今天下午我们去喝咖啡吧！", "py": "Jīntiān xiàwǔ wǒmen qù hē kāfēi ba!", "vi": "Chiều nay chúng ta đi uống cà phê nhé!"}, {"zh": "好啊！我们怎么去？", "py": "Hǎo a! Wǒmen zěnme qù?", "vi": "Được đó! Chúng ta đi bằng gì?"}, {"zh": "我们骑自行车去吧。", "py": "Wǒmen qí zìxíngchē qù ba.", "vi": "Chúng ta đi xe đạp nhé."}, {"zh": "你的自行车是新的还是旧的？", "py": "Nǐ de zìxíngchē shì xīn de háishi jiù de?", "vi": "Xe đạp của bạn là xe mới hay xe cũ?"}, {"zh": "我的自行车是新的。", "py": "Wǒ de zìxíngchē shì xīn de.", "vi": "Xe đạp của tôi là xe mới."}, {"zh": "是什么颜色的？", "py": "Shì shénme yánsè de?", "vi": "Xe màu gì?"}, {"zh": "是蓝色的。", "py": "Shì lánsè de.", "vi": "Màu xanh dương."}, {"zh": "那辆红色的摩托车是谁的？", "py": "Nà liàng hóngsè de mótuōchē shì shéi de?", "vi": "Chiếc xe máy màu đỏ kia là của ai?"}, {"zh": "那是我哥哥的摩托车。", "py": "Nà shì wǒ gēge de mótuōchē.", "vi": "Đó là xe máy của anh trai tôi."}, {"zh": "如果下雨，我们就坐出租车去吧。", "py": "Rúguǒ xiàyǔ, wǒmen jiù zuò chūzūchē qù ba.", "vi": "Nếu trời mưa, chúng ta đi taxi nhé."}]},
];

const RD = {
  cur: null, mode: "read", diff: "easy", ignore: true,
  startedAt: 0, timer: null,
};

const PUNCT_RE = /[\s\p{P}\p{S}]/u;

// Tách ký tự để so sánh (bỏ dấu câu và khoảng trắng nếu được chọn)
function tokensOf(s, ignore) {
  const out = [];
  let pos = 0;
  for (const ch of s) {
    if (!(ignore && PUNCT_RE.test(ch))) out.push({ ch, pos });
    pos += ch.length;
  }
  return out;
}

// LCS: tìm các cặp ký tự giống nhau theo đúng thứ tự
function lcsPairs(a, b) {
  const n = a.length, m = b.length, W = m + 1;
  const dp = new Uint32Array((n + 1) * (m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i * W + j] = a[i].ch === b[j].ch
        ? dp[(i + 1) * W + j + 1] + 1
        : Math.max(dp[(i + 1) * W + j], dp[i * W + j + 1]);
    }
  }
  const pairs = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i].ch === b[j].ch) { pairs.push([i, j]); i++; j++; }
    else if (dp[(i + 1) * W + j] >= dp[i * W + j + 1]) i++;
    else j++;
  }
  return pairs;
}

// Căn chỉnh: giữa hai cặp giống nhau, phần lệch được ghép thành "sai";
// phần còn thừa của bài gốc là "thiếu", của bài gõ là "thừa".
// Nhờ vậy thiếu một chữ không làm sai toàn bộ các chữ phía sau.
function alignTexts(orig, user, ignore) {
  const A = tokensOf(orig, ignore), B = tokensOf(user, ignore);
  const stA = new Array(A.length).fill("missing");
  const stB = new Array(B.length).fill("extra");
  let i = 0, j = 0;
  const gap = (ai, bj) => {
    const k = Math.min(ai - i, bj - j);
    for (let t = 0; t < k; t++) { stA[i + t] = "wrong"; stB[j + t] = "wrong"; }
  };
  for (const [ai, bj] of lcsPairs(A, B)) {
    gap(ai, bj);
    stA[ai] = "ok"; stB[bj] = "ok";
    i = ai + 1; j = bj + 1;
  }
  gap(A.length, B.length);

  const count = (arr, v) => arr.filter(x => x === v).length;
  return {
    total: A.length,
    ok: count(stA, "ok"),
    wrong: count(stA, "wrong"),
    missing: count(stA, "missing"),
    extra: count(stB, "extra"),
    A, stA, B, stB,
  };
}

function escHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Vẽ lại văn bản, tô màu theo trạng thái từng ký tự
function paintText(text, toks, st) {
  const map = new Map();
  toks.forEach((t, k) => map.set(t.pos, st[k]));
  let html = "", pos = 0;
  for (const ch of text) {
    const s = map.get(pos);
    const e = escHtml(ch);
    html += s ? `<span class="d-${s}">${e}</span>` : e;
    pos += ch.length;
  }
  return html;
}

function fmtTime(ms) {
  const secs = Math.floor(ms / 1000);
  return `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
}

function speakZh(text, rate = 0.85) {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN";
  u.rate = rate;
  speechSynthesis.speak(u);
}

// ----- Màn hình danh sách và bài -----
function rdShowList() {
  $("rdList").hidden = false;
  $("rdLesson").hidden = true;
  const grid = $("rdGrid");
  grid.innerHTML = "";
  READING.forEach(L => {
    const b = document.createElement("button");
    b.className = "rd-card";
    b.innerHTML = `<span class="rd-no">Bài ${L.id}</span><span class="rd-zh-title">${escHtml(L.title)}</span><span class="rd-py">${escHtml(L.py)}</span><span class="rd-vi">${escHtml(L.vi)}</span><span class="rd-count">${L.lines.length} câu</span>`;
    b.onclick = () => rdOpen(L.id);
    grid.appendChild(b);
  });
}

function rdOpen(id) {
  RD.cur = READING.find(L => L.id === id);
  $("rdList").hidden = true;
  $("rdLesson").hidden = false;
  $("rdTitle").innerHTML = `Bài ${RD.cur.id} · ${escHtml(RD.cur.title)}<small>${escHtml(RD.cur.py)}</small>`;
  rdSetMode("read");
  renderSentences();
  resetTyping();
}

function renderSentences() {
  const box = $("rdSentences");
  box.innerHTML = "";
  RD.cur.lines.forEach(l => {
    const div = document.createElement("div");
    div.className = "rd-line";
    div.innerHTML = `<div class="rd-line-top"><span class="rd-zh">${escHtml(l.zh)}</span><button class="speak" aria-label="Nghe câu này">🔊</button></div><div class="rd-py">${escHtml(l.py)}</div><div class="rd-vi">${escHtml(l.vi)}</div>`;
    div.querySelector(".speak").onclick = () => speakZh(l.zh);
    box.appendChild(div);
  });
  applyToggles();
}

function applyToggles() {
  $("rdSentences").classList.toggle("no-py", !$("showPy").checked);
  $("rdSentences").classList.toggle("no-vi", !$("showVi").checked);
}

function rdPlayAll() {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  RD.cur.lines.forEach(l => {
    const u = new SpeechSynthesisUtterance(l.zh);
    u.lang = "zh-CN";
    u.rate = 0.85;
    speechSynthesis.speak(u);
  });
}

function rdSetMode(m) {
  RD.mode = m;
  $("rdModeRead").classList.toggle("on", m === "read");
  $("rdModeType").classList.toggle("on", m === "type");
  $("rdReadPane").hidden = m !== "read";
  $("rdTypePane").hidden = m !== "type";
  if (m === "type") renderRef();
}

function renderRef() {
  const box = $("rdRef");
  box.innerHTML = "";
  RD.cur.lines.forEach(l => {
    const div = document.createElement("div");
    div.className = "rd-ref-line";
    let html = "";
    if (RD.diff === "easy") html += `<div class="rd-zh">${escHtml(l.zh)}</div><div class="rd-py">${escHtml(l.py)}</div>`;
    if (RD.diff === "medium") html += `<div class="rd-py">${escHtml(l.py)}</div>`;
    html += `<div class="rd-vi">${escHtml(l.vi)}</div>`;
    div.innerHTML = html;
    box.appendChild(div);
  });
  document.querySelectorAll("[data-diff]").forEach(b => b.classList.toggle("on", b.dataset.diff === RD.diff));
}

function resetTyping() {
  clearInterval(RD.timer);
  RD.startedAt = 0;
  $("rdInput").value = "";
  $("rdTimer").textContent = "00:00";
  $("rdResult").hidden = true;
  $("rdFinish").disabled = false;
}

function startTimerOnce() {
  if (RD.startedAt) return;
  RD.startedAt = Date.now();
  RD.timer = setInterval(() => { $("rdTimer").textContent = fmtTime(Date.now() - RD.startedAt); }, 500);
}

function finishTyping() {
  const user = $("rdInput").value;
  if (!user.trim()) {
    $("rdResult").hidden = false;
    $("rdResult").innerHTML = `<div class="rd-note">Bạn chưa gõ gì. Hãy gõ lại bài khóa rồi bấm Hoàn thành.</div>`;
    return;
  }
  clearInterval(RD.timer);
  const elapsed = RD.startedAt ? Date.now() - RD.startedAt : 0;
  $("rdTimer").textContent = fmtTime(elapsed);

  const orig = RD.cur.lines.map(l => l.zh).join("\n");
  const r = alignTexts(orig, user, RD.ignore);
  const pct = r.total ? Math.round(r.ok / r.total * 100) : 0;

  const box = $("rdResult");
  box.hidden = false;
  box.innerHTML = `
    <div class="statgrid">
      <div><b>${pct}%</b>Chính xác</div>
      <div><b>${r.ok}</b>Đúng</div>
      <div><b>${r.wrong}</b>Sai</div>
      <div><b>${r.missing}</b>Thiếu</div>
      <div><b>${r.extra}</b>Thừa</div>
      <div><b>${fmtTime(elapsed)}</b>Thời gian</div>
    </div>
    <div class="rd-legend"><span class="d-ok">Đúng</span><span class="d-wrong">Sai</span><span class="d-missing">Thiếu</span><span class="d-extra">Thừa</span></div>
    <div class="lbl">Bài khóa gốc</div>
    <div class="rd-diff">${paintText(orig, r.A, r.stA)}</div>
    <div class="lbl">Bạn đã gõ</div>
    <div class="rd-diff">${paintText(user, r.B, r.stB)}</div>
    <div class="rd-note">Đây chỉ là kết quả đối chiếu ký tự với nguyên văn bài khóa. Nó không phải đánh giá toàn diện khả năng dịch hoặc hiểu tiếng Trung của bạn.</div>`;
  $("rdFinish").disabled = true;
}

// ----- Sự kiện -----
$("rdBack").onclick = rdShowList;
$("rdModeRead").onclick = () => rdSetMode("read");
$("rdModeType").onclick = () => { rdSetMode("type"); resetTyping(); };
$("rdPlayAll").onclick = rdPlayAll;
$("showPy").onchange = applyToggles;
$("showVi").onchange = applyToggles;
document.querySelectorAll("[data-diff]").forEach(b => {
  b.onclick = () => { RD.diff = b.dataset.diff; renderRef(); };
});
$("ignorePunct").onchange = () => { RD.ignore = $("ignorePunct").checked; };
$("rdInput").addEventListener("input", startTimerOnce);
$("rdFinish").onclick = finishTyping;
$("rdRetry").onclick = () => { resetTyping(); $("rdInput").focus(); };

// ===== Slogan ngẫu nhiên (đổi mỗi lần mở hoặc tải lại trang) =====
const SLOGANS = [
  ["慢慢来", "Take your time."],
  ["每天进步一点点", "A little better every day."],
  ["不着急", "No rush."],
  ["相信自己", "Believe in yourself."],
  ["享受过程", "Enjoy the process."],
  ["学习是一种快乐", "Learning is a joy."],
  ["今天也是新的一天", "Today is a new day."],
  ["一步一步来", "One step at a time."],
  ["保持好奇", "Stay curious."],
  ["做最好的自己", "Be the best version of yourself."],
];
const SLOGAN_KEY = "hanzi-daily-last-slogan";

function pickSlogan() {
  let last = -1;
  try { last = +localStorage.getItem(SLOGAN_KEY); } catch (e) {}
  let idx;
  do { idx = Math.floor(Math.random() * SLOGANS.length); }
  while (SLOGANS.length > 1 && idx === last);
  try { localStorage.setItem(SLOGAN_KEY, String(idx)); } catch (e) {}
  return idx;
}

// Chọn một lần khi trang tải, giữ nguyên trong suốt phiên
const SLOGAN_IDX = pickSlogan();
const sloganEl = $("slogan");
sloganEl.textContent = `${SLOGANS[SLOGAN_IDX][0]} · ${SLOGANS[SLOGAN_IDX][1]}`;
sloganEl.title = SLOGANS[SLOGAN_IDX][0];

// ===== Feedback: gửi tới dịch vụ nhận dữ liệu thật (Formspree) =====
// Thay YOUR_FORM_ID bằng mã form của bạn (xem hướng dẫn trong README).
const FEEDBACK_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
const FB_TYPES = ["Bug Report", "Feature Request", "UI/UX", "Learning Content", "Other"];
const FB = { type: "", rating: 0, busy: false };

function fbStatus(msg, kind = "") {
  const el = $("fbStatus");
  el.textContent = msg;
  el.className = "fb-status " + kind;
}

function fbRenderTypes() {
  const box = $("fbTypes");
  box.innerHTML = "";
  FB_TYPES.forEach(t => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fb-chip" + (FB.type === t ? " on" : "");
    b.textContent = t;
    b.onclick = () => { FB.type = t; fbRenderTypes(); };
    box.appendChild(b);
  });
}

function fbRenderStars() {
  const box = $("fbStars");
  box.innerHTML = "";
  for (let n = 1; n <= 5; n++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fb-star" + (n <= FB.rating ? " on" : "");
    b.setAttribute("aria-label", `${n} sao`);
    b.textContent = "★";
    b.onclick = () => { FB.rating = n; fbRenderStars(); };
    box.appendChild(b);
  }
}

function fbOpen() {
  $("fbOverlay").hidden = false;
  fbRenderTypes();
  fbRenderStars();
  setTimeout(() => $("fbMessage").focus(), 50);
}

function fbClose() {
  if (FB.busy) return;
  $("fbOverlay").hidden = true;
  fbStatus("");
}

async function fbSubmit(e) {
  e.preventDefault();
  if (FB.busy) return;
  const message = $("fbMessage").value.trim();
  if (!FB.type) return fbStatus("Hãy chọn loại phản hồi.", "err");
  if (message.length < 5) return fbStatus("Nội dung cần ít nhất 5 ký tự.", "err");
  if (FEEDBACK_ENDPOINT.includes("YOUR_FORM_ID")) {
    return fbStatus("Chưa kết nối dịch vụ nhận phản hồi. Vui lòng thử lại sau.", "err");
  }

  FB.busy = true;
  $("fbSubmit").disabled = true;
  fbStatus("Đang gửi…");
  const payload = {
    type: FB.type,
    rating: FB.rating || "Không đánh giá",
    message,
    page: location.href,
    sent_at: new Date().toISOString(),
  };
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    const res = await fetch(FEEDBACK_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error("HTTP " + res.status);
    // Chỉ báo thành công khi dịch vụ đã xác nhận nhận dữ liệu
    fbStatus("✓ Cảm ơn bạn! Phản hồi đã được gửi thành công.", "ok");
    $("fbMessage").value = "";
    FB.type = ""; FB.rating = 0;
    setTimeout(() => { fbClose(); }, 2200);
  } catch (err) {
    fbStatus("Gửi chưa thành công. Vui lòng kiểm tra mạng và thử lại.", "err");
  } finally {
    FB.busy = false;
    $("fbSubmit").disabled = false;
  }
}

$("fbOpen").onclick = fbOpen;
$("fbClose").onclick = fbClose;
$("fbOverlay").addEventListener("click", e => { if (e.target.id === "fbOverlay") fbClose(); });
$("fbForm").addEventListener("submit", fbSubmit);
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("fbOverlay").hidden) fbClose(); });

// ===== Mistake Notebook =====
function nbSorted() {
  return TP_WRONG.slice().sort((a, b) => b.count - a.count || b.last - a.last);
}

function nbOpen() {
  $("setup").hidden = true;
  $("round").hidden = true;
  $("done").hidden = true;
  $("nbPanel").hidden = false;
  nbRender();
}

function nbRender() {
  const list = nbSorted();
  $("nbSub").textContent = list.length
    ? `${list.length} từ đã từng trả lời sai, sắp xếp theo số lần sai.`
    : "Chưa có từ nào. Khi bạn trả lời sai, từ sẽ được tự động lưu vào đây.";
  $("nbPractice").disabled = list.length === 0;
  const box = $("nbList");
  box.innerHTML = "";
  list.forEach(w => {
    const row = document.createElement("div");
    row.className = "nb-row";
    row.innerHTML = `<div class="nb-main"><div class="nb-h">${escHtml(w.h)}</div><div class="nb-meta">${escHtml(w.p)} · ${escHtml(w.mean)}</div></div><span class="nb-count">Sai ${w.count} lần</span><button class="nb-known">✓ Đã thuộc</button>`;
    row.querySelector(".nb-known").onclick = () => nbMarkKnown(w.key);
    box.appendChild(row);
  });
}

// Đánh dấu đã thuộc: gỡ khỏi sổ; với chữ đơn thì đồng bộ sang thẻ chữ
function nbMarkKnown(key) {
  const w = TP_WRONG.find(x => x.key === key);
  if (w && w.type === "char") {
    known.add(key.slice(1)); // "c3-5" -> "3-5", đúng khoá của thẻ chữ
    saveKnown();
  }
  removeWrong(key);
  nbRender();
  renderSetup();
}

$("nbBack").onclick = resetToSetup;
$("nbPractice").onclick = () => startItems(nbSorted());

// ===== Hoa đào rơi =====
(function spawnPetals() {
  const layer = document.getElementById("sakura");
  const N = window.matchMedia("(max-width: 520px)").matches ? 14 : 24;
  for (let i = 0; i < N; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.style.setProperty("--x", (Math.random() * 100) + "vw");
    p.style.setProperty("--s", (10 + Math.random() * 10) + "px");
    p.style.setProperty("--dur", (9 + Math.random() * 10) + "s");
    p.style.setProperty("--delay", (-Math.random() * 16) + "s");
    p.style.setProperty("--sway", (30 + Math.random() * 60) + "px");
    p.style.setProperty("--rot", (180 + Math.random() * 360) + "deg");
    p.style.setProperty("--op", String(0.55 + Math.random() * 0.4));
    layer.appendChild(p);
  }
})();


// ===== Vuốt thẻ: sang phải = thuộc (⭐), sang trái = chưa thuộc, cần coi lại =====
function starBurst() {
  const host = $("scene");
  if (!host) return;
  for (let i = 0; i < 9; i++) {
    const st = document.createElement("span");
    st.className = "star-fx";
    st.textContent = "⭐";
    st.style.setProperty("--dx", (Math.random() * 90 - 45) + "px");
    st.style.fontSize = (18 + Math.random() * 16) + "px";
    st.style.animationDelay = (Math.random() * 0.25) + "s";
    host.appendChild(st);
    setTimeout(() => st.remove(), 1600);
  }
}

(function swipeInit() {
  const scene = $("scene");
  const card = $("card");
  const hintR = $("hintR");
  const hintL = $("hintL");
  const THRESH = 110;
  let startX = 0, dx = 0, dragging = false, moved = false;

  function updateHints(v) {
    hintR.style.opacity = v > 40 ? Math.min(1, (v - 40) / 60) : 0;
    hintL.style.opacity = v < -40 ? Math.min(1, (-v - 40) / 60) : 0;
  }
  function hideHints() { hintR.style.opacity = 0; hintL.style.opacity = 0; }

  function flyOut(dir) {
    const d = deck[idx];
    if (!d) return;
    scene.style.transition = "transform .3s ease, opacity .3s";
    scene.style.transform = `translateX(${dir * window.innerWidth}px) rotate(${dir * 24}deg)`;
    scene.style.opacity = "0";
    if (dir > 0) known.add(d.key); else known.delete(d.key);
    saveKnown();
    setTimeout(() => {
      scene.style.transition = "none";
      scene.style.transform = "";
      scene.style.opacity = "1";
      hideHints();
      if (mode === "todo" && dir > 0) {
        deck.splice(idx, 1);
        if (idx >= deck.length) idx = 0;
      } else if (deck.length) {
        idx = (idx + 1) % deck.length;
      }
      setFlipped(false);
      render();
      if (dir > 0) starBurst();
    }, 320);
  }

  scene.style.touchAction = "pan-y";
  scene.addEventListener("pointerdown", e => {
    dragging = true; moved = false; startX = e.clientX; dx = 0;
    scene.style.transition = "none";
  });
  window.addEventListener("pointermove", e => {
    if (!dragging) return;
    dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    scene.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`;
    updateHints(dx);
  });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    if (dx > THRESH) flyOut(1);
    else if (dx < -THRESH) flyOut(-1);
    else {
      scene.style.transition = "transform .3s ease";
      scene.style.transform = "";
      hideHints();
    }
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  // Kéo đủ xa thì không coi là bấm để lật thẻ
  card.addEventListener("click", e => {
    if (moved) { e.stopImmediatePropagation(); e.preventDefault(); moved = false; }
  }, true);
})();
