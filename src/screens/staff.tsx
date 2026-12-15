import { useState } from 'react'
import { Card, Tag } from '../components/phone'
import { Icon } from '../components/icons'

function StaffHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex items-end justify-between px-4 pt-2">
      <div>
        <div className="text-[26px] font-black leading-none text-teal-950">{title}</div>
        <div className="mt-1.5 text-[11px] text-neutral-400">{sub}</div>
      </div>
      <span className="rounded-full bg-[#b8e0d8]/50 px-2.5 py-1 text-[10px] font-bold text-[#0d5048]">店员 · 小李</span>
    </div>
  )
}

function ST({ title, note }: { title: string; note?: string }) {
  return (
    <div className="mb-2 mt-5 flex items-baseline justify-between px-4">
      <span className="text-[15px] font-bold text-neutral-900">{title}</span>
      {note && <span className="text-[11px] text-neutral-400">{note}</span>}
    </div>
  )
}

const appointments = [
  { time: '10:00', name: '刘先生', type: '取镜', detail: 'HB-1187 + 防蓝光 · 尾款 ¥0', done: true },
  { time: '10:30', name: '陈女士', type: '门诊', detail: '验光 + 视功能检查 · 陈静怡', done: true },
  { time: '11:30', name: '许同学', type: '门诊', detail: '离焦复查 · 陈静怡', done: false },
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
      <StaffHeader title="今日预约" sub="东城万达店 · 12-15 周二 · 早班 9:30-17:00" />
      {/* 扫码核销（预约码 / 美团 / 抖音团购券） */}
      <div className="mx-4 mt-4 flex gap-2.5">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-3xl bg-[#282b29] py-3.5 text-[13px] font-bold text-white shadow-xl shadow-neutral-900/20">
          <Icon name="scan" className="h-5 w-5 text-[#b8e0d8]" /> 扫码核销
        </button>
        <button className="flex flex-1 flex-col items-start justify-center rounded-3xl bg-[#b8e0d8]/45 px-4 py-2 text-left">
          <span className="text-[12px] font-bold text-[#0d5048]">美团 / 抖音券</span>
          <span className="text-[10px] text-teal-800/60">今日已核销 23 张</span>
        </button>
      </div>
      <div className="mx-4 mt-3 grid grid-cols-3 gap-2">
        {[['今日预约', appointments.length], ['已核销', doneCount], ['待到店', appointments.length - doneCount]].map(([k, v]) => (
          <div key={k} className="rounded-3xl bg-white p-3 text-center shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
            <div className="text-[24px] font-black leading-none text-teal-950">{v}</div>
            <div className="mt-1 text-[10.5px] text-neutral-400">{k}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-1.5 px-4">
        {['全部', '取镜', '门诊', '售后'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${filter === f ? 'bg-[#282b29] text-white' : 'bg-white text-neutral-500 shadow-sm'}`}>{f}</button>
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
              <button onClick={() => setDoneMap({ ...doneMap, [a.time + a.name]: !isDone })} className={`shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-semibold ${isDone ? 'bg-neutral-100 text-neutral-400' : 'bg-[#282b29] text-[#b8e0d8]'}`}>
                {isDone ? '已核销' : '核销'}
              </button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

/* ---------------- 5S 清洁打卡 ---------------- */

const zones = [
  { name: '营业台面与展柜', req: '无尘无水渍 · 货品归位' },
  { name: '验光室', req: '设备消毒 · 台面整理' },
  { name: '橱窗与门头', req: '玻璃无手印 · 陈列整齐' },
  { name: '地面与休息区', req: '无杂物 · 座椅归位' },
  { name: '加工设备区', req: '设备归位 · 废料清理' },
]

export function FiveSScreen() {
  const [photos, setPhotos] = useState<Record<string, string>>({ 营业台面与展柜: '小王', 验光室: '我', 橱窗与门头: '阿芳' })
  const [sent, setSent] = useState(false)
  const doneCount = zones.filter((z) => photos[z.name]).length
  return (
    <div className="pb-6">
      <StaffHeader title="5S 清洁打卡" sub="东城万达店 · 每日闭店前完成 · 店长次日复核" />

      {/* 全店共享说明 */}
      <div className="mx-4 mt-4 flex items-center gap-2.5 rounded-3xl bg-[#b8e0d8]/40 px-4 py-3">
        <div className="flex -space-x-1.5">
          {['我', '王', '芳', '陈'].map((n, i) => (
            <span key={n} className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold ${i === 0 ? 'bg-[#282b29] text-[#b8e0d8]' : 'bg-teal-100 text-teal-700'}`}>{n}</span>
          ))}
        </div>
        <span className="text-[11px] font-semibold text-[#0d5048]">同店 4 人共享此清单 · 完成实时同步</span>
      </div>

      {/* 进度 */}
      <div className="mx-4 mt-3 rounded-3xl bg-white p-4 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        <div className="flex items-baseline justify-between">
          <span className="text-[13px] font-bold text-neutral-900">全店今日完成度</span>
          <span className="font-mono text-[11px] text-teal-700">{doneCount}/{zones.length} 区域</span>
        </div>
        <div className="mt-2.5 flex gap-1">
          {zones.map((z) => (
            <span key={z.name} className={`h-1.5 flex-1 rounded-full ${photos[z.name] ? 'bg-teal-600' : 'bg-neutral-100'}`} />
          ))}
        </div>
      </div>

      {/* 区域拍照 */}
      <ST title="区域拍照上传" note="谁拍谁打卡 · 全店可见" />
      <div className="space-y-2 px-4">
        {zones.map((z) => {
          const up = photos[z.name]
          return (
            <div key={z.name} className="flex items-center gap-3 rounded-3xl bg-white p-3.5 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
              <button onClick={() => setPhotos(up ? (({ [z.name]: _, ...rest }) => rest)(photos) : { ...photos, [z.name]: '我' })}
                className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border-2 ${up ? 'border-transparent bg-[#b8e0d8]/50' : 'border-dashed border-neutral-200 bg-neutral-50'}`}>
                {up ? <Icon name="check" className="h-5 w-5 text-teal-700" /> : <Icon name="camera" className="h-5 w-5 text-neutral-300" />}
                <span className={`mt-0.5 text-[8px] ${up ? 'text-teal-700' : 'text-neutral-300'}`}>{up ? '已拍' : '拍照'}</span>
              </button>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-bold text-neutral-900">{z.name}</div>
                <div className="mt-0.5 text-[10.5px] text-neutral-400">{z.req}</div>
              </div>
              {up
                ? <span className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold ${up === '我' ? 'bg-[#282b29] text-[#b8e0d8]' : 'bg-teal-50 text-teal-700'}`}>{up} 14:3{z.name.length} ✓</span>
                : <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[9.5px] font-bold text-orange-500">待拍</span>}
            </div>
          )
        })}
      </div>

      <div className="px-4">
        <button disabled={doneCount < zones.length || sent} onClick={() => setSent(true)}
          className={`mt-4 w-full rounded-full py-3 text-[13px] font-bold transition-all ${sent ? 'bg-[#b8e0d8] text-[#282b29]' : doneCount === zones.length ? 'bg-[#282b29] text-white shadow-lg shadow-neutral-900/20' : 'bg-neutral-100 text-neutral-400'}`}>
          {sent ? '✓ 已提交 · 等待店长复核' : doneCount === zones.length ? '提交店长复核' : `还差 ${zones.length - doneCount} 个区域`}
        </button>
      </div>

      <ST title="历史记录" />
      <div className="mx-4 rounded-3xl bg-white px-4 py-1 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        {[
          ['12-14 昨日', '98 分 · 店长已复核', 'teal'],
          ['12-13', '95 分 · 橱窗扣 2 分', 'teal'],
          ['12-12', '92 分 · 设备区扣 3 分', 'orange'],
        ].map(([d, r, tone], i) => (
          <div key={d} className={`flex items-center justify-between py-3 ${i > 0 ? 'border-t border-neutral-50' : ''}`}>
            <span className="font-mono text-[11px] text-neutral-500">{d}</span>
            <span className={`text-[11.5px] font-semibold ${tone === 'teal' ? 'text-teal-700' : 'text-orange-500'}`}>{r}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- 调货申请 ---------------- */

const transferStatus = [
  { id: 'TH-1215-03', item: '蔡司 1.67 防蓝光 ×2', from: '南城汇一城店', step: 2, steps: ['提交', '店长审批', '在途', '已收货'] },
  { id: 'TH-1214-01', item: '儿童硅胶鼻托 ×10', from: '虎门天虹店', step: 3, steps: ['提交', '店长审批', '在途', '已收货'] },
]

export function TransferScreen() {
  const [qty, setQty] = useState(1)
  const [sent, setSent] = useState(false)
  return (
    <div className="pb-6">
      <StaffHeader title="调货申请" sub="东城万达店 · 同城门店当日达" />
      <Card className="mx-4 mt-4">
        <div className="mb-2 text-[13px] font-semibold text-neutral-900">新建调货申请</div>
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-[12.5px] text-neutral-700">依视路钻晶 A4 1.60（本店缺货）</div>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-[12px] text-neutral-500">数量</span>
          <div className="flex items-center gap-3">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-7 w-7 rounded-lg bg-neutral-100 text-[15px] font-bold text-neutral-600">−</button>
            <span className="w-5 text-center text-[14px] font-bold">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="h-7 w-7 rounded-lg bg-[#282b29] text-[15px] font-bold text-[#b8e0d8]">＋</button>
          </div>
        </div>
        <div className="mt-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-[12.5px] text-neutral-700">调出店：南城汇一城店（最近有货）</div>
        <button onClick={() => setSent(true)} className={`mt-3.5 w-full rounded-full py-2.5 text-[13px] font-bold ${sent ? 'bg-[#b8e0d8] text-[#282b29]' : 'bg-[#282b29] text-white'}`}>
          {sent ? '✓ 已提交，等待店长审批' : '提交申请'}
        </button>
      </Card>

      <ST title="我的调货单" />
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
                    <span className={`h-2.5 w-2.5 rounded-full ${i <= t.step ? 'bg-teal-600' : 'bg-neutral-200'}`} />
                    <span className={`mt-1 whitespace-nowrap text-[9.5px] ${i <= t.step ? 'text-teal-800' : 'text-neutral-400'}`}>{s}</span>
                  </div>
                  {i < t.steps.length - 1 && <span className={`mx-1 mb-3.5 h-0.5 flex-1 ${i < t.step ? 'bg-teal-600' : 'bg-neutral-200'}`} />}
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

/* ---------------- 我的排班 ---------------- */

const weekShifts = [
  { d: '一 12-14', shift: '早班', time: '9:30 - 17:00', mate: '小王 · 小陈', today: false },
  { d: '二 12-15', shift: '早班', time: '9:30 - 17:00', mate: '小王 · 阿芳', today: true },
  { d: '三 12-16', shift: '晚班', time: '13:00 - 21:30', mate: '小陈 · 阿芳', today: false },
  { d: '四 12-17', shift: '晚班', time: '13:00 - 21:30', mate: '小王', today: false },
  { d: '五 12-18', shift: '早班', time: '9:30 - 17:00', mate: '小陈', today: false },
  { d: '六 12-19', shift: '晚班', time: '13:00 - 21:30', mate: '小王 · 阿芳', today: false },
  { d: '日 12-20', shift: '休息', time: '—', mate: '—', today: false },
]

export function ScheduleScreen() {
  return (
    <div className="pb-6">
      <StaffHeader title="我的排班" sub="12 月第 3 周 · 本周工时 40h · 晚班 3 次" />
      <div className="mt-4 space-y-2 px-4">
        {weekShifts.map((w) => (
          <div key={w.d} className={`flex items-center gap-3 rounded-3xl p-3.5 ${w.today ? 'bg-[#282b29] shadow-xl shadow-neutral-900/20' : 'bg-white shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]'}`}>
            <div className="w-14">
              <div className={`font-mono text-[10px] ${w.today ? 'text-[#b8e0d8]/70' : 'text-neutral-400'}`}>{w.d.split(' ')[1]}</div>
              <div className={`text-[15px] font-black ${w.today ? 'text-white' : 'text-neutral-900'}`}>周{w.d[0]}</div>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold ${w.shift === '休息' ? w.today ? 'bg-white/10 text-white/60' : 'bg-neutral-100 text-neutral-400' : w.shift === '早班' ? 'bg-[#b8e0d8]/50 text-[#0d5048]' : 'bg-[#fdc068]/30 text-[#8a5a00]'}`}>{w.shift}</span>
            <div className="flex-1">
              <div className={`font-mono text-[12px] font-bold ${w.today ? 'text-[#b8e0d8]' : 'text-neutral-700'}`}>{w.time}</div>
              <div className={`text-[9.5px] ${w.today ? 'text-white/45' : 'text-neutral-400'}`}>同班：{w.mate}</div>
            </div>
            {w.today && <span className="rounded-full bg-[#b8e0d8] px-2 py-0.5 text-[9px] font-black text-[#282b29]">今天</span>}
          </div>
        ))}
      </div>
      <div className="mx-4 mt-3 flex items-center gap-2 rounded-3xl bg-white p-3.5 text-[11px] text-neutral-500 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
        <Icon name="calendar" className="h-4 w-4 text-teal-600" /> 下周排班将于周五 18:00 发布 · 换班需店长审批
      </div>
    </div>
  )
}

/* ---------------- 请假申请 ---------------- */

const leaveTypes = ['事假', '病假', '年假', '调休']
const leaveDays = ['12-17 周四', '12-18 周五', '12-19 周六']

export function LeaveScreen() {
  const [type, setType] = useState('事假')
  const [days, setDays] = useState<string[]>(['12-17 周四'])
  const [sent, setSent] = useState(false)
  const toggle = (d: string) => setDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d])
  return (
    <div className="pb-6">
      <StaffHeader title="请假申请" sub="提前 1 天提交 · 店长审批 · 结果订阅消息推送" />

      <Card className="mx-4 mt-4">
        <div className="mb-2 text-[13px] font-semibold text-neutral-900">请假类型</div>
        <div className="flex gap-1.5">
          {leaveTypes.map((t) => (
            <button key={t} onClick={() => setType(t)} className={`flex-1 rounded-full py-2 text-[12px] font-semibold ${type === t ? 'bg-[#282b29] text-[#b8e0d8]' : 'bg-neutral-50 text-neutral-500'}`}>{t}</button>
          ))}
        </div>
        <div className="mb-2 mt-3.5 text-[13px] font-semibold text-neutral-900">请假日期 <span className="ml-1 text-[10.5px] font-normal text-neutral-400">共 {days.length} 天</span></div>
        <div className="flex gap-1.5">
          {leaveDays.map((d) => {
            const on = days.includes(d)
            return (
              <button key={d} onClick={() => toggle(d)} className={`flex-1 rounded-2xl py-2.5 text-center ${on ? 'bg-[#282b29] text-white' : 'bg-neutral-50 text-neutral-500'}`}>
                <div className={`text-[11.5px] font-bold`}>{d.split(' ')[0]}</div>
                <div className={`text-[9px] ${on ? 'text-[#b8e0d8]' : 'text-neutral-400'}`}>{d.split(' ')[1]}</div>
              </button>
            )
          })}
        </div>
        <div className="mt-3.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-[12px] text-neutral-400">事由：家里有事，需请假一天…</div>
        <button disabled={days.length === 0 || sent} onClick={() => setSent(true)}
          className={`mt-3.5 w-full rounded-full py-2.5 text-[13px] font-bold ${sent ? 'bg-[#b8e0d8] text-[#282b29]' : days.length ? 'bg-[#282b29] text-white' : 'bg-neutral-100 text-neutral-400'}`}>
          {sent ? `✓ 已提交 · ${type} ${days.length} 天 · 等待审批` : '提交申请'}
        </button>
      </Card>

      <ST title="我的请假记录" />
      <div className="space-y-2 px-4">
        {[
          { d: '12-01 事假 1 天', st: '已通过', tone: 'teal' as const, note: '店长 · 12-01 08:40 同意' },
          { d: '11-18 病假 2 天', st: '已通过', tone: 'teal' as const, note: '店长 · 11-17 21:02 同意' },
          { d: '11-02 调休 1 天', st: '已驳回', tone: 'orange' as const, note: '周末大促人手不足 · 可改期' },
        ].map((r) => (
          <div key={r.d} className="flex items-center gap-3 rounded-3xl bg-white p-3.5 shadow-[0_8px_24px_-10px_rgba(13,80,72,0.12)]">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ${r.tone === 'teal' ? 'bg-[#b8e0d8]/50 text-teal-700' : 'bg-orange-50 text-orange-500'}`}>
              <Icon name={r.tone === 'teal' ? 'check' : 'clock'} className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[12.5px] font-bold text-neutral-900">{r.d}</div>
              <div className="text-[10px] text-neutral-400">{r.note}</div>
            </div>
            <Tag tone={r.tone}>{r.st}</Tag>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- 我的业绩 ---------------- */

export function SalesScreen() {
  const bars = [42, 65, 50, 78, 60, 92, 70]
  return (
    <div className="pb-6">
      <StaffHeader title="我的业绩" sub="东城万达店 · 数据每日 22:00 更新" />
      <div className="mx-4 mt-4 rounded-3xl bg-[#282b29] p-5 text-white shadow-xl shadow-neutral-900/25">
        <div className="text-[11px] text-white/50">今日销售额</div>
        <div className="mt-1 text-[30px] font-black leading-none text-[#b8e0d8]">¥6,240</div>
        <div className="mt-2.5 flex gap-4 text-[11px] text-white/55">
          <span>开单 5 笔</span><span>客单价 ¥1,248</span><span>连带率 1.8</span>
        </div>
      </div>
      <Card className="mx-4 mt-3">
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-semibold text-neutral-900">本月目标完成率</span>
          <span className="font-bold text-teal-700">68%</span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-neutral-100">
          <div className="h-full w-[68%] rounded-full bg-teal-600" />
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
              <div className={`w-full rounded-t-md ${i === 5 ? 'bg-[#ff9124]' : 'bg-teal-700/80'}`} style={{ height: `${h}%` }} />
              <span className="text-[9px] text-neutral-400">{['一', '二', '三', '四', '五', '六', '日'][i]}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card className="mx-4 mt-3 flex items-center justify-between">
        <span className="text-[12.5px] text-neutral-700">本月提成预估</span>
        <span className="text-[16px] font-black text-[#ff4d24]">¥2,380</span>
      </Card>
    </div>
  )
}
