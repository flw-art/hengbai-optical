import { useState } from 'react'
import { Card, NavBar, SectionTitle, Tag } from '../components/phone'
import { Icon } from '../components/icons'

const appointments = [
  { time: '10:00', name: '刘先生', type: '取镜', detail: 'HB-1187 + 防蓝光 · 尾款 ¥0', done: true },
  { time: '10:30', name: '陈女士', type: '门诊', detail: '验光 + 视功能检查 · 陈医生', done: true },
  { time: '11:30', name: '许同学', type: '门诊', detail: '离焦复查 · 陈医生', done: false },
  { time: '14:00', name: '赵女士', type: '售后', detail: '镜架调校 + 换鼻托', done: false },
  { time: '15:00', name: '王先生', type: '取镜', detail: 'HB-2201 + 蔡司 · 尾款 ¥400', done: false },
  { time: '16:30', name: '梁先生', type: '门诊', detail: '首次验光 · 美团团购券', done: false },
]

export function StaffBoardScreen() {
  const [filter, setFilter] = useState('全部')
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>({})
  const list = appointments.filter((a) => filter === '全部' || a.type === filter)
  const doneCount = appointments.filter((a) => doneMap[a.time + a.name] ?? a.done).length
  return (
    <div className="pb-6">
      <NavBar title="今日预约 · 东城万达店" right={<Tag>店员 · 小李</Tag>} />
      {/* 扫码核销（预约码 / 美团 / 抖音团购券） */}
      <div className="mx-4 mb-3 flex gap-2.5">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-teal-700 py-3 text-[13px] font-semibold text-white shadow-md shadow-teal-700/30">
          <Icon name="scan" className="h-5 w-5" /> 扫码核销
        </button>
        <button className="flex flex-1 flex-col items-start justify-center rounded-2xl bg-white px-3.5 py-2 text-left shadow-sm">
          <span className="text-[12px] font-semibold text-neutral-800">美团 / 抖音券</span>
          <span className="text-[10px] text-neutral-400">今日已核销 23 张</span>
        </button>
      </div>
      <div className="mx-4 grid grid-cols-3 gap-2">
        {[['今日预约', appointments.length], ['已核销', doneCount], ['待到店', appointments.length - doneCount]].map(([k, v]) => (
          <Card key={k} className="p-2.5 text-center">
            <div className="text-[18px] font-bold text-teal-800">{v}</div>
            <div className="text-[10.5px] text-neutral-500">{k}</div>
          </Card>
        ))}
      </div>
      <div className="mt-3 flex gap-1.5 px-4">
        {['全部', '取镜', '门诊', '售后'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium ${filter === f ? 'bg-teal-700 text-white' : 'border border-neutral-200 bg-white text-neutral-600'}`}>{f}</button>
        ))}
      </div>
      <div className="mt-2.5 space-y-2 px-4">
        {list.map((a) => {
          const isDone = doneMap[a.time + a.name] ?? a.done
          return (
            <Card key={a.time + a.name} className="flex items-center gap-3">
              <div className="w-11 text-center">
                <div className="text-[14px] font-bold text-neutral-900">{a.time}</div>
                <Tag tone={a.type === '取镜' ? 'teal' : a.type === '门诊' ? 'orange' : 'neutral'}>{a.type}</Tag>
              </div>
              <div className="min-w-0 flex-1 border-l border-neutral-100 pl-3">
                <div className={`text-[13px] font-semibold ${isDone ? 'text-neutral-400 line-through' : 'text-neutral-900'}`}>{a.name}</div>
                <div className="line-clamp-1 text-[11px] text-neutral-500">{a.detail}</div>
              </div>
              <button onClick={() => setDoneMap({ ...doneMap, [a.time + a.name]: !isDone })} className={`shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-semibold ${isDone ? 'bg-neutral-100 text-neutral-400' : 'bg-teal-700 text-white'}`}>
                {isDone ? '已核销' : '核销'}
              </button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

const transferStatus = [
  { id: 'TH-1215-03', item: '蔡司 1.67 防蓝光 ×2', from: '南城汇一城店', step: 2, steps: ['提交', '店长审批', '在途', '已收货'] },
  { id: 'TH-1214-01', item: '儿童硅胶鼻托 ×10', from: '虎门天虹店', step: 3, steps: ['提交', '店长审批', '在途', '已收货'] },
]

export function TransferScreen() {
  const [qty, setQty] = useState(1)
  const [sent, setSent] = useState(false)
  return (
    <div className="pb-6">
      <NavBar title="调货申请" />
      <Card className="mx-4">
        <div className="mb-2 text-[13px] font-semibold text-neutral-900">新建调货申请</div>
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-[12.5px] text-neutral-700">依视路钻晶 A4 1.60（本店缺货）</div>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-[12px] text-neutral-500">数量</span>
          <div className="flex items-center gap-3">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-7 w-7 rounded-lg bg-neutral-100 text-[15px] font-bold text-neutral-600">−</button>
            <span className="w-5 text-center text-[14px] font-bold">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="h-7 w-7 rounded-lg bg-teal-700 text-[15px] font-bold text-white">＋</button>
          </div>
        </div>
        <div className="mt-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-[12.5px] text-neutral-700">调出店：南城汇一城店（最近有货）</div>
        <button onClick={() => setSent(true)} className={`mt-3.5 w-full rounded-full py-2.5 text-[13px] font-semibold ${sent ? 'bg-teal-100 text-teal-700' : 'bg-teal-700 text-white'}`}>
          {sent ? '✓ 已提交，等待店长审批' : '提交申请'}
        </button>
      </Card>

      <SectionTitle title="我的调货单" />
      <div className="space-y-2.5 px-4">
        {transferStatus.map((t) => (
          <Card key={t.id}>
            <div className="flex items-center justify-between">
              <div className="text-[13px] font-semibold text-neutral-900">{t.item}</div>
              <Tag tone={t.step >= 3 ? 'teal' : 'orange'}>{t.steps[t.step]}</Tag>
            </div>
            <div className="mt-0.5 text-[11px] text-neutral-500">{t.id} · 调出：{t.from}</div>
            <div className="mt-3 flex items-center">
              {t.steps.map((s, i) => (
                <div key={s} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-center">
                    <span className={`h-2.5 w-2.5 rounded-full ${i <= t.step ? 'bg-teal-700' : 'bg-neutral-200'}`} />
                    <span className={`mt-1 whitespace-nowrap text-[9.5px] ${i <= t.step ? 'text-teal-800' : 'text-neutral-400'}`}>{s}</span>
                  </div>
                  {i < t.steps.length - 1 && <span className={`mx-1 mb-3.5 h-0.5 flex-1 ${i < t.step ? 'bg-teal-700' : 'bg-neutral-200'}`} />}
                </div>
              ))}
            </div>
            {t.step === 2 && <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-orange-50 px-2.5 py-1.5 text-[11px] text-orange-600"><Icon name="truck" className="h-3.5 w-3.5" /> 配送中，预计今日 17:00 前到店</div>}
          </Card>
        ))}
      </div>
    </div>
  )
}

export function SalesScreen() {
  const bars = [42, 65, 50, 78, 60, 92, 70]
  return (
    <div className="pb-6">
      <NavBar title="我的业绩" right={<Tag>店员 · 小李</Tag>} />
      <div className="mx-4 rounded-2xl bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 p-4 text-white shadow-lg shadow-teal-900/20">
        <div className="text-[11px] text-teal-100/80">今日销售额</div>
        <div className="mt-1 text-[28px] font-bold">¥6,240</div>
        <div className="mt-2 flex gap-4 text-[11px] text-teal-100/90">
          <span>开单 5 笔</span><span>客单价 ¥1,248</span><span>连带率 1.8</span>
        </div>
      </div>
      <Card className="mx-4 mt-3">
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-semibold text-neutral-900">本月目标完成率</span>
          <span className="font-bold text-teal-700">68%</span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-neutral-100">
          <div className="h-full w-[68%] rounded-full bg-teal-700" />
        </div>
        <div className="mt-1.5 flex justify-between text-[10.5px] text-neutral-400">
          <span>已完成 ¥8.5万</span><span>目标 ¥12.5万</span>
        </div>
      </Card>
      <Card className="mx-4 mt-3">
        <div className="mb-2 text-[13px] font-semibold text-neutral-900">近 7 日销售趋势</div>
        <div className="flex h-24 items-end justify-between gap-2 px-1">
          {bars.map((h, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <div className={`w-full rounded-t-md ${i === 5 ? 'bg-orange-500' : 'bg-teal-700/80'}`} style={{ height: `${h}%` }} />
              <span className="text-[9px] text-neutral-400">{['一', '二', '三', '四', '五', '六', '日'][i]}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mx-4 mt-3 flex items-center justify-between">
        <span className="text-[12.5px] text-neutral-700">本月提成预估</span>
        <span className="text-[16px] font-bold text-orange-600">¥2,380</span>
      </Card>
    </div>
  )
}
