import React from "react";
import ReactDOM from "react-dom/client";

// React element
const headingReact = React.createElement(
  "h1",
  { id: "heading" },
  "Hello World From React!!!"
);

//JSX Element
const headingJSX = <h1>This is React heading using JSX.</h1>;

// headingReact===headingJSX

// React Functional Component

const Title = () => {
  return <h1>This is Title.</h1>;
};

// Multiple ways to render a component.
const HeadingComponent = () => {
  return (
    <div>
      {Title()}
      <Title/>
      <Title></Title>
      <h1>This is Heading from react functional component.</h1>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(headingReact);
root.render(headingJSX);
root.render(<HeadingComponent />);
