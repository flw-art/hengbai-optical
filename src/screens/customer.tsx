import { useEffect, useState } from 'react'
import { Card, NavBar, Tag } from '../components/phone'
import { Icon } from '../components/icons'

const mallCats = [
  { icon: 'star', label: '炫彩美瞳', c: 'text-pink-500', bg: 'bg-pink-100/80' },
  { icon: 'eye', label: '透明隐形', c: 'text-emerald-500', bg: 'bg-emerald-100/80' },
  { icon: 'glasses', label: '光学镜框', c: 'text-blue-500', bg: 'bg-blue-100/80' },
  { icon: 'shield', label: '太阳墨镜', c: 'text-teal-600', bg: 'bg-teal-100/80' },
  { icon: 'user', label: '老花眼镜', c: 'text-purple-500', bg: 'bg-purple-100/80' },
  { icon: 'wrench', label: '眼镜配件', c: 'text-indigo-500', bg: 'bg-indigo-100/80' },
  { icon: 'eye', label: '养眼护眼', c: 'text-cyan-500', bg: 'bg-cyan-100/80' },
  { icon: 'box', label: '隐形护理', c: 'text-orange-500', bg: 'bg-orange-100/80' },
  { icon: 'gift', label: '积分换礼', c: 'text-amber-500', bg: 'bg-amber-100/80' },
  { icon: 'progress', label: '运动骑行', c: 'text-lime-600', bg: 'bg-lime-100/80' },
] as const

const brands = [
  ['蔡司 ZEISS', 'text-blue-700'], ['依视路', 'text-rose-500'], ['豪雅 HOYA', 'text-emerald-700'], ['博士伦', 'text-teal-600'],
  ['海昌 HYDRON', 'text-sky-600'], ['强生安视优', 'text-rose-400'], ['爱尔康 Alcon', 'text-indigo-600'], ['目戏 Eyeplay', 'text-neutral-800'],
]

const products = [
  { name: '纯钛商务全框 HB-2201', price: '899', orig: '1,199', tag: '热销', tint: 'from-teal-200/60 to-teal-50/50' },
  { name: 'TR90 超轻复古框 HB-1187', price: '459', orig: '599', tag: '新品', tint: 'from-orange-200/60 to-orange-50/50' },
  { name: '蔡司 1.67 防蓝光镜片', price: '1,280', orig: '1,580', tag: '严选', tint: 'from-sky-200/60 to-sky-50/50' },
  { name: '青少年离焦防控套餐', price: '1,980', orig: '2,480', tag: '活动', tint: 'from-emerald-200/60 to-emerald-50/50' },
]

const heroSlides = [
  {
    bg: 'bg-[#282b29]', eyebrow: '双旦配镜节', title: '青少年近视防控季', sub: '离焦镜片套餐立减 ¥500 · 赠全年 4 次复查',
    cta: '立即了解', ctaCls: 'bg-[#fdc068] text-[#282b29]', eyebrowCls: 'bg-white/10 text-[#b8e0d8]', titleCls: 'text-white', subCls: 'text-white/55', iconCls: 'text-[#b8e0d8]/25',
  },
  {
    bg: 'bg-[#b8e0d8]', eyebrow: '新客专享', title: '0 元专业验光', sub: '持证验光师一对一 · 30 分钟全面检查',
    cta: '预约验光', ctaCls: 'bg-[#282b29] text-white', eyebrowCls: 'bg-[#282b29]/10 text-[#282b29]', titleCls: 'text-[#282b29]', subCls: 'text-[#282b29]/60', iconCls: 'text-[#282b29]/15',
  },
  {
    bg: 'bg-[#f9f8f4]', eyebrow: '以旧换新', title: '旧镜架最高抵 ¥200', sub: '任意品牌旧镜均可参与 · 到店评估立抵',
    cta: '到店评估', ctaCls: 'bg-[#ff9124] text-white', eyebrowCls: 'bg-[#ff9124]/15 text-[#c25e00]', titleCls: 'text-[#282b29]', subCls: 'text-[#282b29]/55', iconCls: 'text-[#ff9124]/20',
  },
] as const

const coupons = [
  { label: '满 800 减 100', cls: 'bg-[#fdc068]/25 text-[#8a5a00]', icon: 'text-[#c98a00]' },
  { label: '新客验光 0 元', cls: 'bg-[#b8e0d8]/50 text-[#0d5048]', icon: 'text-teal-700' },
  { label: '镜片升级 8 折', cls: 'bg-[#aefbff]/50 text-[#0a5e6b]', icon: 'text-cyan-700' },
] as const

