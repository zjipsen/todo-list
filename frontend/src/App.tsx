import { useEffect, useState } from 'react'
import {
  ActionIcon,
  Alert,
  Button,
  Checkbox,
  Container,
  Group,
  Table,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { createTask, deleteTask, listTasks, setTaskDone, type Task } from './api'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTitle, setNewTitle] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    listTasks().then(setTasks).catch((e: unknown) => setError(String(e)))
  }, [])

  async function handleAdd(event: React.FormEvent) {
    event.preventDefault()
    const title = newTitle.trim()
    if (!title) {
      return
    }
    try {
      const created = await createTask(title)
      setTasks((current) => [...current, created])
      setNewTitle('')
    } catch (e: unknown) {
      setError(String(e))
    }
  }

  async function handleToggle(task: Task) {
    try {
      const updated = await setTaskDone(task.id, !task.done)
      setTasks((current) => current.map((t) => (t.id === updated.id ? updated : t)))
    } catch (e: unknown) {
      setError(String(e))
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteTask(id)
      setTasks((current) => current.filter((t) => t.id !== id))
    } catch (e: unknown) {
      setError(String(e))
    }
  }

  return (
    <Container size="sm" py="xl">
      <Title order={1} mb="lg">
        Tasks
      </Title>

      <form onSubmit={handleAdd}>
        <Group mb="lg" align="flex-end">
          <TextInput
            style={{ flex: 1 }}
            label="New task"
            placeholder="What needs doing?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.currentTarget.value)}
          />
          <Button type="submit">Add task</Button>
        </Group>
      </form>

      {error && (
        <Alert color="red" mb="md" withCloseButton onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Table highlightOnHover verticalSpacing="sm">
        <Table.Thead>
          <Table.Tr>
            <Table.Th w={60}>Done</Table.Th>
            <Table.Th>Task</Table.Th>
            <Table.Th>Created</Table.Th>
            <Table.Th w={80} />
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {tasks.length === 0 ? (
            <Table.Tr>
              <Table.Td colSpan={4}>
                <Text c="dimmed" ta="center" py="md">
                  No tasks yet — add one above.
                </Text>
              </Table.Td>
            </Table.Tr>
          ) : (
            tasks.map((task) => (
              <Table.Tr key={task.id}>
                <Table.Td>
                  <Checkbox
                    checked={task.done}
                    onChange={() => handleToggle(task)}
                    aria-label={`Mark "${task.title}" as ${task.done ? 'not done' : 'done'}`}
                  />
                </Table.Td>
                <Table.Td td={task.done ? 'line-through' : undefined} c={task.done ? 'dimmed' : undefined}>
                  {task.title}
                </Table.Td>
                <Table.Td c="dimmed">{new Date(task.created_at).toLocaleString()}</Table.Td>
                <Table.Td>
                  <ActionIcon
                    variant="subtle"
                    color="red"
                    onClick={() => handleDelete(task.id)}
                    aria-label={`Delete "${task.title}"`}
                  >
                    ✕
                  </ActionIcon>
                </Table.Td>
              </Table.Tr>
            ))
          )}
        </Table.Tbody>
      </Table>
    </Container>
  )
}

export default App
