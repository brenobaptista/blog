import styled from 'styled-components'

export const HomeHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Intro = styled.div`
  text-align: center;

  h1 {
    font-size: 2.2rem;
  }

  p {
    max-width: 480px;
    color: ${props => props.theme.colors.altText};
  }
`

export const SocialIcons = styled.div`
  width: 160px;
  padding: 16px 0;
  display: flex;
  justify-content: space-between;

  svg {
    stroke: ${props => props.theme.colors.primary};

    &:hover {
      stroke: ${props => props.theme.colors.visited};
    }
  }

  a {
    line-height: 0;
  }
`

export const BlogHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 40px 0;

  h2 {
    margin-block: 0;
  }
`

export const YearsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 64px;
`

export const Year = styled.h3`
  margin: 0 0 24px;
  font-size: 1rem;
  color: ${props => props.theme.colors.altText};
  text-shadow: none;
`

export const CardsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px 0;
`

export const Card = styled.div`
  a {
    font-size: 1.2rem;

    &:visited {
      color: ${props => props.theme.colors.visited};
    }
  }

  div {
    color: ${props => props.theme.colors.text};
  }

  small {
    font-size: 0.8rem;
  }
`
