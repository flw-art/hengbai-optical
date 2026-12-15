import { useRef, useState } from 'react'
import { PhoneFrame } from './components/phone'
import { Icon } from './components/icons'
import { HomeScreen, MallScreen, ProductScreen, BookingScreen, ProgressScreen, ProfileScreen } from './screens/customer'
import { StaffBoardScreen, FiveSScreen, TransferScreen, ScheduleScreen, LeaveScreen, SalesScreen } from './screens/staff'
import { ManagerStatsScreen, SuppliesScreen } from './screens/manager'
import { HqDashboardScreen, CampaignScreen } from './screens/hq'

type RoleId = 'customer' | 'staff' | 'manager' | 'hq'

const roles: { id: RoleId; label: string; desc: string }[] = [
  { id: 'customer', label: '顾客端', desc: '商城 / 支付 / 进度 / 预约' },
  { id: 'staff', label: '店员端', desc: '预约核销 / 5S / 排班请假 / 业绩' },
  { id: 'manager', label: '店长端', desc: '门店数据 / 耗材 / 设备' },
  { id: 'hq', label: '总部端', desc: '全局看板 / 活动推广' },
]

const screens: Record<RoleId, { id: string; label: string }[]> = {
  customer: [
    { id: 'home', label: '首页' },
    { id: 'mall', label: '商城列表' },
    { id: 'product', label: '商品详情' },
    { id: 'booking', label: '预约中心' },
    { id: 'progress', label: '配镜进度' },
    { id: 'profile', label: '会员中心' },
  ],
  staff: [
    { id: 'board', label: '今日预约看板' },
    { id: 'fives', label: '5S 清洁打卡' },
    { id: 'transfer', label: '调货申请' },
    { id: 'schedule', label: '我的排班' },
    { id: 'leave', label: '请假申请' },
    { id: 'sales', label: '我的业绩' },
  ],
  manager: [
    { id: 'mstats', label: '门店数据看板' },
    { id: 'supplies', label: '耗材与设备' },
  ],
  hq: [
    { id: 'hqdash', label: '全局经营看板' },
    { id: 'campaign', label: '活动推广' },
  ],
}

const customerTabs = [
  { id: 'home', label: '首页', icon: 'home' },
  { id: 'mall', label: '商城', icon: 'grid' },
  { id: 'booking', label: '预约', icon: 'calendar' },
  { id: 'progress', label: '进度', icon: 'progress' },
  { id: 'profile', label: '我的', icon: 'user' },
] as const

const roleTabs: Record<RoleId, readonly { id: string; label: string; icon: string }[]> = {
  customer: customerTabs,
  staff: [
    { id: 'board', label: '预约', icon: 'calendar' },
    { id: 'fives', label: '5S', icon: 'check' },
    { id: 'transfer', label: '调货', icon: 'truck' },
    { id: 'schedule', label: '排班', icon: 'clock' },
    { id: 'leave', label: '请假', icon: 'file' },
    { id: 'sales', label: '业绩', icon: 'chart' },
  ],
  manager: [
    { id: 'mstats', label: '数据', icon: 'chart' },
    { id: 'supplies', label: '耗材设备', icon: 'box' },
  ],
  hq: [
    { id: 'hqdash', label: '看板', icon: 'chart' },
    { id: 'campaign', label: '活动', icon: 'mega' },
  ],
}

function TabBar({ active, onSelect, items }: { active: string; onSelect: (id: string) => void; items: readonly { id: string; label: string; icon: string }[] }) {
  return (
    <div className="z-20 flex border-t border-neutral-200/70 bg-white/95 pb-1.5 pt-1 backdrop-blur-md">
      {items.map((t) => {
        const on = active === t.id
        return (
          <button key={t.id} onClick={() => onSelect(t.id)} className={`relative flex flex-1 flex-col items-center gap-0.5 py-1.5 transition-colors ${on ? 'text-teal-700' : 'text-neutral-400'}`}>
            {on && <span className="absolute -top-1 h-1 w-6 rounded-full bg-teal-700" />}
            <Icon name={t.icon as never} className="h-5 w-5" />
            <span className={`text-[10px] ${on ? 'font-bold' : ''}`}>{t.label}</span>
          </button>
        )
      })}
    </div>
  )
}

function ScreenView({ id, go, back }: { id: string; go: (s: string) => void; back: () => void }) {
  switch (id) {
    case 'home': return <HomeScreen go={go} />
    case 'mall': return <MallScreen go={go} />
    case 'product': return <ProductScreen go={go} back={back} />
    case 'booking': return <BookingScreen />
    case 'progress': return <ProgressScreen />
    case 'profile': return <ProfileScreen go={go} />
    case 'board': return <StaffBoardScreen />
    case 'fives': return <FiveSScreen />
    case 'transfer': return <TransferScreen />
    case 'schedule': return <ScheduleScreen />
    case 'leave': return <LeaveScreen />
    case 'sales': return <SalesScreen />
    case 'mstats': return <ManagerStatsScreen />
    case 'supplies': return <SuppliesScreen />
    case 'hqdash': return <HqDashboardScreen />
    case 'campaign': return <CampaignScreen />
    default: return <HomeScreen go={go} />
  }
}

