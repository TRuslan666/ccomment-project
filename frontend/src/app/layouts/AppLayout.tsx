import { Layout, Menu, Typography, theme } from 'antd'
import type { MenuProps } from 'antd'
import {
  HomeOutlined,
  LoginOutlined,
  UserAddOutlined,
  CommentOutlined,
  HistoryOutlined,
  LogoutOutlined,
} from '@ant-design/icons'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@/shared/config/routes'
import { useAuth } from '@/features/auth/model/AuthProvider'

const { Header, Content, Footer } = Layout
const { Title } = Typography

type MenuItem = Required<MenuProps>['items'][number] & { key: string }

export function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()

  const menuItems: MenuItem[] = [
    {
      key: ROUTES.home,
      icon: <HomeOutlined />,
      label: <Link to={ROUTES.home}>Главная</Link>,
    },
    ...(user
      ? [
          {
            key: ROUTES.classify,
            icon: <CommentOutlined />,
            label: <Link to={ROUTES.classify}>Классификатор</Link>,
          },
          {
            key: ROUTES.history,
            icon: <HistoryOutlined />,
            label: <Link to={ROUTES.history}>История</Link>,
          },
          {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'Выйти',
          },
        ]
      : [
          {
            key: ROUTES.login,
            icon: <LoginOutlined />,
            label: <Link to={ROUTES.login}>Вход</Link>,
          },
          {
            key: ROUTES.register,
            icon: <UserAddOutlined />,
            label: <Link to={ROUTES.register}>Регистрация</Link>,
          },
        ]),
  ]

  const selectedKey =
    menuItems.find((item) => item.key === location.pathname)?.key ?? ROUTES.home

  async function handleMenuClick({ key }: { key: string }) {
    if (key === 'logout') {
      try {
        await logout()
      } catch {}

      navigate(ROUTES.home, { replace: true })
    }
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '0 24px',
          background: '#001529',
        }}
      >
        <Title
          level={4}
          style={{
            color: 'rgb(54, 117, 252)',
            margin: 0,
            whiteSpace: 'nowrap',
          }}
        >
          CComment
        </Title>

        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={handleMenuClick}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>

      <Content style={{ padding: '24px 16px' }}>
        <div
          className="page-container"
          style={{
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            padding: 24,
            minHeight: 'calc(100vh - 160px)',
          }}
        >
          <div key={location.pathname} className="page-transition">
            <Outlet />
          </div>
        </div>
      </Content>

      <Footer style={{ textAlign: 'center', color: '#666' }}>
        Классификатор комментариев © {new Date().getFullYear()}
      </Footer>
    </Layout>
  )
}
