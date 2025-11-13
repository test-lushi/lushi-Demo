// 选手数据
const players = [
    { id: 1, name: "旺仔丿千鸟", tag: "#5796", avatar: "选手照片/1.jpg" },
    { id: 2, name: "小奥不是小金人", tag: "#5673", avatar: "选手照片/2.jpg" },
    { id: 3, name: "墨麟", tag: "#5503", avatar: "选手照片/3.jpg" },
    { id: 4, name: "冰舞花允", tag: "#5115", avatar: "选手照片/4.jpg" },
    { id: 5, name: "我在桑吉尔多", tag: "#5482", avatar: "选手照片/5.jpg" },
    { id: 6, name: "山有木兮木有枝", tag: "#54613", avatar: "选手照片/6.jpg" },
    { id: 7, name: "做人留一线可行", tag: "#5900", avatar: "选手照片/7.jpg" },
    { id: 8, name: "蝴蝶忍", tag: "#5939", avatar: "选手照片/8.jpg" },
    { id: 9, name: "你好陌生人", tag: "#55947", avatar: "选手照片/9.jpg" },
    { id: 10, name: "fqbaby", tag: "#5829", avatar: "选手照片/10.jpg" },
    { id: 11, name: "高高大王", tag: "#5440", avatar: "选手照片/11.jpg" },
    { id: 12, name: "大智", tag: "#51896", avatar: "选手照片/12.jpg" },
    { id: 13, name: "我是火车王", tag: "#53402", avatar: "选手照片/13.jpg" },
    { id: 14, name: "鼠鼠大王", tag: "#51126", avatar: "选手照片/14.jpg" },
    { id: 15, name: "素质极差丨神抽王", tag: "#5984", avatar: "选手照片/15.jpg" },
    { id: 16, name: "贵宾拖鞋手牌拿好", tag: "#5308", avatar: "选手照片/16.jpg" }
];

// 比赛状态
let tournamentState = {
    currentRound: 0, // 0: 未开始, 1: 1/8决赛, 2: 1/4决赛, 3: 半决赛, 4: 决赛
    matches: {
        1: [], // 第一轮比赛
        2: [], // 第二轮比赛
        3: [], // 第三轮比赛
        4: []  // 决赛
    },
    winners: {
        1: [], // 第一轮胜者
        2: [], // 第二轮胜者
        3: []  // 第三轮胜者
    }
};