export default function App() {
  const [role, setRole] = useState<RoleId>('customer')
  const [screen, setScreen] = useState('home')
  const [roleMenu, setRoleMenu] = useState(false)
  const historyRef = useRef<string[]>([])
  const go = (s: string) => { historyRef.current.push(screen); setScreen(s) }
  const back = () => setScreen(historyRef.current.pop() ?? screens[role][0].id)
  const switchRole = (r: RoleId) => { historyRef.current = []; setRole(r); setScreen(screens[r][0].id) }
  const showTabBar = !(role === 'customer' && screen === 'product')

  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#ebe8e2] text-neutral-900" style={{ fontFamily: '-apple-system, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif' }}>
      {/* 背景氛围 */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-teal-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-orange-200/40 blur-3xl" />

      {/* 顶部说明条 */}
      <header className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 pt-6 max-md:hidden">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-800 to-teal-600 text-[16px] font-bold text-white shadow-lg shadow-teal-800/25">亨</span>
          <div>
            <h1 className="text-[20px] font-bold tracking-tight">亨柏眼镜 · 小程序一期原型</h1>
            <p className="mt-0.5 text-[12.5px] text-neutral-500">四个角色 · 16 个核心界面 · 可点击交互演示</p>
          </div>
        </div>
        <div className="flex gap-2">
          {roles.map((r) => (
            <button key={r.id} onClick={() => switchRole(r.id)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${role === r.id ? 'bg-teal-700 text-white shadow-lg shadow-teal-700/30' : 'border border-neutral-300/80 bg-white/80 text-neutral-600 backdrop-blur hover:border-teal-600 hover:text-teal-700'}`}>
              {r.label}
            </button>
          ))}
        </div>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-wrap items-start justify-center gap-8 px-6 py-8 max-md:p-0">
        {/* 左侧界面清单 */}
        <aside className="w-52 shrink-0 rounded-2xl border border-white/60 bg-white/60 p-3 shadow-sm backdrop-blur-md max-md:hidden">
          <div className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
            {roles.find((r) => r.id === role)?.label} · {roles.find((r) => r.id === role)?.desc}
          </div>
          {screens[role].map((s) => (
            <button key={s.id} onClick={() => setScreen(s.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors ${screen === s.id ? 'bg-teal-700 font-semibold text-white shadow-md shadow-teal-700/25' : 'text-neutral-700 hover:bg-white'}`}>
              {s.label}
              <Icon name="chevron" className={`h-3.5 w-3.5 ${screen === s.id ? 'text-teal-100' : 'text-neutral-300'}`} />
            </button>
          ))}
          <p className="mt-3 px-2 text-[10.5px] leading-4 text-neutral-400">提示：手机内的按钮、时段选择、核销等均可点击体验。</p>
        </aside>

        {/* 手机框 */}
        <PhoneFrame viewKey={`${role}-${screen}`} footer={showTabBar ? <TabBar active={screen} onSelect={(id) => { historyRef.current = []; setScreen(id) }} items={roleTabs[role]} /> : undefined}>
          <ScreenView id={screen} go={go} back={back} />
        </PhoneFrame>

        {/* 右侧说明 */}
        <aside className="w-56 shrink-0 space-y-3 max-md:hidden">
          <div className="rounded-2xl border border-white/60 bg-white/60 p-4 shadow-sm backdrop-blur-md">
            <div className="text-[12px] font-bold text-neutral-900">当前界面</div>
            <div className="mt-1 text-[13px] font-semibold text-teal-800">{screens[role].find((s) => s.id === screen)?.label}</div>
          </div>
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-white/40 p-4 text-[11.5px] leading-5 text-neutral-500 backdrop-blur-sm">
            本原型用于一期范围确认：界面结构、信息层级与关键交互均已按最终小程序 1:1 呈现，数据为演示数据。
          </div>
        </aside>
      </main>

      {/* 移动端角色切换浮钮 */}
      <div className="fixed bottom-24 right-4 z-50 hidden flex-col items-end max-md:flex">
        {roleMenu && (
          <div className="mb-2.5 space-y-1.5">
            {roles.map((r) => (
              <button key={r.id} onClick={() => { switchRole(r.id); setRoleMenu(false) }}
                className={`block w-full rounded-full px-4 py-2 text-right text-[12px] font-semibold shadow-lg ${role === r.id ? 'bg-teal-700 text-white' : 'bg-white text-neutral-600'}`}>
                {r.label}
              </button>
            ))}
          </div>
        )}
        <button onClick={() => setRoleMenu(!roleMenu)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#282b29] text-[#b8e0d8] shadow-xl shadow-neutral-900/30">
          <Icon name="grid" className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
