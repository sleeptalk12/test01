import { useNavigate } from 'react-router-dom'
import { Badge, Button, Container } from '../../components/ui/index.js'

export default function TourPage() {
  const navigate = useNavigate()

  return (
    <main className="flex-1 px-6 pb-20 pt-[120px]">
      <Container className="max-w-2xl">
        <Badge variant="outline" className="mb-4">
          루틴
        </Badge>
        <h1 className="[font-family:var(--font-display)] text-3xl font-normal text-[var(--color-primary)] md:text-4xl">
          루틴 템플릿과 주간 리듬
        </h1>
        <p className="mt-4 text-[var(--color-text-muted)]">
          모임별 추천 루틴·알림 밀도·체크인 방식을 이 화면에서 구성하는 흐름으로 확장할 수 있습니다.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="button" variant="outline" onClick={() => navigate('/')}>
            홈
          </Button>
          <Button type="button" onClick={() => navigate('/member')}>
            소모임 목록
          </Button>
        </div>
      </Container>
    </main>
  )
}
