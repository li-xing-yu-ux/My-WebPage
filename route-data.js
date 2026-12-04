// Shared by the homepage preview and the route detail page.
window.NIGHT_ROUTES = {
    photo: {
        label: 'PHOTOGRAPHY', chinese: '摄影夜游', action: 'PHOTO',
        title: 'FROM SUNSET TO NEON.',
        intro: 'Four stops, four frames. Tell the story of Changsha after dark.',
        translation: '四个地点，四张照片，拍出你眼里长沙入夜的过程。',
        stops: [
            { time: '18:30', place: 'XIANGJIANG RIVERSIDE', chinese: '湘江风光带', task: 'Start wide. Frame the river, the skyline and a little of the evening sky.', translation: '第一张拍远景，把湘江、天际线和一小片傍晚的天空收进画面。' },
            { time: '19:30', place: 'DU FU PAVILION', chinese: '杜甫江阁', task: 'Turn toward the water. Catch the pavilion and its reflection in one frame.', translation: '把镜头转向水面，让江阁和它的倒影在一张照片里相遇。' },
            { time: '20:30', place: 'XIHU ROAD', chinese: '西湖路', task: 'Find a patch of streetlight. Frame the edge where light meets shadow.', translation: '找一处路灯照亮的角落，拍下光影交接的线条。' },
            { time: '21:30', place: 'HUANGXING SOUTH ROAD', chinese: '黄兴南路步行街', task: 'Let the crowd blur beneath a bright sign. Make movement your final frame.', translation: '找一块明亮的招牌，让走过的人群在镜头里微微拖影，用流动感收尾。' }
        ]
    },
    music: {
        label: 'MUSIC', chinese: '音乐夜游', action: 'MUSIC',
        title: 'THE CITY IS YOUR MIXTAPE.',
        intro: 'Start by Houhu Lake at dusk, listen for live music and end the night with a song from the record wall.',
        translation: '从后湖的晚霞出发，沿湖听一段现场，最后挑一首唱片里的歌收尾。',
        stops: [
            { time: '18:30', place: 'LAKESIDE LISTENING', chinese: '湖畔听歌', task: 'Find a spot by Houhu Lake. Watch the last light fade and listen for live music in the evening breeze.', translation: '在后湖边找个位置坐下，吹晚风看晚霞，听听岸边传来的现场歌声。' },
            { time: '19:30', place: 'HOUHU STREET MUSIC', chinese: '后湖街头音乐', task: 'Listen for a guitar as you pass the lakeside lawn. If you find an open mic, stop for a song.', translation: '经过湖边草坪时，留意有没有吉他声。如果遇到开放麦，就停下来听完一首歌。' },
            { time: '20:30', place: 'SLOW DOWN', chinese: '减速慢行', task: 'Take a breather at Slow Down. Share one sound or moment from tonight you’d like to remember.', translation: '在「减速慢行」歇歇脚，聊聊今晚听到的声音，记下最喜欢的一刻。' },
            { time: '22:30', place: 'HOUHU BB BAR', chinese: '后湖 BB Bar', task: 'Pick a cover from the record wall. Choose a song from that album as tonight’s closing track.', translation: '从唱片墙上选一张喜欢的封面，再挑一首专辑里的歌，为今晚收尾。' }
        ]
    },
    food: {
        label: 'LOCAL BITES', chinese: '长沙寻味', action: 'FOOD',
        title: 'ONE BITE AT A TIME.',
        intro: 'Start with crisp, freshly fried bites, then make your way to a late-night plate of spicy crayfish.',
        translation: '从现炸的酥脆小吃开场，最后用一盘鲜辣小龙虾收尾。',
        stops: [
            { time: '18:30', place: 'STINKY TOFU', chinese: '臭豆腐', task: 'Fresh from the fryer, crisp outside and soft within. The first bite releases a burst of savoury, spicy broth.', translation: '现炸外皮焦脆，内里软嫩，灌满鲜辣汤汁，一口爆汁。' },
            { time: '19:30', place: 'SUGAR-GLAZED RICE CAKES', chinese: '糖油粑粑', task: 'Crisp outside and chewy inside, with a syrup glaze that is sweet without being cloying. Best eaten hot.', translation: '现炸出锅，外脆里糯，裹满糖浆，甜而不腻，趁热吃最佳。' },
            { time: '20:30', place: 'SAUCE-CURED DUCK', chinese: '酱板鸭', task: 'Rich and savoury, with firm, chewy meat that grows more flavourful with every bite.', translation: '酱香浓郁，肉质紧实有嚼劲，越嚼越香。' },
            { time: '21:30', place: 'SPICY CRAYFISH', chinese: '小龙虾', task: 'Boldly seasoned, with fragrant perilla and firm, springy crayfish meat.', translation: '口味偏重，紫苏是灵魂，虾肉紧实 Q 弹。' }
        ]
    },
    play: {
        label: 'CITY PLAY', chinese: '城市探索', action: 'CITY',
        title: 'FOLLOW YOUR CURIOSITY.',
        intro: 'Pick a turn, spot a clue and turn an evening walk into a little city game.',
        translation: '选一个转角，找一条线索，把今晚的散步变成城市小游戏。',
        stops: [
            { time: '18:30', place: 'WUYI SQUARE', chinese: '五一广场', task: 'Pick a colour from a sign. It is your clue for the rest of the night.', translation: '从广场的招牌上选一种颜色，它就是你今晚一路要找的线索。' },
            { time: '19:30', place: 'HUANGXING SOUTH ROAD', chinese: '黄兴南路步行街', task: 'Find your colour on three different things. Shop signs only count once.', translation: '在三样不同的东西上找到你的颜色。招牌只能算一次，剩下两样要仔细找。' },
            { time: '20:30', place: 'DUZHENG STREET', chinese: '都正街', task: 'Find a doorway you would usually walk past. Sketch one detail in ten seconds.', translation: '找一扇平时会路过的门，用十秒画下门上的一个细节。' },
            { time: '21:30', place: 'AROUND TIANXIN PAVILION', chinese: '天心阁周边街巷', task: 'Find your colour one last time along the surrounding streets. Name your route after your favourite discovery.', translation: '沿天心阁周边街巷再找一次你的颜色，用最喜欢的发现给这条路线起名。' }
        ]
    }
};

