import { useNavigate } from 'react-router-dom'
import { Badge, Button, Container } from '../../components/ui/index.js'
import { formatDate } from '../../utils/formatDate.js'

export default function ReviewPage() {
  const navigate = useNavigate()
  const sample = formatDate(new Date())

  return (
    <main className="flex-1 px-6 pb-20 pt-[120px]">
      <Container className="max-w-2xl">
        <Badge className="mb-4">
          리뷰
        </Badge>
        <h1 className="[font-family:var(--font-display)] text-3xl font-normal text-[var(--color-primary)] md:text-4xl">
          모임 후기와 루틴 만족도
        </h1>
        <p className="mt-4 text-[var(--color-text-muted)]">
          <code className="rounded bg-[var(--color-secondary)] px-1.5 py-0.5 text-xs">formatDate</code>
          {' '}예시: 오늘 날짜는{' '}
          <strong className="text-[var(--color-text)]">{sample}</strong> 입니다.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="button" variant="outline" onClick={() => navigate('/')}>
            홈
          </Button>
          <Button type="button" onClick={() => navigate('/member')}>
            소모임
          </Button>
        </div>
      </Container>
    </main>
  )
}
