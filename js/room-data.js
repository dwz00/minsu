const ROOM_DATA = {
    '田园大床房': {
        price: 399,
        size: '25平方米',
        bed: '1.8米大床',
        view: '花园景观',
        maxGuests: 2,
        amenities: ['独立卫浴', '空调', 'WiFi', '电视', '迷你吧', '吹风机', '拖鞋'],
        description: '温馨舒适的田园风格大床房，窗外即是精心打理的花园，让您在花香中入眠。房间采用原木色装修，搭配棉麻布艺软装，营造出自然质朴的居住氛围。',
        detailDesc: '这间客房位于民宿二楼南侧，拥有最佳的采光和花园景观。房间内配备了一张1.8米x2米的舒适大床，采用高品质乳胶床垫，确保您拥有优质的睡眠体验。独立卫浴间干湿分离，配备了全套洗护用品。房间内还设有休闲躺椅和茶几，您可以在午后泡一杯茶，欣赏窗外的花园景色。',
        images: {
            room: { bg: 'url(images/房间1.jpg) center/cover',label: '房间全景' },
            bed: { bg: 'url(images/房间1床.jpg) center/cover', label: '床铺细节' },
            bathroom: { bg: 'url(images/房间1卫生间.jpg) center/cover', label: '卫生间' },
            other: [
                { bg: 'url(images/房间1休闲区.jpg) center/cover', label: '休闲区' },
                { bg: 'url(images/房间1窗外景色.jpg) center/cover', label: '窗外景色' },
                { bg: 'url(images/公共厨房.jpg) center/cover', label: '公共厨房' }
            ]
        }
    },
    '山景双床房': {
        price: 499,
        size: '30平方米',
        bed: '1.2米双床',
        view: '山景阳台',
        maxGuests: 2,
        amenities: ['独立卫浴', '空调', 'WiFi', '电视', '茶具套装', '阳台桌椅', '吹风机'],
        description: '宽敞明亮的双床房，配有观景阳台，远眺青山绿水，心旷神怡。清晨在阳台上呼吸新鲜空气，看云雾缭绕的山峦。',
        detailDesc: '这间客房位于民宿三楼，拥有独立的观景阳台，是欣赏山景的最佳位置。房间配备了两张1.2米x2米的标准单人床，适合朋友或同事结伴出行。阳台上设有藤编桌椅，您可以在这里享用早餐或下午茶，感受山风轻拂。卫浴间配备了恒温花洒和品牌洗护用品。',
        images: {
            room: { bg: 'url(images/房间2.jpg) center/cover', label: '房间全景' },
            bed: { bg: 'url(images/房间2床.jpg) center/cover', label: '床铺细节' },
            bathroom: { bg: 'url(images/房间2卫生间.jpg) center/cover', label: '卫生间' },
            other: [
                { bg: 'url(images/房间2休闲区.jpg) center/cover', label: '休闲区' },
                { bg: 'url(images/房间2窗外景色.jpg) center/cover', label: '山景远眺' },
                { bg: 'url(images/房间3私人庭院.jpg) center/cover', label: '私人庭院' }
            ]
        }
    },
    '家庭套房': {
        price: 699,
        size: '45平方米',
        bed: '1.8米大床 + 1.2米小床',
        view: '独立庭院',
        maxGuests: 4,
        amenities: ['独立卫浴', '空调', 'WiFi', '电视', '小厨房', '儿童用品', '庭院桌椅', '烧烤炉'],
        description: '适合家庭入住的宽敞套房，带有私人庭院，孩子可以安全玩耍。配备小厨房和全套厨具，享受家庭烹饪的乐趣。',
        detailDesc: '这间家庭套房是民宿最大的房型，位于一楼，直通私人庭院。主卧配备1.8米大床，儿童房配备1.2米小床，中间由客厅相连，既保证隐私又方便照看孩子。小厨房内配备了电磁炉、微波炉、冰箱和全套厨具餐具。庭院内铺设了草坪，设有秋千和户外桌椅，是家庭聚会和亲子时光的理想选择。',
        images: {
            
            room: { bg: 'url(images/房间3.jpg) center/cover', label: '房间全景' },
            bed: { bg: 'url(images/房间3床.jpg) center/cover', label: '主卧床铺' },
            bathroom: { bg: 'url(images/房间3卫生间.jpg) center/cover', label: '卫生间' },
            other: [{ bg: 'url(images/房间3床.jpg) center/cover', label: '小房间' },
                { bg: 'url(images/房间3休闲区.jpg) center/cover', label: '休闲区' },
                { bg: 'url(images/房间3私人庭院.jpg) center/cover', label: '私人庭院' }
            ]
        }
    }
};

const ATTRACTION_DATA = {
    '西湖': {
        image: { bg: '#4a90d9', label: '西湖' },
        subtitle: '5A级景区 · 驾车15分钟',
        description: '西湖以其湖光山色和人文景观闻名于世，是杭州最著名的旅游胜地。',
        detail: '西湖三面环山，面积约6.39平方千米，汇水面积为21.22平方千米。湖中白堤、苏堤、杨公堤、赵公堤将湖面分割成若干水面。西湖的湖体轮廓呈近椭圆形，湖底部较为平坦。著名的西湖十景形成于南宋时期，基本围绕西湖分布。春夏秋冬各有景致，阴晴雨雪独有情韵。'
    },
    '灵隐寺': {
        image: { bg: '#8B4513', label: '灵隐寺' },
        subtitle: '千年古刹 · 驾车20分钟',
        description: '中国最早的佛教寺院之一，建于东晋咸和元年，距今已有1600多年历史。',
        detail: '灵隐寺位于杭州西湖西北面，在飞来峰与北高峰之间灵隐山麓中。寺内主要建筑有天王殿、大雄宝殿、药师殿、直指堂等。大雄宝殿中的释迦牟尼莲花坐像高24.8米，是我国最大的木雕坐式佛像之一。飞来峰上有五代至宋元时期的石刻造像，是研究中国佛教艺术的珍贵资料。'
    },
    '龙井茶园': {
        image: { bg: '#4a7c59', label: '龙井茶园' },
        subtitle: '茶文化体验 · 驾车10分钟',
        description: '体验正宗龙井茶文化，漫步茶园，品茗赏景。',
        detail: '龙井村位于西湖风景名胜区西南面，拥有近800亩的高山茶园。这里出产的龙井茶以"色翠、香郁、味甘、形美"四绝著称。游客可以参观传统手工炒茶工艺，品尝正宗明前龙井，还可以亲自体验采茶、制茶的乐趣。茶园周边群山环绕，空气清新，是远离城市喧嚣的绝佳去处。'
    },
    '九溪十八涧': {
        image: { bg: '#2d5a3d', label: '九溪十八涧' },
        subtitle: '徒步胜地 · 步行可达',
        description: '九溪十八涧是著名的徒步路线，溪水潺潺，林木葱郁，四季皆宜。',
        detail: '九溪十八涧位于西湖西边群山中的鸡冠垅下，北接龙井，南贯钱塘江。源发翁家山杨梅岭下，途汇清湾、宏法、唐家、小康、佛石、百丈、云栖、渚头、方家等九条溪流，故名"九溪"。十八涧系指细流之多。一路重峦叠嶂，茶园散处，峰回路转，流水潺潺，山鸟嘤嘤。晴天秀色可餐，阴天烟云飘渺。'
    }
};
