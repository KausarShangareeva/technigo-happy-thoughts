import styled from "styled-components";

const LikeStyled = styled.p`
  text-align: center;
  padding: 20px 40px;
  border-radius: var(--radius-button);
  background-color: var(--bg-loading);
  font-size: var(--h3-size);
  color: var(--bg-quote);
  font-family: "Play", sans-serif;
`;

export function LikedPost({ children }) {
  return <LikeStyled>{children}</LikeStyled>;
}