// Photos and related links, shared by repeated stops.
window.NIGHT_PLACES = {
    'XIANGJIANG RIVERSIDE': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796284891/%E6%B9%98%E6%B1%9F%E9%A3%8E%E5%85%89.webp',
        caption: 'Xiangjiang riverfront at night / 湘江两岸夜景',
        source: 'https://www.xiaohongshu.com/explore/6aca44d9000000001b01e51a?xsec_token=ABJA0uaQvcO4MZVFHxvDr9bVtQZ2S4o7uS4jAxkrYjbq4=&xsec_source=pc_search&source=unknown', credit: '小红书'
    },
    'DU FU PAVILION': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796284927/%E6%9D%9C%E7%94%AB%E6%B1%9F%E9%98%81.webp',
        caption: 'Du Fu Pavilion / 杜甫江阁',
        source: 'https://www.hunantoday.cn/news/xhn/202508/30128612.html', credit: '新湖南 · 徐行'
    },
    'XIHU ROAD': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796284906/%E8%A5%BF%E6%B9%96%E8%B7%AF2.webp',
        caption: 'Xihu Road after dark / 西湖路夜景',
        source: 'https://www.xiaohongshu.com/explore/6a547b3b00000000080314cf?xsec_token=AB6SU39Wk2VAb7O6IpzXLkfat1fXz310vnAETErEAcIW8=&xsec_source=pc_search&source=unknown', credit: '小红书'
    },
    'HUANGXING SOUTH ROAD': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796284920/%E9%BB%84%E5%85%B4%E6%AD%A5%E8%A1%8C%E8%A1%97.webp',
        caption: 'Huangxing South Road pedestrian street / 黄兴南路步行街',
        source: 'https://www.xiaohongshu.com/explore/69e0a63f000000001a0240f0?xsec_token=ABxDhF98OTBBSWlJ97YQGTKQzbyeOQHxUUMegRaPDl3_E=&xsec_source=pc_search&source=unknown', credit: '小红书'
    },
    'TAIPING OLD STREET': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796287604/%E5%A4%AA%E5%B9%B3%E8%A1%97.webp',
        caption: 'Taiping Old Street / 太平老街',
        source: 'https://www.xiaohongshu.com/explore/6b0b90ff000000002501ef4d?xsec_token=ABIA4QvGbFsk1dSOc9snI3lLFELOFArcMgxCkfK0YpIeQ=&xsec_source=pc_search&source=unknown', credit: '小红书'
    },
    'LAKESIDE LISTENING': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796290294/%E9%9F%B3%E4%B9%901.webp',
        caption: 'Houhu Lake at dusk / 后湖湖畔晚霞',
        source: 'https://www.xiaohongshu.com/explore/6b0fc015000000002c0346f7?xsec_token=AB-mG2dGzq_Ksd7Num6C4JUWGoXCgA4KB5i5mKui2OwI8=&xsec_source=pc_search', credit: '小红书'
    },
    'HOUHU STREET MUSIC': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796290343/%E5%90%8E%E6%B9%96%E8%A1%97%E5%A4%B4%E9%9F%B3%E4%B9%90.webp',
        caption: 'Lakeside street performance at Houhu / 后湖湖边的街头演出',
        source: 'https://www.xiaohongshu.com/explore/69ecc9a30000000036019012?xsec_token=ABd_pAY-dJPQtc0aR9u9TEYmtOIjHEB-wJO3kp5NdPaMc=&xsec_source=pc_search', credit: '小红书'
    },
    'SLOW DOWN': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796290307/%E9%9F%B3%E4%B9%903.webp',
        caption: 'The illuminated Slow Down sign / 减速慢行的灯牌',
        source: 'https://www.xiaohongshu.com/explore/6952570e000000001e014309?xsec_token=ABWAfl8RecKG2LncM04_5wqfl_scDZQrbk2ntN8saV9n0=&xsec_source=pc_search', credit: '小红书'
    },
    'HOUHU BB BAR': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796290363/%E5%90%8E%E6%B9%96bb_bar.webp',
        caption: 'The record wall at Houhu BB Bar / 后湖 BB Bar 的唱片墙',
        source: 'https://www.xiaohongshu.com/explore/6adcbaee000000002c016bb4?xsec_token=ABVkF296HjzBzudxerGdN3xH0GHE0_Bj8zPz5pjfWrv-4=&xsec_source=pc_search&source=unknown', credit: '小红书'
    },
    'WUYI SQUARE': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796287027/%E4%BA%94%E4%B8%80%E5%B9%BF%E5%9C%BA.webp',
        caption: 'Wuyi Square / 五一广场',
        source: 'https://www.xiaohongshu.com/explore/6a1c29eb0000000035031138?xsec_token=AB848CQCh302oEyU1GyZXDet_sdyONUcVvfe4iVYLHn0s=&xsec_source=pc_search&source=unknown', credit: '小红书'
    },
    'STINKY TOFU': {
        image: 'img/1040g2sg327gpidhange05pmqnnh7ebsp1sjbm4o.webp',
        caption: 'Crisp stinky tofu in chilli broth / 鲜辣汤汁里的臭豆腐',
        source: 'https://www.ihchina.cn/Article/Index/detail?id=23593',
        linkLabel: 'FOOD GUIDE', credit: '中国非物质文化遗产网'
    },
    'SUGAR-GLAZED RICE CAKES': {
        image: 'img/1040g3k83262jfp0k4a705qbtcv2ocv85ct48k28.webp',
        caption: 'Sugar-glazed sticky rice cakes / 裹着糖浆的糖油粑粑',
        source: 'https://www.hunan.gov.cn/hnszf/jxxx/hxwh/cwd/201711/t20171111_4685383.html',
        linkLabel: 'FOOD GUIDE', credit: '湖南省人民政府门户网站'
    },
    'SAUCE-CURED DUCK': {
        image: 'img/1040g3qo323cdkceimu705npndcmgbp4hjhr90vo.webp',
        caption: 'Hunan jiangban duck / 湖南酱板鸭',
        source: 'https://www.hunan.gov.cn/jxxx/hxwh/cwd/201711/t20171111_4685449.html',
        linkLabel: 'FOOD GUIDE', credit: '湖南省人民政府门户网站'
    },
    'SPICY CRAYFISH': {
        image: 'img/1040g3r0321dd39927a0048lregp5anumcs7518g.webp',
        caption: 'Changsha-style spicy crayfish / 长沙口味小龙虾',
        source: 'https://www.hunan.gov.cn/hnszf/jxxx/hxwh/cwd/201711/t20171111_4685446.html',
        linkLabel: 'FOOD GUIDE', credit: '湖南省人民政府门户网站'
    },
    'DUZHENG STREET': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796310874/%E9%83%BD%E6%AD%A3%E8%A1%97.webp',
        caption: 'Duzheng Street / 都正街',
        source: 'https://hk.trip.com/travel-guide/attraction/changsha/duzheng-street-56809921/', credit: 'Trip.com'
    },
    'AROUND TIANXIN PAVILION': {
        image: 'https://res.cloudinary.com/zwdcilnn/image/upload/v1796310865/%E5%A4%A9%E5%BF%83%E9%98%81.webp',
        caption: 'Tianxin Pavilion / 天心阁',
        source: 'https://travel.ifeng.com/c/81vG8pAGs0B', credit: '凤凰网'
    }
};