import { useState } from "react";
import styled from "styled-components";
import { TooLong } from "./TooLong";
import { TooShort } from "./TooShort";
import { MAX, MIN } from "./limits";


const StyledForm = styled.form`
  background: var(--bg-form);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
`;

const TitleH1 = styled.h1`
  font-size: var(--h1-size);
  font-weight: 500;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 20px 20px 50px 20px;
  border-radius: var(--radius-input);
  border: none;

  &:focus {
    outline: none;
  }

  &::placeholder {
    font-size: var(--h2-size);
    font-family: "Play", sans-serif;
  }

  &:focus::placeholder {
    color: #adb5bd;
  }
`;

const StyledButton = styled.button`
  border: none;
  padding: 20px 40px;
  border-radius: var(--radius-button);
  background-color: var(--bg-active);
  font-size: var(--h3-size);
  color: var(--color-font);
  cursor: pointer;
  transition: all 0.3s;
  font-family: "Play", sans-serif;

  &:hover {
    background-color: var(--bg-active-hover);
  }
`;

export function Form({ onAdd }) {
  const [inputValue, setInputValue] = useState("");
  const [showError, setShowError] = useState(false);
  const message = inputValue.trim();
  const charCount = message.length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (charCount < MIN || charCount > MAX) {
      setShowError(true);
      return;
    }
    onAdd(message);
    setShowError(false);
    setInputValue("");
  };

  return (
    <StyledForm onSubmit={handleSubmit}>
      <TitleH1>What’s making me happy?</TitleH1>
      <StyledInput
        type="text"
        aria-label="Your thought"
        placeholder="Write your thought"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <p>
        {charCount} / {MAX}
      </p>
      {showError && charCount > MAX && <TooLong charCount={charCount} />}
      {showError && charCount < MIN && <TooShort charCount={charCount} />}
      <StyledButton type="submit">Send Happy Thought</StyledButton>
    </StyledForm>
  );
}
