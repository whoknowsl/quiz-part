import { Question } from "../components/quiz-question";

export const quizData: Question[] = [
  {
    id: 1,
    question: "What is the primary purpose of React hooks?",
    type: "single",
    options: [
      "To add styling to components",
      "To manage state and side effects in functional components",
      "To create class components",
      "To improve SEO performance",
    ],
    correctAnswer: "To manage state and side effects in functional components",
    explanation:
      "React hooks allow you to use state and other React features in functional components without writing a class.",
    points: 1,
  },
  {
    id: 2,
    question: "Which of the following are valid React hooks?",
    type: "multiple",
    options: ["useState", "useEffect", "useComponent", "useContext", "useClass"],
    correctAnswer: ["useState", "useEffect", "useContext"],
    explanation:
      "useState, useEffect, and useContext are built-in React hooks. useComponent and useClass are not valid hooks.",
    points: 1,
  },
  {
    id: 3,
    question: "React components must return a single parent element.",
    type: "boolean",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation:
      "React components must return a single parent element, though you can use React Fragments (<></>) to wrap multiple elements without adding extra DOM nodes.",
    points: 1,
  },
  {
    id: 4,
    question: "What does the Virtual DOM do in React?",
    type: "single",
    options: [
      "It stores all application data",
      "It creates a lightweight copy of the real DOM for efficient updates",
      "It handles API requests",
      "It manages user authentication",
    ],
    correctAnswer:
      "It creates a lightweight copy of the real DOM for efficient updates",
    explanation:
      "The Virtual DOM is a programming concept where a virtual representation of the UI is kept in memory and synced with the real DOM, making updates more efficient.",
    points: 1,
  },
  {
    id: 5,
    question: "Which methods are part of the component lifecycle in React?",
    type: "multiple",
    options: [
      "componentDidMount",
      "componentWillUpdate",
      "render",
      "componentDidDestroy",
      "componentWillUnmount",
    ],
    correctAnswer: [
      "componentDidMount",
      "render",
      "componentWillUnmount",
    ],
    explanation:
      "componentDidMount, render, and componentWillUnmount are valid lifecycle methods. componentDidDestroy doesn't exist, and componentWillUpdate is deprecated.",
    points: 1,
  },
  {
    id: 6,
    question: "Props in React are immutable.",
    type: "boolean",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation:
      "Props are read-only and should not be modified by the component receiving them. They are passed down from parent to child components.",
    points: 1,
  },
  {
    id: 7,
    question: "What is the purpose of keys in React lists?",
    type: "single",
    options: [
      "To encrypt data",
      "To help React identify which items have changed, been added, or removed",
      "To style list items",
      "To sort the list automatically",
    ],
    correctAnswer:
      "To help React identify which items have changed, been added, or removed",
    explanation:
      "Keys help React identify which items in a list have changed, are added, or are removed, enabling efficient re-rendering.",
    points: 1,
  },
  {
    id: 8,
    question:
      "Which of the following are benefits of using TypeScript with React?",
    type: "multiple",
    options: [
      "Type safety",
      "Better IDE support and autocomplete",
      "Faster runtime performance",
      "Easier debugging",
      "Automatic styling",
    ],
    correctAnswer: [
      "Type safety",
      "Better IDE support and autocomplete",
      "Easier debugging",
    ],
    explanation:
      "TypeScript provides type safety, improved IDE support, and easier debugging. It doesn't affect runtime performance or handle styling.",
    points: 1,
  },
  {
    id: 9,
    question: "React can only be used for web development.",
    type: "boolean",
    options: ["True", "False"],
    correctAnswer: "False",
    explanation:
      "React can be used for web development (React DOM), mobile development (React Native), VR (React 360), and even desktop applications.",
    points: 1,
  },
  {
    id: 10,
    question: "What is the recommended way to update state based on previous state?",
    type: "single",
    options: [
      "Directly modify the state variable",
      "Use the functional form of setState/useState",
      "Use global variables",
      "Create a new component",
    ],
    correctAnswer: "Use the functional form of setState/useState",
    explanation:
      "When updating state based on previous state, you should use the functional form (e.g., setState(prev => prev + 1)) to ensure you're working with the latest state value.",
    points: 1,
  },
];