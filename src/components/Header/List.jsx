import styled from "styled-components";

const ListStyle = styled.ul`
    padding: 15px 0;
    & li:not(:last-child) {
        margin-bottom: 13px;
    }
`;

const List = ({ children }) => {
  return (
    <ListStyle>{ children }</ListStyle>
  )
}

export default List;
