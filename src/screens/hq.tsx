import { Card, NavBar, SectionTitle, Tag } from '../components/phone'
import { Icon } from '../components/icons'

const stores = [
  { name: '东城万达店', v: '¥18.6万', pct: 100, trend: '+14%' },
  { name: '南城汇一城店', v: '¥15.2万', pct: 82, trend: '+9%' },
  { name: '虎门天虹店', v: '¥11.8万', pct: 63, trend: '+5%' },
  { name: '长安万科店', v: '¥7.4万', pct: 40, trend: '-2%' },
]

export function HqDashboardScreen() {
  return (
    <div className="pb-6">
      <NavBar title="总部经营看板" right={<Tag tone="red">总部</Tag>} />

      {/* 经营日报 */}
      <div className="mx-4 rounded-2xl bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 p-4 text-white shadow-lg shadow-teal-900/20">
        <div className="flex items-center gap-2 text-[12px] text-teal-100/80"><Icon name="bell" className="h-4 w-4" /> 经营日报 · 12月14日（昨日）</div>
        <div className="mt-2 flex items-end justify-between">
          <div>
            <div className="text-[24px] font-bold">¥53,200</div>
            <div className="text-[11px] text-teal-100/80">全部门店营业额 · 环比 +11.6%</div>
          </div>
          <div className="text-right text-[11px] text-teal-100/90">
            <div>订单 41 笔</div>
            <div>预约 58 人次</div>
          </div>
        </div>
      </div>

      <div className="mx-4 mt-3 grid grid-cols-4 gap-2">
        {[['会员总数', '1.2万'], ['本月营收', '¥128万'], ['履约率', '91%'], ['投诉工单', '3']].map(([k, v]) => (
          <Card key={k} className="p-2 text-center">
            <div className="text-[14px] font-bold text-neutral-900">{v}</div>
            <div className="text-[9.5px] text-neutral-500">{k}</div>
          </Card>
        ))}
      </div>

      <SectionTitle title="门店对比" more="本月" />
      <Card className="mx-4 space-y-3">
        {stores.map((s, i) => (
          <div key={s.name}>
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-neutral-800">{i + 1}. {s.name}</span>
              <span className="font-semibold text-neutral-900">{s.v} <span className={`ml-1 text-[10px] ${s.trend.startsWith('-') ? 'text-red-500' : 'text-teal-700'}`}>{s.trend}</span></span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-neutral-100">
              <div className={`h-full rounded-full ${i === 0 ? 'bg-orange-500' : 'bg-teal-700/80'}`} style={{ width: `${s.pct}%` }} />
            </div>
          </div>
        ))}
      </Card>

      <SectionTitle title="实时动态" />
      <Card className="mx-4 divide-y divide-neutral-100 p-0">
        {[
          ['南城店 核销一笔美团验光券', '2 分钟前'],
          ['东城店 提交耗材申领（镜布 ×200）', '18 分钟前'],
          ['虎门店 综合验光仪报修', '1 小时前'],
          ['长安店 新增客诉工单（待处理）', '2 小时前'],
        ].map(([t, time]) => (
          <div key={t} className="flex items-center justify-between px-3.5 py-2.5">
            <span className="text-[12px] text-neutral-700">{t}</span>
            <span className="shrink-0 text-[10px] text-neutral-400">{time}</span>
          </div>
        ))}
      </Card>

      <Card className="mx-4 mt-3 flex items-center gap-2.5 border-dashed">
        <Icon name="chart" className="h-5 w-5 text-neutral-400" />
        <div className="text-[11.5px] text-neutral-500">复购分析、动销排行、成本报表等深度分析将在二期 PC 后台提供，一期数据已全部沉淀，可随时回溯。</div>
      </Card>
    </div>
  )
}

export function CampaignScreen() {
  return (
    <div className="pb-6">
      <NavBar title="活动推广" right={<Tag tone="red">总部</Tag>} />

      <SectionTitle title="进行中的活动" />
      <div className="space-y-2.5 px-4">
        <Card>
          <div className="flex items-center justify-between">
            <div className="text-[13.5px] font-bold text-neutral-900">双旦配镜节 · 满 800 减 100</div>
            <Tag tone="orange">进行中</Tag>
          </div>
          <div className="mt-0.5 text-[11px] text-neutral-500">12.10 – 01.03 · 全部门店</div>
          <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
            {[['领券', '3,420'], ['核销', '1,186'], ['带动销售', '¥42.6万']].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-neutral-50 py-2">
                <div className="text-[14px] font-bold text-teal-800">{v}</div>
                <div className="text-[9.5px] text-neutral-500">{k}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div className="text-[13.5px] font-bold text-neutral-900">美团 0 元验光引流券</div>
            <Tag tone="orange">进行中</Tag>
          </div>
          <div className="mt-0.5 text-[11px] text-neutral-500">长期 · 核销后到店转化率 38%</div>
          <div className="mt-2 flex items-center gap-2 rounded-xl bg-orange-50 px-3 py-2 text-[11px] text-orange-600">
            <Icon name="scan" className="h-4 w-4" /> 今日已核销 23 张 · 抖音渠道 9 张
          </div>
        </Card>
      </div>

      <SectionTitle title="新建活动" />
      <div className="grid grid-cols-3 gap-2.5 px-4">
        {[['ticket', '优惠券'], ['users', '拼团'], ['gift', '新客礼'], ['star', '会员日'], ['clock', '限时秒杀'], ['mega', '圈人推送']].map(([icon, label]) => (
          <button key={label as string} className="flex flex-col items-center gap-1.5 rounded-2xl border border-neutral-200/80 bg-white py-3.5 shadow-sm">
            <Icon name={icon as never} className="h-5 w-5 text-teal-700" />
            <span className="text-[11.5px] text-neutral-700">{label}</span>
          </button>
        ))}
      </div>

      <SectionTitle title="精准触达" />
      <Card className="mx-4">
        <div className="text-[13px] font-semibold text-neutral-900">订阅消息推送</div>
        <div className="mt-1 text-[11.5px] leading-5 text-neutral-500">按门店 / 消费层级 / 验光到期时间圈选人群，例如：「镜片佩戴满 18 个月且近 6 个月未到店」的 2,140 名会员，一键推送复查提醒 + 专属券。</div>
        <button className="mt-3 w-full rounded-full bg-teal-700 py-2.5 text-[13px] font-semibold text-white">创建推送任务</button>
      </Card>
    </div>
  )
}
