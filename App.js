import { mainParent} from "./NestedElement.js";
const heading = React.createElement(
  "h1",
  { id: "heading" },
  "Hello World From React!!!"
);
const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);
root.render(mainParent);
