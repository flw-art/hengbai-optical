import { useState } from 'react'
import { Card, NavBar, SectionTitle, Tag } from '../components/phone'
import { Icon } from '../components/icons'

const rank = [
  { name: '小李', v: '¥8.5万', pct: 100 },
  { name: '阿珍', v: '¥7.2万', pct: 85 },
  { name: '阿强', v: '¥5.1万', pct: 60 },
  { name: '小陈', v: '¥3.8万', pct: 45 },
]

export function ManagerStatsScreen() {
  const bars = [55, 70, 48, 82, 66, 95, 88]
  const [range, setRange] = useState('本周')
  return (
    <div className="pb-6">
      <NavBar title="门店数据 · 东城万达店" right={<Tag tone="orange">店长</Tag>} />
      <div className="flex gap-1.5 px-4">
        {['今日', '本周', '本月'].map((r) => (
          <button key={r} onClick={() => setRange(r)} className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium ${range === r ? 'bg-teal-700 text-white' : 'border border-neutral-200 bg-white text-neutral-600'}`}>{r}</button>
        ))}
      </div>
      <div className="mx-4 mt-3 grid grid-cols-3 gap-2">
        {[['营业额', '¥4.2万', '+12%'], ['订单数', '86', '+8%'], ['预约履约率', '92%', '+3%']].map(([k, v, d]) => (
          <Card key={k} className="p-2.5 text-center">
            <div className="text-[10.5px] text-neutral-500">{k}</div>
            <div className="mt-0.5 text-[16px] font-bold text-neutral-900">{v}</div>
            <div className="text-[10px] font-medium text-teal-700">环比 {d}</div>
          </Card>
        ))}
      </div>

      <SectionTitle title="营业额趋势" />
      <Card className="mx-4">
        <div className="flex h-28 items-end justify-between gap-2 px-1">
          {bars.map((h, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <div className={`w-full rounded-t-md ${i === 6 ? 'bg-orange-500' : 'bg-teal-700/80'}`} style={{ height: `${h}%` }} />
              <span className="text-[9px] text-neutral-400">{12 + i}日</span>
            </div>
          ))}
        </div>
      </Card>

      <SectionTitle title="品类销售占比" />
      <Card className="mx-4 space-y-2.5">
        {[['镜片', 46, 'bg-teal-700'], ['镜架', 32, 'bg-teal-500'], ['隐形及护理', 14, 'bg-orange-400'], ['太阳镜', 8, 'bg-neutral-300']].map(([k, v, c]) => (
          <div key={k as string}>
            <div className="flex justify-between text-[11.5px]"><span className="text-neutral-700">{k}</span><span className="font-semibold text-neutral-900">{v}%</span></div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-neutral-100"><div className={`h-full rounded-full ${c}`} style={{ width: `${v}%` }} /></div>
          </div>
        ))}
      </Card>

      <SectionTitle title="员工业绩排行" more="本月" />
      <Card className="mx-4 space-y-2.5">
        {rank.map((r, i) => (
          <div key={r.name} className="flex items-center gap-2.5">
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${i === 0 ? 'bg-orange-500 text-white' : 'bg-neutral-100 text-neutral-500'}`}>{i + 1}</span>
            <span className="w-10 text-[12.5px] text-neutral-800">{r.name}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-teal-700" style={{ width: `${r.pct}%` }} /></div>
            <span className="w-14 text-right text-[12px] font-semibold text-neutral-900">{r.v}</span>
          </div>
        ))}
      </Card>

      <SectionTitle title="待办审批" />
      <Card className="mx-4 divide-y divide-neutral-100 p-0">
        {[['调货申请 · 小李 · 依视路 A4 ×2', '待审批'], ['耗材申领 · 镜布 ×200', '待审批'], ['售后工单 · 镜架断裂维修', '需初审']].map(([t, s]) => (
          <div key={t} className="flex items-center justify-between px-3.5 py-3">
            <span className="text-[12.5px] text-neutral-800">{t}</span>
            <Tag tone="orange">{s}</Tag>
          </div>
        ))}
      </Card>
    </div>
  )
}

export function SuppliesScreen() {
  const [tab, setTab] = useState<'m' | 'd'>('m')
  const [sent, setSent] = useState(false)
  return (
    <div className="pb-6">
      <NavBar title="耗材与设备" right={<Tag tone="orange">店长</Tag>} />
      <div className="mx-4 flex rounded-xl bg-neutral-100 p-1">
        {[['m', '耗材申领'], ['d', '设备报备']].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k as 'm' | 'd')} className={`flex-1 rounded-lg py-2 text-[12.5px] font-semibold ${tab === k ? 'bg-white text-teal-800 shadow-sm' : 'text-neutral-500'}`}>{l}</button>
        ))}
      </div>

      {tab === 'm' ? (
        <div className="mt-3 space-y-2.5 px-4">
          <Card>
            <div className="mb-2.5 text-[13px] font-semibold text-neutral-900">新建申领单</div>
            {[['超细纤维镜布', '库存 45 · 月均消耗 180', '200'], ['鼻托（硅胶通用）', '库存 120 · 月均消耗 300', '300'], ['镜片清洗液', '库存 8 瓶 · 月均消耗 20', '20']].map(([n, s, q]) => (
              <div key={n} className="flex items-center justify-between border-t border-neutral-100 py-2.5 first:border-0">
                <div>
                  <div className="text-[12.5px] font-medium text-neutral-900">{n}</div>
                  <div className="text-[10.5px] text-neutral-400">{s}</div>
                </div>
                <span className="rounded-lg bg-neutral-100 px-2.5 py-1 text-[12px] font-semibold text-neutral-700">×{q}</span>
              </div>
            ))}
            <button onClick={() => setSent(true)} className={`mt-3 w-full rounded-full py-2.5 text-[13px] font-semibold ${sent ? 'bg-teal-100 text-teal-700' : 'bg-teal-700 text-white'}`}>
              {sent ? '✓ 已提交总部审批' : '提交总部申领'}
            </button>
          </Card>
          <Card className="flex items-center gap-3">
            <Icon name="box" className="h-5 w-5 text-teal-700" />
            <div className="flex-1">
              <div className="text-[12.5px] font-semibold text-neutral-900">申领单 HC-1210 · 镜盒 ×150</div>
              <div className="text-[10.5px] text-neutral-500">12月10日提交 · 总部已发货</div>
            </div>
            <Tag tone="teal">配送中</Tag>
          </Card>
        </div>
      ) : (
        <div className="mt-3 space-y-2.5 px-4">
          {[
            ['全自动磨边机 LE-900', '运行正常 · 上次保养 11-20', 'ok'],
            ['综合验光仪 CV-5000', '球镜测量偏差 · 已报修', 'fix'],
            ['焦度计 LM-800', '运行正常 · 上次校准 12-01', 'ok'],
          ].map(([n, s, st]) => (
            <Card key={n} className="flex items-center gap-3">
              <Icon name="wrench" className={`h-5 w-5 ${st === 'fix' ? 'text-orange-500' : 'text-teal-700'}`} />
              <div className="flex-1">
                <div className="text-[12.5px] font-semibold text-neutral-900">{n}</div>
                <div className="text-[10.5px] text-neutral-500">{s}</div>
                {st === 'fix' && <div className="mt-1 text-[10.5px] text-orange-600">维修进度：工程师已接单，预计明日上门</div>}
              </div>
              {st === 'ok' ? <button className="rounded-full border border-neutral-200 px-3 py-1.5 text-[11px] font-medium text-neutral-600">报修</button> : <Tag tone="orange">维修中</Tag>}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
