import { Space, Typography } from 'antd'
import { HistoryOutlined } from '@ant-design/icons'
import { DeleteHistoryItemButton } from '@/features/delete-history-item'
import { HistoryView } from '@/features/view-history'

const { Title, Paragraph } = Typography

export function HistoryPage() {
  return (
    <div>
      <Title level={2}>
        <Space>
          <HistoryOutlined />
          История классификаций
        </Space>
      </Title>
      <Paragraph type="secondary">
          Здесь отображаются результаты классификации ваших комментариев.
          История сохраняется в базе данных и доступна после повторного входа в аккаунт.
      </Paragraph>
        <HistoryView
          renderRowActions={(item, onDeleted) => (
            <DeleteHistoryItemButton item={item} onDeleted={onDeleted} />
          )}
        />
    </div>
  )
}