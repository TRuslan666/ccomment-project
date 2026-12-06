
import { useState } from 'react'
import { App, Button, Popconfirm } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import type { HistoryItem } from '@/entities/classification'
import { apiRequest } from '@/shared/api/client'
import { tokenStorage } from '@/shared/api/tokenStorage'

interface DeleteHistoryItemButtonProps {
  item: HistoryItem
  onDeleted: () => void
}

export function DeleteHistoryItemButton({
  item,
  onDeleted,
}: DeleteHistoryItemButtonProps) {
  const { message } = App.useApp()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleConfirm = async () => {
    const accessToken = tokenStorage.getAccessToken()

    if (!accessToken) {
      message.error('Необходимо войти в аккаунт')
      return
    }

    setIsDeleting(true)

    try {
      await apiRequest<void>(`/comments/${item.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })

      message.success('Запись удалена')
      onDeleted()
    } catch (error) {
      message.error(
        error instanceof Error ? error.message : 'Не удалось удалить запись',
      )
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Popconfirm
      title="Удалить запись?"
      description="Действие нельзя отменить."
      okText="Удалить"
      cancelText="Отмена"
      okButtonProps={{ danger: true, loading: isDeleting }}
      onConfirm={handleConfirm}
    >
      <Button
        type="text"
        danger
        icon={<DeleteOutlined />}
        aria-label={`Удалить запись ${item.id}`}
        loading={isDeleting}
      />
    </Popconfirm>
  )
}
