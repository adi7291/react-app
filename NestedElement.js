/**
 * <div id='parent1'>
 *   <div id='child1>
 *      <h1 class='heading1;>This is Heading one.</h1>
 *   </div>
 * </div>
 * <div id='parent2'>
 *   <div id='child2>
 *      <h1 class='heading2'>This is Heading one.</h1>
 *   </div>
 * </div>
 */
const heading1 = React.createElement(
  "h1",
  { id: "heading", className: "heading" },
  "This is Heading one"
);
const child1 = React.createElement("div", { id: "child" }, heading1);
const parent1 = React.createElement("div", { id: "parent" }, child1);
const heading2 = React.createElement(
  "h1",
  { id: "heading", className: "heading" },
  "This is Heading two."
);
const child2 = React.createElement("div", { id: "child" }, heading2);
const parent2 = React.createElement("div", { id: "parent" }, child2);

const mainParent = React.createElement(
  "div",
  { id: "mainParent" },
  parent1,
  parent2
);
export { mainParent };
