export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <aside>
        <nav>
          <p>Dashboard Sidebar</p>
        </nav>
      </aside>
      <main>{children}</main>
    </div>
  )
}
