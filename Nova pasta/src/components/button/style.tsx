import styled from "styled-components";

export const Button = styled.button<{
  size?: "small" | "medium" | "big";
  model?: "primary" | "secondary";
}>`
  background-color: ${({model})=> model === 'primary' ? 'red' : 'gray'};
  padding: 10px 20px;
  font-size: ${({ size }) =>
    size === "small" ? "14px" : size === "medium" ? "16px" : "24px"};
  outline: none;
  border-radius: 10px;
  border: none;

  cursor: pointer;
  transition: 0.3s ease-in-out;
  &:hover {
    border: 1px solid red;
    background-color: transparent;
  }
`;
