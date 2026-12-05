/**
 * Meitu response transformer (Fixture A -> Fixture B)
 * Targets:
 *   - GET  https://vesdk.meitu.com/subscribe/func_list
 *   - GET/POST https://api.account.meitu.com/users/show_current(.json)
 *   - GET  https://h5.xiuxiu.meitu.com/v1/h5/vip/new_sub_detail.json
 *   - POST https://vesdk.meitu.com/subscribe/func_limit_batch_query
 * Mode: Fail-closed (any mismatch, parse error, or unexpected schema passes through unmodified)
 */
(function () {
  "use strict";

  const FUNC_LIST_RE = /^https?:\/\/vesdk\.meitu\.com\/subscribe\/func_list(?:\?|$)/i;
  const SHOW_CURRENT_RE = /^https?:\/\/api\.account\.meitu\.com\/users\/show_current(?:\.json)?(?:\?|$)/i;
  const NEW_SUB_DETAIL_RE = /^https?:\/\/h5\.xiuxiu\.meitu\.com\/v1\/h5\/vip\/new_sub_detail\.json(?:\?|$)/i;
  const FUNC_LIMIT_RE = /^https?:\/\/vesdk\.meitu\.com\/subscribe\/func_limit_batch_query(?:\?|$)/i;
  const STATE_B_RESPONSE = [
    {
      "id": 63034,
      "module": "画质修复",
      "gear": "高清",
      "function_type": 100002,
      "function_code": "mtxx.rights.63001",
      "function_mode": 4,
      "function_type_combine": 100002
    },
    {
      "id": 63035,
      "module": "画质修复",
      "gear": "超清",
      "function_type": 100009,
      "function_code": "mtxx.rights.63002",
      "function_mode": 4,
      "function_type_combine": 100009
    },
    {
      "id": 63036,
      "module": "画质修复",
      "gear": "人像增强",
      "function_type": 100010,
      "function_code": "mtxx.rights.63003",
      "function_mode": 4,
      "function_type_combine": 100010
    },
    {
      "id": 65405,
      "module": "夜景提升",
      "gear": "中档",
      "function_type": 100014,
      "function_code": "mtxx.night_view_MED",
      "function_mode": 1,
      "function_type_combine": 100014
    },
    {
      "id": 65406,
      "module": "夜景提升",
      "gear": "高档",
      "function_type": 100013,
      "function_code": "mtxx.night_view_HI",
      "function_mode": 1,
      "function_type_combine": 100013
    },
    {
      "id": 62907,
      "module": "分辨率修复",
      "gear": "1080P",
      "function_type": 100004,
      "function_code": "mtxx.rights.62903",
      "function_mode": 4,
      "function_type_combine": 100004
    },
    {
      "id": 62905,
      "module": "分辨率修复",
      "gear": "2K",
      "function_type": 100001,
      "function_code": "mtxx.rights.62901",
      "function_mode": 4,
      "function_type_combine": 100001
    },
    {
      "id": 62906,
      "module": "分辨率修复",
      "gear": "4K",
      "function_type": 100001,
      "function_code": "mtxx.rights.62902",
      "function_mode": 4,
      "function_type_combine": 100001
    },
    {
      "id": 65508,
      "module": "全能修复",
      "gear": "基础",
      "function_type": 100016,
      "function_code": "mtxx.rights.65501",
      "function_mode": 4,
      "function_type_combine": 100016
    },
    {
      "id": 62167,
      "module": "精致五官-面部",
      "gear": "颅顶",
      "function_type": 100085,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100085
    },
    {
      "id": 62172,
      "module": "精致五官-面部-去双下巴",
      "gear": "",
      "function_type": 100068,
      "function_code": "mtxx.rights.62159",
      "function_mode": 4,
      "function_type_combine": 100068
    },
    {
      "id": 62196,
      "module": "精致五官-面部-面部对称",
      "gear": "",
      "function_type": 100138,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100138
    },
    {
      "id": 62197,
      "module": "精致五官-面部-去浮肿-图片",
      "gear": "",
      "function_type": 100154,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100154
    },
    {
      "id": 62198,
      "module": "精致五官-面部-去浮肿-视频",
      "gear": "",
      "function_type": 100176,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100176
    },
    {
      "id": 67404,
      "module": "补光灯",
      "gear": "补光灯手动-深度法线检测",
      "function_type": 100151,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100151
    },
    {
      "id": 62168,
      "module": "精致五官-面部",
      "gear": "颅顶饱满",
      "function_type": 100080,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100080
    },
    {
      "id": 62169,
      "module": "精致五官-面部",
      "gear": "头包脸",
      "function_type": 100091,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100091
    },
    {
      "id": 62170,
      "module": "精致五官-面部",
      "gear": "尖下巴",
      "function_type": 100082,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100082
    },
    {
      "id": 62178,
      "module": "精致五官-眉毛",
      "gear": "提眉",
      "function_type": 100081,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100081
    },
    {
      "id": 62171,
      "module": "精致五官-面部",
      "gear": "发际线",
      "function_type": 100089,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100089
    },
    {
      "id": 64410,
      "module": "视频美容",
      "gear": "五官立体",
      "function_type": 100069,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100069
    },
    {
      "id": 63110,
      "module": "视频美容-眼部精修",
      "gear": "眼白提亮",
      "function_type": 100070,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100070
    },
    {
      "id": 63111,
      "module": "视频美容-眼部精修",
      "gear": "眼部细节",
      "function_type": 100071,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100071
    },
    {
      "id": 62177,
      "module": "视频美容-精致五官",
      "gear": "人中",
      "function_type": 100072,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100072
    },
    {
      "id": 62173,
      "module": "视频美容-精致五官",
      "gear": "面部-脸型流畅",
      "function_type": 100098,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100098
    },
    {
      "id": 62174,
      "module": "视频美容-精致五官",
      "gear": "面部-丰额头3D",
      "function_type": 100099,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100099
    },
    {
      "id": 62175,
      "module": "视频美容-精致五官",
      "gear": "面部-下颌线",
      "function_type": 100100,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100100
    },
    {
      "id": 62176,
      "module": "视频美容-精致五官",
      "gear": "面部-V脸",
      "function_type": 100101,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100101
    },
    {
      "id": 62180,
      "module": "视频美容-精致五官",
      "gear": "眼睛-开眼角",
      "function_type": 100102,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100102
    },
    {
      "id": 62181,
      "module": "视频美容-精致五官",
      "gear": "眼睛-眼尾上扬",
      "function_type": 100103,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100103
    },
    {
      "id": 62182,
      "module": "视频美容-精致五官",
      "gear": "眼睛-眼睑下至",
      "function_type": 100104,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100104
    },
    {
      "id": 62183,
      "module": "视频美容-精致五官",
      "gear": "嘴巴-微笑",
      "function_type": 100105,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100105
    },
    {
      "id": 62179,
      "module": "视频美容-精致五官",
      "gear": "眉毛-3D丰眉弓",
      "function_type": 100106,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100106
    },
    {
      "id": 61803,
      "module": "磨皮-身体",
      "gear": "",
      "function_type": 100093,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100093
    },
    {
      "id": 61804,
      "module": "磨皮-面部",
      "gear": "质感",
      "function_type": 100092,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100092
    },
    {
      "id": 65204,
      "module": "色调统一",
      "gear": "",
      "function_type": 100012,
      "function_code": "mtxx.rights.65201",
      "function_mode": 4,
      "function_type_combine": 100012
    },
    {
      "id": 99232,
      "module": "身材美型",
      "gear": "瘦手臂",
      "function_type": 100017,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100017
    },
    {
      "id": 99233,
      "module": "身材美型",
      "gear": "3D瘦肚子",
      "function_type": 100034,
      "function_code": "mtxx.rights.9921501",
      "function_mode": 4,
      "function_type_combine": 100034
    },
    {
      "id": 99228,
      "module": "身材美型",
      "gear": "3D丰臀",
      "function_type": 100048,
      "function_code": "mtxx.rights.99216",
      "function_mode": 4,
      "function_type_combine": 100048
    },
    {
      "id": 99229,
      "module": "身材美型",
      "gear": "3D直背",
      "function_type": 100049,
      "function_code": "mtxx.rights.99217",
      "function_mode": 4,
      "function_type_combine": 100049
    },
    {
      "id": 99230,
      "module": "身材美型",
      "gear": "3D提胸",
      "function_type": 100078,
      "function_code": "mtxx.rights.99220",
      "function_mode": 4,
      "function_type_combine": 100078
    },
    {
      "id": 99231,
      "module": "身材美型",
      "gear": "3D提臀",
      "function_type": 100079,
      "function_code": "mtxx.rights.99221",
      "function_mode": 4,
      "function_type_combine": 100079
    },
    {
      "id": 99238,
      "module": "身材美型",
      "gear": "3D丰胸",
      "function_type": 100109,
      "function_code": "mtxx.rights.99225",
      "function_mode": 4,
      "function_type_combine": 100109
    },
    {
      "id": 99237,
      "module": "身材美型",
      "gear": "头肩比",
      "function_type": 100131,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100131
    },
    {
      "id": 99240,
      "module": "身材美型",
      "gear": "瘦大腿",
      "function_type": 100132,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100132
    },
    {
      "id": 99242,
      "module": "身材美型",
      "gear": "瘦大臂",
      "function_type": 100133,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100133
    },
    {
      "id": 99248,
      "module": "身材美型",
      "gear": "瘦小臂",
      "function_type": 100177,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100177
    },
    {
      "id": 67304,
      "module": "音频降噪",
      "gear": "人声增强",
      "function_type": 100026,
      "function_code": "mtxx.rights.vid.673",
      "function_mode": 4,
      "function_type_combine": 100026
    },
    {
      "id": 67214,
      "module": "AI美容",
      "gear": "整段",
      "function_type": 100110,
      "function_code": "mtxx.rights.67204",
      "function_mode": 4,
      "function_type_combine": 100110
    },
    {
      "id": 67215,
      "module": "AI美容",
      "gear": "整段预览",
      "function_type": 100110,
      "function_code": "mtxx.rights.67203",
      "function_mode": 4,
      "function_type_combine": 100110
    },
    {
      "id": 67704,
      "module": "人声分离",
      "gear": "保留人声",
      "function_type": 100031,
      "function_code": "mtxx.rights.vid.677",
      "function_mode": 4,
      "function_type_combine": 100031
    },
    {
      "id": 67705,
      "module": "人声分离",
      "gear": "保留背景",
      "function_type": 100031,
      "function_code": "mtxx.rights.vid.677",
      "function_mode": 4,
      "function_type_combine": 100031
    },
    {
      "id": 63037,
      "module": "画质修复",
      "gear": "AI超清-图片",
      "function_type": 100032,
      "function_code": "mtxx.rights.63009",
      "function_mode": 4,
      "function_type_combine": 100032
    },
    {
      "id": 63038,
      "module": "画质修复",
      "gear": "AI超清-视频",
      "function_type": 100035,
      "function_code": "mtxx.rights.63010",
      "function_mode": 4,
      "function_type_combine": 100035
    },
    {
      "id": 63042,
      "module": "画质修复",
      "gear": "影视级-图片",
      "function_type": 100126,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100126
    },
    {
      "id": 68514,
      "module": "AI消除",
      "gear": "水印",
      "function_type": 100056,
      "function_code": "mtxx.rights.68501",
      "function_mode": 4,
      "function_type_combine": 100056
    },
    {
      "id": 68515,
      "module": "AI消除",
      "gear": "镜片反光",
      "function_type": 100056,
      "function_code": "mtxx.rights.68502",
      "function_mode": 4,
      "function_type_combine": 100056
    },
    {
      "id": 68516,
      "module": "AI消除",
      "gear": "文字",
      "function_type": 100056,
      "function_code": "mtxx.rights.68503",
      "function_mode": 4,
      "function_type_combine": 100056
    },
    {
      "id": 68517,
      "module": "AI消除",
      "gear": "框选",
      "function_type": 100056,
      "function_code": "mtxx.rights.68504",
      "function_mode": 4,
      "function_type_combine": 100056
    },
    {
      "id": 68518,
      "module": "AI消除",
      "gear": "涂抹",
      "function_type": 100056,
      "function_code": "mtxx.rights.68505",
      "function_mode": 4,
      "function_type_combine": 100056
    },
    {
      "id": 68526,
      "module": "AI消除",
      "gear": "涂抹",
      "function_type": 100056,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100056
    },
    {
      "id": 68519,
      "module": "AI消除",
      "gear": "褶皱",
      "function_type": 100056,
      "function_code": "mtxx.rights.68508",
      "function_mode": 4,
      "function_type_combine": 100056
    },
    {
      "id": 68520,
      "module": "AI消除",
      "gear": "眼镜",
      "function_type": 100056,
      "function_code": "mtxx.rights.68509",
      "function_mode": 4,
      "function_type_combine": 100056
    },
    {
      "id": 68521,
      "module": "AI消除",
      "gear": "路人(图片)",
      "function_type": 100056,
      "function_code": "mtxx.rights.68510",
      "function_mode": 4,
      "function_type_combine": 100056
    },
    {
      "id": 68534,
      "module": "AI消除",
      "gear": "屏幕闪烁",
      "function_type": 100181,
      "function_code": "mtxx.rights.68533",
      "function_mode": 4,
      "function_type_combine": 100181
    },
    {
      "id": 68522,
      "module": "AI消除",
      "gear": "路人(视频)",
      "function_type": 100056,
      "function_code": "mtxx.rights.68512",
      "function_mode": 4,
      "function_type_combine": 100056
    },
    {
      "id": 68528,
      "module": "AI消除",
      "gear": "印记全消",
      "function_type": 100164,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100164
    },
    {
      "id": 62703,
      "module": "视频抠像",
      "gear": "自动抠像",
      "function_type": 100062,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100062
    },
    {
      "id": 61190002,
      "module": "AI仿妆",
      "gear": "",
      "function_type": 100046,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100046
    },
    {
      "id": 69303,
      "module": "镜头追踪",
      "gear": "",
      "function_type": 100064,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100064
    },
    {
      "id": 69304,
      "module": "智能运镜",
      "gear": "",
      "function_type": 100077,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100077
    },
    {
      "id": 69407,
      "module": "平整提拉",
      "gear": "",
      "function_type": 100076,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100076
    },
    {
      "id": 65709,
      "module": "视频美容-美发",
      "gear": "补发缝",
      "function_type": 100083,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100083
    },
    {
      "id": 65710,
      "module": "视频美容-美发",
      "gear": "蓬松",
      "function_type": 100084,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100084
    },
    {
      "id": 65711,
      "module": "视频美容-美发",
      "gear": "高颅顶",
      "function_type": 100085,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100085
    },
    {
      "id": 65712,
      "module": "视频美容-美发",
      "gear": "颅顶饱满",
      "function_type": 100080,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100080
    },
    {
      "id": 65713,
      "module": "视频美容-美发",
      "gear": "发际线",
      "function_type": 100089,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100089
    },
    {
      "id": 65714,
      "module": "视频美容-美发",
      "gear": "发质柔顺",
      "function_type": 100075,
      "function_code": "mtxx.rights.65705",
      "function_mode": 4,
      "function_type_combine": 100075
    },
    {
      "id": 65716,
      "module": "视频美容-美发",
      "gear": "发质光泽(视频)",
      "function_type": 100134,
      "function_code": "mtxx.rights.65715",
      "function_mode": 4,
      "function_type_combine": 100134
    },
    {
      "id": 65718,
      "module": "视频美容-美发",
      "gear": "发质光泽(图片)",
      "function_type": 100135,
      "function_code": "mtxx.rights.65717",
      "function_mode": 4,
      "function_type_combine": 100135
    },
    {
      "id": 65723,
      "module": "视频美容-美发",
      "gear": "补发缝极致(图片)",
      "function_type": 100185,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100185
    },
    {
      "id": 65724,
      "module": "视频美容-美发",
      "gear": "补发缝极致(视频)",
      "function_type": 100185,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100185
    },
    {
      "id": 65721,
      "module": "视频美容-美发",
      "gear": "云处理染发(图片)",
      "function_type": 100179,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100179
    },
    {
      "id": 65722,
      "module": "视频美容-美发",
      "gear": "云处理染发(视频)",
      "function_type": 100178,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100178
    },
    {
      "id": 6570302,
      "module": "视频美容-美发",
      "gear": "发根补染-视频",
      "function_type": 100130,
      "function_code": "mtxx.rights.6570301",
      "function_mode": 4,
      "function_type_combine": 100130
    },
    {
      "id": 6570304,
      "module": "视频美容-美发",
      "gear": "发根补染-图片",
      "function_type": 100137,
      "function_code": "mtxx.rights.6570303",
      "function_mode": 4,
      "function_type_combine": 100137
    },
    {
      "id": 99227,
      "module": "图片背景保护",
      "gear": "",
      "function_type": 100087,
      "function_code": "mtxx.rights.99224",
      "function_mode": 4,
      "function_type_combine": 100087
    },
    {
      "id": 99226,
      "module": "视频背景保护",
      "gear": "",
      "function_type": 100086,
      "function_code": "mtxx.rights.99223",
      "function_mode": 4,
      "function_type_combine": 100086
    },
    {
      "id": 6630204,
      "module": "祛眼纹-视频",
      "gear": "",
      "function_type": 100113,
      "function_code": "mtxx.rights.6630202",
      "function_mode": 4,
      "function_type_combine": 100113
    },
    {
      "id": 6630203,
      "module": "祛眼纹-图片",
      "gear": "",
      "function_type": 100114,
      "function_code": "mtxx.rights.6630201",
      "function_mode": 4,
      "function_type_combine": 100114
    },
    {
      "id": 6630304,
      "module": "祛法令纹-视频",
      "gear": "",
      "function_type": 100115,
      "function_code": "mtxx.rights.6630302",
      "function_mode": 4,
      "function_type_combine": 100115
    },
    {
      "id": 6630303,
      "module": "祛法令纹-图片",
      "gear": "",
      "function_type": 100116,
      "function_code": "mtxx.rights.6630301",
      "function_mode": 4,
      "function_type_combine": 100116
    },
    {
      "id": 68523,
      "module": "AI消除-涂抹预览",
      "gear": "",
      "function_type": 100112,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100112
    },
    {
      "id": 66802,
      "module": "视频拼接",
      "gear": "无缝模式",
      "function_type": 100117,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100117
    },
    {
      "id": 65803,
      "module": "3D人体美型",
      "gear": "全身检测",
      "function_type": 100123,
      "function_code": "mtxx.rights.65802",
      "function_mode": 4,
      "function_type_combine": 100123
    },
    {
      "id": 998704,
      "module": "调色",
      "gear": "去灰",
      "function_type": 100124,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100124
    },
    {
      "id": 998707,
      "module": "调色",
      "gear": "暗光修复中档",
      "function_type": 100165,
      "function_code": "mtxx.rights.998705",
      "function_mode": 4,
      "function_type_combine": 100165
    },
    {
      "id": 998708,
      "module": "调色",
      "gear": "暗光修复高档",
      "function_type": 100166,
      "function_code": "mtxx.rights.998706",
      "function_mode": 4,
      "function_type_combine": 100166
    },
    {
      "id": 998710,
      "module": "调色",
      "gear": "色彩增强",
      "function_type": 100167,
      "function_code": "mtxx.rights.998709",
      "function_mode": 4,
      "function_type_combine": 100167
    },
    {
      "id": 998714,
      "module": "调色",
      "gear": "噪点消除低档",
      "function_type": 100168,
      "function_code": "mtxx.rights.998711",
      "function_mode": 4,
      "function_type_combine": 100168
    },
    {
      "id": 998715,
      "module": "调色",
      "gear": "噪点消除中档",
      "function_type": 100169,
      "function_code": "mtxx.rights.998712",
      "function_mode": 4,
      "function_type_combine": 100169
    },
    {
      "id": 998716,
      "module": "调色",
      "gear": "噪点消除高档",
      "function_type": 100170,
      "function_code": "mtxx.rights.998713",
      "function_mode": 4,
      "function_type_combine": 100170
    },
    {
      "id": 8091101,
      "module": "垂类-AI消除",
      "gear": "智能全消",
      "function_type": 100141,
      "function_code": "mtxx.rights.8091101",
      "function_mode": 4,
      "function_type_combine": 100141
    },
    {
      "id": 8091102,
      "module": "垂类-AI消除",
      "gear": "水印",
      "function_type": 100142,
      "function_code": "mtxx.rights.8091102",
      "function_mode": 4,
      "function_type_combine": 100142
    },
    {
      "id": 8091103,
      "module": "垂类-AI消除",
      "gear": "文字",
      "function_type": 100143,
      "function_code": "mtxx.rights.8091103",
      "function_mode": 4,
      "function_type_combine": 100143
    },
    {
      "id": 8091104,
      "module": "垂类-AI消除",
      "gear": "路人",
      "function_type": 100144,
      "function_code": "mtxx.rights.8091104",
      "function_mode": 4,
      "function_type_combine": 100144
    },
    {
      "id": 8091105,
      "module": "垂类-AI消除",
      "gear": "字幕",
      "function_type": 100145,
      "function_code": "mtxx.rights.8091105",
      "function_mode": 4,
      "function_type_combine": 100145
    },
    {
      "id": 8091106,
      "module": "垂类-AI消除",
      "gear": "衣服褶皱",
      "function_type": 100146,
      "function_code": "mtxx.rights.8091106",
      "function_mode": 4,
      "function_type_combine": 100146
    },
    {
      "id": 8091107,
      "module": "垂类-AI消除",
      "gear": "镜片反光",
      "function_type": 100147,
      "function_code": "mtxx.rights.8091107",
      "function_mode": 4,
      "function_type_combine": 100147
    },
    {
      "id": 8091108,
      "module": "垂类-AI消除",
      "gear": "眼镜",
      "function_type": 100148,
      "function_code": "mtxx.rights.8091108",
      "function_mode": 4,
      "function_type_combine": 100148
    },
    {
      "id": 8091109,
      "module": "垂类-AI消除",
      "gear": "屏幕闪烁",
      "function_type": 100182,
      "function_code": "",
      "function_mode": 1,
      "function_type_combine": 100182
    },
    {
      "id": 8092,
      "module": "垂类-AI消除",
      "gear": "手动消除",
      "function_type": 100149,
      "function_code": "mtxx.rights.8092",
      "function_mode": 4,
      "function_type_combine": 100149
    }
  ];

  function failClosed() {
    $done({});
  }

  function isValidFuncItem(item) {
    return (
      item !== null &&
      typeof item === "object" &&
      !Array.isArray(item) &&
      typeof item.id === "number" &&
      typeof item.module === "string" &&
      typeof item.gear === "string" &&
      typeof item.function_type === "number" &&
      typeof item.function_code === "string" &&
      typeof item.function_mode === "number" &&
      typeof item.function_type_combine === "number"
    );
  }

  function cloneStateB() {
    return STATE_B_RESPONSE.map(function (item) {
      return {
        id: item.id,
        module: item.module,
        gear: item.gear,
        function_type: item.function_type,
        function_code: item.function_code,
        function_mode: item.function_mode,
        function_type_combine: item.function_type_combine
      };
    });
  }

  function patchFuncList(payload) {
    if (!Array.isArray(payload.response) || payload.response.length === 0) {
      return false;
    }

    for (let i = 0; i < payload.response.length; i++) {
      if (!isValidFuncItem(payload.response[i])) {
        return false;
      }
    }

    // Idempotency check: if already in State B (all function_type >= 100000), pass through
    const alreadyStateB = payload.response.every(function (item) {
      return item.function_type >= 100000;
    });
    if (alreadyStateB) {
      return false;
    }

    // Verify source looks like State A (all function_type < 100000) before transforming
    const isStateA = payload.response.every(function (item) {
      return item.function_type < 100000;
    });
    if (!isStateA) {
      return false;
    }

    payload.response = cloneStateB();
    return true;
  }

  function patchShowCurrent(payload) {
    const user =
      payload &&
      payload.response &&
      payload.response.user;
    if (!user || typeof user !== "object" || Array.isArray(user)) {
      return false;
    }

    let changed = false;
    if (!user.vip || typeof user.vip !== "object" || Array.isArray(user.vip)) {
      user.vip = {
        xiuxiu_vip: 1,
        list: [
          {
            app_id: 18,
            icon: "https://account.meitu.com/static/image/xiuxiu_10_try.png",
            status: 1
          }
        ]
      };
      return true;
    }

    const vip = user.vip;
    if (vip.xiuxiu_vip !== 1) {
      vip.xiuxiu_vip = 1;
      changed = true;
    }

    if (!Array.isArray(vip.list) || vip.list.length === 0) {
      vip.list = [
        {
          app_id: 18,
          icon: "https://account.meitu.com/static/image/xiuxiu_10_try.png",
          status: 1
        }
      ];
      changed = true;
    } else {
      for (let i = 0; i < vip.list.length; i++) {
        const item = vip.list[i];
        if (item && typeof item === "object" && !Array.isArray(item)) {
          if (item.status !== 1) {
            item.status = 1;
            changed = true;
          }
          if (typeof item.icon === "string" && /xiuxiu\.png/i.test(item.icon)) {
            item.icon = item.icon.replace(/xiuxiu\.png/i, "xiuxiu_10_try.png");
            changed = true;
          }
        }
      }
    }

    return changed;
  }

  function patchNewSubDetail(payload) {
    if (!payload.data || typeof payload.data !== "object" || Array.isArray(payload.data)) {
      payload.data = {};
    }

    const patch = {
      vip_type: 1,
      old_vip_type: 4,
      is_expire: 0,
      expire_days: -8,
      valid_time: 1796493860,
      invalid_time: 1797177599,
      renew: 2,
      sub_biz_type: 0
    };

    let changed = false;
    const keys = Object.keys(patch);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (payload.data[k] !== patch[k]) {
        payload.data[k] = patch[k];
        changed = true;
      }
    }

    return changed;
  }

  function patchLimitNode(node) {
    if (!node || typeof node !== "object") {
      return false;
    }
    let changed = false;
    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; i++) {
        if (patchLimitNode(node[i])) {
          changed = true;
        }
      }
      return changed;
    }

    if ("limit_flag" in node || "limit_type" in node || "func_type" in node) {
      if (node.limit_flag !== 0) {
        node.limit_flag = 0;
        changed = true;
      }
      if (node.limit_type !== 1) {
        node.limit_type = 1;
        changed = true;
      }
      if (node.total_num !== -1) {
        node.total_num = -1;
        changed = true;
      }
      if (node.free_num !== -1) {
        node.free_num = -1;
        changed = true;
      }
    }

    const keys = Object.keys(node);
    for (let i = 0; i < keys.length; i++) {
      const child = node[keys[i]];
      if (child && typeof child === "object") {
        if (patchLimitNode(child)) {
          changed = true;
        }
      }
    }
    return changed;
  }

  try {
    // 1. Validate runtime objects
    if (typeof $response === "undefined" || !$response || typeof $response.body !== "string" || $response.body.length === 0) {
      return failClosed();
    }

    // 2. Validate request URL (fail-closed if URL is missing or does not match any target)
    const url = (typeof $request !== "undefined" && $request && typeof $request.url === "string") ? $request.url : "";
    if (!url) {
      return failClosed();
    }

    const isFuncList = FUNC_LIST_RE.test(url);
    const isShowCurrent = SHOW_CURRENT_RE.test(url);
    const isNewSubDetail = NEW_SUB_DETAIL_RE.test(url);
    const isFuncLimit = FUNC_LIMIT_RE.test(url);

    if (!isFuncList && !isShowCurrent && !isNewSubDetail && !isFuncLimit) {
      return failClosed();
    }

    // 3. Parse JSON body
    const payload = JSON.parse($response.body);
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return failClosed();
    }

    // 4. Route & patch per endpoint
    let changed = false;
    if (isFuncList) {
      changed = patchFuncList(payload);
    } else if (isShowCurrent) {
      changed = patchShowCurrent(payload);
    } else if (isNewSubDetail) {
      changed = patchNewSubDetail(payload);
    } else if (isFuncLimit) {
      changed = patchLimitNode(payload);
    }

    if (!changed) {
      console.log("[meitu_patch] skip (unchanged): " + url.split("?")[0]);
      return failClosed();
    }

    const outBody = JSON.stringify(payload);
    if (typeof outBody !== "string" || outBody.length === 0) {
      return failClosed();
    }

    console.log("[meitu_patch] patched: " + url.split("?")[0] + " (" + outBody.length + " bytes)");
    $done({ body: outBody });
  } catch (err) {
    console.log("[meitu_patch] error: " + err);
    return failClosed();
  }
})();