export function HomeScreen({ go }: { go: (s: string) => void }) {
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 3600)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="pb-6">
      {/* 编辑式页眉（与预约/进度/我的同语言） */}
      <div className="flex items-start justify-between px-4 pt-2">
        <div>
          <div className="text-[26px] font-black leading-none text-teal-950">焕新视界<span className="text-teal-500">.</span></div>
          <div className="mt-1.5 text-[11px] text-neutral-400">王先生，下午好 · 金卡会员 · 积分 2,680</div>
        </div>
        <span className="relative mt-1">
          <Icon name="bell" className="h-5 w-5 text-neutral-600" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-rose-500" />
        </span>
      </div>
      <button onClick={() => go('mall')} className="mx-4 mt-3.5 flex w-[calc(100%-2rem)] items-center gap-2 rounded-full bg-white px-4 py-2.5 text-left text-[12.5px] text-neutral-400 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.15)]">
        <Icon name="search" className="h-4 w-4 text-teal-600" /> 搜索镜架 / 镜片 / 品牌
      </button>

      {/* 全出血 Hero 轮播：交叉淡化，超大标题 */}
      <div className="relative mt-3.5 h-44 overflow-hidden">
        {heroSlides.map((s, i) => (
          <div key={s.title} className={`absolute inset-0 flex flex-col justify-center px-6 transition-opacity duration-700 ${s.bg} ${i === slide ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
            <Icon name="glasses" className={`pointer-events-none absolute -right-4 top-1/2 h-32 w-32 -translate-y-1/2 -rotate-6 ${s.iconCls}`} />
            <span className={`w-fit rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] ${s.eyebrowCls}`}>{s.eyebrow}</span>
            <div className={`mt-2 text-[24px] font-black leading-tight tracking-wide ${s.titleCls}`}>{s.title}</div>
            <div className={`mt-1 text-[11px] ${s.subCls}`}>{s.sub}</div>
            <button onClick={() => go('mall')} className={`mt-3 w-fit rounded-full px-4 py-1.5 text-[11.5px] font-bold ${s.ctaCls}`}>{s.cta}</button>
          </div>
        ))}
        <div className="absolute bottom-3 right-5 flex gap-1.5">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} className={`h-1 rounded-full transition-all duration-300 ${i === slide ? 'w-4 bg-current text-teal-700' : 'w-1 bg-current text-teal-700/30'}`} />
          ))}
        </div>
      </div>

      {/* 优惠券：粉彩胶囊 */}
      <div className="no-scrollbar mx-4 mt-3 flex gap-2 overflow-x-auto pb-1">
        {coupons.map((c) => (
          <div key={c.label} className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 ${c.cls}`}>
            <Icon name="ticket" className={`h-4 w-4 ${c.icon}`} />
            <span className="text-[11px] font-bold">{c.label}</span>
          </div>
        ))}
      </div>

      {/* 打卡提醒：细胶囊，引导进会员中心 */}
      <button onClick={() => go('profile')} className="mx-4 mt-2.5 flex w-[calc(100%-2rem)] items-center gap-2.5 rounded-full bg-[#b8e0d8]/45 px-4 py-2.5 text-left">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#282b29] font-mono text-[9px] font-bold text-[#b8e0d8]">+5</span>
        <span className="flex-1 text-[11.5px] font-semibold text-[#0d5048]">今日还未打卡，打卡领 5 积分 · 已连续 5 天</span>
        <span className="font-mono text-[11px] text-teal-700">↗</span>
      </button>

      {/* 爆品推荐：深橄榄主卡 + 超大价格 + 暖黄 CTA */}
      <div className="mx-4 mt-3 overflow-hidden rounded-3xl bg-[#282b29] p-4 shadow-xl shadow-neutral-900/20">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-[0.25em] text-[#b8e0d8]">HOT DEAL</span>
          <span className="rounded-full bg-[#ff9124]/20 px-2 py-0.5 text-[9px] font-bold text-[#ff9124]">爆品推荐</span>
        </div>
        <button onClick={() => go('product')} className="mt-2 text-left text-[16px] font-bold leading-snug text-white">纯钛商务全框 HB-2201</button>
        <div className="mt-0.5 text-[10.5px] text-white/50">超轻 12g · 防蓝光可配度数 · 门店现货</div>
        <div className="mt-2.5 flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-[28px] font-black leading-none text-[#b8e0d8]">¥899</span>
            <span className="text-[11px] text-white/35 line-through">¥1,199</span>
          </div>
          <button onClick={() => go('product')} className="rounded-full bg-[#fdc068] px-4 py-2 text-[12px] font-bold text-[#282b29]">立即抢购</button>
        </div>
      </div>

      {/* 分类金刚区（粉彩圆图标） */}
      <div className="mb-2 mt-5 flex items-baseline justify-between px-4">
        <span className="text-[15px] font-bold text-neutral-900">选购品类</span>
        <span className="text-[11px] text-neutral-400">10 大品类</span>
      </div>
      <div className="grid grid-cols-5 gap-y-3.5 px-3">
        {mallCats.map((c) => (
          <button key={c.label} onClick={() => go('mall')} className="flex flex-col items-center gap-1.5">
            <span className={`flex h-12 w-12 items-center justify-center rounded-full ${c.bg}`}>
              <Icon name={c.icon as never} className={`h-5 w-5 ${c.c}`} />
            </span>
            <span className="text-[10.5px] text-neutral-600">{c.label}</span>
          </button>
        ))}
      </div>

      {/* 品牌墙：细分割线编辑式 */}
      <div className="mb-2 mt-5 flex items-baseline justify-between px-4">
        <span className="text-[15px] font-bold text-neutral-900">合作品牌</span>
        <span className="text-[11px] text-neutral-400">官方授权</span>
      </div>
      <div className="mx-4 grid grid-cols-4 overflow-hidden rounded-3xl bg-white shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        {brands.map(([b], i) => (
          <div key={b} className={`flex h-12 items-center justify-center border-neutral-100 text-[10.5px] font-bold tracking-wide text-neutral-700 ${i % 4 !== 3 ? 'border-r' : ''} ${i < 4 ? 'border-b' : ''}`}>{b}</div>
        ))}
      </div>

      {/* 热销：图片先行，名字白盒压左上角，角标状态 */}
      <div className="mb-2 mt-5 flex items-baseline justify-between px-4">
        <span className="text-[15px] font-bold text-neutral-900">热销推荐</span>
        <button onClick={() => go('mall')} className="text-[11px] text-neutral-400">查看全部</button>
      </div>
      <div className="grid grid-cols-2 gap-2 px-4">
        {products.map((p) => (
          <button key={p.name} onClick={() => go('product')} className="overflow-hidden rounded-3xl bg-white text-left shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
            <div className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${p.tint}`}>
              <Icon name="glasses" className="h-14 w-14 -rotate-3 text-teal-900/45" />
              <span className="absolute left-2 top-2 max-w-[75%] truncate rounded-lg bg-white/95 px-2 py-1 text-[10px] font-bold text-neutral-800 shadow-sm">{p.name}</span>
              <span className="absolute right-2 top-2 rounded-full bg-[#ff9124] px-1.5 py-0.5 text-[8.5px] font-bold text-white">{p.tag}</span>
            </div>
            <div className="flex items-end justify-between p-2.5">
              <div>
                <span className="text-[16px] font-black text-[#ff4d24]">¥{p.price}</span>
                <span className="ml-1.5 text-[10px] text-neutral-400 line-through">¥{p.orig}</span>
              </div>
              <span className="rounded-full bg-[#282b29] p-1.5 text-[#b8e0d8]"><Icon name="cart" className="h-3.5 w-3.5" /></span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export function MallScreen({ go }: { go: (s: string) => void }) {
  const [cat, setCat] = useState('全部')
  return (
    <div className="pb-6">
      <NavBar title="商城" />
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-2">
        {['全部', '镜架', '镜片', '隐形眼镜', '太阳镜', '儿童'].map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-medium ${cat === c ? 'bg-teal-600 text-white shadow-md shadow-teal-600/25' : 'bg-white text-neutral-600 shadow-sm'}`}>{c}</button>
        ))}
      </div>
      <div className="space-y-2.5 px-4 pt-1">
        {[...products, { name: '依视路钻晶 A4 1.60', price: '980', orig: '1,280', tag: '严选', tint: 'from-violet-200/60 to-violet-50/50' }].map((p) => (
          <button key={p.name} onClick={() => go('product')} className="flex w-full gap-3 rounded-3xl bg-white p-3 text-left shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
            <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${p.tint}`}>
              <Icon name="glasses" className="h-8 w-8 text-teal-900/45" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-semibold text-neutral-900">{p.name}</div>
              <div className="mt-1 flex gap-1"><Tag>{p.tag}</Tag><Tag tone="neutral">门店有货</Tag></div>
              <div className="mt-1.5 flex items-end justify-between">
                <div>
                  <span className="text-[15px] font-bold text-rose-500">¥{p.price}</span>
                  <span className="ml-1.5 text-[10px] text-neutral-400 line-through">¥{p.orig}</span>
                </div>
                <span className="rounded-full bg-teal-600 p-1.5 text-white"><Icon name="cart" className="h-4 w-4" /></span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export function ProductScreen({ go, back }: { go: (s: string) => void; back: () => void }) {
  const [mode, setMode] = useState<'buy' | 'book'>('buy')
  const [person, setPerson] = useState('')
  return (
    <div className="pb-4">
      <NavBar title="商品详情" right={<span className="w-8" />}
        left={<button onClick={back} className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm"><Icon name="chevron" className="h-4 w-4 rotate-180 text-neutral-700" /></button>} />
      <div className="mx-4 flex h-52 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-200/70 to-teal-50/50">
        <Icon name="glasses" className="h-20 w-20 text-teal-900/45" />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[17px] font-bold text-neutral-900">纯钛商务全框 HB-2201</div>
            <div className="mt-1 flex gap-1.5"><Tag tone="orange">热销</Tag><Tag>纯钛 · 仅 12g</Tag></div>
          </div>
          <div className="text-right">
            <div className="text-[20px] font-bold text-rose-500">¥899</div>
            <div className="text-[10.5px] text-neutral-400 line-through">¥1,199</div>
          </div>
        </div>

        <Card className="mt-3">
          <div className="mb-2 text-[13px] font-semibold text-neutral-900">规格参数</div>
          <div className="grid grid-cols-2 gap-y-1.5 text-[12px] text-neutral-600">
            <span>材质：β 钛</span><span>重量：12g</span>
            <span>框型：全框方框</span><span>适合：商务 / 通勤</span>
          </div>
        </Card>

        <Card className="mt-2.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[13px] font-semibold text-neutral-900">门店现货</span>
            <span className="text-[11px] text-teal-600">查看附近门店</span>
          </div>
          {[['东城万达店', '有货 · 3 件'], ['南城汇一城店', '有货 · 1 件'], ['虎门天虹店', '可 24h 调货']].map(([s, v]) => (
            <div key={s} className="flex items-center justify-between border-t border-neutral-100 py-2 text-[12px] first:border-0">
              <span className="flex items-center gap-1.5 text-neutral-700"><Icon name="store" className="h-4 w-4 text-neutral-400" />{s}</span>
              <span className={v.includes('有货') ? 'text-teal-600' : 'text-orange-500'}>{v}</span>
            </div>
          ))}
        </Card>

        {/* 购买方式：直接购买 / 预约验光配镜 */}
        <Card className="mt-2.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[13px] font-semibold text-neutral-900">购买方式</span>
            <span className="text-[10.5px] text-neutral-400">配镜需有效验光数据</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button onClick={() => setMode('buy')}
              className={`rounded-2xl border p-2.5 text-left transition-all ${mode === 'buy' ? 'border-teal-600 bg-teal-50/60' : 'border-neutral-100 bg-neutral-50/60'}`}>
              <div className={`text-[12px] font-bold ${mode === 'buy' ? 'text-teal-700' : 'text-neutral-700'}`}>直接购买</div>
              <div className="mt-0.5 text-[9.5px] leading-3.5 text-neutral-400">已有验光数据<br />或仅购镜架</div>
            </button>
            <button onClick={() => setMode('book')}
              className={`rounded-2xl border p-2.5 text-left transition-all ${mode === 'book' ? 'border-teal-600 bg-teal-50/60' : 'border-neutral-100 bg-neutral-50/60'}`}>
              <div className={`text-[12px] font-bold ${mode === 'book' ? 'text-teal-700' : 'text-neutral-700'}`}>预约验光配镜</div>
              <div className="mt-0.5 text-[9.5px] leading-3.5 text-neutral-400">到店验光师一对一<br />验完直接配</div>
            </button>
          </div>

          {mode === 'book' && (
            <div className="mt-2 space-y-1.5 border-t border-neutral-50 pt-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold text-neutral-500">选择验光师</span>
                <span className="text-[10px] text-neutral-400">东城万达店</span>
              </div>
              {staffByType['眼科门诊预约'].people.map((p, i) => {
                const sel = person === p.name
                return (
                  <button key={p.name} onClick={() => setPerson(sel ? '' : p.name)}
                    className={`flex w-full items-center gap-2.5 rounded-2xl px-2.5 py-2 text-left transition-all ${sel ? 'bg-[#282b29]' : 'bg-neutral-50/80'}`}>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[12px] font-black ${sel ? 'bg-[#b8e0d8] text-[#282b29]' : avatarTones[i % avatarTones.length]}`}>{p.name[0]}</span>
                    <span className="flex-1">
                      <span className={`block text-[12px] font-bold leading-tight ${sel ? 'text-white' : 'text-neutral-900'}`}>{p.name} <span className={`text-[9px] font-normal ${sel ? 'text-[#b8e0d8]/75' : 'text-neutral-400'}`}>{p.title}</span></span>
                      <span className="mt-0.5 flex items-center gap-1">
                        <Stars n={p.rating} dark={sel} />
                        <span className={`font-mono text-[9.5px] font-bold ${sel ? 'text-[#b8e0d8]' : 'text-neutral-600'}`}>{p.rating}</span>
                        <span className={`text-[8.5px] ${sel ? 'text-white/40' : 'text-neutral-300'}`}>({p.reviews})</span>
                      </span>
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[8.5px] font-semibold ${sel ? 'bg-[#b8e0d8]/15 text-[#b8e0d8]' : 'bg-teal-50 text-teal-600'}`}>{p.slots}</span>
                  </button>
                )
              })}
              <div className="px-1 text-[10px] text-neutral-400">下单后可在「预约」页选择到店日期与时段</div>
            </div>
          )}
        </Card>

        <Card className="mt-2.5">
          <div className="flex items-center gap-2 text-[12px] text-neutral-600">
            <Icon name="shield" className="h-4 w-4 text-teal-600" /> 配镜享 180 天质保 · 免费调校保养 · 电子质保卡
          </div>
        </Card>
      </div>

      <div className="sticky bottom-0 z-20 flex items-center gap-2 border-t border-neutral-100 bg-white/95 px-4 py-3 backdrop-blur">
        <button className="flex flex-col items-center text-neutral-500"><Icon name="cart" className="h-5 w-5" /><span className="text-[9px]">购物车</span></button>
        <button className="ml-2 flex-1 rounded-full border border-teal-600 py-2.5 text-[13px] font-semibold text-teal-600">加入购物车</button>
        <button onClick={() => go(mode === 'book' ? 'booking' : 'progress')} className="flex-1 rounded-full bg-teal-600 py-2.5 text-[13px] font-semibold text-white shadow-md shadow-teal-600/30">
          {mode === 'book' ? `预约验光并购镜${person ? ` · ${person}` : ''}` : '立即配镜'}
        </button>
      </div>
    </div>
  )
}

const bookingTypes = [
  { icon: 'cart', label: '配镜预约', desc: '到店选购 · 验光配镜一站式', badge: '验光 + 选镜 + 加工一站搞定' },
  { icon: 'glasses', label: '取镜预约', desc: '眼镜已到店，约时间取镜', badge: '订单 HB2026… 待取镜' },
  { icon: 'eye', label: '眼科门诊预约', desc: '验光 / 视光检查 / 复查', badge: '副主任视光师坐诊' },
  { icon: 'wrench', label: '售后预约', desc: '调校 / 维修 / 换鼻托', badge: '免费基础保养' },
] as const

type Person = { name: string; title: string; rating: number; reviews: number; tag: string; slots: string }
const staffByType: Record<string, { role: string; people: Person[] }> = {
  配镜预约: {
    role: '配镜顾问',
    people: [
      { name: '周雅琴', title: '资深配镜顾问', rating: 4.9, reviews: 386, tag: '脸型分析 · 搭配推荐', slots: '今日可约' },
      { name: '林俊熙', title: '配镜顾问', rating: 4.8, reviews: 240, tag: '商务镜架 · 品牌讲解', slots: '今日可约' },
      { name: '张倩', title: '配镜顾问', rating: 4.7, reviews: 175, tag: '青少年配镜 · 套餐规划', slots: '明日可约' },
    ],
  },
  取镜预约: {
    role: '服务顾问',
    people: [
      { name: '张倩', title: '资深配镜顾问', rating: 4.9, reviews: 410, tag: '取镜讲解 · 镜架调校', slots: '今日可约' },
      { name: '刘洋', title: '配镜顾问', rating: 4.8, reviews: 265, tag: '佩戴指导 · 复查提醒', slots: '今日可约' },
      { name: '赵敏', title: '配镜顾问', rating: 4.6, reviews: 98, tag: '会员服务 · 积分兑换', slots: '明日可约' },
    ],
  },
  眼科门诊预约: {
    role: '验光师',
    people: [
      { name: '陈静怡', title: '副主任视光师', rating: 4.9, reviews: 326, tag: '青少年近视防控', slots: '今日可约' },
      { name: '李伟东', title: '高级验光师', rating: 4.8, reviews: 208, tag: '渐进多焦点验配', slots: '今日可约' },
      { name: '黄晓雯', title: '视光师', rating: 4.7, reviews: 152, tag: '角膜接触镜验配', slots: '周三起可约' },
    ],
  },
  售后预约: {
    role: '调校技师',
    people: [
      { name: '王建国', title: '高级技师 · 12 年', rating: 4.9, reviews: 522, tag: '精密调校 · 焊接修复', slots: '今日可约' },
      { name: '陈志明', title: '技师', rating: 4.7, reviews: 233, tag: '快修 · 换鼻托螺丝', slots: '今日可约' },
      { name: '吴海涛', title: '技师', rating: 4.6, reviews: 141, tag: '保养清洗 · 整形', slots: '明日可约' },
    ],
  },
}

function Stars({ n, dark }: { n: number; dark?: boolean }) {
  return (
    <span className="flex items-center gap-[2px]">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className={`h-2.5 w-2.5 ${i <= Math.round(n) ? 'fill-amber-400' : dark ? 'fill-white/15' : 'fill-neutral-200'}`}>
          <path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z" />
        </svg>
      ))}
    </span>
  )
}

const avatarTones = ['bg-teal-100 text-teal-700', 'bg-rose-100 text-rose-600', 'bg-amber-100 text-amber-700', 'bg-indigo-100 text-indigo-600']

export function BookingScreen() {
  const [store, setStore] = useState('东城万达店')
  const [slot, setSlot] = useState('')
  const [day, setDay] = useState('明天 12-16')
  const [done, setDone] = useState(false)
  const [type, setType] = useState('配镜预约')
  const [person, setPerson] = useState('')
  const { role, people } = staffByType[type]
  return (
    <div className="pb-6">
      {/* 编辑式页眉 */}
      <div className="px-4 pt-2">
        <div className="text-[26px] font-black leading-none text-teal-950">预约服务</div>
        <div className="mt-1.5 text-[11px] text-neutral-400">配镜 · 取镜 · 门诊 · 售后，一键约到店</div>
      </div>

      {/* 预约类型：编号编辑式卡片，选中为深橄榄底 */}
      <div className="mt-4 space-y-2.5 px-4">
        {bookingTypes.map((b, i) => {
          const sel = type === b.label
          return (
            <button key={b.label} onClick={() => { setType(b.label); setDone(false); setPerson('') }}
              className={`w-full rounded-3xl p-4 text-left transition-all ${sel ? 'bg-[#282b29] shadow-xl shadow-neutral-900/25' : 'bg-white shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]'}`}>
              <div className="flex items-center gap-3.5">
                <span className={`font-mono text-[11px] font-medium ${sel ? 'text-[#b8e0d8]' : 'text-neutral-300'}`}>0{i + 1}</span>
                <span className={`h-8 w-px ${sel ? 'bg-white/15' : 'bg-neutral-100'}`} />
                <span className="flex-1">
                  <span className={`block text-[15px] font-bold ${sel ? 'text-white' : 'text-neutral-900'}`}>{b.label}</span>
                  <span className={`mt-0.5 block text-[11px] ${sel ? 'text-[#b8e0d8]/75' : 'text-neutral-400'}`}>{b.desc}</span>
                </span>
                <Icon name={b.icon as never} className={`h-5 w-5 ${sel ? 'text-[#b8e0d8]' : 'text-teal-600'}`} />
              </div>
              <div className={`mt-2.5 pl-9 text-[10px] ${sel ? 'text-[#b8e0d8]/60' : 'text-neutral-400'}`}>{b.badge}</div>
            </button>
          )
        })}
      </div>

      {/* 选择验光师 / 服务人员 */}
      <div className="mb-2 mt-5 flex items-baseline justify-between px-4">
        <span className="text-[15px] font-bold text-neutral-900">选择{role}</span>
        <span className="text-[11px] text-neutral-400">{store} · 持证上岗</span>
      </div>
      <div className="no-scrollbar flex gap-2.5 overflow-x-auto px-4 pb-1">
        {/* 不指定 */}
        <button onClick={() => setPerson('')}
          className={`w-[118px] shrink-0 rounded-3xl border-2 border-dashed p-3 text-left transition-all ${person === '' ? 'border-teal-500 bg-teal-50/60' : 'border-neutral-200 bg-white'}`}>
          <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${person === '' ? 'bg-teal-600 text-white' : 'bg-neutral-100 text-neutral-400'}`}>
            <Icon name="users" className="h-5 w-5" />
          </span>
          <div className="mt-2 text-[12.5px] font-bold text-neutral-900">门店安排</div>
          <div className="mt-0.5 text-[9.5px] leading-4 text-neutral-400">智能分配<br />当日最优人员</div>
        </button>
        {people.map((p, i) => {
          const sel = person === p.name
          return (
            <button key={p.name} onClick={() => setPerson(p.name)}
              className={`w-[138px] shrink-0 rounded-3xl p-3 text-left transition-all ${sel ? 'bg-[#282b29] shadow-xl shadow-neutral-900/25' : 'bg-white shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]'}`}>
              <div className="flex items-center gap-2">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[14px] font-black ${sel ? 'bg-[#b8e0d8] text-[#282b29]' : avatarTones[i % avatarTones.length]}`}>{p.name[0]}</span>
                <span>
                  <span className={`block text-[12.5px] font-bold leading-tight ${sel ? 'text-white' : 'text-neutral-900'}`}>{p.name}</span>
                  <span className={`mt-0.5 block text-[8.5px] ${sel ? 'text-[#b8e0d8]/75' : 'text-neutral-400'}`}>{p.title}</span>
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <Stars n={p.rating} dark={sel} />
                <span className={`font-mono text-[10px] font-bold ${sel ? 'text-[#b8e0d8]' : 'text-neutral-700'}`}>{p.rating}</span>
                <span className={`text-[8.5px] ${sel ? 'text-white/40' : 'text-neutral-300'}`}>({p.reviews})</span>
              </div>
              <div className={`mt-1.5 truncate text-[9.5px] ${sel ? 'text-white/60' : 'text-neutral-400'}`}>{p.tag}</div>
              <div className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[8.5px] font-semibold ${sel ? 'bg-[#b8e0d8]/15 text-[#b8e0d8]' : 'bg-teal-50 text-teal-600'}`}>{p.slots}</div>
            </button>
          )
        })}
      </div>

      {/* 日期横条 */}
      <div className="mb-2 mt-5 flex items-baseline justify-between px-4">
        <span className="text-[15px] font-bold text-neutral-900">选择日期与时段</span>
        <span className="text-[11px] text-neutral-400">{role} · {person || '门店安排'}</span>
      </div>
      <div className="flex gap-2 px-4">
        {['今天 12-15', '明天 12-16', '周三 12-17', '周四 12-18'].map((d, i) => (
          <button key={d} disabled={i === 0} onClick={() => setDay(d)}
            className={`flex-1 rounded-2xl py-2.5 text-center ${i === 0 ? 'bg-neutral-100/60 text-neutral-300' : day === d ? 'bg-[#282b29] text-white shadow-md' : 'bg-white text-neutral-600 shadow-sm'}`}>
            <div className="text-[11.5px] font-bold">{d.split(' ')[0]}</div>
            <div className={`mt-0.5 text-[9px] ${day === d && i !== 0 ? 'text-[#b8e0d8]' : 'text-neutral-400'}`}>{d.split(' ')[1]}</div>
          </button>
        ))}
      </div>

      {/* 时段网格 */}
      <div className="mx-4 mt-3 rounded-3xl bg-white p-4 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {['东城万达店', '南城汇一城店', '虎门天虹店'].map((s) => (
            <button key={s} onClick={() => setStore(s)} className={`rounded-full px-3 py-1.5 text-[11.5px] ${store === s ? 'bg-teal-600 text-white' : 'bg-neutral-100 text-neutral-600'}`}>{s}</button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {['10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '16:00', '19:00', '19:30'].map((t, i) => (
            <button key={t} disabled={i === 2 || i === 5} onClick={() => setSlot(t)}
              className={`rounded-xl py-2.5 text-[12.5px] font-semibold ${i === 2 || i === 5 ? 'bg-neutral-50 text-neutral-300 line-through' : slot === t ? 'bg-[#282b29] text-[#b8e0d8] shadow-md' : 'bg-neutral-50 text-neutral-700'}`}>{t}</button>
          ))}
        </div>
        <button disabled={!slot} onClick={() => setDone(true)}
          className={`mt-4 w-full rounded-full py-3 text-[13px] font-bold transition-all ${done ? 'bg-[#b8e0d8] text-[#282b29]' : slot ? 'bg-[#282b29] text-white shadow-lg shadow-neutral-900/25' : 'bg-neutral-100 text-neutral-400'}`}>
          {done ? `✓ 已预约 ${store} · ${day.split(' ')[0]} ${slot} · ${person || '门店安排'}` : slot ? '确认预约' : '请选择时段'}
        </button>
      </div>

      {/* 我的预约 */}
      <div className="mb-2 mt-5 flex items-baseline justify-between px-4">
        <span className="text-[15px] font-bold text-neutral-900">我的预约</span>
        <span className="text-[11px] text-neutral-400">全部</span>
      </div>
      <div className="mx-4 rounded-3xl bg-white px-4 py-1 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        <div className="flex items-center gap-3 border-b border-neutral-50 py-3.5">
          <span className="font-mono text-[10px] text-teal-600">12-18</span>
          <div className="flex-1">
            <div className="text-[13px] font-semibold text-neutral-900">取镜 · 东城万达店 15:00</div>
            <div className="text-[10.5px] text-neutral-400">到店出示核销码</div>
          </div>
          <Tag tone="orange">待到店</Tag>
        </div>
        <div className="flex items-center gap-3 py-3.5">
          <span className="font-mono text-[10px] text-neutral-400">12-16</span>
          <div className="flex-1">
            <div className="text-[13px] font-semibold text-neutral-900">眼科门诊 · 验光复查</div>
            <div className="text-[10.5px] text-neutral-400">陈静怡 · 视光检查室 2</div>
          </div>
          <Tag>已确认</Tag>
        </div>
      </div>
    </div>
  )
}

