import { useMemo, useState } from 'react'

const menuGroups = [
  { title: '总览', items: ['工作台'] },
  { title: '用户管理', items: ['账号审核', '用户列表'] },
  { title: '内容管理', items: ['资讯管理', '岗位责任制', '题库管理'] },
  { title: '运营中心', items: ['消息中心', '积分商城', '兑换记录'] }
]

const kpiCards = [
  { label: '待审核账号', value: 12, trend: '+3' },
  { label: '本周学习人次', value: 1632, trend: '+8%' },
  { label: '今日考试次数', value: 426, trend: '+5%' },
  { label: '隐患整改闭环率', value: '96%', trend: '+1.2%' }
]

const pendingUsers = [
  { id: 'U20260501001', name: '张三', company: '晋城公司', dept: '安全管理部', createdAt: '2026-05-01 10:12', status: '待审核' },
  { id: 'U20260501002', name: '李四', company: '古书院矿', dept: '生产技术部', createdAt: '2026-05-01 15:08', status: '待审核' },
  { id: 'U20260501003', name: '王五', company: '寺河矿', dept: '机电运输部', createdAt: '2026-05-02 09:20', status: '待审核' }
]

const noticeList = [
  { id: 1, title: '二季度安全专项检查启动通知', publisher: '安全管理部', date: '2026-05-02' },
  { id: 2, title: '岗位责任制文件版本更新说明', publisher: '生产技术部', date: '2026-04-30' },
  { id: 3, title: '5月模拟考试安排发布', publisher: '培训中心', date: '2026-04-28' }
]

export function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState('工作台')
  const [keyword, setKeyword] = useState('')

  const filteredUsers = useMemo(() => {
    const q = keyword.trim()
    if (!q) return pendingUsers
    return pendingUsers.filter((u) => [u.id, u.name, u.company, u.dept].some((x) => x.includes(q)))
  }, [keyword])

  return (
    <div className="admin-shell">
      <aside className="sider">
        <div className="brand">安全自主管理后台</div>
        {menuGroups.map((group) => (
          <section key={group.title} className="menu-group">
            <h4>{group.title}</h4>
            {group.items.map((item) => (
              <button
                key={item}
                className={activeMenu === item ? 'menu-item active' : 'menu-item'}
                onClick={() => setActiveMenu(item)}
              >
                {item}
              </button>
            ))}
          </section>
        ))}
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <h1>{activeMenu}</h1>
            <p>欢迎使用后台管理系统</p>
          </div>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索用户/单位/部门"
          />
        </header>

        <section className="kpi-grid">
          {kpiCards.map((card) => (
            <article className="kpi-card" key={card.label}>
              <span>{card.label}</span>
              <strong>{card.value}</strong>
              <em>{card.trend}</em>
            </article>
          ))}
        </section>

        <section className="panel two-col">
          <article className="panel-card">
            <h3>待审核账号</h3>
            <table>
              <thead>
                <tr><th>ID</th><th>姓名</th><th>单位/部门</th><th>申请时间</th><th>状态</th></tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td><td>{u.name}</td><td>{u.company} / {u.dept}</td><td>{u.createdAt}</td><td><span className="tag">{u.status}</span></td>
                  </tr>
                ))}
                {!filteredUsers.length && <tr><td colSpan={5}>暂无匹配用户</td></tr>}
              </tbody>
            </table>
          </article>

          <article className="panel-card">
            <h3>通知公告</h3>
            <ul className="notice-list">
              {noticeList.map((n) => (
                <li key={n.id}>
                  <p>{n.title}</p>
                  <span>{n.publisher}</span>
                  <time>{n.date}</time>
                </li>
              ))}
            </ul>
          </article>
        </section>
      </main>
    </div>
  )
}
