import styled from "styled-components";
import { useEffect, useState } from "react";

import Paragraph from "@components/Paragraph";
import Title from "@components/Title";
import { Copy, Check } from "lucide-react";

const ListItemStyle = styled.li`
    display: flex;
    flex-direction: column;
    gap: 5px;

    &:not(:last-child) {
        margin-bottom: 11px;
    }
    
    div {
        display: inline-flex;
        gap: 10px;
    }
`;

const Icon = styled.span`
    display: flex;
    cursor: pointer;
`;

const ListItem = ({ title, number }) => {

  const [isCopied, setIsCopied] = useState(false);

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
      .then(() => setIsCopied(true));
  }

  useEffect(() => {
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  return (
    <ListItemStyle>
      <Title color='var(--color-delft-blue)' fontSize='1em'>{title}</Title>
      <div>
        <Paragraph
          color='var(--color-cool-gray)'
          fontSize='0.9em'
        >
          {number}
        </Paragraph>
        <Icon onClick={() => copyToClipboard(`${number}`)}>
          {!isCopied ? (
            <Copy
              color='var(--color-cool-gray)'
              size='18'
            />
          ) : (
            <Check
              color='var(--color-cool-gray)'
              size='18'
            />
          )}
        </Icon>
      </div>
    </ListItemStyle>
  )
}

export default ListItem;
