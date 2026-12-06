import { Alert, Card, Space, Typography } from 'antd'
import {
  MessageOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons'
import { ClassifyCommentForm } from '@/features/classify-comment'

const { Title, Text } = Typography

export function ClassifyPage() {
  return (
    <div
      style={{
        maxWidth: 1000,
        margin: '0 auto',
        padding: '24px',
      }}
    >
      <Space direction="vertical" size={8} style={{ marginBottom: 28 }}>
        <Space align="center" size={12}>
          <MessageOutlined
            style={{
              fontSize: 28,
              color: '#1677ff',
            }}
          />

          <Title level={2} style={{ margin: 0 }}>
            Классификатор комментариев
          </Title>
        </Space>

        <Text type="secondary" style={{ fontSize: 15 }}>
          Определите эмоциональную окраску текста с помощью
          автоматического анализа тональности.
        </Text>
      </Space>

      <Card
        title="Анализ комментария"
        bordered
        style={{
          borderRadius: 12,
          marginBottom: 20,
        }}
      >
        <ClassifyCommentForm />
      </Card>

      <Alert
        message="Как это работает?"
        description="Введите комментарий и запустите анализ. Система определит его тональность: положительную, отрицательную или нейтральную. Результат можно сохранить и посмотреть в истории."
        type="info"
        showIcon
        icon={<InfoCircleOutlined />}
        style={{
          borderRadius: 10,
        }}
      />
    </div>
  )
}