const steps = ['验光完成', '选定镜架', '选定镜片', '下单加工', '加工中', '质检完成', '配送至门店', '待取镜', '已完成']

export function ProgressScreen() {
  const current = 4
  const [sub, setSub] = useState(true)
  return (
    <div className="pb-6">
      {/* 编辑式页眉 */}
      <div className="px-4 pt-2">
        <div className="text-[26px] font-black leading-none text-teal-950">配镜进度</div>
      </div>

      {/* 状态主卡：深橄榄 + 薄荷，超大节点数字 */}
      <div className="relative mx-4 mt-4 overflow-hidden rounded-3xl bg-[#282b29] p-5 text-white shadow-xl shadow-neutral-900/25">
        <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full border-[12px] border-[#b8e0d8]/10" />
        <div className="relative flex items-end justify-between">
          <div>
            <div className="font-mono text-[9px] tracking-[0.25em] text-[#b8e0d8]/70">ORDER HB202612120036</div>
            <div className="mt-1.5 text-[15px] font-bold">纯钛商务全框 + 蔡司防蓝光</div>
            <div className="mt-0.5 text-[10.5px] text-white/40">东城万达店 · 加工师 王师傅</div>
          </div>
          <div className="text-right">
            <div className="text-[36px] font-black leading-none tracking-tight text-[#b8e0d8]">05<span className="text-[15px] font-bold text-white/35">/09</span></div>
            <div className="mt-1 text-[10px] tracking-[0.2em] text-white/50">当前 · 加工中</div>
          </div>
        </div>
        <div className="relative mt-4 h-1 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-[56%] rounded-full bg-[#b8e0d8]" />
        </div>
        <div className="relative mt-3 flex items-center gap-1.5 text-[11px] text-[#b8e0d8]">
          <Icon name="clock" className="h-3.5 w-3.5" /> 预计 12月18日 到店，将第一时间通知您
        </div>
      </div>

      {/* 时间轴 */}
      <div className="mx-4 mt-3.5 rounded-3xl bg-white p-5 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        {steps.map((s, i) => (
          <div key={s} className="flex gap-3.5">
            <div className="flex flex-col items-center">
              <span className={`flex items-center justify-center rounded-full font-bold ${i < current ? 'h-5 w-5 bg-[#282b29] text-[10px] text-[#b8e0d8]' : i === current ? 'h-7 w-7 bg-[#282b29] text-[11px] text-[#b8e0d8] ring-4 ring-[#b8e0d8]/40' : 'h-5 w-5 border border-neutral-200 bg-white text-[10px] text-neutral-400'}`}>
                {i < current ? <Icon name="check" className="h-3 w-3" /> : i + 1}
              </span>
              {i < steps.length - 1 && <span className={`w-0.5 flex-1 ${i < current ? 'bg-[#282b29]/70' : 'bg-neutral-100'}`} style={{ minHeight: 24 }} />}
            </div>
            <div className={`-mt-0.5 pb-4 ${i === current ? 'pt-1' : ''}`}>
              <div className={`text-[13px] ${i === current ? 'text-[15px] font-black text-teal-950' : i < current ? 'font-medium text-neutral-800' : 'text-neutral-300'}`}>{s}</div>
              {i === current && <div className="mt-0.5 text-[10.5px] text-neutral-400">12月15日 09:20 · 镜片打磨中</div>}
              {i < current && <div className="mt-0.5 font-mono text-[9.5px] text-neutral-400">12-{12 + i} DONE</div>}
            </div>
          </div>
        ))}
      </div>

      {/* 提醒开关：薄荷底 */}
      <div className="mx-4 mt-3.5 flex items-center justify-between rounded-3xl bg-[#b8e0d8] px-4 py-3.5">
        <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#282b29]"><Icon name="bell" className="h-4 w-4" /> 进度变动微信提醒</div>
        <button onClick={() => setSub(!sub)} className={`h-6 w-11 rounded-full p-0.5 transition-colors ${sub ? 'bg-[#282b29]' : 'bg-white/70'}`}>
          <span className={`block h-5 w-5 rounded-full shadow transition-transform ${sub ? 'translate-x-5 bg-[#b8e0d8]' : 'bg-white'}`} />
        </button>
      </div>
    </div>
  )
}

