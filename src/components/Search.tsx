import { Magnifier } from '@/components/Icons'
import { SearchContainer, Input, IconWrapper } from '@/styles/components/Search'

interface ISearch {
  value: string
  onChange(value: string): void
}

const Search = ({ value, onChange }: ISearch) => (
  <SearchContainer>
    <Input
      type='text'
      value={value}
      onChange={event => onChange(event.target.value)}
      placeholder='Search'
      aria-label='Search posts'
    />
    <IconWrapper>
      <Magnifier width={16} height={16} />
    </IconWrapper>
  </SearchContainer>
)

export default Search
