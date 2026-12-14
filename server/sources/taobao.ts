import type { NewsItem } from "@shared/types"

// 淘宝·天猫热销总榜（测试清单）
// 2026-12-14 从淘宝联盟「我要推广」取的前 20 个商品推广短链接，先测试栏目效果。
// 注意：链接挂的是「代购」微信备案推广位，正式上线网站推广前须换成网站备案推广位的链接，
// 或接淘宝联盟 API（tbk.dg.optimus.material）自动取带自己网站 PID 的推广链接。
const items: [string, string, string][] = [
    ["【宋佳同款】Spes诗裴丝干发喷雾免洗蓬松", "59.90", "https://s.click.taobao.com/NgJRGtg"],
    ["闪魔适用17Pro钢化膜苹果手机贴膜", "7.90", "https://s.click.taobao.com/vJAF00h"],
    ["达肤妍水乳套装积雪草保湿补水", "129.00", "https://s.click.taobao.com/WOND00h"],
    ["Spes诗裴丝免洗洗发巾控油蓬松", "69.90", "https://s.click.taobao.com/iGn900h"],
    ["周十五益生菌外用蜂蜜露", "21.76", "https://s.click.taobao.com/t0M800h"],
    ["雅塑奥利司他胶囊（减肥药房排油燃脂）", "56.05", "https://s.click.taobao.com/6vp500h"],
    ["【丁禹兮同款】尔木萄100分粉扑", "20.90", "https://s.click.taobao.com/DO0xFtg"],
    ["德国洗发水溢脂性皮炎去屑止痒控油", "45.54", "https://s.click.taobao.com/m7UuFtg"],
    ["她研社均衡力卫生巾姨妈巾", "65.90", "https://s.click.taobao.com/pzCoFtg"],
    ["马应龙麝香痔疮栓14粒", "19.90", "https://s.click.taobao.com/wa6mFtg"],
    ["猫超臻选光明纯牛奶200mL*24盒", "64.90", "https://s.click.taobao.com/y4wiFtg"],
    ["燕麦片5斤2罐即食无糖精麦片", "13.80", "https://s.click.taobao.com/YWoqFtg"],
    ["【王一博同款】云南白药牙膏光钻白", "39.90", "https://s.click.taobao.com/xGpgFtg"],
    ["云南白药牙膏x护清新口气美白护龈", "40.90", "https://s.click.taobao.com/2LHnzzg"],
    ["雅塑奥利司他胶囊减肥药排油燃脂（另一规格）", "122.55", "https://s.click.taobao.com/Xq2bFtg"],
    ["参半氨基酸酵素牙膏牙线牙刷漱口水", "39.90", "https://s.click.taobao.com/XWQaFtg"],
    ["养生堂vc300片维生素C咀嚼片", "17.91", "https://s.click.taobao.com/livXFtg"],
    ["【k姐推荐】Tempo得宝手帕纸/湿巾/湿厕纸", "9.90", "https://s.click.taobao.com/4WTSFtg"],
    ["精致小V脸提拉紧致下颚线", "68.40", "https://s.click.taobao.com/F47RFtg"],
    ["漫花400张实惠装抽纸整箱", "2.01", "https://s.click.taobao.com/n24Vzzg"],
]

export default defineSource(async (): Promise<NewsItem[]> => {
  return items.map(([title, price, url]) => ({
    id: url,
    title,
    url,
    extra: {
      info: `券后¥${price}`,
    },
  }))
})
