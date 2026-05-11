import { Link } from 'react-router-dom'
import {
  Container,
  Footer as UiFooter,
  FooterCol,
  FooterGrid,
} from '../ui/index.js'

export default function Footer() {
  return (
    <UiFooter>
      <Container>
        <FooterGrid>
          <FooterCol title="루프">
            <span>관심사 기반 소모임과 루틴 형성</span>
            <span>서울 · 원격 모임 모두 지원</span>
          </FooterCol>
          <FooterCol title="앱">
            <span>업데이트 노트</span>
            <span>고객센터</span>
          </FooterCol>
          <FooterCol title="탐색">
            <Link to="/member" className="underline-offset-4 hover:underline">
              소모임
            </Link>
            <Link to="/tour" className="underline-offset-4 hover:underline">
              루틴
            </Link>
            <Link to="/review" className="underline-offset-4 hover:underline">
              리뷰
            </Link>
          </FooterCol>
          <FooterCol title="약관">
            <span>© {new Date().getFullYear()} Loop (demo)</span>
            <Link to="/guide" className="underline-offset-4 hover:underline">
              UI 스타일 가이드
            </Link>
          </FooterCol>
        </FooterGrid>
      </Container>
    </UiFooter>
  )
}
