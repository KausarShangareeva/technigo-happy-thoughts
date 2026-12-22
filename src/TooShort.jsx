import styled from "styled-components";
import { MIN } from "./limits";

const TooShortStyled = styled.p`
  background-color: var(--bg-active);
  padding: 10px 20px;
  border-radius: var(--radius);
`;
export function TooShort({ charCount }) {
  return (
    <TooShortStyled>
      Sorry, your message is <strong>too short</strong>. Please add{" "}
      {MIN - charCount} more.
    </TooShortStyled>
  );
}