const checkinWeek = [
  { d: '一', pts: 5, state: 'done' }, { d: '二', pts: 5, state: 'done' }, { d: '三', pts: 5, state: 'done' },
  { d: '四', pts: 5, state: 'done' }, { d: '五', pts: 5, state: 'done' }, { d: '六', pts: 5, state: 'today' },
  { d: '日', pts: 20, state: 'locked' },
] as const

export function ProfileScreen({ go }: { go: (s: string) => void }) {
  const [checked, setChecked] = useState(false)
  return (
    <div className="pb-6">
      {/* 编辑式页眉 */}
      <div className="px-4 pt-2">
        <div className="text-[26px] font-black leading-none text-teal-950">我的</div>
      </div>

      {/* 会员卡：深橄榄 + 薄荷 */}
      <div className="relative mx-4 mt-4 overflow-hidden rounded-3xl bg-[#282b29] p-5 text-white shadow-xl shadow-neutral-900/25">
        <div className="pointer-events-none absolute -bottom-14 -right-10 h-36 w-36 rounded-full border-[14px] border-[#b8e0d8]/10" />
        <div className="relative flex items-start justify-between">
          <div>
            <div className="font-mono text-[9px] tracking-[0.3em] text-[#b8e0d8]/70">HENGBO MEMBER</div>
            <div className="mt-1.5 flex items-center gap-2 text-[16px] font-bold">王先生
              <span className="rounded-full bg-[#b8e0d8] px-2 py-0.5 text-[9.5px] font-bold text-[#282b29]">金卡会员</span>
            </div>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b8e0d8]/15 text-[14px] font-bold text-[#b8e0d8]">亨</span>
        </div>
        <div className="relative mt-5 flex items-end justify-between">
          <div>
            <div className="font-mono text-[9px] tracking-[0.2em] text-white/40">积分 POINTS</div>
            <div className="mt-0.5 text-[28px] font-black leading-none tracking-tight text-[#b8e0d8]">2,680</div>
          </div>
          <div className="text-right text-[10.5px] text-white/50">
            <div>优惠券 4 张</div>
            <div className="mt-0.5 font-mono">NO.8868 2026</div>
          </div>
        </div>
      </div>

      {/* 打卡赚积分 */}
      <div className="mb-2 mt-5 flex items-baseline justify-between px-4">
        <span className="text-[15px] font-bold text-neutral-900">打卡赚积分</span>
        <span className="font-mono text-[9px] tracking-[0.2em] text-neutral-400">STREAK {checked ? 6 : 5} DAYS</span>
      </div>
      <div className="mx-4 rounded-3xl bg-white p-4 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        <div className="grid grid-cols-7 gap-1.5">
          {checkinWeek.map((c) => {
            const isToday = c.state === 'today'
            const done = c.state === 'done' || (isToday && checked)
            return (
              <div key={c.d} className={`flex flex-col items-center rounded-2xl py-2 ${done ? 'bg-[#282b29]' : isToday ? 'bg-[#b8e0d8]/40 ring-1 ring-teal-500/40' : 'bg-neutral-50'}`}>
                <span className={`text-[9px] ${done ? 'text-[#b8e0d8]/70' : 'text-neutral-400'}`}>{c.d}</span>
                <span className={`mt-1 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-black ${done ? 'bg-[#b8e0d8] text-[#282b29]' : isToday ? 'bg-white text-teal-700' : 'bg-white text-neutral-300'}`}>
                  {done ? '✓' : `+${c.pts}`}
                </span>
                <span className={`mt-1 text-[8px] ${done ? 'text-white/40' : 'text-neutral-300'}`}>{c.pts}分{c.d === '日' ? '礼包' : ''}</span>
              </div>
            )
          })}
        </div>
        <button onClick={() => setChecked(true)} disabled={checked}
          className={`mt-3 w-full rounded-full py-2.5 text-[12.5px] font-bold transition-all ${checked ? 'bg-[#b8e0d8] text-[#282b29]' : 'bg-[#282b29] text-white shadow-lg shadow-neutral-900/20'}`}>
          {checked ? '✓ 今日已打卡 · 积分 +5' : '今日打卡 · 领 5 积分'}
        </button>
        <div className="mt-2 text-center text-[10px] text-neutral-400">连续打卡 7 天额外 +20 大礼包 · 100 积分抵 ¥1</div>
      </div>

      {/* 验光档案：大数字编辑式 */}
      <div className="mb-2 mt-5 flex items-baseline justify-between px-4">
        <span className="text-[15px] font-bold text-neutral-900">验光档案</span>
        <span className="font-mono text-[9px] tracking-[0.2em] text-neutral-400">UPDATED 2026-12-12</span>
      </div>
      <div className="mx-4 rounded-3xl bg-white p-5 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        <div className="flex items-center">
          {[['右眼', 'OD', '-3.25', '散光 -0.50'], ['左眼', 'OS', '-3.50', '散光 -0.75']].map(([label, code, deg, ast], i) => (
            <div key={code} className={`flex-1 ${i === 0 ? 'border-r border-neutral-100 pr-4' : 'pl-4'}`}>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[11px] font-bold text-neutral-800">{label}</span>
                <span className="font-mono text-[9px] tracking-[0.2em] text-teal-600">{code}</span>
              </div>
              <div className="mt-1 text-[26px] font-black leading-none tracking-tight text-teal-950">{deg}</div>
              <div className="mt-1 text-[10px] text-neutral-400">{ast}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t border-neutral-50 pt-3 text-center text-[10.5px] text-neutral-400">瞳距 64mm · 建议 12 个月后复查</div>
      </div>

      {/* 电子质保卡 */}
      <div className="mx-4 mt-3 flex items-center gap-3 rounded-3xl bg-white p-4 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#b8e0d8]/50 text-[#282b29]"><Icon name="shield" className="h-5 w-5" /></span>
        <div className="flex-1">
          <div className="text-[13px] font-semibold text-neutral-900">HB-2201 电子质保卡</div>
          <div className="text-[10.5px] text-neutral-400">质保至 2027-06-12 · 剩余 180 天</div>
        </div>
        <span className="font-mono text-[10px] text-teal-600">↗</span>
      </div>

      {/* 服务清单：分隔线极简 */}
      <div className="mb-2 mt-5 px-4"><span className="text-[15px] font-bold text-neutral-900">服务</span></div>
      <div className="mx-4 rounded-3xl bg-white px-4 py-1 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        {[
          ['file', '我的订单', 'progress'],
          ['msg', '投诉与建议', ''],
          ['pin', '门店导航', ''],
          ['ticket', '优惠券 / 发票', ''],
          ['users', '家庭视力档案', ''],
        ].map(([icon, label, target], i) => (
          <button key={label} onClick={() => target && go(target)} className={`flex w-full items-center gap-3 py-3.5 text-left ${i > 0 ? 'border-t border-neutral-50' : ''}`}>
            <Icon name={icon as never} className="h-[18px] w-[18px] text-teal-600" />
            <span className="flex-1 text-[13px] font-medium text-neutral-800">{label}</span>
            <span className="font-mono text-[11px] text-neutral-300">↗</span>
          </button>
        ))}
      </div>
    </div>
  )
}
