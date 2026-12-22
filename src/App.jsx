import { useEffect, useState } from "react";
import styled from "styled-components";
import { GlobalStyles } from "./GlobalStyles";
import { Form } from "./Form.jsx";
import { LikedPost } from "./LikedPost.jsx";
import { QuoteBox } from "./Quote.jsx";
import { getTimeAgo } from "./timeAgo.js";
import { loadThoughts, saveThoughts } from "./storage.js";

const StyledDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

export const App = () => {
  const [thoughts, setThoughts] = useState(loadThoughts);
  const [lastLikedId, setLastLikedId] = useState(null);

  useEffect(() => {
    saveThoughts(thoughts);
  }, [thoughts]);

  const change = (id, update) =>
    setThoughts((prev) =>
      prev.map((thought) =>
        thought.id === id ? { ...thought, ...update(thought) } : thought
      )
    );

  const handleAdd = (message) =>
    setThoughts((prev) => [
      {
        id: crypto.randomUUID(),
        message,
        hearts: 0,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);

  // One heart for each thought, a second click takes it back
  const handleLike = (id) => {
    change(id, (thought) => ({ hearts: thought.hearts ? 0 : 1 }));
    setLastLikedId(id);
    setTimeout(() => setLastLikedId(null), 500);
  };

  const handleEdit = (id, message) => change(id, () => ({ message }));

  const handleDelete = (id) =>
    setThoughts((prev) => prev.filter((thought) => thought.id !== id));

  const liked = thoughts.filter((thought) => thought.hearts > 0).length;

  return (
    <>
      <GlobalStyles />
      <StyledDiv>
        <LikedPost>
          {liked > 0
            ? `Wow! You liked ${liked} ${liked === 1 ? "thought" : "thoughts"} so far`
            : "Start exploring and show some love to your favorite thoughts"}
        </LikedPost>

        <Form onAdd={handleAdd} />

        {thoughts.length === 0 && (
          <p>No thoughts yet. What made you happy today? 😻</p>
        )}

        {thoughts.map((thought) => (
          <QuoteBox
            key={thought.id}
            quote={thought.message}
            countLikes={thought.hearts}
            timeAgo={getTimeAgo(thought.createdAt)}
            animateHeart={lastLikedId === thought.id}
            onLikes={() => handleLike(thought.id)}
            onDelete={() => handleDelete(thought.id)}
            onEdit={(message) => handleEdit(thought.id, message)}
          />
        ))}
      </StyledDiv>
    </>
  );
};
