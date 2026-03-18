# React Element

- it is a object consist of html element, attributes and child which we pass in
  React.createElement.
-      const heading = React.CreateElement('h1',{id:'heading'},"this is Heading")
# why we need JSX
- ---------------
- The way of creating React Element and rendering it to browser will be difficult so we use JSX which is Javascript XML a syntax extension of JS lets you write HTML like code inside JS.
- JSX is transpiled by Babel, typos in tag names, missing closing tags. or incorrect props are caught early.

- JSX ====>transpiled by babel====> JS Engine will understand 
- Theses days tools like vite use esbuild(written in GO),SWC(speedy web compiler)(written in RUST) as transpiler which is fast.it is 100 times faster then traditional JS bundlers such as webpack,Rollup or Pracel . 
- JSX sanitize the rendering element. it save from cross site scripting.

# React Component
- ------------------
- Class based Component
- Functional based component