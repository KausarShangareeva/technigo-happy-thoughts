import styled from "styled-components";
import { MAX } from "./limits";

const TooLongStyled = styled.p`
  background-color: var(--bg-active);
  padding: 10px 20px;
  border-radius: var(--radius);
`;

export function TooLong({ charCount }) {
  return (
    <TooLongStyled>
      Sorry, your message is <strong>too long</strong>. Please delete{" "}
      {charCount - MAX} characters.
    </TooLongStyled>
  );
}
