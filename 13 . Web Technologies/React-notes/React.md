
⚛️ React Quick Start: Complete Notes

React apps are built out of components—reusable pieces of UI (as small as a button or as large as a whole page) that bundle their own logic and appearance.

1. Creating & Nesting Components

• What it is: A component is a JavaScript function that returns markup.
• Naming rule: Component names must start with a capital letter (<MyButton />). Standard HTML tags stay lowercase (<button>).
• Nesting: You place child components inside parent components like building blocks.
• Main export: export default marks the primary component in a file. (For unfamiliar JS syntax, MDN and The Modern JavaScript Tutorial are handy references.)
jsx
function MyButton() {
  return (
    <button>I'm a button</button>
  );
}

export default function MyApp() {
  return (
    <div>
      <h1>Welcome to my app</h1>
      <MyButton />
    </div>
  );
}
Use code with caution.

2. Writing Markup with JSX

JSX is optional, though most React projects use it to write HTML-like markup inside JavaScript. It is stricter than HTML in two ways:
1. Close every tag: Self-closing tags need a trailing slash, like <br />.
2. One parent wrapper: A component cannot return multiple sibling tags directly. Wrap them in a parent like <div>...</div> or an empty fragment <>...</>.
jsx
function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <p>Hello there.<br />How do you do?</p>
    </>
  );
}
Use code with caution.

3. Adding Styles

• Use className instead of HTML's class attribute, then write the rules in a CSS file.
• React doesn't lock you into one CSS setup—a plain <link> tag works in simple HTML setups, while frameworks and build tools have their own CSS guides.
jsx
<img className="avatar" />
Use code with caution.
css
/* In your CSS */
.avatar {
  border-radius: 50%;
}
Use code with caution.

4. Displaying Data

• Curly braces {} let you "escape back" from JSX into JavaScript to render variables or expressions (like 'Photo of ' + user.name).
• Use quotes for plain strings (className="avatar") and {} for JS values in attributes (src={user.imageUrl}).
• style={{ ... }} is not special syntax—it is a plain JavaScript object {} placed inside JSX curly braces { }. Use it when styles depend on JS variables.
jsx
const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://react.dev/images/docs/scientists/yXOvdOSs.jpg',
  imageSize: 90,
};

export default function Profile() {
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize,
        }}
      />
    </>
  );
}
Use code with caution.

5. Conditional Rendering

React has no special template syntax for conditions—you use regular JavaScript (which also works for setting attributes conditionally):

Approach	Where it works	Example
if / else	Outside JSX (easiest starting point)	if (isLoggedIn) { content = <AdminPanel />; } else { content = <LoginForm />; }
Ternary ? :	Compact if / else inside JSX	{isLoggedIn ? <AdminPanel /> : <LoginForm />}
Logical &&	Inside JSX when there is no else branch	{isLoggedIn && <AdminPanel />}

5. Conditional RenderingExport to Sheets

6. Rendering Lists

Use JavaScript tools like for loops or .map() to turn data arrays into JSX elements.
• key attribute: Pass a string or number (usually a database ID) that uniquely identifies each item among its siblings. React checks key to track inserts, deletes, and reordering later.
jsx
const products = [
  { title: 'Cabbage', isFruit: false, id: 1 },
  { title: 'Garlic', isFruit: false, id: 2 },
  { title: 'Apple', isFruit: true, id: 3 },
];

export default function ShoppingList() {
  const listItems = products.map(product => (
    <li
      key={product.id}
      style={{
        color: product.isFruit ? 'magenta' : 'darkgreen',
      }}
    >
      {product.title}
    </li>
  ));

  return <ul>{listItems}</ul>;
}
Use code with caution.

7. Responding to Events

Declare an event handler function inside your component and pass it to an event attribute like onClick.
• No parentheses: Write onClick={handleClick}, not onClick={handleClick()}. You pass the function itself so React calls it only when the user clicks.
jsx
function MyButton() {
  function handleClick() {
    alert('You clicked me!');
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}
Use code with caution.

8. Updating the Screen (useState)

Add state when a component needs to "remember" information and update the screen.
1. Import useState from 'react'.
2. Call const [count, setCount] = useState(0); to get the current value (count, starting at 0) and the updater function (setCount). Naming follows [something, setSomething].
3. Calling setCount(count + 1) triggers a re-render—React calls the component function again with the updated value.
4. Rendering the same component multiple times gives each instance its own separate state.
jsx
import { useState } from 'react';

export default function MyApp() {
  return (
    <div>
      <h1>Counters that update separately</h1>
      <MyButton />
      <MyButton />
    </div>
  );
}

function MyButton() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}
Use code with caution.

Diagram: Separate State (Independent Counters)

Hide Code
Download diagram SVG
ASCII
Initial render: each MyButton starts at count = 0

             +-----------+

             |   MyApp   |
             +-----------+
              /         \
             v           v
    +------------+   +------------+

    |  MyButton  |   |  MyButton  |
    | count = 0  |   | count = 0  |
    +------------+   +------------+

After clicking ONLY the first MyButton:

             +-----------+

             |   MyApp   |
             +-----------+
              /         \
             v           v
   +--------------+  +------------+

   |  MyButton *  |  |  MyButton  |
   |  count = 1   |  | count = 0  |  <-- untouched
   +--------------+  +------------+
Use code with caution.

9. Using Hooks

• Functions starting with use are called Hooks (useState is built in, and you can also combine built-in Hooks to write custom Hooks).
• Strict rule: Call Hooks only at the top of your components (or inside other Hooks). If you need useState inside a condition or loop, extract a new component and put the Hook at the top of that component.

10. Sharing Data Between Components (Lifting State Up)

When two sibling components need to display the same data and update together, move the state upward into their closest shared parent (MyApp). This pattern is called lifting state up.

How it works step by step

1. Move useState(0) and handleClick out of MyButton and up into MyApp.
2. Pass count and handleClick down to each <MyButton /> using JSX curly braces—values passed down like this are called props.
3. Update MyButton({ count, onClick }) to read those props instead of keeping its own state.
4. Clicking either button runs MyApp's handleClick, calls setCount(count + 1), and sends the new count prop back down to both buttons.

Diagram: Lifted State (Synced Counters)

Hide Code
Download diagram SVG
ASCII
Initial render: MyApp holds count = 0 and passes it down as props

             +-----------+

             |   MyApp   |
             | count = 0 |
             +-----------+
              /         \
     prop: 0 /           \ prop: 0
            v             v
    +------------+   +------------+

    |  MyButton  |   |  MyButton  |
    | count = 0  |   | count = 0  |
    +------------+   +------------+

After clicking EITHER MyButton: MyApp updates to 1 and re-passes props

             +-------------+

             |   MyApp *   |
             |  count = 1  |
             +-------------+
              /           \
     prop: 1 /             \ prop: 1
            v               v
   +--------------+   +--------------+

   |   MyButton   |   |   MyButton   |
   |  count = 1   |   |  count = 1   |  <-- both update together
   +--------------+   +--------------+
Use code with caution.

Complete Synced Example

jsx
import { useState } from 'react';

export default function MyApp() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h1>Counters that update together</h1>
      <MyButton count={count} onClick={handleClick} />
      <MyButton count={count} onClick={handleClick} />
    </div>
  );
}

function MyButton({ count, onClick }) {
  return (
    <button onClick={onClick}>
      Clicked {count} times
    </button>
  );
}


    This tutorial teaches the core fundamentals of React—**components, props, state, immutability, lifting state up, and derived state**—by building an interactive Tic-Tac-Toe game with move history ("time travel").

---

## 1. Project Setup & Starter Files

When you open the starter template (in CodeSandbox or locally via `npm install` and `npm start`), your `src/` folder is organized into three main files:

* **`App.js`:** Contains your React UI components. `export default` marks the main component exported from the file.
* **`styles.css`:** Standard CSS rules (`.square` styles each button; `.board-row` arranges 3 squares into a horizontal row).
* **`index.js`:** The bridge between React and the browser—it imports `App` and `styles.css`, then uses `createRoot` to inject the app into `public/index.html`.

```text
+-------------------+       +-------------------+       +-------------------+

|     App.js        | ----> |     index.js      | ----> | public/index.html |
| (Your Components) |       |   (React DOM)     |       |  (Browser Screen) |
+-------------------+       +-------------------+       +-------------------+
```

---

## 2. Building the Board (JSX & Fragments)

* **Single Root Element Rule:** A React component cannot return multiple adjacent JSX elements side by side (e.g., two `<button>` tags).
* **Fragments (`<>...</>`):** Wrap multiple sibling tags in an empty Fragment `<>...</>` so React sees a single root without adding extra `<div>` nodes to the DOM.
* **Grid Layout:** Group 9 buttons inside three `<div className="board-row">` wrappers to create a 3×3 grid.

```jsx
export default function Board() {
  return (
    <>
      <div className="board-row">
        <button className="square">1</button>
        <button className="square">2</button>
        <button className="square">3</button>
      </div>
      <div className="board-row">
        <button className="square">4</button>
        <button className="square">5</button>
        <button className="square">6</button>
      </div>
      <div className="board-row">
        <button className="square">7</button>
        <button className="square">8</button>
        <button className="square">9</button>
      </div>
    </>
  );
}
```

---

## 3. Passing Data Through Props

Instead of repeating `<button>` markup nine times, extract a reusable **`Square`** child component and pass data down from **`Board`** via **props**.

* **Capitalization Rule:** Custom components (`<Board />`, `<Square />`) must start with a capital letter; built-in HTML tags (`<div>`, `<button>`) stay lowercase.
* **Reading Props:** `function Square({ value })` destructures the `value` prop passed from the parent.
* **Escaping into JS (`{}`):** Use `{value}` inside JSX to render the JavaScript variable rather than the literal string `"value"`.

```jsx
function Square({ value }) {
  return <button className="square">{value}</button>;
}

export default function Board() {
  return (
    <>
      <div className="board-row">
        <Square value="1" />
        <Square value="2" />
        <Square value="3" />
      </div>
      {/* ...rows 2 and 3... */}
    </>
  );
}
```

---

## 4. Making Squares Interactive (`useState`)

To let a `Square` "remember" it was clicked and display `"X"`, add **state**:

1. Import `{ useState }` from `'react'`.
2. Call `const [value, setValue] = useState(null);` inside `Square` (`value` starts as `null`).
3. Inside `handleClick()`, call `setValue('X')` and pass `onClick={handleClick}` to `<button>`.
4. **Isolated State:** Each of the 9 `Square` instances maintains its own independent state.

```text
Each Square manages its own independent state:

             +-----------+

             |   Board   |
             +-----------+
            /      |      \
           v       v       v
      +--------+ +--------+ +--------+

      | Square | | Square | | Square |
      |  'X'   | |  null  | |  'X'   |
      +--------+ +--------+ +--------+
```

---

## 5. Lifting State Up & Two-Way Data Flow

**The Problem:** If each `Square` keeps its own private state, `Board` cannot easily inspect all 9 squares to detect a winner.

**The Solution (Lifting State Up):** Move the shared state **upward** into `Board`, store all 9 squares in a single array (`Array(9).fill(null)`), and pass values and click handlers down via props.

```text
Lifted State: Board holds the single source of truth

       +---------------------------------------+

       |                 Board                 |
       | squares = [null, null, null, ...]     |
       +---------------------------------------+
          /                |                \
  value={squares[0]}  value={squares[1]}  value={squares[2]}
        v                  v                  v
   +---------+        +---------+        +---------+

   | Square  |        | Square  |        | Square  |
   +---------+        +---------+        +---------+
```

### Passing Clicks Upward Without an Infinite Loop

* **Wrong:** `onSquareClick={handleClick(0)}` — Adding `()` executes `handleClick(0)` immediately during render, which calls `setSquares`, triggers a re-render, and causes an infinite loop (`Too many re-renders`).
* **Right:** `onSquareClick={() => handleClick(0)}` — Wrapping the call in an **arrow function** passes a function that runs only when clicked.
* **Naming Convention:** Props representing events use `onSomething` (`onSquareClick`); handler functions use `handleSomething` (`handleClick`).

```text
1. User clicks top-left Square
          |
          v
2. <button onClick={onSquareClick}> invokes () => handleClick(0)
          |
          v
3. Board's handleClick(0) copies array -> updates index 0 -> calls setSquares()
          |
          v
4. Board & all 9 Squares re-render with updated value={squares[0]}
```

---

## 6. Why Immutability Is Important

Inside `handleClick(i)`, we use `.slice()` to create a shallow copy of `squares` instead of mutating the existing array directly:

```js
// ❌ Direct Mutation (Avoid)
squares[i] = 'X';

// ✅ Immutable Copy (Recommended)
const nextSquares = squares.slice();
nextSquares[i] = 'X';
```

### Two Key Benefits
1. **Undo & Time Travel:** Leaving previous versions of `squares` untouched allows us to store every move in `history` and jump back to earlier board states.
2. **Fast Change Detection:** React can tell whether data changed simply by comparing array references (`prevSquares !== nextSquares`) rather than scanning every element.

---

## 7. Taking Turns & Declaring a Winner

* **Alternating Turns (`xIsNext`):** A boolean `xIsNext` tracks whether `'X'` or `'O'` plays next.
* **Early Return Guard:** `if (calculateWinner(squares) || squares[i]) return;` prevents players from overwriting an already-filled square or continuing after someone has won.
* **`calculateWinner(squares)`:** Loops through all **8 winning lines** (3 rows, 3 columns, 2 diagonals) and returns `'X'` or `'O'` if three matching symbols align, or `null` otherwise.

---

## 8. Adding Time Travel & Avoiding Redundant State

To support jumping back to any previous move, we lift state up one final time into a top-level **`Game`** component:

```text
          +---------------------------------------------------+

          |                       Game                        |
          |  State:                                           |
          |   • history = [ [null...], ['X', null...], ... ]  |
          |   • currentMove = 0                               |
          |  Derived:                                         |
          |   • xIsNext = currentMove % 2 === 0               |
          |   • currentSquares = history[currentMove]         |
          +---------------------------------------------------+
                  /                                   \
   props: xIsNext, squares, onPlay              renders <ol>{moves}</ol>
                /                                       \
               v                                         v
     +-------------------+                     +-------------------+

     |       Board       |                     |   Move History    |
     | (Displays 3x3 &   |                     |  1. Go to start   |
     |  status message)  |                     |  2. Go to move #1 |
     +-------------------+                     +-------------------+
          /    |    \
         v     v     v
     +-----+ +-----+ +-----+

     | Sq  | | Sq  | | Sq  |  (9 Square buttons)
     +-----+ +-----+ +-----+
```

### Key Mechanics in `Game`
1. **Branching History (`handlePlay`):** If a player jumps back to an earlier move and plays a new move, `history.slice(0, currentMove + 1)` discards the "future" moves that came after that point.
2. **Keys in Lists (`key={move}`):** Moves in history are strictly sequential and never reordered, deleted, or inserted in the middle, making the move index `move` safe to use as a React `key`.
3. **Avoiding Redundant State:** Even moves (`0, 2, 4...`) are always `'X'` and odd moves (`1, 3, 5...`) are always `'O'`. Calculating `const xIsNext = currentMove % 2 === 0;` eliminates an extra `useState` variable so `xIsNext` and `currentMove` can never fall out of sync.

---

## 9. Complete Final Code (`App.js`)

```jsx
import { useState } from 'react';

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
Use code with caution.
function handleClick(i) {
if (calculateWinner(squares) || squares[i]) {
return;
}
const nextSquares = squares.slice();
if (xIsNext) {
nextSquares[i] = 'X';
} else {
nextSquares[i] = 'O';
}
onPlay(nextSquares);
}
const winner = calculateWinner(squares);
let status;
if (winner) {
status = 'Winner: ' + winner;
} else {
status = 'Next player: ' + (xIsNext ? 'X' : 'O');
}


Here is the complete, full-length GitHub Markdown guide (01-quick-start/tic-tac-toe.md) with every section, ASCII diagram, explanation, and the entire working App.js code included from start to finish.
The guide covers building an interactive Tic-Tax-Toe game to teach React fundamentals such as components, props, state, and immutability.
Key concepts detailed in the notes include:
• Project Architecture: Breaking down the role of App.js, styles.css, and index.js in rendering components to the browser.
• Passing Props & Managing State: Using React fragments, capitalizing custom components, and lifting state up from individual Square components to the Board component to track all nine slots.
• Immutability & Time Travel: Copying arrays with .slice() rather than mutating state directly to allow move history tracking and fast change detection.
• Game Logic & Derived State: Implementing win-condition checks, alternating turns between 'X' and 'O', and creating a top-level Game component to handle history branching and jump-to functionality.


# 🧠 Thinking in React

**Repository Path:** `01-quick-start/thinking-in-react.md`

Building an app in React follows a predictable **5-step workflow**: break the design into a component tree, build a static version with props, identify minimal state, place state in the right parent, and wire up inverse data flow for user inputs.

---

## Starting Data Model (JSON API)

```json
[
  { "category": "Fruits", "price": "$1", "stocked": true, "name": "Apple" },
  { "category": "Fruits", "price": "$1", "stocked": true, "name": "Dragonfruit" },
  { "category": "Fruits", "price": "$2", "stocked": false, "name": "Passionfruit" },
  { "category": "Vegetables", "price": "$2", "stocked": true, "name": "Spinach" },
  { "category": "Vegetables", "price": "$4", "stocked": false, "name": "Pumpkin" },
  { "category": "Vegetables", "price": "$1", "stocked": true, "name": "Peas" }
]
```

---

## Step 1: Break the UI into a Component Hierarchy

Draw boxes around every piece of the mockup using the **Single Responsibility Principle** (each component should handle one job). Notice how the JSON structure naturally mirrors the UI structure:

1. **`FilterableProductTable`**: Contains the entire app.
2. **`SearchBar`**: Receives user search text and checkbox input.
3. **`ProductTable`**: Displays and filters the product list based on user input.
4. **`ProductCategoryRow`**: Displays a heading for each category (`Fruits`, `Vegetables`).
5. **`ProductRow`**: Displays a row for each individual product.

### Component Hierarchy Diagram

```text
FilterableProductTable
├── SearchBar
└── ProductTable
    ├── ProductCategoryRow
    └── ProductRow
```

---

## Step 2: Build a Static Version in React

Render the UI from your JSON data using **props only**—do not add `useState` yet.

* **One-Way Data Flow:** Data flows strictly downward from top-level parents (`FilterableProductTable`) to leaf children (`ProductRow`).
* **Top-Down vs. Bottom-Up:** Start top-down on small apps; start bottom-up on large apps so you can test components as you build.

---

## Step 3: Find the Minimal Representation of UI State

Keep state **DRY (Don't Repeat Yourself)**. Store only the absolute minimum changing values and compute everything else on the fly.

### 3-Question Test to Spot Non-State
1. Does it remain unchanged over time? -> **Not state**
2. Is it passed in from a parent via props? -> **Not state**
3. Can you compute it from existing state or props? -> **Not state**

### Audit of Our App's Data

| Piece of Data | Is it State? | Reason |
| :--- | :--- | :--- |
| Original `products` list | No | Passed in via props |
| Search text (`filterText`) | **Yes** | Changes over time; cannot be computed |
| Checkbox value (`inStockOnly`) | **Yes** | Changes over time; cannot be computed |
| Filtered list of products | No | Computed during render from `products` + `filterText` + `inStockOnly` |

---

## Step 4: Identify Where Your State Should Live

Because React uses one-way data flow, state must live in a parent above every component that needs it:

1. **Find components that use the state:**
   * `ProductTable` needs `filterText` and `inStockOnly` to filter rows.
   * `SearchBar` needs `filterText` and `inStockOnly` to display the current input values.
2. **Find their closest common parent:** `FilterableProductTable`.
3. **Place state there:** Call `useState` inside `FilterableProductTable` and pass both values down as props.

---

## Step 5: Add Inverse Data Flow

Passing `value={filterText}` and `checked={inStockOnly}` into `<input>` makes them read-only unless you also pass state setter functions (`setFilterText`, `setInStockOnly`) down to `SearchBar` so `onChange` events can update the parent's state.

### Complete Data Flow Diagram

```text
            +---------------------------------------+

            |        FilterableProductTable         |
            |  State: filterText, inStockOnly       |
            +---------------------------------------+
               /                                 \
   Props down:                         Props down:
   • filterText                        • products
   • inStockOnly                       • filterText
   • onFilterTextChange                • inStockOnly
   • onInStockOnlyChange                      |
             /                                v
            v                       +-------------------+
   +-----------------+              |   ProductTable    |

   |    SearchBar    |              | (Filters & renders|
   |  (Form Inputs)  |              |  Category/Product |
   +-----------------+              |       rows)       |
            |                       +-------------------+
            |
     Inverse Data Flow:
     onChange calls
     onFilterTextChange() /
     onInStockOnlyChange()
```

---

## Complete Final Code (`App.js`)

```jsx
import { useState } from 'react';

function FilterableProductTable({ products }) {
  const [filterText, setFilterText] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <div>
      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly}
      />
      <ProductTable
        products={products}
        filterText={filterText}
        inStockOnly={inStockOnly}
      />
    </div>
  );
}

function ProductCategoryRow({ category }) {
  return (
    <tr>
      <th colSpan="2">{category}</th>
    </tr>
  );
}

function ProductRow({ product }) {
  const name = product.stocked ? (
    product.name
  ) : (
    <span style={{ color: 'red' }}>{product.name}</span>
  );

  return (
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
    </tr>
  );
}

function ProductTable({ products, filterText, inStockOnly }) {
  const rows = [];
  let lastCategory = null;

  products.forEach((product) => {
    if (product.name.toLowerCase().indexOf(filterText.toLowerCase()) === -1) {
      return;
    }
    if (inStockOnly && !product.stocked) {
      return;
    }
    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow
          category={product.category}
          key={product.category}
        />
      );
    }
    rows.push(<ProductRow product={product} key={product.name} />);
    lastCategory = product.category;
  });

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange,
}) {
  return (
    <form>
      <input
        type="text"
        value={filterText}
        placeholder="Search..."
        onChange={(e) => onFilterTextChange(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockOnlyChange(e.target.checked)}
        />{' '}
        Only show products in stock
      </label>
    </form>
  );
}

const PRODUCTS = [
  { category: 'Fruits', price: '\$1', stocked: true, name: 'Apple' },
  { category: 'Fruits', price: '\$1', stocked: true, name: 'Dragonfruit' },
  { category: 'Fruits', price: '\$2', stocked: false, name: 'Passionfruit' },
  { category: 'Vegetables', price: '\$2', stocked: true, name: 'Spinach' },
  { category: 'Vegetables', price: '\$4', stocked: false, name: 'Pumpkin' },
  { category: 'Vegetables', price: '\$1', stocked: true, name: 'Peas' },
];

export default function App() {
  return <FilterableProductTable products={PRODUCTS} />;
}
```

1. The 5-Step "Thinking in React" Workflow

Hide Code
Download diagram SVG
ASCII
+-------------------------------------------------------------------------+

|                   5 STEPS TO BUILD ANY REACT UI                         |
+-------------------------------------------------------------------------+

  [Step 1] Break UI into Component Hierarchy  (Draw boxes & name pieces)
      |
      v
  [Step 2] Build a Static Version             (Props only, ZERO state)
      |
      v
  [Step 3] Find Minimal UI State              (Keep it DRY; compute rest)
      |
      v
  [Step 4] Identify Where State Lives         (Closest common parent)
      |
      v
  [Step 5] Add Inverse Data Flow              (Pass setter callbacks down)
Use code with caution.

2. Step 1: UI Wireframe Boxes & Component Hierarchy


Visual Box Breakdown (Mockup -> Components)

Hide Code
Download diagram SVG
ASCII
+-------------------------------------------------------+

| FilterableProductTable                                |
|                                                       |
|  +-------------------------------------------------+  |
|  | SearchBar                                       |  |
|  |  [ Search...                                 ]  |  |
|  |  [ ] Only show products in stock                |  |
|  +-------------------------------------------------+  |
|                                                       |
|  +-------------------------------------------------+  |
|  | ProductTable                                    |  |
|  |  Name                  Price                    |  |
|  |  +-------------------------------------------+  |  |
|  |  | ProductCategoryRow: Fruits                |  |  |
|  |  +-------------------------------------------+  |  |
|  |  | ProductRow: Apple           $1            |  |  |
|  |  | ProductRow: Dragonfruit     $1            |  |  |
|  |  | ProductRow: Passionfruit    $2  (red)     |  |  |
|  |  +-------------------------------------------+  |  |
|  |  | ProductCategoryRow: Vegetables            |  |  |
|  |  +-------------------------------------------+  |  |
|  |  | ProductRow: Spinach         $2            |  |  |
|  |  | ProductRow: Pumpkin         $4  (red)     |  |  |
|  |  | ProductRow: Peas            $1            |  |  |
|  |  +-------------------------------------------+  |  |
|  +-------------------------------------------------+  |
+-------------------------------------------------------+
Use code with caution.

Component Tree Structure

Hide Code
Download diagram SVG
ASCII
                +--------------------------+

                | FilterableProductTable   |
                +--------------------------+
                     /                \
                    v                  v
          +---------------+    +------------------+

          |   SearchBar   |    |   ProductTable   |
          +---------------+    +------------------+
                                    /          \
                                   v            v
                     +--------------------+  +--------------+

                     | ProductCategoryRow |  |  ProductRow  |
                     +--------------------+  +--------------+
Use code with caution.

3. Step 2 vs. Step 5: Data Flow Comparison


Step 2: Static Version (One-Way Data Flow Only)

Hide Code
Download diagram SVG
ASCII
  PRODUCTS (JSON Array)
         |
         v  prop: products
+--------------------------+

| FilterableProductTable   |   (No useState yet!)
+--------------------------+
         |
         v  prop: products
+--------------------------+

|      ProductTable        |
+--------------------------+
     /                \
    v                  v
+--------------------+ +--------------+

| ProductCategoryRow | |  ProductRow  |
| prop: category     | | prop: product|
+--------------------+ +--------------+
Use code with caution.

Step 5: Interactive Version (Props Down + Events Up)

Hide Code
Download diagram SVG
ASCII
               +-------------------------------------------+

               |          FilterableProductTable           |
               |                                           |
               |   STATE:                                  |
               |    • filterText  = ""                     |
               |    • inStockOnly = false                  |
               +-------------------------------------------+
                    /          ^                      \
   Props down:     /           | Inverse flow:         \ Props down:
   • filterText   /            | onChange calls:        \ • products
   • inStockOnly /             | • onFilterTextChange()  \ • filterText
   • setters    /              | • onInStockOnlyChange()  \ • inStockOnly
               v               |                           v
     +-------------------+     |                 +-------------------+

     |     SearchBar     |-----+                 |   ProductTable    |
     |                   |                       |                   |
     | <input type=text> |                       | Filters rows on   |
     | <input checkbox>  |                       | the fly during    |
     +-------------------+                       | render            |
                                                 +-------------------+
                                                      /         \
                                                     v           v
                                      +--------------------+  +------------+

                                      | ProductCategoryRow |  | ProductRow |
                                      +--------------------+  +------------+
Use code with caution.

4. Step 3: Decision Tree for Identifying State

Hide Code
Download diagram SVG
ASCII
                 [ Piece of Data in Your App ]
                               |
                               v
             Does it stay unchanged over time?
                  /                     \
                YES                      NO
                /                         \
               v                           v
        [ NOT STATE ]         Is it passed from a parent
                                     via props?
                                  /             \
                                YES              NO
                                /                 \
                               v                   v
                        [ NOT STATE ]     Can you compute it from
                                          existing state or props?
                                              /             \
                                            YES              NO
                                            /                 \
                                           v                   v
                                    [ NOT STATE ]        [ USE STATE! ]
                                                       (filterText, inStockOnly)


# 🚀 Creating a React App

**Repository Path:** `02-installation/creating-a-react-app.md`

When starting a new React project, you have two main paths:
1. **Use a Full-Stack Framework (Recommended for production apps):** Comes with built-in routing, data fetching, bundling, and deployment tools out of the box.
2. **Start From Scratch (Best for learning basics or custom setups):** Uses a standalone build tool (like Vite, Parcel, or Rsbuild) where you choose and wire up routing and data libraries yourself.

---

## 1. Decision Flow: Framework vs. From Scratch

```text
                [ Starting a New React App ]
                             |
                             v
        Do you want built-in routing, data fetching,
           and production scaling out of the box?
                 /                       \
               YES                        NO (Learning basics /
               /                              custom constraints)
              v                                \
   [ Use a React Framework ]                    v
     • Web: Next.js or React Router      [ Start From Scratch ]
     • Mobile/Native: Expo                 • Vite / Parcel / Rsbuild
```

---

## 2. Recommended Full-Stack Frameworks

> **Key Misconception:** "Full-stack" frameworks **do not require a server**. Every framework below supports Client-Side Rendering (CSR), Single-Page Apps (SPA), and Static-Site Generation (SSG) for CDN/static hosting, while letting you opt into Server-Side Rendering (SSR) per route later without rewriting your app.

| Framework | Best For | Maintained By | Setup Command |
| :--- | :--- | :--- | :--- |
| **Next.js (App Router)** | Full-stack web apps, static exports, Node.js/Docker hosting | Vercel | `npx create-next-app@latest` |
| **React Router (v7)** | Web apps emphasizing standard Web APIs, paired with Vite | Shopify | `npx create-react-router@latest` |
| **Expo** | Universal Android, iOS, and web apps with native UIs | Expo | `npx create-expo-app@latest` |

### Up-and-Coming Frameworks
* **TanStack Start (Beta):** Full-stack React framework powered by TanStack Router, Nitro, and Vite (supports SSR, streaming, and server functions).
* **RedwoodSDK:** Full-stack React framework pre-configured with batteries-included packages for rapid web app development.

---

## 3. Framework vs. From Scratch Comparison

```text
+-----------------------------------+-----------------------------------+

|      FULL-STACK FRAMEWORK         |        START FROM SCRATCH         |
+-----------------------------------+-----------------------------------+

| • Routing built-in                | • You pick & install router       |
| • Data fetching built-in          | • You pick & wire data fetching   |
| • Supports CSR, SPA, SSG, & SSR   | • Client-side SPA by default      |
| • Production-ready out of the box | • Maximum control & minimal setup |
+-----------------------------------+-----------------------------------+
```

### When to Choose "Start From Scratch"
* You are **learning React fundamentals** and want to understand how a React app works under the hood without framework abstractions.
* Your app has **unique constraints** not well-served by existing frameworks.
* You prefer assembling your own stack using build tools like **Vite**, **Parcel**, or **Rsbuild**.


Build a React app from Scratch
If your app has constraints not well-served by existing frameworks, you prefer to build your own framework, or you just want to learn the basics of a React app, you can build a React app from scratch.

Deep Dive
Consider using a framework 

Show Details
Step 1: Install a build tool 
The first step is to install a build tool like vite, parcel, or rsbuild. These build tools provide features to package and run source code, provide a development server for local development and a build command to deploy your app to a production server.

Vite 
Vite is a build tool that aims to provide a faster and leaner development experience for modern web projects.

 Terminal
 Copy
npm create vite@latest my-app -- --template react-ts
Vite is opinionated and comes with sensible defaults out of the box. Vite has a rich ecosystem of plugins to support fast refresh, JSX,  Babel/SWC, and other common features. See Vite’s React plugin or React SWC plugin and React SSR example project to get started.

Vite is already being used as a build tool in one of our recommended frameworks: React Router.

Parcel 
Parcel combines a great out-of-the-box development experience with a scalable architecture that can take your project from just getting started to massive production applications.

 Terminal
 Copy
npm install --save-dev parcel
Parcel supports fast refresh, JSX, TypeScript, Flow, and styling out of the box. See Parcel’s React recipe to get started.

Rsbuild 
Rsbuild is an Rspack-powered build tool that provides a seamless development experience for React applications. It comes with carefully tuned defaults and performance optimizations ready to use.

 Terminal
 Copy
npx create-rsbuild --template react
Rsbuild includes built-in support for React features like fast refresh, JSX, TypeScript, and styling. See Rsbuild’s React guide to get started.

Note
Metro for React Native 
If you’re starting from scratch with React Native you’ll need to use Metro, the JavaScript bundler for React Native. Metro supports bundling for platforms like iOS and Android, but lacks many features when compared to the tools here. We recommend starting with Vite, Parcel, or Rsbuild unless your project requires React Native support.

Step 2: Build Common Application Patterns 
The build tools listed above start off with a client-only, single-page app (SPA), but don’t include any further solutions for common functionality like routing, data fetching, or styling.

The React ecosystem includes many tools for these problems. We’ve listed a few that are widely used as a starting point, but feel free to choose other tools if those work better for you.

Routing 
Routing determines what content or pages to display when a user visits a particular URL. You need to set up a router to map URLs to different parts of your app. You’ll also need to handle nested routes, route parameters, and query parameters.  Routers can be configured within your code, or defined based on your component folder and file structures.

Routers are a core part of modern applications, and are usually integrated with data fetching (including prefetching data for a whole page for faster loading), code splitting (to minimize client bundle sizes), and page rendering approaches (to decide how each page gets generated).

We suggest using:

React Router
Tanstack Router
Data Fetching 
Fetching data from a server or other data source is a key part of most applications. Doing this properly requires handling loading states, error states, and caching the fetched data, which can be complex.

Purpose-built data fetching libraries do the hard work of fetching and caching the data for you, letting you focus on what data your app needs and how to display it.  These libraries are typically used directly in your components, but can also be integrated into routing loaders for faster pre-fetching and better performance, and in server rendering as well.

Note that fetching data directly in components can lead to slower loading times due to network request waterfalls, so we recommend prefetching data in router loaders or on the server as much as possible!  This allows a page’s data to be fetched all at once as the page is being displayed.

If you’re fetching data from most backends or REST-style APIs, we suggest using:

TanStack Query
SWR
RTK Query
If you’re fetching data from a GraphQL API, we suggest using:

Apollo
Relay
Code-splitting 
Code-splitting is the process of breaking your app into smaller bundles that can be loaded on demand. An app’s code size increases with every new feature and additional dependency. Apps can become slow to load because all of the code for the entire app needs to be sent before it can be used. Caching, reducing features/dependencies, and moving some code to run on the server can help mitigate slow loading but are incomplete solutions that can sacrifice functionality if overused.

Similarly, if you rely on the apps using your framework to split the code, you might encounter situations where loading becomes slower than if no code splitting were happening at all. For example, lazily loading a chart delays sending the code needed to render the chart, splitting the chart code from the rest of the app. Parcel supports code splitting with React.lazy. However, if the chart loads its data after it has been initially rendered you are now waiting twice. This is a waterfall: rather than fetching the data for the chart and sending the code to render it simultaneously, you must wait for each step to complete one after the other.

Splitting code by route, when integrated with bundling and data fetching, can reduce the initial load time of your app and the time it takes for the largest visible content of the app to render (Largest Contentful Paint).

For code-splitting instructions, see your build tool docs:

Vite build optimizations
Parcel code splitting
Rsbuild code splitting
Improving Application Performance 
Since the build tool you select only supports single page apps (SPAs), you’ll need to implement other rendering patterns like server-side rendering (SSR), static site generation (SSG), and/or React Server Components (RSC). Even if you don’t need these features at first, in the future there may be some routes that would benefit SSR, SSG or RSC.

Single-page apps (SPA) load a single HTML page and dynamically updates the page as the user interacts with the app. SPAs are easier to get started with, but they can have slower initial load times. SPAs are the default architecture for most build tools.

Streaming Server-side rendering (SSR) renders a page on the server and sends the fully rendered page to the client. SSR can improve performance, but it can be more complex to set up and maintain than a single-page app. With the addition of streaming, SSR can be very complex to set up and maintain. See Vite’s SSR guide.

Static site generation (SSG) generates static HTML files for your app at build time. SSG can improve performance, but it can be more complex to set up and maintain than server-side rendering. See Vite’s SSG guide.

React Server Components (RSC) lets you mix build-time, server-only, and interactive components in a single React tree. RSC can improve performance, but it currently requires deep expertise to set up and maintain. See Parcel’s RSC examples.

Your rendering strategies need to integrate with your router so apps built with your framework can choose the rendering strategy on a per-route level. This will enable different rendering strategies without having to rewrite your whole app. For example, the landing page for your app might benefit from being statically generated (SSG), while a page with a content feed might perform best with server-side rendering.

Using the right rendering strategy for the right routes can decrease the time it takes for the first byte of content to be loaded (Time to First Byte), the first piece of content to render (First Contentful Paint), and the largest visible content of the app to render (Largest Contentful Paint).

And more… 
These are just a few examples of the features a new app will need to consider when building from scratch. Many limitations you’ll hit can be difficult to solve as each problem is interconnected with the others and can require deep expertise in problem areas you may not be familiar with.

If you don’t want to solve these problems on your own, you can get started with a framework that provides these features out of the box.

# 🧩 Add React to an Existing Project

**Repository Path:** `02-installation/add-react-to-an-existing-project.md`

You do **not** need to rewrite an entire existing website to use React. Depending on how much of your site needs React, you can either dedicate an entire URL subroute to React or mount interactive React components into specific HTML elements on an existing page.

> **Prerequisite:** Install **Node.js** locally, as npm packages, JSX compilation, and modern bundlers depend on it.

---

## 1. Choosing Your Integration Strategy

```text
             [ Existing Website (Rails, Django, Laravel, HTML, etc.) ]
                                         |
                                         v
              Do you want React to control an entire URL section
                 (e.g., example.com/some-app/*) or small widgets?
                      /                                     \
            ENTIRE SUBROUTE                           PART OF A PAGE
                    /                                         \
                   v                                           v
  [ Use a React Framework ]                   [ Mount Components via createRoot ]
   • Set base path (/some-app)                 • Install react & react-dom
   • Route /some-app/* via proxy/server        • Target <div id="..."> tags
```

| Approach | Best When | How It Works |
| :--- | :--- | :--- |
| **Entire Subroute** (`/some-app/*`) | Building a whole new section or dashboard alongside an older backend | Build with Next.js or Gatsby, set `/some-app` as the base path, and configure your server/proxy to route `/some-app/*` requests to it (or serve static HTML/CSS/JS exports). |
| **Part of an Existing Page** | Adding interactive widgets (like a navbar, search box, or button) to existing HTML templates | Set up a JS bundler (like Vite), install `react` and `react-dom`, and mount components into specific DOM nodes using `createRoot()`. |
| **Existing Native Mobile App** | Adding React screens to an existing Android (Java/Kotlin) or iOS (Objective-C/Swift) app | Integrate **React Native** incrementally screen by screen. |

---

## 2. Adding React to Part of an Existing Page (2 Steps)

### Step 1: Set Up a Modular JavaScript Environment
To use JSX syntax (`<div />`), `import`/`export` modules, and npm packages:

1. **If you already bundle JS modules (`import` works):** Test whether `<div />` throws a syntax error. If it does, add **Babel** with the **Babel React preset** to compile JSX.
2. **If you have no JS build setup:** Integrate **Vite** (which has community plugins for Rails, Django, Laravel, and manual backend setups).
3. **Install React packages:**
   ```bash
   npm install react react-dom
   ```

---

### Step 2: Render React Components Anywhere in HTML
Instead of overwriting the whole `document.body`, place empty target tags with unique `id` attributes inside your existing HTML or server template, then mount React components into them with `createRoot`:

#### Existing HTML (`index.html`)
```html
<!-- Existing server/static HTML stays untouched -->
<header>
  <nav id="navigation"></nav>
</header>
<main>
  <p>Existing page content remains preserved.</p>
</main>
```

#### JavaScript Entry File (`index.js`)
```jsx
import { createRoot } from 'react-dom/client';

function NavigationBar() {
  return <h1>Hello from React!</h1>;
}

// 1. Find the target HTML node
const domNode = document.getElementById('navigation');

// 2. Create a React root and render your component inside it
const root = createRoot(domNode);
root.render(<NavigationBar />);
```

### Diagram: Incremental DOM Mounting
```text
+-------------------------------------------------------+

| index.html (Existing Server / Static Page)            |
|                                                       |
|  <header>                                             |
|    <nav id="navigation">  <--- createRoot(domNode)    |
|      +---------------------------------------------+  |
|      | <NavigationBar />  (Controlled by React)    |  |
|      +---------------------------------------------+  |
|    </nav>                                             |
|  </header>                                            |
|                                                       |
|  <main>                                               |
|    Existing HTML content (Controlled by your server)  |
|  </main>                                              |
+-------------------------------------------------------+
```

---

## 3. Incremental Adoption Path ("Moving Upwards")
Teams commonly start by replacing small interactive pieces (buttons, navbars, forms) and gradually expand React upward until the whole page is React—at which point migrating to a full React framework gives you the best structure and performance.


# 🛠️ React Environment Setup Overview

**Repository Path:** `02-installation/setup.md`

Beyond the core React library, a productive React development environment relies on four supporting tools that catch bugs early, speed up debugging, and optimize performance.

---

## 1. The React Developer Tooling Stack

```text
+-------------------------------------------------------------------------+

|                     REACT DEVELOPMENT ENVIRONMENT                       |
+-------------------------------------------------------------------------+

  [1] Code Editor (VS Code, etc.)     --> Syntax highlighting, linting,
                                          & auto-formatting (ESLint/Prettier)
  [2] TypeScript                      --> Static type checking for props,
                                          state, and component APIs
  [3] React Developer Tools           --> Browser extension to inspect the
                                          component tree, props, & state
  [4] React Compiler                  --> Build-time tool that automatically
                                          optimizes re-renders
```

---

## 2. Summary of Setup Tools

| Tool | Purpose | Key Benefit |
| :--- | :--- | :--- |
| **Editor Setup** | Configure your IDE (such as VS Code) with JSX support, ESLint, and Prettier | Catches React Hook rule violations and formats JSX automatically while typing |
| **Using TypeScript** | Add static type definitions (`.tsx` files) to JavaScript codebases | Prevents passing wrong prop types and provides reliable autocomplete |
| **React Developer Tools** | Browser extension for Chrome, Firefox, and Edge | Adds **Components** and **Profiler** tabs in DevTools to inspect live props/state and spot slow renders |
| **React Compiler** | Automatic build-time optimization tool | Memoizes components and values automatically so your app avoids unnecessary re-renders without manual `useMemo`/`useCallback` |

---

## 3. When to Adopt Each Tool
* **Day 1 (Essential):** **Editor Setup** + **React Developer Tools**—install these immediately so you can read JSX cleanly and inspect component state in the browser.
* **Growing Projects (Recommended):** **TypeScript**—adds safety as your component tree and prop interfaces expand.
* **Performance Optimization:** **React Compiler**—handles memoization automatically during your build step.


# 💻 Editor Setup for React

**Repository Path:** `02-installation/editor-setup.md`

A properly configured editor catches React bugs while you type and formats your JSX automatically every time you save.

---

## 1. Popular Editors in the React Community

| Editor | Highlights |
| :--- | :--- |
| **VS Code** *(Most Popular)* | Huge extension marketplace, tight GitHub integration, and highly configurable |
| **WebStorm** | Full-featured IDE built specifically for JavaScript and React out of the box |
| **Sublime Text** | Lightweight editor with built-in JSX, TypeScript, syntax highlighting, and autocomplete |
| **Vim** | Keyboard-driven, configurable terminal editor (pre-installed as `vi` on macOS/UNIX) |

---

## 2. Essential Editor Features: Linting vs. Formatting

These two tools solve completely different problems—and work best together:

```text
+-----------------------------------+-----------------------------------+

|         LINTING (ESLint)          |       FORMATTING (Prettier)       |
+-----------------------------------+-----------------------------------+

| • Catches LOGIC & REACT BUGS      | • Fixes CODE STYLE & LAYOUT       |
| • Enforces Rules of Hooks         | • Standardizes quotes, spaces,    |
|   (eslint-plugin-react-hooks)     |   indentation, and line wraps     |
| • Warns about unused variables    | • Runs automatically on save      |
+-----------------------------------+-----------------------------------+
```

### A. Linting with ESLint (Catches Bugs Early)
1. **Install ESLint** with a React configuration (requires Node.js).
2. **Add the VS Code ESLint extension** so red/yellow squiggly warnings appear inline as you type.
3. **Enable `eslint-plugin-react-hooks`:** Essential for catching severe Hook bugs early (like calling `useState` inside a condition or missing `useEffect` dependencies). Presets like `eslint-config-react-app` include these rules by default.

---

### B. Formatting with Prettier (Automatic Clean Code)
Prettier eliminates formatting debates (tabs vs. spaces, single vs. double quotes) by rewriting your file to match a consistent style guide.

#### Quick Install in VS Code
1. Open Quick Open: `Ctrl + P` (Windows/Linux) or `Cmd + P` (macOS).
2. Paste and run:
   ```text
   ext install esbenp.prettier-vscode
   ```

#### Enable "Format on Save" in VS Code
1. Open Command Palette: `Ctrl + Shift + P` (Windows/Linux) or `Cmd + Shift + P` (macOS).
2. Type **settings** and press `Enter`.
3. Search for **`format on save`** and check the box.

---

## 3. Preventing ESLint & Prettier Conflicts

If ESLint and Prettier both try to control formatting, they can fight over rules. Keep their responsibilities cleanly separated:

```text
  Your JSX Code (.js / .tsx)
         |
         +---> [ ESLint ]   --> Checks logic & React Hook rules ONLY
         |                      (Disable style rules via eslint-config-prettier)
         |
         +---> [ Prettier ] --> Formats indentation, quotes, & spacing on Save
                                (Verify in CI/CD with: prettier --check)
```

* **In your project config:** Install **`eslint-config-prettier`** to turn off all ESLint formatting rules so ESLint focuses strictly on logic bugs.
* **In CI / Pull Requests:** Run `prettier --check` to ensure all committed files are properly formatted before merging.


# 🔷 Using TypeScript with React

**Repository Path:** `02-installation/using-typescript.md`

TypeScript adds static type definitions to JavaScript so your editor catches prop mistakes, state mismatches, and event errors before you run your app.

---

## 1. Setup & File Rules

* **New Projects:** Full-stack frameworks (Next.js, Remix, Gatsby, Expo) support TypeScript out of the box.
* **Existing Projects:** Install React's official type definitions:
  ```bash
  npm install --save-dev @types/react @types/react-dom
  ```
* **`tsconfig.json` Requirements:**
  * `lib` must include `"dom"` (included by default if `lib` isn't specified).
  * `jsx` must be set to a valid mode (usually `"preserve"` for apps).
* **Golden File Extension Rule:** Every file containing JSX **must** end in **`.tsx`** (not `.ts`).

```text
  Plain TypeScript logic (helpers, types)  --->  utils.ts
  TypeScript + JSX markup (<div />)        --->  App.tsx
```

---

## 2. Typing Component Props

You can type props inline for simple components, or define a reusable `interface` or `type` when a component has multiple props:

```tsx
interface MyButtonProps {
  /** The text to display inside the button */
  title: string;
  /** Whether the button can be interacted with */
  disabled: boolean;
}

function MyButton({ title, disabled }: MyButtonProps) {
  return <button disabled={disabled}>{title}</button>;
}

export default function MyApp() {
  return <MyButton title="I'm a disabled button" disabled={true} />;
}
```

---

## 3. Typing React Hooks

TypeScript infers most Hook types automatically from initial values, though explicit generics (`<Type>`) help for union states or nullable contexts.

| Hook | How TypeScript Types It | Example |
| :--- | :--- | :--- |
| **`useState`** | Inferred from initial value, or passed via `<Type>` for union types | `const [status, setStatus] = useState<"idle" \| "loading">("idle");` |
| **`useReducer`** | Inferred from `initialState` and `action` union type | `function reducer(state: State, action: Action): State { ... }` |
| **`useContext`** | Inferred from `createContext(defaultValue)` or `<Type \| null>(null)` | Guard `null` inside a custom Hook (`if (!ctx) throw new Error(...)`) |
| **`useMemo`** | Inferred from the callback's return value | `const list = useMemo(() => filter(items), [items]);` |
| **`useCallback`** | Inferred from callback return; parameter types required in strict mode | `useCallback<React.ChangeEventHandler<HTMLInputElement>>((e) => ...)` |

---

## 4. Essential `@types/react` Cheatsheet

```text
+-------------------------------------------------------------------------+

|                    COMMON @types/react UTILITY TYPES                    |
+-------------------------------------------------------------------------+

  DOM Events   --> React.ChangeEvent<HTMLInputElement>
                   React.MouseEvent<HTMLButtonElement>
                   React.SyntheticEvent (base fallback for any event)

  Children     --> React.ReactNode    (Anything JSX can render: elements,
                                       strings, numbers, fragments, null)
               --> React.ReactElement (Strictly JSX elements only)

  Inline CSS   --> React.CSSProperties (Validates style={{ ... }} keys)
```

### Quick Code Examples

#### 1. Extracted Event Handler
```tsx
function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
  setValue(event.currentTarget.value);
}
```

#### 2. Component `children` & `style` Props
```tsx
interface CardProps {
  title: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}
```

---

## 5. Further Reference Resources
* **TypeScript Handbook:** Official core TypeScript language guide.
* **React TypeScript Cheatsheet:** Community reference covering advanced React + TS patterns and edge cases.



🟨 Part 1: The Must-Know JavaScript (JS) for React

React components are just JavaScript functions. Master these 8 concepts first:

1. Variables: const and let

Forget var. In modern JS, you store data in two ways:
• const (Constant): Cannot be reassigned later. Use this 90% of the time (for components, state variables, arrays, and functions).
• let: Can be reassigned later (used inside loops or if/else blocks).
js
const appName = "My React App"; // Locked, cannot be changed
let count = 0;                  // Can be updated: count = 1;
Use code with caution.

2. Functions & Arrow Functions (=>)

Every React component and click handler is a function. You will see two styles constantly:
js
// 1. Standard Function (often used for Components)
function Greet() {
  return "Hello!";
}

// 2. Arrow Function (often used for click handlers and .map())
const add = (a, b) => a + b; // Automatically returns a + b!
Use code with caution.
Rule to remember: If an arrow function uses curly braces { }, you must write return. Without curly braces, it returns automatically.

3. Template Literals (Backticks `)

Instead of gluing strings together with +, use backticks and ${} to insert variables into text:
js
const name = "Aarav";
const message = `Welcome back, ${name}!`; // "Welcome back, Aarav!"
Use code with caution.

4. Objects & Destructuring { }

React passes data between components inside Objects (key-value pairs). Destructuring is a shortcut to unpack values out of an object in one line—you will see this in almost every React component's parameters.
js
const user = { name: "Priya", role: "Developer" };

// ❌ Old way:
const name = user.name;

// ✅ Destructuring shortcut (Used for React Props!):
const { name, role } = user; 
Use code with caution.

5. Arrays & Array Methods (.map() and .filter())

React does not use for loops inside JSX to render lists. Instead, you use two built-in array methods:
• .map(): Transforms every item in an array into something new (like turning data into <li> tags).
• .filter(): Creates a smaller array containing only items that pass a true/false test.
js
const prices =;

const affordable = prices.filter(price => price < 300); // [100, 250]
const labels = affordable.map(price => `₹${price}`);    // ["₹100", "₹250"]
Use code with caution.

6. The Spread Operator (...)

React never lets you modify existing arrays or objects directly (immutability). The spread operator ... unpacks all items from an old array/object into a brand-new copy:
js
const oldFruits = ["Apple", "Mango"];
const newFruits = [...oldFruits, "Banana"]; // ["Apple", "Mango", "Banana"]

const user = { name: "Rohan", age: 24 };
const updatedUser = { ...user, age: 25 };   // Copies user, updates only age
Use code with caution.

7. Short Conditionals: Ternary (? :) and Logical AND (&&)

Inside React's JSX markup, regular if / else blocks don't work. You use these two shortcuts instead:
js
// 1. Ternary Operator (if ? true : false)
const status = isLoggedIn ? "Dashboard" : "Login Page";

// 2. Logical AND (&&) -> Show something ONLY if true
const badge = isAdmin && "Admin Access";
Use code with caution.

8. import and export (Modules)

React apps split every component into its own file and connect them with import and export:
js
// Button.js
export default function Button() { ... } // Main export of the file
export const buttonColor = "blue";       // Named export

// App.js
import Button, { buttonColor } from './Button';
Use code with caution.

🔷 Part 2: The Must-Know TypeScript (TS) for React

What is TypeScript? It is just JavaScript + Type Labels. Before your code runs in the browser, TypeScript checks your labels to make sure you didn't pass a number where a string was expected.
You only need 5 TypeScript concepts to read and write React .tsx files:

1. Basic Type Annotations (: type)

Add a colon : after a variable or parameter to lock in what kind of data it can hold:
ts
let username: string = "Kiran";
let age: number = 28;
let isOnline: boolean = true;
let tags: string[] = ["react", "js"]; // Array of strings
Use code with caution.

2. interface and type (Describing Object Shapes)

In React, you use interface or type to define what props a component expects:
tsx
interface ButtonProps {
  label: string;       // Required string
  disabled?: boolean;  // The '?' means OPTIONAL
}

function MyButton({ label, disabled }: ButtonProps) {
  return <button disabled={disabled}>{label}</button>;
}
Use code with caution.

3. Union Types (|)

The pipe symbol | means "OR". It restricts a variable to only a specific list of allowed values:
ts
// Status can ONLY be one of these three exact strings:
type LoadingStatus = "idle" | "loading" | "error";

let currentStatus: LoadingStatus = "loading"; // ✅ Valid
// currentStatus = "finished";                // ❌ TypeScript Error!
Use code with caution.

4. Generics (<Type>)

Angle brackets < > let you pass a type into a function or React Hook—just like passing an argument inside parentheses ( ).
tsx
// Tell useState that 'status' will follow the LoadingStatus union type:
const [status, setStatus] = useState<LoadingStatus>("idle");
Use code with caution.

5. Type Inference (Letting TS Guess Automatically)

You don't have to label everything. If you give a variable an initial value, TypeScript automatically guesses its type:
tsx
const [count, setCount] = useState(0); // TS automatically knows 'count' is a number!
Use code with caution.

🗺️ Visual Learning Order (How It All Connects)

text
  1. Basic JS (const/let, functions, objects, arrays)
          |
          v
  2. Modern JS (arrow functions, destructuring, .map(), ...spread, ? :, &&)
          |
          v
  3. Core React (Components, JSX, Props, useState)
          |
          v
  4. Basic TypeScript (: string, interface, | unions, <Generics>)
          |
          v
  5. React + TypeScript (.tsx files with typed Props & Hooks)


## 1. Setup by Platform

| Platform | Setup Method | Details |
| :--- | :--- | :--- |
| **Chrome, Firefox, Edge** | Browser Extension | Install directly from each browser's extension store. Adds **Components** and **Profiler** tabs to DevTools on any React site. |
| **Safari & Other Browsers** | Standalone `react-devtools` package | Install globally via npm/yarn, launch `react-devtools` in terminal, and add `<script src="http://localhost:8097"></script>` to `<head>`. |
| **Mobile (React Native 0.76+)** | React Native DevTools | Built directly into React Native with identical component inspection and native element highlighting. |
| **Mobile (React Native < 0.76)** | Standalone `react-devtools` package | Uses the same standalone package setup as Safari and other browsers. |

---

## 2. Browser Extension (Chrome, Firefox, Edge)

1. Install the **React Developer Tools** extension for **Chrome**, **Firefox**, or **Edge**.
2. Open your browser's Developer Tools on any website built with React.
3. Two new panels appear alongside standard tabs:

```text
+-----------------------------------------------------------------------+

| Elements | Console | Sources | Network | ⚛️ Components | ⚛️ Profiler |
+-----------------------------------------------------------------------+
```

* **⚛️ Components:** Inspect the React component hierarchy and edit live `props` and `state`.
* **⚛️ Profiler:** Record rendering activity to diagnose performance slowdowns.

---

## 3. Standalone App (Safari, Other Browsers, & Older React Native)

For browsers without an official extension (like Safari) or React Native versions earlier than **0.76**:

### Step 1: Install Globally
```bash
# Using npm
npm install -g react-devtools

# Or using Yarn
yarn global add react-devtools
```

### Step 2: Launch the Standalone Window
```bash
react-devtools
```

### Step 3: Connect Your Website
Add this `<script>` tag at the very beginning of your HTML `<head>`, then reload the page:

```html
<html>
  <head>
    <script src="http://localhost:8097"></script>
    <!-- rest of your head tags -->
  </head>
```

### Standalone Connection Flow
```text
+-----------------------+       localhost:8097       +------------------------+

|   Your Web App        | <========================> |  Standalone DevTools   |
| (<script> in <head>)  |                            |  (Terminal Desktop UI) |
+-----------------------+                            +------------------------+
```

# ⚡ React Compiler

**Repository Path:** `02-installation/react-compiler.md`

**React Compiler** is a build-time tool that automatically optimizes your React app by memoizing components and values for you—eliminating the need for manual `useMemo`, `useCallback`, and `React.memo`.

---

## 1. How It Works: Before vs. After React Compiler

Normally, when a parent component re-renders, React re-runs its child components and recalculates values unless you manually wrap them in memoization Hooks. React Compiler analyzes your code during the build step and inserts fine-grained caching automatically.

```text
WITHOUT REACT COMPILER (Manual Memoization):
  Your Code (useMemo, useCallback, React.memo) ---> Build ---> Browser

WITH REACT COMPILER (Automatic Optimization):
  Clean React Code ---> [ React Compiler ] ---> Auto-Memoized JS ---> Browser
```

| Aspect | Manual Optimization (Old Way) | React Compiler (Modern Way) |
| :--- | :--- | :--- |
| **Tools Used** | `useMemo`, `useCallback`, `React.memo` | Automatic build-time compilation |
| **Code Readability** | Cluttered with dependency arrays `[a, b]` | Clean, standard JavaScript/TypeScript |
| **Maintenance Risk** | Easy to forget dependencies or break caching | Compiler tracks data flow accurately |

---

## 2. Roadmap of React Compiler Topics

### Core Guides
* **Introduction:** How the compiler automatically memoizes components and expressions without manual Hooks.
* **Installation:** Installing the compiler package and wiring it into your build tool (Babel, Vite, Next.js, etc.).
* **Incremental Adoption:** Rolling out the compiler gradually folder-by-folder or file-by-file in large existing apps.
* **Debugging and Troubleshooting:** Distinguishing compile-time errors from runtime bugs, spotting code patterns that break Rules of React, and following a step-by-step fix workflow.

### Configuration & Reference
* **Configuration Options:** Compiler settings and React version compatibility options.
* **Directives:** Function-level opt-in or opt-out controls inside individual components.
* **Compiling Libraries:** Guidelines for package authors shipping pre-compiled React component libraries.

### Community Resources
* **React Compiler Working Group:** Official discussions, updates, and feedback channel for the compiler.
# ⚡ React Compiler: Introduction

**Repository Path:** `02-installation/react-compiler-intro.md`

**React Compiler** is a stable, build-time optimization tool that automatically memoizes your React components and values. Because it understands plain JavaScript and the **Rules of React**, you do not need to rewrite your existing code to use it.

---

## 1. What Problem Does It Solve?

Normally, when a parent component re-renders, React re-runs its calculations and child components unless you manually wrap them in `useMemo`, `useCallback`, and `memo`. Manual memoization is tedious, clutters your code, and is easy to break accidentally.

```text
BEFORE REACT COMPILER (Manual & Error-Prone):
  Component + useMemo + useCallback + memo  --->  Subtle bugs (inline arrows break memo)

AFTER REACT COMPILER (Automatic & Clean):
  Plain Component Code  --->  [ React Compiler ]  --->  Optimal Auto-Memoization
```

### Code Comparison: Before vs. After

#### ❌ Before (Manual Memoization + Hidden Bug)
```jsx
import { useMemo, useCallback, memo } from 'react';

const ExpensiveComponent = memo(function ExpensiveComponent({ data, onClick }) {
  const processedData = useMemo(() => expensiveProcessing(data), [data]);

  const handleClick = useCallback((item) => {
    onClick(item.id);
  }, [onClick]);

  return (
    <div>
      {processedData.map(item => (
        // ⚠️ BUG: Inline arrow () => creates a brand-new function every render,
        // breaking memoization on <Item /> despite useCallback!
        <Item key={item.id} onClick={() => handleClick(item)} />
      ))}
    </div>
  );
});
```

#### ✅ After (With React Compiler)
```jsx
function ExpensiveComponent({ data, onClick }) {
  const processedData = expensiveProcessing(data);

  const handleClick = (item) => {
    onClick(item.id);
  };

  return (
    <div>
      {processedData.map(item => (
        // ✅ Compiler optimizes this properly—<Item /> only re-renders when needed
        <Item key={item.id} onClick={() => handleClick(item)} />
      ))}
    </div>
  );
}
```

---

## 2. Production Readiness & Supported Tools

* **Is it safe for production?** Yes—React Compiler is stable and battle-tested in production (including at Meta). Rolling it out smoothly depends on how well your codebase follows the **Rules of React** (supports React **17, 18, and 19**).
* **Supported Build Tools:**
  * **Babel, Vite, Metro, and Rsbuild** (via a lightweight Babel plugin wrapper around the decoupled core compiler).
  * **Next.js (v15.3.1+):** Supports SWC-invoked React Compiler directly without adding Babel back.
  * *Future:* First-class **SWC** and **Oxc** integrations are actively in progress.

---

## 3. What to Do with Existing `useMemo`, `useCallback`, and `React.memo`?

| Scenario | Recommended Action |
| :--- | :--- |
| **Writing new code** | Rely on **React Compiler** by default; only use `useMemo`/`useCallback` as an escape hatch when you need strict control (such as stabilizing a `useEffect` dependency). |
| **Existing codebases** | **Leave existing manual memoization in place** (removing it can change compilation output), or test thoroughly before deleting it. |



# 📈 React Compiler: Incremental Adoption

**Repository Path:** `02-installation/react-compiler-incremental-adoption.md`

Instead of enabling React Compiler across an entire legacy project at once, you can roll it out **gradually**. Incremental adoption lets you verify behavior, fix **Rules of React** violations folder by folder, and run A/B performance tests safely in production.

---

## 1. Three Rollout Strategies at a Glance

```text
+-------------------------------------------------------------------------+

|               REACT COMPILER INCREMENTAL ROLLOUT OPTIONS                |
+-------------------------------------------------------------------------+

  1. Babel Overrides       --> Compile specific folders (e.g., src/modern)
  2. Annotation ("use memo")--> Compile ONLY functions marked "use memo"
  3. Runtime Gating        --> Toggle compiled vs. original code via flags
```

| Strategy | Scope Level | Best For | Key Config / Directive |
| :--- | :--- | :--- | :--- |
| **Babel Overrides** | Folder / File pattern | Migrating an app directory by directory | `overrides: [{ test: './src/modern/**' }]` |
| **Opt-In Annotation** | Single Component or Hook | Maximum control over individual functions | `compilationMode: 'annotation'` + `"use memo"` |
| **Runtime Gating** | User / Traffic segment | Production A/B testing & gradual feature flags | `gating: { source, importSpecifierName }` |

---

## 2. Strategy 1: Directory-Based Adoption (Babel Overrides)

Use Babel's `overrides` array to enable `babel-plugin-react-compiler` only on modern or well-tested directories while leaving legacy folders untouched.

```js
// babel.config.js
module.exports = {
  plugins: [
    // Global plugins that apply to all files
  ],
  overrides: [
    {
      test: ['./src/modern/**/*.{js,jsx,ts,tsx}', './src/features/**/*.{js,jsx,ts,tsx}'],
      plugins: [
        ['babel-plugin-react-compiler', {
          // Optional compiler settings for these folders
        }]
      ]
    },
    {
      test: './src/legacy/**/*.{js,jsx,ts,tsx}',
      plugins: [
        // Legacy folders run without the compiler
      ]
    }
  ]
};
```

---

## 3. Strategy 2: Opt-In Mode (`"use memo"`)

Set `compilationMode: 'annotation'` so the compiler **ignores everything by default** and compiles only the components and custom hooks where you explicitly add `"use memo"` at the top.

### Babel Configuration
```js
// babel.config.js
module.exports = {
  plugins: [
    ['babel-plugin-react-compiler', {
      compilationMode: 'annotation',
    }],
  ],
};
```

### Opting In Components & Custom Hooks
```jsx
function TodoList({ todos }) {
  "use memo"; // Explicitly opts this component into compilation

  const sortedTodos = todos.slice().sort();

  return (
    <ul>
      {sortedTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

function useSortedData(data) {
  "use memo"; // Explicitly opts this custom hook into compilation

  return data.slice().sort();
}
```

---

## 4. Strategy 3: Runtime Feature Flags (Gating)

**Gating** compiles your components into two paths inside the bundle—an optimized version and the original uncompiled version—and chooses which one executes at runtime using your feature flag function.

```text
                  [ Component Runs in Browser ]
                                |
                                v
                  isCompilerEnabled() === true?
                     /                     \
                   YES                      NO
                   /                         \
                  v                           v
     [ Run Compiled Code ]         [ Run Original Code ]
```

### Configuration & Feature Flag Module
```js
// babel.config.js
module.exports = {
  plugins: [
    ['babel-plugin-react-compiler', {
      gating: {
        source: 'ReactCompilerFeatureFlags',
        importSpecifierName: 'isCompilerEnabled',
      },
    }],
  ],
};
```

```js
// ReactCompilerFeatureFlags.js
export function isCompilerEnabled() {
  return getFeatureFlag('react-compiler-enabled');
}
```

---

## 5. Troubleshooting During Rollout

* **Exclude a broken component temporarily:** Add `"use no memo";` at the top of a specific component or hook to skip compiling it while keeping the rest of the folder compiled.
* **Catch violations early:** Use the React ESLint plugin (`eslint-plugin-react-hooks`) to surface **Rules of React** issues before compiling.
* **Lower the blast radius:** Switch to `compilationMode: 'annotation'` if directory-wide rollout surfaces too many edge cases at once.


# 🛠️ React Compiler: Debugging and Troubleshooting

**Repository Path:** `02-installation/react-compiler-debugging.md`

React Compiler safely skips optimizing components when it detects obvious **Rules of React** violations. However, subtle rule violations can slip through and cause unexpected behavior after compilation.

---

## 1. Compiler Errors vs. Runtime Issues

| Type | When It Happens | Frequency | Root Cause |
| :--- | :--- | :--- | :--- |
| **Compiler Error** | Build time (stops your build) | **Rare** (compiler prefers skipping over failing) | Usually an actual bug in the compiler itself |
| **Runtime Issue** | In the browser while app runs | **Most Common** | Subtle **Rules of React** violation that ESLint & the compiler missed |

---

## 2. Common Breaking Pattern: "Memoization for Correctness"

React Compiler guarantees performance optimization, **not** identical reference preservation to manual `useMemo`/`useCallback`. Apps break when business logic relies on memoization to function properly rather than just to run faster:

* **Effects relying on referential equality:** A `useEffect` expects an object or array to keep the exact same memory reference across renders.
* **Unstable dependency arrays:** Changing how values are memoized causes `useEffect` to fire repeatedly or enter an infinite loop.
* **Reference-based conditional logic:** Code that checks `prevObj === nextObj` manually to decide whether to update or cache state.

---

## 3. Step-by-Step Debugging Workflow

```text
                    [ Bug Appears After Enabling Compiler ]
                                       |
                        +--------------+--------------+

                        |                             |
                        v                             v
             [ Build Fails / Crashes ]     [ Weird Runtime Behavior ]

                        |                             |
                        v                             v
            Likely a Compiler Bug        1. Add "use no memo"; to isolate
            -> Report to react/react     2. Strip manual useMemo/useCallback
               with minimal repro           to test pure Rules of React
                                         3. Fix root cause & remove directive
                                         4. Confirm ✨ badge in React DevTools
```

### Step 1: Isolate with `"use no memo"`
Add `"use no memo";` at the top of the suspect component to tell the compiler to skip it:

```jsx
function ProblematicComponent() {
  "use no memo"; // Temporarily skips compilation for this component
  // ... rest of component
}
```
* **If the bug disappears:** The issue is tied to compilation—usually a subtle **Rules of React** violation.
* **Sanity Check:** Try temporarily removing manual `useMemo`, `useCallback`, and `memo` from the component. Because memoization is purely an optimization, valid React code **must** still work properly with zero memoization. If it still breaks, fix the underlying React logic first.

### Step 2: Fix & Verify in React DevTools
1. Fix the root cause (e.g., avoid relying on object identity inside `useEffect` dependencies).
2. Remove `"use no memo";` from the component.
3. Open **React Developer Tools -> Components** and verify the component displays the **`✨` (Memo ✨)** badge, confirming it compiled cleanly.

---

## 4. Checklist for Reporting a Compiler Bug

If you confirm the issue is **not** a Rules of React violation, open an issue on the `facebook/react` GitHub repository with:
1. **Versions:** Exact `react` and `babel-plugin-react-compiler` versions.
2. **Minimal Reproduction:** Smallest possible code snippet showing the bug.
3. **Expected vs. Actual Behavior:** What happens without the compiler vs. with the compiler enabled.
4. **Error Logs:** Full build error or console stack trace (if any).
# 🎨 Describing the UI — Chapter Overview

**Repository Path:** `03-describing-the-ui/README.md`

React builds user interfaces out of small, reusable units called **components**. This chapter covers the 9 core building blocks for rendering static and dynamic UIs cleanly.

---

## 1. Your First Component
A React component is a JavaScript function that returns JSX markup. Component names **must start with a capital letter**.

```jsx
function Profile() {
  return <img src="https://react.dev/images/docs/scientists/MK3eW3As.jpg" alt="Katherine Johnson" />;
}

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
    </section>
  );
}
```

---

## 2. Importing and Exporting Components
Split large files into modular files using `export default` (or named `export`) and `import`:

```jsx
// Gallery.js
import Profile from './Profile.js';

export default function Gallery() {
  return <Profile />;
}
```

---

## 3. Writing Markup with JSX
JSX is stricter than HTML:
1. **Single parent tag:** Wrap sibling elements in a wrapper like `<div>` or an empty fragment `<>...</>`.
2. **Close all tags:** Self-closing tags must end with `/` (e.g., `<img />`, `<br />`).
3. **camelCase attributes:** Use `className` instead of HTML's `class`.

```jsx
export default function TodoList() {
  return (
    <>
      <h1>Hedy Lamarr's Todos</h1>
      <img src="photo.jpg" alt="Hedy Lamarr" className="photo" />
    </>
  );
}
```

---

## 4. JavaScript in JSX with Curly Braces `{}`
Use `{}` to "open a window" into JavaScript variables and expressions inside JSX. Inline styles use double curly braces `style={{ ... }}` (an object inside JSX braces).

```jsx
const person = {
  name: 'Gregorio Y. Zara',
  theme: { backgroundColor: 'black', color: 'pink' }
};

export default function TodoList() {
  return (
    <div style={person.theme}>
      <h1>{person.name}'s Todos</h1>
    </div>
  );
}
```

---

## 5. Passing Props to a Component
Parents pass data (strings, numbers, objects, functions, or nested JSX via `children`) down to child components through **props**:

```jsx
export default function Profile() {
  return (
    <Card>
      <Avatar size={100} person={{ name: 'Katsuko Saruhashi', imageId: 'YfeOqp2' }} />
    </Card>
  );
}

function Card({ children }) {
  return <div className="card">{children}</div>;
}
```

---

## 6. Conditional Rendering
Render JSX conditionally using regular JavaScript (`if / else`, ternary `? :`, or logical `&&`):

```jsx
function Item({ name, isPacked }) {
  return (
    <li className="item">
      {name} {isPacked && '✅'}
    </li>
  );
}
```

---

## 7. Rendering Lists
Use `.filter()` to narrow down arrays and `.map()` to turn items into JSX elements—always attaching a unique, stable `key` prop to each sibling:

```jsx
const listItems = people.map(person => (
  <li key={person.id}>
    <b>{person.name}:</b> {person.profession}
  </li>
));
```

---

## 8. Keeping Components Pure
A **pure** component follows two rules:
1. **Minds its own business:** Never mutates pre-existing variables outside the component during render.
2. **Same inputs -> same output:** Given identical props, it always returns the exact same JSX.

```jsx
// ✅ Pure: relies strictly on props
function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}
```

---

## 9. Your UI as a Tree
React models your application using two distinct tree structures:

```text
1. RENDER TREE (Parent -> Child UI)      2. MODULE DEPENDENCY TREE (Imports)

         [ Root Component ]                        [ RootModule.js ]
            /          \                             /     |     \
   renders /            \ renders          imports  /  imports    \ imports
          v              v                         v       v       v
  [ Component A ]  [ Component C ]          [ ModA.js ] [ ModB ] [ ModC.js ]

         |                |                                           |
 renders |        renders |                                   imports |
         v                v                                           v
  [ Component B ]  [ Component D ]                               [ ModD.js ]
```

* **Render Tree:** Shows top-level components vs. leaf components (helps trace data flow and rendering performance).
* **Module Dependency Tree:** Shows which JS files import each other (used by bundlers to package code for the browser).
# 🧱 Your First Component

**Repository Path:** `03-describing-the-ui/your-first-component.md`

Components are reusable UI building blocks that bundle HTML markup, CSS styles, and JavaScript logic together. In React, a component is a JavaScript function whose name starts with a capital letter and returns JSX markup.

---

## 1. How Components Compose a Page

Just like nesting standard HTML tags (`<article>`, `<h1>`, `<li>`), you can nest custom React components to build entire screens—or pull in pre-built components from UI libraries like Chakra UI and Material UI.

```text
<PageLayout>
 ├── <NavigationHeader>
 │    ├── <SearchBar />
 │    └── <Link />
 ├── <Sidebar />
 └── <PageContent>
      ├── <TableOfContents />
      └── <DocumentationText />
```

---

## 2. Building a Component in 3 Steps

1. **Export the component:** Add `export default` so other files can import it as the main component of the file.
2. **Define the function:** Name it starting with a **Capital Letter** (`Profile`, not `profile`).
3. **Add JSX markup:** Return HTML-like tags. If the markup spans multiple lines, **wrap it in parentheses `(...)`**—otherwise JavaScript ignores everything after the `return` line!

```jsx
export default function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/MK3eW3Am.jpg"
      alt="Katherine Johnson"
    />
  );
}
```

---

## 3. Nesting Components & What the Browser Sees

A **parent component** (`Gallery`) can render a **child component** (`Profile`) as many times as needed. React distinguishes lowercase HTML tags (`<section>`) from capitalized React components (`<Profile />`), expanding them into standard HTML for the browser:

```text
REACT CODE (JSX)                        BROWSER OUTPUT (DOM)
+-------------------------------+       +----------------------------------------+

| <section>                     |       | <section>                              |
|   <h1>Amazing scientists</h1> | ----> |   <h1>Amazing scientists</h1>          |
|   <Profile />                 |       |   <img src="..." alt="Katherine..." /> |
|   <Profile />                 |       |   <img src="..." alt="Katherine..." /> |
|   <Profile />                 |       |   <img src="..." alt="Katherine..." /> |
| </section>                    |       | </section>                             |
+-------------------------------+       +----------------------------------------+
```

---

## 4. Two Critical Pitfalls to Avoid

| Mistake | Why It Fails | How to Fix |
| :--- | :--- | :--- |
| **Lowercase component name** (`function profile()`) | React treats lowercase tags as built-in HTML elements | Always capitalize the first letter (`function Profile()`) |
| **Multi-line `return` without `(...)`** | JS inserts an automatic semicolon after `return` and ignores lines below | Wrap multi-line JSX inside `return ( ... );` |
| **Defining a component inside another component** | Recreates the child function on every render (very slow + causes state bugs) | Declare every component at the **top level** of the file and pass data via props |

### Top-Level vs. Nested Definitions
```jsx
// 🔴 BAD: Never define a component inside another component
export default function Gallery() {
  function Profile() { /* ... */ }
  return <Profile />;
}

// ✅ GOOD: Define every component at the top level
function Profile() { /* ... */ }

export default function Gallery() {
  return <Profile />;
}
```

---

## 5. Challenge 1 Solution: Export the Component

**Problem:** `Profile` wasn't exported, causing an `Element type is invalid` error.  
**Fix:** Add `export default` before `function Profile()`:

```jsx
export default function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/lICfvbD.jpg"
      alt="Aklilu Lemma"
    />
  );
}
```
# 📦 Importing and Exporting Components

**Repository Path:** `03-describing-the-ui/importing-and-exporting-components.md`

As your React app grows, keeping every component inside your root file (`App.js`) becomes hard to scan. Splitting components into separate files makes them modular, clean, and easy to reuse across different screens.

---

## 1. How Splitting Components Works (3 Steps)

1. **Create a new file:** Make a dedicated `.js` (or `.jsx`/`.tsx`) file for the component(s).
2. **Export the component:** Use `export default` or `export` before the function.
3. **Import the component:** Pull it into the parent file using matching `import` syntax.

```text
+-----------------------------------+       +-----------------------------------+

|            Gallery.js             |       |              App.js               |
|                                   |       |                                   |
|  function Profile() { ... }       |       |  import Gallery from './Gallery'; |
|                                   |       |                                   |
|  export default function Gallery()| ----> |  export default function App() {  |
|    // renders <Profile />         |       |    return <Gallery />;            |
|  }                                |       |  }                                |
+-----------------------------------+       +-----------------------------------+
```

> **File Extensions Note:** Both `import Gallery from './Gallery.js'` and `import Gallery from './Gallery'` work in React bundlers, though including `.js` matches native ES Modules.

---

## 2. Default vs. Named Exports

A single file can have **at most one `default` export**, but **as many `named` exports as you want**.

| Feature | Default Export | Named Export |
| :--- | :--- | :--- |
| **Max per file** | Only **1** per file | **Unlimited** per file |
| **Export syntax** | `export default function Button() {}` | `export function Button() {}` |
| **Import syntax** | `import Button from './Button.js';` *(no braces)* | `import { Button } from './Button.js';` *(curly braces required)* |
| **Renaming on import** | Can use any name (`import MyBtn from './Button.js'`) | Must match exact name (or use `as`: `import { Button as MyBtn }`) |

---

## 3. Exporting Multiple Components from One File

You can combine one default export and named exports in the same file—or stick strictly to one style across your project to avoid confusion:

```jsx
// Gallery.js
export function Profile() {         // Named export
  return <img src="photo.jpg" alt="Scientist" />;
}

export default function Gallery() { // Default export
  return (
    <section>
      <Profile />
      <Profile />
    </section>
  );
}
```

```jsx
// App.js
import Gallery from './Gallery.js';      // Default import (no braces)
import { Profile } from './Gallery.js';  // Named import (with braces)

export default function App() {
  return <Profile />;
}
```

---

## 4. Challenge Solution: Split `Profile` into Its Own File

### File Dependency Diagram
```text
             +---------------+

             |   Profile.js  |
             +---------------+
               /           \
       imports/             \imports
             v               v
   +---------------+       +---------------+

   |  Gallery.js   | ----> |    App.js     |
   +---------------+imports+---------------+
```

### Option A: Using Named Export for `Profile`

#### `Profile.js`
```jsx
export function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/QIrZWGIs.jpg"
      alt="Alan L. Hart"
    />
  );
}
```

#### `Gallery.js`
```jsx
import { Profile } from './Profile.js';

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
      <Profile />
    </section>
  );
}
```

#### `App.js`
```jsx
import Gallery from './Gallery.js';
import { Profile } from './Profile.js';

export default function App() {
  return (
    <div>
      <Profile />
      <Gallery />
    </div>
  );
}
```

### Option B: Using Default Export for `Profile`
* In **`Profile.js`**: Change to `export default function Profile() { ... }`
* In **`Gallery.js`** and **`App.js`**: Change import to `import Profile from './Profile.js';` (remove curly braces).
# 🏷️ Writing Markup with JSX

**Repository Path:** `03-describing-the-ui/writing-markup-with-jsx.md`

**JSX** is a syntax extension for JavaScript that lets you write HTML-like markup directly inside a JavaScript file. Although React and JSX are separate technologies, almost all React projects use JSX because keeping rendering logic and UI markup together keeps them in sync.

---

## 1. Why React Bundles Markup & Logic Together

Traditionally, websites separated markup (`index.html`) from interactivity (`script.js`). As web apps became dynamic, JavaScript started controlling the HTML—so React groups a component's logic and markup together by feature instead of splitting by file type:

```text
TRADITIONAL SEPARATION (By Technology):
  [ index.html ] (All page markup)   <--->   [ script.js ] (All page logic)

REACT COMPONENT SEPARATION (By Feature):
  [ Sidebar.js ]  --> Sidebar logic + Sidebar JSX
  [ Form.js ]     --> Form logic (onClick/onSubmit) + Form JSX
```

---

## 2. The 3 Strict Rules of JSX

JSX compiles into plain JavaScript objects under the hood, which makes it stricter than standard HTML:

| Rule | HTML (Allowed) | JSX (Required) |
| :--- | :--- | :--- |
| **1. Single Root Element** | Multiple sibling tags at the top level | Wrap siblings in a `<div>...</div>` or an empty **Fragment** `<>...</>` |
| **2. Close Every Tag** | Unclosed tags like `<img ...>`, `<br>`, `<li>item` | Explicitly close all tags: `<img ... />`, `<br />`, `<li>item</li>` |
| **3. camelCase Attributes** | `class="photo"`, `stroke-width="2"` | `className="photo"`, `strokeWidth="2"` *(Exception: `aria-*` and `data-*` keep dashes)* |

### Why Fragments (`<>...</>`) Are Useful
Wrapping sibling elements in `<>...</>` satisfies React's single-root rule **without adding an extra `<div>` node** to the browser's HTML DOM tree.

---

## 3. Valid JSX Example

```jsx
export default function TodoList() {
  return (
    <>
      <h1>Hedy Lamarr's Todos</h1>
      <img
        src="https://react.dev/images/docs/scientists/yXOvdOSs.jpg"
        alt="Hedy Lamarr"
        className="photo"
      />
      <ul>
        <li>Invent new traffic lights</li>
        <li>Rehearse a movie scene</li>
        <li>Improve the spectrum technology</li>
      </ul>
    </>
  );
}
```

> **Pro-Tip:** When migrating large blocks of legacy HTML or SVG into React, use an online **HTML-to-JSX converter** to automate attribute renaming and tag closing.

---

## 4. Challenge Solution: Convert HTML to JSX

### What Was Broken in the Original Snippet?
1. Adjacent sibling elements (`<div>` and `<p>`) were not wrapped in a root Fragment `<>...</>`.
2. `class="..."` was used instead of `className="..."`.
3. `<br>` tags were unclosed instead of `<br />`.
4. `<b>And <i>pictures</b></i>` had overlapping/improperly nested closing tags (`<i>` must close before `<b>`).

### Fixed JSX Code
```jsx
export default function Bio() {
  return (
    <>
      <div className="intro">
        <h1>Welcome to my website!</h1>
      </div>
      <p className="summary">
        You can find my thoughts here.
        <br />
        <br />
        <b>
          And <i>pictures</i>
        </b>{' '}
        of scientists!
      </p>
    </>
  );
}
```
# `{}` JavaScript in JSX with Curly Braces

**Repository Path:** `03-describing-the-ui/javascript-in-jsx-with-curly-braces.md`

JSX lets you write HTML-like markup inside JavaScript. Whenever you need to inject dynamic variables, run functions, or pass objects inside that markup, **curly braces `{ }`** act as a window back into JavaScript.

---

## 1. Quotes `" "` vs. Curly Braces `{ }`

| Syntax | How React Treats It | Example |
| :--- | :--- | :--- |
| **Quotes `" "`** | Passes a literal **plain string** | `className="avatar"` -> passes `"avatar"` |
| **Curly Braces `{ }`** | Evaluates a **JavaScript expression** (variable, function call, math, object) | `src={avatar}` -> reads the `avatar` variable's value |

> **Watch Out:** Never wrap curly braces inside quotes (`src="{avatar}"`)—that passes the literal text `"{avatar}"` instead of the variable!

---

## 2. Where You Can Use Curly Braces in JSX

Curly braces only work in **two specific places** inside JSX:

```text
1. INSIDE TAG TEXT CONTENT:
   <h1>{person.name}'s To Do List</h1>      <-- ✅ Works
   <h1>Today is {formatDate(today)}</h1>    <-- ✅ Works

2. IMMEDIATELY AFTER '=' IN ATTRIBUTES:
   <img src={avatar} alt={description} />   <-- ✅ Works

❌ INVALID (Cannot use for tag names):
   <{tag}>Hello</{tag}>                     <-- ❌ Syntax Error!
```

---

## 3. Understanding "Double Curlies" `{{ }}`

When you see `style={{ backgroundColor: 'black', color: 'pink' }}`, it is **not** special React syntax—it is simply a **JavaScript object `{ ... }`** placed inside **JSX curly braces `{ }`**:

```jsx
<ul style={                  // <-- Outer { }: enters JavaScript mode in JSX
  {                          // <-- Inner { }: standard JS object literal
    backgroundColor: 'black', // <-- CSS properties must use camelCase!
    color: 'pink'
  }
}>
  <li>Improve the videophone</li>
</ul>
```

* **CSS Property Rule:** Inline CSS keys must be written in **camelCase** (`backgroundColor`, `fontSize`) instead of kebab-case (`background-color`, `font-size`).
* **Cleaner Alternative:** Store the style object in a variable (e.g., `person.theme`) and pass `<div style={person.theme}>`.

---

## 4. Challenge 1 Solution: Fix the Mistake

**Problem:** Writing `<h1>{person}'s Todos</h1>` tries to render the entire `person` JavaScript object directly inside JSX, crashing React with `Objects are not valid as a React child`.

**Fix:** Access the string property `person.name` instead:

```jsx
<h1>{person.name}'s Todos</h1>
```
# 🎁 Passing Props to a Component

**Repository Path:** `03-describing-the-ui/passing-props-to-a-component.md`

**Props** (short for *properties*) are the information you pass from a **parent component** down to a **child component**. While HTML tags only accept standard attributes like `src` and `className`, your own React components can accept **any JavaScript value**—strings, numbers, booleans, objects, arrays, functions, and even other JSX components!

---

## 1. How Props Flow (Parent -> Child)

```text
+-------------------------------------------------------+

| Parent Component: Profile                             |
|                                                       |
|   <Avatar                                             |
|     person={{ name: 'Lin Lanying', imageId: '1bX5QH6' }}

|     size={100}                                        |
|   />                                                  |
+-------------------------------------------------------+
                          |
                          |  Props packaged into a single object:
                          |  { person: {...}, size: 100 }
                          v
+-------------------------------------------------------+

| Child Component: Avatar({ person, size })             |
|                                                       |
|   Reads 'person' and 'size' directly to render <img />|
+-------------------------------------------------------+
```

---

## 2. Step-by-Step: Passing & Reading Props

### Step 1: Pass Props to the Child Component
Notice the **double curly braces `{{ }}`** when passing an object—that's a JavaScript object `{ name: ... }` inside JSX curly braces `{ }`:

```jsx
export default function Profile() {
  return (
    <Avatar
      person={{ name: 'Lin Lanying', imageId: '1bX5QH6' }}
      size={100}
    />
  );
}
```

### Step 2: Read Props Inside the Child Component
React passes all props to your child function inside a **single `props` object**. Most developers use **destructuring `{ person, size }`** right in the parameter list so they don't have to write `props.person` and `props.size` repeatedly:

```jsx
// ✅ Destructured syntax (Most common)
function Avatar({ person, size }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

// Equivalent non-destructured syntax:
// function Avatar(props) { let person = props.person; let size = props.size; ... }
```

---

## 3. Specifying a Default Value for a Prop

If a parent omits a prop (or passes `undefined`), you can give the prop a fallback value directly inside the destructuring parentheses:

```jsx
// If 'size' is not passed (or is undefined), it defaults to 100
function Avatar({ person, size = 100 }) {
  // ...
}
```

> **Note:** Default values only kick in when a prop is **missing** or **`undefined`**. If a parent explicitly passes `size={null}` or `size={0}`, the default value is **not** used.

---

## 4. Forwarding All Props with JSX Spread Syntax (`{...props}`)

When a wrapper component doesn't use any of its props directly and simply forwards every prop to a child component, use the spread operator `{...props}`:

```jsx
function Profile(props) {
  return (
    <div className="card">
      <Avatar {...props} />
    </div>
  );
}
```

> **Use with restraint:** Spread syntax makes code harder to trace when overused. Prefer listing props explicitly unless you are building a thin wrapper component.

---

## 5. Passing JSX as `children`

When you nest content **inside** a custom component's opening and closing tags (just like nesting `<img>` inside `<div>`), React automatically passes that nested JSX to the wrapper component under a special prop named **`children`**:

```jsx
function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

export default function Profile() {
  return (
    <Card>
      <Avatar
        size={100}
        person={{ name: 'Katsuko Saruhashi', imageId: 'YfeOqp2' }}
      />
    </Card>
  );
}
```

### Visual Mental Model for `children`
```text
<Card>                     --->  Card receives:
  <Avatar ... />           --->  props.children = <Avatar ... />
</Card>                    --->  Renders <div className="card"><Avatar ... /></div>
```

---

## 6. How Props Change Over Time (Immutability Rule)

* **Props are snapshots in time:** A component may receive different props over time (for example, when a parent updates state and re-renders).
* **Props are strictly read-only (Immutable):** A child component **must never** modify its own props (e.g., `props.size = 200` is forbidden). If a component needs to change data in response to user interaction, it must **use state** (or call a callback prop from its parent to update parent state).


# 🎁 Passing Props to a Component

**Repository Path:** `03-describing-the-ui/passing-props-to-a-component.md`

**Props** (short for *properties*) are the arguments you pass from a **parent component** down to a **child component**. Unlike HTML tags (which only accept predefined attributes like `src` and `alt`), custom React components accept **any JavaScript value**—strings, numbers, booleans, objects, arrays, functions, and even nested JSX.

---

## 1. Passing & Reading Props (2 Steps)

Think of props like adjustable "knobs" on a component. React packages all attributes passed to a component into a single `props` object, which you usually unpack via **destructuring `({ person, size })`**:

```jsx
import { getImageUrl } from './utils.js';

// Step 2: Child destructures { person, size } from the props object
function Avatar({ person, size }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

// Step 1: Parent passes props down to each <Avatar />
export default function Profile() {
  return (
    <div>
      <Avatar
        size={100}
        person={{ name: 'Katsuko Saruhashi', imageId: 'YfeOqp2' }}
      />
      <Avatar
        size={80}
        person={{ name: 'Aklilu Lemma', imageId: 'OKS67lh' }}
      />
    </div>
  );
}
```

> **Pitfall:** Always include the inner curly braces `({ person, size })` when destructuring props. Writing `(person, size)` without `{ }` will fail because React passes a single `props` object as the first parameter.

---

## 2. Default Values & Spread Syntax

### Specifying a Default Prop Value
Assign a fallback value with `=` during destructuring:

```jsx
function Avatar({ person, size = 100 }) {
  // Uses 100 if 'size' is missing OR explicitly passed as size={undefined}
}
```

| Passed Prop | Resulting `size` |
| :--- | :--- |
| `<Avatar person={...} />` *(omitted)* | `100` *(default used)* |
| `<Avatar person={...} size={undefined} />` | `100` *(default used)* |
| `<Avatar person={...} size={null} />` | `null` *(default NOT used)* |
| `<Avatar person={...} size={0} />` | `0` *(default NOT used)* |

### Forwarding All Props (`{...props}`)
When a wrapper component forwards every prop directly to a child without using them itself, you can use JSX spread syntax—though use it sparingly so code stays readable:

```jsx
function Profile(props) {
  return (
    <div className="card">
      <Avatar {...props} />
    </div>
  );
}
```

---

## 3. Passing JSX as `children`

When you nest content inside a custom component (`<Card><Avatar /></Card>`), React automatically passes that inner JSX to the parent wrapper under a special prop named **`children`**. Think of `children` as an empty puzzle slot that any parent can fill with arbitrary JSX:

```text
+---------------------------------------+

| <Card>                                |
|  +---------------------------------+  |
|  |         {children} slot         |  |  <-- Filled with <Avatar />, text,
|  |   (Passed automatically as a    |  |      or any nested JSX elements!
|  |    prop to Card({ children }))  |  |
|  +---------------------------------+  |
+---------------------------------------+
```

```jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}

export default function Profile() {
  return (
    <Card>
      <Avatar size={100} person={{ name: 'Katsuko Saruhashi', imageId: 'YfeOqp2' }} />
    </Card>
  );
}
```

---

## 4. How Props Change Over Time (Immutability)

```text
Parent State Updates (e.g., clock ticks or dropdown changes)
        |
        v
Parent re-renders and sends a NEW props snapshot down:
  Render 1: <Clock color="blue" time="10:00:01" />
  Render 2: <Clock color="red"  time="10:00:02" />
        |
        v
Child renders the new snapshot (Child NEVER mutates props directly!)
```

* **Props are read-only snapshots:** Every render gives a component a fresh `props` object.
* **Never mutate props:** A child must never run `props.color = 'red'`. When a component needs interactivity, it uses **state** (or calls a parent callback prop to update parent state).

---

## 5. Challenge 1 Solution: Extract a `Profile` Component

Extract the repeated `<section className="profile">` markup into a reusable `Profile` component that accepts `person` (or individual fields like `name`, `imageId`, `profession`, `awards`, `discovery`) and an optional `imageSize = 70` prop:

```jsx
import { getImageUrl } from './utils.js';

function Profile({
  imageId,
  name,
  profession,
  awards,
  discovery,
  imageSize = 70,
}) {
  return (
    <section className="profile">
      <h2>{name}</h2>
      <img
        className="avatar"
        src={getImageUrl(imageId)}
        alt={name}
        width={imageSize}
        height={imageSize}
      />
      <ul>
        <li>
          <b>Profession: </b>
          {profession}
        </li>
        <li>
          <b>Awards: {awards.length} </b>
          ({awards.join(', ')})
        </li>
        <li>
          <b>Discovered: </b>
          {discovery}
        </li>
      </ul>
    </section>
  );
}

export default function Gallery() {
  return (
    <div>
      <h1>Notable Scientists</h1>
      <Profile
        imageId="szV5sdG"
        name="Maria Skłodowska-Curie"
        profession="physicist and chemist"
        discovery="polonium (chemical element)"
        awards={[
          'Nobel Prize in Physics',
          'Nobel Prize in Chemistry',
          'Davy Medal',
          'Matteucci Medal',
        ]}
      />
      <Profile
        imageId="YfeOqp2"
        name="Katsuko Saruhashi"
        profession="geochemist"
        discovery="a method for measuring carbon dioxide in seawater"
        awards={[
          'Miyake Prize for geochemistry',
          'Tanaka Prize',
        ]}
      />
    </div>
  );
}
```
# 🔀 Conditional Rendering

**Repository Path:** `03-describing-the-ui/conditional-rendering.md`

React has no special template syntax for conditions (`v-if` or `*ngIf`). Instead, you use standard JavaScript (`if / else`, ternary `? :`, and logical `&&`) to decide what JSX renders.

---

## 1. Choosing the Right Conditional Pattern

```text
                [ Need Conditional UI in React? ]
                                |
          +---------------------+---------------------+

          |                     |                     |
          v                     v                     v
   [ Show A or B ]      [ Show A or Nothing ]   [ Complex Logic ]

          |                     |                     |
          v                     v                     v
  Ternary (? :)          Logical AND (&&)      let variable + if
 {cond ? A : B}           {cond && A}         let content = ...;
```

| Pattern | Best For | Example |
| :--- | :--- | :--- |
| **`if / return`** | Returning completely different JSX trees early (or `return null` to render nothing) | `if (isPacked) return <li className="item">{name} ✅</li>;` |
| **Ternary `? :`** | Compact **either/or** (`A` vs. `B`) inside JSX without duplicating outer tags | `{isPacked ? <del>{name + ' ✅'}</del> : name}` |
| **Logical `&&`** | Rendering something when `true` and **nothing** when `false` | `{name} {isPacked && '✅'}` |
| **`let` + `if` Variable** | Most flexible and readable when JSX branches get complex | `let itemContent = name; if (isPacked) { itemContent = ...; }` |

---

## 2. Returning Nothing with `null`

A React component must always return something—if you want it to render nothing at all, explicitly return `null`:

```jsx
function Item({ name, isPacked }) {
  if (isPacked) {
    return null; // Renders nothing in the DOM
  }
  return <li className="item">{name}</li>;
}
```

> **Best Practice:** Returning `null` inside a child component is less common because it can surprise someone reading the parent component. Usually, it's clearer to conditionally include or exclude the component in the parent's JSX.

---

## 3. Critical `&&` Pitfall: Never Put Numbers on the Left Side!

React treats `false`, `null`, and `undefined` as empty "holes" in JSX and renders nothing. However, **`0` is a valid number**, so React will render `0` onto the screen!

```jsx
// 🔴 BUG: When messageCount is 0, React renders "0" on the page!
{messageCount && <p>New messages</p>}

// ✅ FIX: Always convert the left side into a strict boolean!
{messageCount > 0 && <p>New messages</p>}
```

---

## 4. Cleanest Pattern for Complex Branches (`let` + `if`)

When ternary expressions start getting nested and hard to read, compute the JSX in a `let` variable above the `return` statement:

```jsx
function Item({ name, isPacked }) {
  let itemContent = name;
  if (isPacked) {
    itemContent = (
      <del>
        {name + ' ✅'}
      </del>
    );
  }
  return (
    <li className="item">
      {itemContent}
    </li>
  );
}
```

---

## 5. Challenge 1 Solution: Show `❌` for Incomplete Items with `? :`

Replace `{isPacked && '✅'}` with a ternary operator `{isPacked ? '✅' : '❌'}`:

```jsx
function Item({ name, isPacked }) {
  return (
    <li className="item">
      {name} {isPacked ? '✅' : '❌'}
    </li>
  );
}
```
# 📋 Rendering Lists

**Repository Path:** `03-describing-the-ui/rendering-lists.md`

When you need to render multiple similar UI elements from a collection of data, store the records in a JavaScript array and use **`.filter()`** and **`.map()`** to turn them into JSX components—attaching a stable **`key`** prop to each sibling.

---

## 1. Transforming Arrays with `.filter()` and `.map()`

1. **Filter** the array down to the items you want (`.filter()` returns a new array of items that pass a `true/false` test).
2. **Map** the filtered items into JSX nodes (`.map()` transforms every item into a JSX element).
3. **Return** the list wrapped inside a parent tag like `<ul>...</ul>`.

```text
  people (All 5)  --->  .filter(chemist)  --->  chemists (2)  --->  .map(<li>)  --->  <ul>...</ul>
```

```jsx
import { people } from './data.js';
import { getImageUrl } from './utils.js';

export default function List() {
  const chemists = people.filter(person =>
    person.profession === 'chemist'
  );

  const listItems = chemists.map(person => (
    <li key={person.id}>
      <img src={getImageUrl(person)} alt={person.name} />
      <p>
        <b>{person.name}:</b>
        {' ' + person.profession + ' '}
        known for {person.accomplishment}
      </p>
    </li>
  ));

  return <ul>{listItems}</ul>;
}
```

### Pitfall: Arrow Function Implicit vs. Explicit `return`
* **Concise body (`=>`):** Automatically returns the expression right after `=>` (`person => <li>...</li>`).
* **Block body (`=> { ... }`):** Requires an explicit `return` keyword—if you add `{` after `=>` and forget `return`, nothing gets rendered!

---

## 2. Keeping List Items in Order with `key`

Every JSX element created directly inside a `.map()` call **must** have a unique `key` prop. Think of `key` like a filename on your desktop: even if items get sorted, inserted, or deleted, the `key` lets React track which component matches which data item.

### Rendering Multiple Sibling Tags per Item (`<Fragment>`)
Shorthand `<>...</>` cannot hold attributes. If each list item needs to output multiple DOM nodes without a wrapper `<div>`, import `Fragment` from `'react'` and pass `key` to it:

```jsx
import { Fragment } from 'react';

const listItems = people.map(person => (
  <Fragment key={person.id}>
    <h1>{person.name}</h1>
    <p>{person.bio}</p>
  </Fragment>
));
```

### Where to Get Keys & Strict Rules

| Source / Rule | Guideline |
| :--- | :--- |
| **Database data** | Use the unique database ID (`person.id`). |
| **Local data** | Generate an incrementing counter or `crypto.randomUUID()` **when creating the item** (never during render). |
| **Unique among siblings** | Keys cannot repeat within the same array, though two separate arrays can reuse the same keys. |
| **Never use `Math.random()`** | Generating keys during render forces React to destroy and recreate every DOM node on each render, slowing the app and wiping out `<input>` focus/state. |
| **Avoid array index (`index`)** | Using array index causes subtle bugs if items are ever reordered, inserted, or deleted. |
| **Not passed as a prop** | React consumes `key` internally—your child component cannot read `props.key`. If the child needs the ID, pass it separately: `<Profile key={id} userId={id} />`. |

---

## 3. Challenge 1 Solution: Splitting a List in Two

Filter `people` into two separate arrays (`chemists` and `everyoneElse`) and render two `<ul>` lists one after another:

```jsx
import { people } from './data.js';
import { getImageUrl } from './utils.js';

function ListSection({ title, people }) {
  return (
    <>
      <h2>{title}</h2>
      <ul>
        {people.map(person => (
          <li key={person.id}>
            <img src={getImageUrl(person)} alt={person.name} />
            <p>
              <b>{person.name}:</b>
              {' ' + person.profession + ' '}
              known for {person.accomplishment}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function List() {
  const chemists = people.filter(person => person.profession === 'chemist');
  const everyoneElse = people.filter(person => person.profession !== 'chemist');

  return (
    <article>
      <h1>Scientists</h1>
      <ListSection title="Chemists" people={chemists} />
      <ListSection title="Everyone Else" people={everyoneElse} />
    </article>
  );
}
```
# 🧪 Keeping Components Pure

**Repository Path:** `03-describing-the-ui/keeping-components-pure.md`

React assumes that every component you write is a **pure function**. Keeping components pure prevents an entire class of unpredictable UI bugs as your app grows—and unlocks features like server rendering and React Compiler optimizations.

---

## 1. What Makes a Function "Pure"?

In computer science (and math formulas like `y = 2x`), a **pure function** obeys two strict rules:

1. **Minds its own business:** It does **not** change any objects or variables that existed *before* it was called.
2. **Same inputs, same output:** Given the exact same inputs (`props`), it **always** returns the exact same result (`JSX`).

```text
IMPURE COMPONENT (Mutates external state during render):
  let guest = 0;  <--- External variable
  <Cup /> -> guest becomes 1 -> "Guest #1"
  <Cup /> -> guest becomes 2 -> "Guest #2"  (Same input, DIFFERENT output!)

PURE COMPONENT (Reads props only):
  <Cup guest={1} /> -> Always returns "Guest #1"
  <Cup guest={2} /> -> Always returns "Guest #2"
```

---

## 2. Impure vs. Pure Component Example

### ❌ Impure (Reading/Writing Pre-Existing Variables)
Because `guest` lives outside `Cup`, rendering `<Cup />` multiple times produces different results—and React's `<StrictMode>` calls components **twice** during development specifically to expose this bug (showing Guest #2, #4, #6 instead of #1, #2, #3):

```jsx
let guest = 0;

function Cup() {
  // 🔴 BAD: Changing a preexisting variable during render!
  guest = guest + 1;
  return <h2>Tea cup for guest #{guest}</h2>;
}

export default function TeaSet() {
  return (
    <>
      <Cup />
      <Cup />
      <Cup />
    </>
  );
}
```

### ✅ Pure (Passing Data via Props)
Pass `guest` as a prop instead so `Cup` never touches external variables:

```jsx
function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}

export default function TeaSet() {
  return (
    <>
      <Cup guest={1} />
      <Cup guest={2} />
      <Cup guest={3} />
    </>
  );
}
```

---

## 3. Local Mutation Is Totally Fine!

"Purity" only forbids modifying variables that existed **before** your component started rendering. Creating a brand-new array or object **inside** your component during render and updating it locally is completely pure:

```jsx
function TeaGathering() {
  // ✅ GOOD: Created fresh inside this render!
  const cups = [];
  for (let i = 1; i <= 12; i++) {
    cups.push(<Cup key={i} guest={i} />);
  }
  return cups;
}
```

---

## 4. Where Side Effects Belong in React

"Side effects" are things that change state outside the render calculation—such as updating the screen on a click, making an API request, starting a timer, or mutating a DOM node.

| Where to Put Side Effects | When It Runs | Best For |
| :--- | :--- | :--- |
| **Event Handlers** (`onClick`, `onChange`) | Only when the user performs an action | Updating state, submitting forms, API calls on click *(Preferred!)* |
| **`useEffect` Hook** | *After* React finishes rendering the screen | Synchronizing with external systems (timers, WebSockets, non-React widgets) as a last resort |
| **During Render (Top Level of Component)** | Every single render | **NEVER put side effects here!** Render must remain 100% pure |

---

## 5. Summary Rules for Pure Components

* **Never mutate `props`, `state`, or `context`** directly during render.
* **Wrap your root app in `<StrictMode>`** (enabled by default in modern templates)—it double-invokes component functions in development to catch accidental mutations immediately.
* **Move side effects into event handlers** whenever possible, or `useEffect` when tied to rendering itself.


# 🧪 Keeping Components Pure

**Repository Path:** `03-describing-the-ui/keeping-components-pure.md`

React assumes that every component you write is a **pure function**. Keeping components pure prevents unpredictable UI bugs as your codebase grows—and unlocks server rendering, caching, and React Compiler optimizations.

---

## 1. Purity: Components as Formulas (and Recipes)

Just like a math formula (`y = 2x`) or a cooking recipe, a **pure function** obeys two strict rules:

1. **Minds its own business:** It does **not** change any objects or variables that existed *before* it was called.
2. **Same inputs, same output:** Given the exact same inputs (`props`), it **always** returns the exact same JSX.

### Diagram: Component as a Tea Recipe Formula
```text
  Input (props)              Pure Component               Output (JSX)
+---------------+       +-----------------------+       +----------------------+

| drinkers = 2  | ----> |   Recipe({ drinkers })| ----> | • 2 cups of water    |
|               |       |  (y = 2x formula)     |       | • 2 spoons of tea    |
|               |       |                       |       | • 1 cup of milk      |
+---------------+       +-----------------------+       +----------------------+
  Always 2      -------------------------------------->   Always the exact same
```

```jsx
function Recipe({ drinkers }) {
  return (
    <ol>
      <li>Boil {drinkers} cups of water.</li>
      <li>Add {drinkers} spoons of tea and {0.5 * drinkers} spoons of spice.</li>
      <li>Add {0.5 * drinkers} cups of milk to boil and sugar to taste.</li>
    </ol>
  );
}
```

---

## 2. Side Effects: Impure vs. Pure Components

Components should never rely on rendering in a specific order—each component is like a student taking a school exam: it must calculate its JSX independently without reading or modifying shared variables outside its scope.

### Diagram: Impure Mutation vs. Pure Props
```text
❌ IMPURE (Mutates external variable during render):
   let guest = 0;  <--- Pre-existing variable outside Cup
     ├── <Cup />  --> guest = 1 --> <h2>Guest #1</h2>
     ├── <Cup />  --> guest = 2 --> <h2>Guest #2</h2>
     └── <Cup />  --> guest = 3 --> <h2>Guest #3</h2>
   (In <StrictMode>, React runs each Cup TWICE -> prints #2, #4, #6!)

✅ PURE (Reads props passed down from parent):
   <TeaSet>
     ├── <Cup guest={1} />  --> Always returns <h2>Guest #1</h2>
     ├── <Cup guest={2} />  --> Always returns <h2>Guest #2</h2>
     └── <Cup guest={3} />  --> Always returns <h2>Guest #3</h2>
```

### Code Comparison
```jsx
// ❌ BAD: Modifies preexisting 'guest' variable during render
let guest = 0;
function Cup() {
  guest = guest + 1;
  return <h2>Tea cup for guest #{guest}</h2>;
}

// ✅ GOOD: Pure component driven entirely by props
function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}
```

---

## 3. Local Mutation: Your Component's Little Secret

Modifying a variable created **inside** the same render is completely pure because no external code can ever observe it:

```text
+-------------------------------------------------------+

| function TeaGathering() {                             |
|   const cups =;  <-- Created fresh inside render    |
|   for (let i = 1; i <= 12; i++) {                     |
|     cups.push(<Cup key={i} guest={i} />);  <-- ✅ Safe |
|   }                                                   |
|   return cups;                                        |
| }                                                     |
+-------------------------------------------------------+
```

---

## 4. Where Side Effects Belong in React

Changes to the outside world (updating state, starting animations, network requests, DOM edits) are **side effects**. Keep them out of the render calculation:

```text
                [ Where Should This Code Run? ]
                               |
         +---------------------+---------------------+

         |                     |                     |
         v                     v                     v
  [ During Render ]    [ User Interaction ]   [ After Render ]

         |                     |                     |
         v                     v                     v
  Pure JSX calculation  Event Handlers        useEffect() Hook
  ONLY (no mutations)   (onClick, onChange)   (Last resort only)
```

---

## 5. Challenge 1 Solution: Fix a Broken Clock

### Why It Crashed
During render, `Clock` tried to mutate the DOM directly via `document.getElementById('time').className = ...` **before** the `<h1>` even existed in the DOM (and mutating the DOM during render is an impure side effect).

### Pure Fix
Compute the `className` string cleanly during render and pass it directly into the JSX:

```jsx
export default function Clock({ time }) {
  const hours = time.getHours();
  const className = hours >= 0 && hours <= 6 ? 'night' : 'day';

  return (
    <h1 className={className}>
      {time.toLocaleTimeString()}
    </h1>
  );
}
```

   # 🌳 Understanding Your UI as a Tree

**Repository Path:** `03-describing-the-ui/your-ui-as-a-tree.md`

React models your application using **tree structures** to track how components nest inside one another and how JavaScript files import each other. Understanding these two trees helps you debug state flow, rendering performance, and production bundle sizes.

---

## 1. How React Turns Components into Browser DOM

React takes your individual components, builds a **UI tree** (render tree) of their parent-child relationships, and hands that tree to **React DOM** to update the browser's HTML DOM:

```text
  Your Components           React UI Tree             Browser HTML DOM
+-----------------+       +---------------+       +-----------------------+

| [ Component A ] |       |     [ A ]     |       |       [ html ]        |
| [ Component B ] | ----> |     /   \     | ----> |       /      \        |
| [ Component C ] | React |  [ B ] [ C ]  | React |   [ body ]  [ ... ]   |
+-----------------+       +---------------+  DOM  |    /    \             |

                                                  | [ A ]   ...           |
                                                  |  / \                  |
                                                  |[B] [C]                |
                                                  +-----------------------+
```

---

## 2. The Render Tree (Parent -> Child Components)

A **render tree** maps the parent-child relationship between **React components** during a single render pass. (Raw HTML tags like `<div>` and `<h1>` are omitted—only React components appear as nodes.)

### Example App (`App.js`)
```jsx
import FancyText from './FancyText';
import InspirationGenerator from './InspirationGenerator';
import Copyright from './Copyright';

export default function App() {
  return (
    <>
      <FancyText title text="Get Inspired App" />
      <InspirationGenerator>
        <Copyright year={2004} />
      </InspirationGenerator>
    </>
  );
}
```

### Render Tree Diagram (Including Conditional Rendering)
With conditional rendering, `InspirationGenerator` may render **either** `<FancyText>` or `<Color>` depending on the data—so the render tree can change from one render to the next:

```text
                       +-----------+

                       |    App    |  <-- Root Component (Top-Level)
                       +-----------+
                        /         \
              renders  /           \  renders
                      v             v
            +-----------+         +----------------------+

            | FancyText |         | InspirationGenerator |
            +-----------+         +----------------------+
             (Leaf Node)           /         |          \
                       renders?   /          | renders   \  renders?
                       (dashed)  v           v            v (dashed)
                        +-----------+  +-----------+  +-------+

                        | FancyText |  | Copyright |  | Color |
                        +-----------+  +-----------+  +-------+
                         (Leaf Node)    (Leaf Node)    (Leaf Node)
```

### Why Component Position in the Render Tree Matters
* **Top-Level Components (near the Root):** Control large subtrees beneath them; performance bottlenecks here slow down everything below.
* **Leaf Components (at the bottom, with no children):** Often re-render frequently as data changes.

---

## 3. The Module Dependency Tree (`import` Relationships)

A **module dependency tree** maps which **JavaScript files (modules)** import each other. Build tools (bundlers) trace this tree from your entrypoint file (`App.js`) to figure out which files to package for the browser.

### Module Dependency Tree Diagram
```text
                         +------------+

                         |   App.js   |  <-- Root Module (Entrypoint)
                         +------------+
                        /      |       \
               imports /       |        \ imports
                      v        |         v
  +-------------------------+  |  +--------------+

  | InspirationGenerator.js |  |  | Copyright.js |
  +-------------------------+  |  +--------------+
      /        |         \     | imports
     v         v          v    v
+-----------+ +--------+ +---------------+

| FancyText | | Color  | | inspirations  |
|   .js     | |  .js   | | .js (data!)   |
+-----------+ +--------+ +---------------+
```

---

## 4. Render Tree vs. Module Dependency Tree

Notice three key differences when comparing both trees for the exact same app:

| Feature | Render Tree | Module Dependency Tree |
| :--- | :--- | :--- |
| **What nodes represent** | **Components** (`App`, `FancyText`, `Copyright`) | **Files / Modules** (`App.js`, `FancyText.js`, `inspirations.js`) |
| **Non-component files** | **Excluded** (only rendered components appear) | **Included** (data/helper files like `inspirations.js` appear) |
| **Where `Copyright` sits** | Under **`InspirationGenerator`** (because `App` passes `<Copyright />` as a `children` prop) | Under **`App.js`** (because `App.js` is the file that writes `import Copyright`) |
| **Primary Debugging Use** | Understanding **data flow** & **re-render performance** | Debugging **large bundle sizes** & slow initial page loads |


# ⚡ Adding Interactivity — Chapter Overview

**Repository Path:** `04-adding-interactivity/README.md`

When a user clicks, types, or submits a form, React updates the screen by changing **state**—data that changes over time. This chapter covers the 7 core concepts behind interactive React apps.

---

## 1. Responding to Events
Event handlers are custom functions triggered by user interactions (`onClick`, `onChange`, `onSubmit`).
* Built-in HTML tags (`<button>`) only support standard browser events (`onClick`).
* Custom components can accept application-specific event prop names (`onPlayMovie`, `onUploadImage`).

```jsx
function Toolbar({ onPlayMovie, onUploadImage }) {
  return (
    <div>
      <Button onClick={onPlayMovie}>Play Movie</Button>
      <Button onClick={onUploadImage}>Upload Image</Button>
    </div>
  );
}
```

---

## 2. State: A Component's Memory (`useState`)
Regular local variables reset on every render. Use the **`useState` Hook** to give a component persistent memory across renders:

```jsx
import { useState } from 'react';

const [index, setIndex] = useState(0);       // [currentValue, setterFunction]
const [showMore, setShowMore] = useState(false);
```

---

## 3. Render and Commit (The 3-Step UI Update Lifecycle)
Every screen update in React follows a 3-step restaurant workflow:

```text
  1. TRIGGER                 2. RENDER                   3. COMMIT
+-------------------+     +-----------------------+     +---------------------+

| Initial render OR | --> | React calls component | --> | React applies minimal|
| setState() called |     | functions to compute  |     | changes to the      |
| (Diner orders)    |     | new JSX (Kitchen)     |     | browser DOM (Table) |
+-------------------+     +-----------------------+     +---------------------+
```

---

## 4. State as a Snapshot
Calling `setCount(count + 1)` **does not** mutate the `count` variable inside the currently running event handler—it schedules a new render with a fresh snapshot:

```js
console.log(count);  // 0
setCount(count + 1); // Requests a re-render with 1
console.log(count);  // Still 0! (Locked to this render's snapshot)
```

---

## 5. Queueing a Series of State Updates
To update the same state variable multiple times before the next render, pass an **updater function** (`s => s + 1`) instead of a static value (`score + 1`):

```jsx
// ❌ Calling setScore(score + 1) 3 times sets score to 0 + 1 three times (= 1)
// ✅ Passing an updater function queues each update sequentially (= 3):
function increment() {
  setScore(s => s + 1);
}
```

---

## 6. Updating Objects in State (Immutability)
Never mutate state objects directly (`person.name = 'Bob'`). Always create a new copy using the **spread operator (`...`)** (or use **Immer** for deeply nested objects):

```jsx
// Updating a nested object immutably
setPerson({
  ...person,
  artwork: {
    ...person.artwork,
    title: e.target.value
  }
});
```

---

## 7. Updating Arrays in State (Immutability)
Treat arrays in state as read-only—avoid mutating methods like `.push()`, `.pop()`, or `.splice()`. Instead, create a new array using `.map()`, `.filter()`, or `[...list]` (or **Immer**):

```jsx
// Toggling an item inside an array immutably with .map()
setList(list.map(artwork =>
  artwork.id === artworkId
    ? { ...artwork, seen: nextSeen }
    : artwork
));
```


# 🖱️ Responding to Events

**Repository Path:** `04-adding-interactivity/responding-to-events.md`

React lets you attach **event handlers** (functions triggered by user actions like clicks, hovers, or form submissions) directly to your JSX. Unlike rendering functions, event handlers **do not need to be pure**—they are the primary place for side effects like updating state or modifying inputs.

---

## 1. Adding Event Handlers & The #1 Pitfall

To handle an event, define a function inside your component (conventionally named `handleEventName`) and pass it to a JSX event prop (`onClick`, `onMouseEnter`, etc.):

```jsx
export default function Button() {
  function handleClick() {
    alert('You clicked me!');
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}
```

### Critical Rule: Pass a Function, Never Call It!

| Style | Correct (Passes Function) | Incorrect (Calls Immediately on Render) |
| :--- | :--- | :--- |
| **Named Handler** | `<button onClick={handleClick}>` | `<button onClick={handleClick()}>` |
| **Inline Arrow** | `<button onClick={() => alert('Hi!')}>` | `<button onClick={alert('Hi!')}>` |

---

## 2. Reading Props & Passing Handlers Down

Because event handlers are defined inside your component, they can directly read the component's **props**. Parents can also pass event logic down to generic child components using custom prop names starting with `on` + Capital Letter:

```jsx
// App defines app-specific actions and passes them down
export default function App() {
  return (
    <Toolbar
      onPlayMovie={() => alert('Playing!')}
      onUploadImage={() => alert('Uploading!')}
    />
  );
}

function Toolbar({ onPlayMovie, onUploadImage }) {
  return (
    <div>
      <Button onSmash={onPlayMovie}>Play Movie</Button>
      <Button onSmash={onUploadImage}>Upload Image</Button>
    </div>
  );
}

// Custom components can name handler props anything (e.g., onSmash),
// while built-in HTML tags (<button>) require standard names (onClick).
function Button({ onSmash, children }) {
  return <button onClick={onSmash}>{children}</button>;
}
```

> **Accessibility Tip:** Always use semantic HTML tags like `<button onClick={...}>` rather than `<div onClick={...}>` so users keep built-in keyboard navigation and screen-reader support.

---

## 3. Event Propagation (Bubbling) vs. Stopping Propagation

In React, every event **except `onScroll`** bubbles upward from the clicked child element to all parent elements above it.

```text
EVENT BUBBLING (Default):                   WITH e.stopPropagation():
  <div onClick={...}>  <-- Runs 2nd!          <div onClick={...}>  <-- Blocked!
         ^                                           X

         | bubbles up                                | stopped
  <button onClick={...}> <-- Runs 1st!        <button onClick={e => {
                                                e.stopPropagation();
                                                onClick();
                                              }}> <-- Runs ONLY this!
```

```jsx
function Button({ onClick, children }) {
  return (
    <button onClick={e => {
      e.stopPropagation(); // Stops the click from reaching parent <div> handlers
      onClick();
    }}>
      {children}
    </button>
  );
}
```

---

## 4. `e.stopPropagation()` vs. `e.preventDefault()`

Event handlers receive a single event object argument (conventionally named `e`). Do not confuse its two most common methods:

| Method | What It Does | Common Use Case |
| :--- | :--- | :--- |
| **`e.stopPropagation()`** | Stops the event from bubbling up to parent JSX handlers | Clicking a `<button>` inside a clickable `<div className="Toolbar">` |
| **`e.preventDefault()`** | Stops the browser's built-in default action for that event | Preventing `<form onSubmit={...}>` from reloading the whole webpage |

```jsx
export default function Signup() {
  return (
    <form onSubmit={e => {
      e.preventDefault(); // Prevents full page reload on submit
      alert('Submitting!');
    }}>
      <input />
      <button>Send</button>
    </form>
  );
}
```

---

## 5. Challenge 1 Solution: Fix an Event Handler

**Problem:** `<button onClick={handleClick()}>` calls `handleClick()` immediately during render instead of waiting for a click.  
**Fix:** Remove the parentheses `()` so `handleClick` is passed as a function reference:

```jsx
export default function LightSwitch() {
  function handleClick() {
    let bodyStyle = document.body.style;
    if (bodyStyle.backgroundColor === 'black') {
      bodyStyle.backgroundColor = 'white';
    } else {
      bodyStyle.backgroundColor = 'black';
    }
  }

  return (
    <button onClick={handleClick}>
      Toggle the lights
    </button>
  );
}
```
# 🍽️ Render and Commit

**Repository Path:** `04-adding-interactivity/render-and-commit.md`

Before your React components appear on screen, React runs a three-step lifecycle: **Trigger**, **Render**, and **Commit** (followed by the browser **painting** pixels on screen).

---

## 1. The Restaurant Analogy (3-Step UI Update Lifecycle)

Think of your components as **cooks in a kitchen** and React as the **waiter**:

```text
  1. TRIGGER                 2. RENDER                   3. COMMIT
+-------------------+     +-----------------------+     +---------------------+

| Diner places      | --> | Kitchen cooks prepare | --> | Waiter places dish  |
| order             |     | the dish              |     | on the table        |
|                   |     |                       |     |                     |
| • Initial render  |     | • React calls your    |     | • React updates DOM |
| • setState() call |     |   component functions |     |   (minimal changes) |
+-------------------+     +-----------------------+     +---------------------+
                                                                  |
                                                                  v
                                                        [ EPILOGUE: PAINT ]
                                                        Browser repaints screen
```

---

## 2. Step-by-Step Breakdown

### Step 1: Trigger a Render
There are only **two** things that trigger a React render:
1. **Initial render:** Your app starts up and calls `createRoot(domNode).render(<App />)`.
2. **State update:** You call a `set` function (`setCount`, `setIndex`, etc.), which automatically queues a re-render for that component and its descendants.

```jsx
import Image from './Image.js';
import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root'));
root.render(<Image />); // Triggers the initial render
```

---

### Step 2: React Renders Your Components
**"Rendering" simply means React calling your component functions** to calculate what should be on screen.

* **Initial render:** React calls the root component (`<Gallery />`), then recursively calls every nested child component (`<Image />`) until there are no more components left, creating DOM nodes (`<section>`, `<h1>`, `<img>`).
* **Re-renders:** React calls the component whose state updated, recursively renders its children, and compares the new JSX against the previous render to see what changed—**without touching the actual DOM yet**.

> **Purity Rule During Render:** Rendering must remain a pure calculation (same inputs -> same JSX output, and no mutating external variables). `<StrictMode>` calls components twice in development to catch accidental impurities.

---

### Step 3: React Commits Changes to the DOM
After computing the new JSX tree, React applies the changes to the browser DOM:

| Render Type | What React Does in the Commit Phase |
| :--- | :--- |
| **Initial Render** | Uses `appendChild()` to insert all newly created DOM nodes onto the screen. |
| **Re-render** | Applies **only the minimal differences** calculated during the Render step. Untouched DOM nodes are left completely alone! |

#### Why Your `<input>` Text Survives Re-renders
```jsx
export default function Clock({ time }) {
  return (
    <>
      <h1>{time}</h1>
      <input />
    </>
  );
}
```
Even though `Clock` re-renders every second with a new `time` prop, React sees `<input />` in the exact same position and **only updates the text inside `<h1>`**—so anything you type into `<input />` stays intact!

---

## 3. Epilogue: Browser Paint
Once React finishes committing changes to the DOM, the browser recalculates layout and **paints** the updated pixels onto the user's screen. (React docs call this **painting** so it doesn't get confused with React's **rendering** step.)



  # 📸 State as a Snapshot

**Repository Path:** `04-adding-interactivity/state-as-a-snapshot.md`

Unlike regular JavaScript variables, React state behaves like a **snapshot in time**. Calling `setState` does **not** mutate the variable inside the currently running code—instead, it schedules a new render with a fresh snapshot.

---

## 1. Where State Lives & How Snapshots Work

State lives **outside** your component function inside React itself (as if sitting on a shelf). Every time React calls your component, it hands that render a frozen snapshot of state:

```text
  [ React's State Shelf ]                  [ Render #1 (number = 0) ]
+-------------------------+             +-------------------------------+

|  number = 0             | --snapshot->|  <h1>0</h1>                   |
+-------------------------+             |  onClick: () => {             |
             ^                          |    setNumber(0 + 1);          |

             |                          |    alert(0); // Still 0!      |
   1. setNumber(0 + 1)                  |  }                            |
      updates shelf to 1                +-------------------------------+
             |
             v                          [ Render #2 (number = 1) ]
+-------------------------+             +-------------------------------+

|  number = 1             | --snapshot->|  <h1>1</h1>                   |
+-------------------------+             |  onClick: () => {             |

                                        |    setNumber(1 + 1);          |
                                        |    alert(1);                  |
                                        |  }                            |
                                        +-------------------------------+
```

---

## 2. The Substitution Mental Model (`+3` Experiment)

Because `number` is locked to its snapshot value for the entire render, you can mentally replace `number` with its literal number in that render:

```jsx
<button onClick={() => {
  setNumber(number + 1); // In Render #1: setNumber(0 + 1) -> queues 1
  setNumber(number + 1); // In Render #1: setNumber(0 + 1) -> queues 1
  setNumber(number + 1); // In Render #1: setNumber(0 + 1) -> queues 1
}}>+3</button>
```

* Calling `setNumber(number + 1)` three times during Render #1 simply tells React three times to set `number` to `1` on the next render—so the counter increments to **1**, not **3**.

---

## 3. State Over Time (Async Timers & Event Handlers)

A state variable's value **never changes within a single render**, even inside `setTimeout` or `async` code:

```jsx
<button onClick={() => {
  setNumber(number + 5); // Requests re-render with 5
  setTimeout(() => {
    alert(number);       // Alerts 0! (Captured from the snapshot when clicked)
  }, 3000);
}}>+5</button>
```

* **Why this is helpful:** In a chat form with a 5-second delay, clicking **Send** while `to` is `'Alice'` and immediately switching the dropdown to `'Bob'` still alerts `"You said Hello to Alice"`, because that `onSubmit` handler captured the snapshot from when **Send** was pressed.

---

## 4. Challenge 1 Solution: Implement a Traffic Light

### Does `alert()` order before or after `setWalk(!walk)` matter?
**No!** Whether `alert` is placed before or after `setWalk(!walk)`, `walk` remains locked to its snapshot value for that entire render:

```jsx
import { useState } from 'react';

export default function TrafficLight() {
  const [walk, setWalk] = useState(true);

  function handleClick() {
    setWalk(!walk);
    alert(walk ? 'Stop is next' : 'Walk is next');
  }

  return (
    <>
      <button onClick={handleClick}>
        Change to {walk ? 'Stop' : 'Walk'}
      </button>
      <h1 style={{ color: walk ? 'darkgreen' : 'darkred' }}>
        {walk ? 'Walk' : 'Stop'}
      </h1>
    </>
  );
}
```
# ⏳ Queueing a Series of State Updates

**Repository Path:** `04-adding-interactivity/queueing-a-series-of-state-updates.md`

React waits until **all code inside an event handler has finished running** before processing state updates and triggering a single re-render. This optimization is called **batching**.

---

## 1. How Batching Works (The Restaurant Waiter Analogy)

A waiter does not sprint to the kitchen after the first item you mention—they write down your entire order at the table first, then deliver it to the kitchen once. Similarly, React collects all `setState` calls inside an event handler before re-rendering:

```text
  User Clicks Button
         |
         v
  +-----------------------------------+

  | Event Handler Runs to Completion  |
  |  • setNumber(n => n + 1)  [Queued]|
  |  • setNumber(n => n + 1)  [Queued]|
  |  • setNumber(n => n + 1)  [Queued]|
  +-----------------------------------+
         |
         v  (Handler finishes -> Single batched re-render!)
  +-----------------------------------+

  | Next Render Processes Queue       |
  |  0 -> 1 -> 2 -> 3  (Final: 3)     |
  +-----------------------------------+
```

> **Note:** React never batches across separate intentional user events (e.g., two separate button clicks run independently).

---

## 2. Updater Functions (`n => n + 1`) vs. Direct Values

To update the same state variable multiple times before the next render, pass an **updater function** (`n => n + 1`) instead of a static value (`number + 1`):

```jsx
<button onClick={() => {
  setNumber(n => n + 1); // Queues updater function
  setNumber(n => n + 1); // Queues updater function
  setNumber(n => n + 1); // Queues updater function
}}>+3</button>
```

### How React Evaluates Mixed Queues

| Code Called in Handler (`number` starts at `0`) | What React Adds to Queue | Queue Execution Step | Final State |
| :--- | :--- | :--- | :--- |
| `setNumber(n => n + 1)` × 3 | 3 updater functions | `0 -> 1 -> 2 -> 3` | **`3`** |
| `setNumber(number + 5);`<br>`setNumber(n => n + 1);` | 1. `"replace with 5"`<br>2. `n => n + 1` | `0 -> 5` (ignores `0`)<br>`5 -> 5 + 1 = 6` | **`6`** |
| `setNumber(number + 5);`<br>`setNumber(n => n + 1);`<br>`setNumber(42);` | 1. `"replace with 5"`<br>2. `n => n + 1`<br>3. `"replace with 42"` | `0 -> 5`<br>`5 -> 6`<br>`6 -> 42` (ignores `6`) | **`42`** |

### Strict Rules & Naming Conventions
* **Updater functions must be pure:** Never trigger side effects or call another `setState` inside `n => n + 1`. (`<StrictMode>` runs updater functions twice in development to verify purity.)
* **Common Argument Names:** Use the state variable's initials (`setEnabled(e => !e)`), full name (`enabled => !enabled`), or `prev` prefix (`prevEnabled => !prevEnabled`).

---

## 3. Challenge 1 Solution: Fix a Request Counter

### Why It Broke
Inside `async function handleClick()`, `pending` and `completed` were captured as `0` from the render snapshot when the user clicked **Buy**. After `await delay(3000)`, `setPending(pending - 1)` ran `setPending(0 - 1)`, setting `pending` to `-1`!

### Fixed Code (Using Updater Functions)
Replace direct snapshot math with updater functions (`p => p + 1`, `p => p - 1`, `c => c + 1`) so React always calculates from the **latest** queued state:

```jsx
import { useState } from 'react';

export default function RequestTracker() {
  const [pending, setPending] = useState(0);
  const [completed, setCompleted] = useState(0);

  async function handleClick() {
    setPending(p => p + 1);
    await delay(3000);
    setPending(p => p - 1);
    setCompleted(c => c + 1);
  }

  return (
    <>
      <h3>Pending: {pending}</h3>
      <h3>Completed: {completed}</h3>
      <button onClick={handleClick}>Buy</button>
    </>
  );
}

function delay(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}
```
# 📦 Updating Objects in State

**Repository Path:** `04-adding-interactivity/updating-objects-in-state.md`

Although JavaScript objects are technically mutable, you must treat every object stored in React state as **read-only (immutable)**. Instead of modifying an object directly, create a brand-new copy and pass it to your state setter (`setState`).

---

## 1. Why Direct Mutation Fails

When you mutate an object directly (`position.x = 5`), React does **not** know anything changed and will **not** re-render the screen:

```text
❌ DIRECT MUTATION (Broken):
  position.x = e.clientX;   --->  Modifies existing object in memory
                            --->  React never hears about it -> NO RE-RENDER!

✅ IMMUTABLE REPLACEMENT (Works):
  setPosition({ x: e.clientX, y: e.clientY });
                            --->  Passes a brand-new object to React
                            --->  Triggers re-render -> UI updates!
```

> **Note:** Local mutation on a newly created object *before* passing it to `setState` is completely fine (`const nextPos = {}; nextPos.x = 5; setPosition(nextPos);`), because nothing else references that object yet.

---

## 2. Copying Objects with Spread Syntax (`...`)

When updating only one property of an object, use the `...` spread operator to copy all existing fields and override only the changed one:

```jsx
const [person, setPerson] = useState({
  firstName: 'Barbara',
  lastName: 'Hepworth',
  email: 'bhepworth@sculpture.com'
});

function handleFirstNameChange(e) {
  setPerson({
    ...person,                  // 1. Copy all existing fields
    firstName: e.target.value   // 2. Override only firstName
  });
}
```

### Dynamic Property Names (One Handler for Multiple Inputs)
You can reuse a single `handleChange` function across multiple `<input>` elements by matching each input's `name` attribute to the object key using `[e.target.name]`:

```jsx
function handleChange(e) {
  setPerson({
    ...person,
    [e.target.name]: e.target.value
  });
}
```

---

## 3. Updating Nested Objects (Shallow Copy Rule)

The `...` spread operator is **shallow**—it only copies one level deep. In JavaScript, "nested" objects are actually separate objects pointing to each other via references:

```text
  person (Outer Object)               artwork (Inner Object)
+-----------------------+           +-----------------------+

| name: "Niki"          |           | title: "Blue Nana"    |
| artwork: ------------ | --------> | city: "New Delhi"     |
+-----------------------+           +-----------------------+
```

To update `person.artwork.city` immutably, copy **both** the inner `artwork` object and the outer `person` object:

```jsx
setPerson({
  ...person,                 // Copy outer person fields
  artwork: {                 // Create a new artwork object
    ...person.artwork,       // Copy inner artwork fields
    city: 'New Delhi'        // Override city
  }
});
```

---

## 4. Concise Updates with `use-immer`

For deeply nested state objects, **Immer** lets you write clean mutating syntax on a `draft` proxy while automatically generating safe immutable copies behind the scenes:

```bash
npm install use-immer
```

```jsx
import { useImmer } from 'use-immer';

const [person, updatePerson] = useImmer({
  name: 'Niki de Saint Phalle',
  artwork: { title: 'Blue Nana', city: 'Hamburg' }
});

function handleCityChange(e) {
  updatePerson(draft => {
    draft.artwork.city = e.target.value; // Looks like mutation, safely creates a copy!
  });
}
```

---

## 5. Challenge 1 Solution: Fix Incorrect State Updates

### Why Each Bug Happened
1. **`handlePlusClick`:** `player.score++` mutates `player` directly without calling `setPlayer`, so React doesn't re-render (until `handleFirstNameChange` later spreads the mutated `player` object!).
2. **`handleLastNameChange`:** `setPlayer({ lastName: e.target.value })` forgot `...player`, wiping out `firstName` and `score`.

### Fixed Code
```jsx
function handlePlusClick() {
  setPlayer({
    ...player,
    score: player.score + 1,
  });
}

function handleFirstNameChange(e) {
  setPlayer({
    ...player,
    firstName: e.target.value,
  });
}

function handleLastNameChange(e) {
  setPlayer({
    ...player,
    lastName: e.target.value,
  });
}
```
# 📦 Updating Objects in State

**Repository Path:** `04-adding-interactivity/updating-objects-in-state.md`

Although JavaScript objects are technically mutable, you must treat every object stored in React state as **read-only (immutable)**. Instead of modifying an object directly, create a brand-new copy and pass it to your state setter (`setState`).

---

## 1. Why Direct Mutation Fails

When you mutate an object directly (`position.x = 5`), React does **not** know anything changed and will **not** re-render the screen:

```text
❌ DIRECT MUTATION (Broken):
  position.x = e.clientX;   --->  Modifies existing object in memory
                            --->  React never hears about it -> NO RE-RENDER!

✅ IMMUTABLE REPLACEMENT (Works):
  setPosition({ x: e.clientX, y: e.clientY });
                            --->  Passes a brand-new object to React
                            --->  Triggers re-render -> UI updates!
```

> **Note:** Local mutation on a newly created object *before* passing it to `setState` is completely fine (`const nextPos = {}; nextPos.x = 5; setPosition(nextPos);`), because nothing else references that object yet.

---

## 2. Copying Objects with Spread Syntax (`...`)

When updating only one property of an object, use the `...` spread operator to copy all existing fields and override only the changed one:

```jsx
const [person, setPerson] = useState({
  firstName: 'Barbara',
  lastName: 'Hepworth',
  email: 'bhepworth@sculpture.com'
});

function handleFirstNameChange(e) {
  setPerson({
    ...person,                  // 1. Copy all existing fields
    firstName: e.target.value   // 2. Override only firstName
  });
}
```

### Dynamic Property Names (One Handler for Multiple Inputs)
You can reuse a single `handleChange` function across multiple `<input>` elements by matching each input's `name` attribute to the object key using `[e.target.name]`:

```jsx
function handleChange(e) {
  setPerson({
    ...person,
    [e.target.name]: e.target.value
  });
}
```

---

## 3. Updating Nested Objects (Shallow Copy Rule)

The `...` spread operator is **shallow**—it only copies one level deep. In JavaScript, "nested" objects are actually separate objects pointing to each other via references:

```text
  person (Outer Object)               artwork (Inner Object)
+-----------------------+           +-----------------------+

| name: "Niki"          |           | title: "Blue Nana"    |
| artwork: ------------ | --------> | city: "New Delhi"     |
+-----------------------+           +-----------------------+
```

To update `person.artwork.city` immutably, copy **both** the inner `artwork` object and the outer `person` object:

```jsx
setPerson({
  ...person,                 // Copy outer person fields
  artwork: {                 // Create a new artwork object
    ...person.artwork,       // Copy inner artwork fields
    city: 'New Delhi'        // Override city
  }
});
```

---

## 4. Concise Updates with `use-immer`

For deeply nested state objects, **Immer** lets you write clean mutating syntax on a `draft` proxy while automatically generating safe immutable copies behind the scenes:

```bash
npm install use-immer
```

```jsx
import { useImmer } from 'use-immer';

const [person, updatePerson] = useImmer({
  name: 'Niki de Saint Phalle',
  artwork: { title: 'Blue Nana', city: 'Hamburg' }
});

function handleCityChange(e) {
  updatePerson(draft => {
    draft.artwork.city = e.target.value; // Looks like mutation, safely creates a copy!
  });
}
```

---

## 5. Challenge 1 Solution: Fix Incorrect State Updates

### Why Each Bug Happened
1. **`handlePlusClick`:** `player.score++` mutates `player` directly without calling `setPlayer`, so React doesn't re-render (until `handleFirstNameChange` later spreads the mutated `player` object!).
2. **`handleLastNameChange`:** `setPlayer({ lastName: e.target.value })` forgot `...player`, wiping out `firstName` and `score`.

### Fixed Code
```jsx
function handlePlusClick() {
  setPlayer({
    ...player,
    score: player.score + 1,
  });
}

function handleFirstNameChange(e) {
  setPlayer({
    ...player,
    firstName: e.target.value,
  });
}

function handleLastNameChange(e) {
  setPlayer({
    ...player,
    lastName: e.target.value,
  });
}
```
# 🗂️ Managing State — Chapter Overview

**Repository Path:** `05-managing-state/README.md`

As your application grows, organizing state cleanly prevents bugs caused by duplicate or out-of-sync data. This chapter covers the 7 core patterns for structuring, sharing, and scaling state across components.

---

## 1. Reacting to Input with State (Declarative UI)
Instead of manually mutating DOM elements ("disable button", "show banner"), you describe every visual state (`'typing'`, `'submitting'`, `'success'`) and switch between them via state updates:

```text
  [ 'typing' ]  --submit-->  [ 'submitting' ]  --API ok-->  [ 'success' ]
                                    |
                                 API err
                                    v
                              [ 'typing' + error ]
```

---

## 2. Choosing the State Structure (Keep It DRY)
Never store values in `useState` that can be calculated from existing props or state during render:

```jsx
// ❌ Redundant state: easy to forget updating fullName when firstName/lastName changes
// const [fullName, setFullName] = useState('');

// ✅ Derived during render: always stays 100% in sync!
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const fullName = firstName + ' ' + lastName;
```

---

## 3. Sharing State Between Components (Lifting State Up)
When two sibling components need to stay synchronized (like an Accordion where opening one panel closes the other), remove state from both children, move it to their closest common parent, and pass values + handlers down via props:

```jsx
export default function Accordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <>
      <Panel isActive={activeIndex === 0} onShow={() => setActiveIndex(0)}>...</Panel>
      <Panel isActive={activeIndex === 1} onShow={() => setActiveIndex(1)}>...</Panel>
    </>
  );
}
```

---

## 4. Preserving and Resetting State (`key`)
React preserves a component's state as long as it renders in the **same position** in the UI tree. To force React to destroy and recreate a component with fresh state (such as clearing a chat box when switching recipients), pass a unique **`key`**:

```jsx
// Without key: switching recipients keeps old typed text in <Chat />
// With key={to.email}: React resets <Chat /> state whenever recipient changes!
<Chat key={to.email} contact={to} />
```

---

## 5. Extracting State Logic into a Reducer (`useReducer`)
When a component has many state updates scattered across multiple event handlers, consolidate all state transitions into a single pure **reducer function** outside the component:

```jsx
const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

function handleAddTask(text) {
  dispatch({ type: 'added', id: nextId++, text });
}
```

---

## 6. Passing Data Deeply with Context (`useContext`)
Avoid "prop drilling" (passing props through 5+ intermediate layers) by creating a **Context** so any deeply nested child can read data directly from a parent provider:

```text
  <Section> (Provides Level = 1 via Context)
     └── <Section> (Reads 1, Provides Level = 2)
            └── <Heading /> (Reads Level = 2 directly—no props passed!)
```

---

## 7. Scaling Up with Reducer + Context
Combine **`useReducer`** (to manage complex state transitions cleanly) with **`useContext`** (to make both `state` and `dispatch` available to any component deep in the tree without prop drilling):

```jsx
export default function TaskApp() {
  return (
    <TasksProvider>
      <h1>Day off in Kyoto</h1>
      <AddTask />
      <TaskList />
    </TasksProvider>
  );
}
```
# 🎛️ Reacting to Input with State

**Repository Path:** `05-managing-state/reacting-to-input-with-state.md`

React uses **declarative UI programming**: instead of manually commanding individual DOM nodes (`disable(button)`, `show(spinner)`, `hide(form)`), you describe what the UI should look like for each **visual state**, and trigger state transitions in response to user or network events.

---

## 1. Imperative vs. Declarative UI (The Car Analogy)

```text
IMPERATIVE (Micromanaging DOM):
  Passenger gives turn-by-turn commands ("turn left, disable button, show spinner")
  -> Easy to forget a step and end up with a broken UI!

DECLARATIVE (React State):
  Passenger tells the taxi driver the destination ("status = 'submitting'")
  -> React automatically figures out every DOM update needed to get there!
```

| Aspect | Imperative (`document.getElementById`) | Declarative (`React useState`) |
| :--- | :--- | :--- |
| **Mental Model** | Step-by-step DOM instructions | Visual states (`'typing'`, `'submitting'`, `'success'`) |
| **Scaling** | Fragile—adding a new field risks forgetting `show()`/`hide()` calls | Resilient—UI automatically reflects current state |

---

## 2. The 5-Step Declarative Design Process

### Step 1: Identify All Visual States
List every visual state your component can show (like a designer's mockups):
* **Empty:** Disabled "Submit" button.
* **Typing:** Enabled "Submit" button.
* **Submitting:** Form & button disabled; loading state active.
* **Success:** Form hidden; `"That's right!"` heading displayed.
* **Error:** Same as Typing, plus an error message below.

### Step 2: Map What Triggers State Changes
State changes come from **human inputs** (typing, clicking Submit) or **computer inputs** (network response arriving, timeout finishing):

```text
  [ empty ] --start typing--> [ typing ] --press submit--> [ submitting ]
                                  ^                           /        \
                                  |           network error  /          \ network success
                                  +---- [ error ] <---------+            v
                                                                    [ success ]
```

### Step 3 & Step 4: Model State & Remove Paradoxes (7 Variables -> 3)
Start by listing needed state, then eliminate duplicate or contradictory booleans so **"impossible states"** (like `isTyping` and `isSubmitting` both being `true`) can never happen:

| Initial Variable | Keep or Cut? | How It's Handled Cleanly |
| :--- | :--- | :--- |
| `answer` | **Keep** (`useState('')`) | Stores the user's typed text |
| `error` | **Keep** (`useState(null)`) | Stores the `Error` object (or `null` when none) |
| `status` | **Keep** (`useState('typing')`) | Single union string: `'typing'`, `'submitting'`, or `'success'` |
| `isEmpty` | ❌ **Cut** | Computed via `answer.length === 0` |
| `isError` | ❌ **Cut** | Computed via `error !== null` |
| `isTyping` / `isSubmitting` / `isSuccess` | ❌ **Cut** | Replaced by the single `status` variable (prevents impossible combinations) |

### Step 5: Connect Event Handlers to Set State
```jsx
import { useState } from 'react';

export default function Form() {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('typing');

  if (status === 'success') {
    return <h1>That's right!</h1>;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    try {
      await submitForm(answer);
      setStatus('success');
    } catch (err) {
      setStatus('typing');
      setError(err);
    }
  }

  return (
    <>
      <h2>City quiz</h2>
      <p>In which city is there a billboard that turns air into drinkable water?</p>
      <form onSubmit={handleSubmit}>
        <textarea
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          disabled={status === 'submitting'}
        />
        <br />
        <button disabled={answer.length === 0 || status === 'submitting'}>
          Submit
        </button>
        {error !== null && <p className="Error">{error.message}</p>}
      </form>
    </>
  );
}
```

---

## 3. Challenge 1 Solution: Add and Remove a CSS Class

Use a single `isActive` boolean state (`false` = background active, `true` = picture active) and call `e.stopPropagation()` on the `<img>` click so it doesn't bubble up to the parent `<div>`:

```jsx
import { useState } from 'react';

export default function Picture() {
  const [isActive, setIsActive] = useState(false);

  let backgroundClassName = 'background';
  let pictureClassName = 'picture';
  if (isActive) {
    pictureClassName += ' picture--active';
  } else {
    backgroundClassName += ' background--active';
  }

  return (
    <div
      className={backgroundClassName}
      onClick={() => setIsActive(false)}
    >
      <img
        onClick={e => {
          e.stopPropagation();
          setIsActive(true);
        }}
        className={pictureClassName}
        alt="Rainbow houses in Kampung Pelangi, Indonesia"
        src="https://react.dev/images/docs/scientists/5qwVYb1.jpeg"
      />
    </div>
  );
}
```

# 🏗️ Choosing the State Structure

**Repository Path:** `05-managing-state/choosing-the-state-structure.md`

Well-structured state acts like a normalized database: it keeps data easy to update and prevents pieces of state from falling out of sync. Follow these **5 core principles** whenever you design component state.

---

## 1. The 5 Principles of State Design

| Principle | ❌ Anti-Pattern (Bug-Prone) | ✅ Best Practice (Clean & Synced) |
| :--- | :--- | :--- |
| **1. Group related state** | `const [x, setX] = useState(0);`<br>`const [y, setY] = useState(0);` | `const [position, setPosition] = useState({ x: 0, y: 0 });` *(when both always update together)* |
| **2. Avoid contradictions** | `isSending` + `isSent` booleans *(can both be `true`!)* | `const [status, setStatus] = useState('typing');` *(`'typing' \| 'sending' \| 'sent'`)* |
| **3. Avoid redundant state** | Storing `fullName` in `useState` alongside `firstName` & `lastName` | Compute during render: `const fullName = firstName + ' ' + lastName;` |
| **4. Avoid duplication** | Storing full `selectedItem` object alongside `items` array | Store only `selectedId` (`useState(0)`), then look up `items.find(...)` |
| **5. Avoid deeply nested state** | Deep tree of nested `childPlaces: [...]` objects | Flatten ("normalize") into an ID lookup table (`{ 0: { id: 0, childIds: [1, 2] } }`) |

---

## 2. Principle 4 in Action: Store IDs, Not Duplicate Objects

If you store an entire object (`selectedItem`) in state while also keeping the `items` array in state, editing an item in the array leaves `selectedItem` stale:

```text
❌ DUPLICATED STATE (Out of sync on edit):
  items = [{ id: 0, title: 'Pretzels (Edited)' }, ...]
  selectedItem = { id: 0, title: 'Pretzels' }  <-- Stale copy!

✅ NORMALIZED STATE (Single Source of Truth):
  items = [{ id: 0, title: 'Pretzels (Edited)' }, ...]
  selectedId = 0  --->  selectedItem = items.find(i => i.id === selectedId)
```

```jsx
const [items, setItems] = useState(initialItems);
const [selectedId, setSelectedId] = useState(0);

// Derived during render—always reflects the latest edits!
const selectedItem = items.find(item => item.id === selectedId);
```

---

## 3. Principle 5 in Action: Flattening Deeply Nested Trees

Updating or deleting a deeply nested node in a hierarchical tree requires copying every ancestor all the way up. Flattening the tree into a **normalized ID map** reduces deletions to updating just **two** shallow levels (the parent's `childIds` and the root map):

```text
DEEPLY NESTED TREE (Hard to update):        FLAT / NORMALIZED TABLE (Easy to update):
  Root                                        0: { id: 0, title: 'Root',  childIds: [1] }
   └── Earth                                  1: { id: 1, title: 'Earth', childIds: [2] }
        └── Africa                            2: { id: 2, title: 'Africa', childIds: [3] }
             └── Botswana                     3: { id: 3, title: 'Botswana', childIds: [] }
```

```jsx
function handleComplete(parentId, childId) {
  const parent = plan[parentId];
  const nextParent = {
    ...parent,
    childIds: parent.childIds.filter(id => id !== childId),
  };
  setPlan({
    ...plan,
    [parentId]: nextParent,
  });
}
```

---

## 4. Deep Dive Rule: Never Mirror Props in State

Writing `const [color, setColor] = useState(props.color)` initializes `color` **only once** on the first render. When `props.color` later changes in the parent, `color` in state ignores the update!

* **Rule:** Use `props.color` directly in JSX—only copy a prop into `useState` when you intentionally want to **ignore** future prop updates (for example, naming the prop `initialColor` or `defaultColor`).

---

## 5. Challenge 1 Solution: Fix a Component That's Not Updating

**Problem:** `useState(props.color)` ignores updates when the parent passes a new `color` prop.  
**Fix:** Remove the redundant `useState` and read `props.color` directly:

```jsx
export default function Clock(props) {
  return (
    <h1 style={{ color: props.color }}>
      {props.time}
    </h1>
  );
}
```
# 🤝 Sharing State Between Components

**Repository Path:** `05-managing-state/sharing-state-between-components.md`

When two sibling components need to stay synchronized (so changing one updates the other), remove the local state from both children, move it up to their **closest common parent**, and pass values + event handlers back down via props. This pattern is called **lifting state up** and enforces a **Single Source of Truth**.

---

## 1. Before vs. After Lifting State Up (Accordion Example)

### Before: Independent Panels (Both Can Be Open at Once)
```text
           +---------------+

           |   Accordion   |
           +---------------+
            /             \
           v               v
  +----------------+ +----------------+

  |     Panel      | |     Panel      |
  | isActive: true | | isActive: true |  <-- Independent local state!
  +----------------+ +----------------+
```

### After: Lifted State (Only One Panel Open at a Time)
```text
           +-----------------------+

           |       Accordion       |
           |   activeIndex = 0     |  <-- Single Source of Truth!
           +-----------------------+
              /                 \
 isActive: true /                 \ isActive: false
 onShow: () => 0                  \ onShow: () => 1
            v                     v
  +----------------+     +----------------+

  |     Panel      |     |     Panel      |
  |   (Expanded)   |     |  (Collapsed)   |
  +----------------+     +----------------+
```

---

## 2. How to Lift State Up in 3 Steps

1. **Remove state from the child components:** Delete `const [isActive, setIsActive] = useState(false)` from `Panel` and accept `isActive` and `onShow` as props instead.
2. **Pass hardcoded data from the common parent:** Temporarily pass `isActive={true}` from `Accordion` to confirm the child renders properly from props.
3. **Add shared state & handlers to the common parent:** Store `const [activeIndex, setActiveIndex] = useState(0)` in `Accordion` and pass down `isActive={activeIndex === 0}` and `onShow={() => setActiveIndex(0)}`.

```jsx
import { useState } from 'react';

export default function Accordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <h2>Almaty, Kazakhstan</h2>
      <Panel
        title="About"
        isActive={activeIndex === 0}
        onShow={() => setActiveIndex(0)}
      >
        With a population of about 2 million, Almaty is Kazakhstan's largest city.
      </Panel>
      <Panel
        title="Etymology"
        isActive={activeIndex === 1}
        onShow={() => setActiveIndex(1)}
      >
        The name comes from the Kazakh word for "apple".
      </Panel>
    </>
  );
}

function Panel({ title, children, isActive, onShow }) {
  return (
    <section className="panel">
      <h3>{title}</h3>
      {isActive ? (
        <p>{children}</p>
      ) : (
        <button onClick={onShow}>Show</button>
      )}
    </section>
  );
}
```

---

## 3. Controlled vs. Uncontrolled Components

| Term | Driven By | Pros & Cons |
| :--- | :--- | :--- |
| **Uncontrolled Component** | Internal local **`useState`** (e.g., `Panel` managing its own `isActive`) | Easier for parents to drop in with zero configuration, but parent cannot coordinate it with siblings. |
| **Controlled Component** | Parent **`props`** (e.g., `Panel` driven by `isActive` + `onShow`) | Maximum flexibility—parent coordinates multiple children together. |

> **Hybrid Tip:** Real-world reusable components often support both (e.g., an uncontrolled `defaultValue` prop alongside a controlled `value` + `onChange` prop).

---

## 4. Challenge 1 Solution: Synced Inputs

Lift `text` state out of `Input` and into `SyncedInputs`, passing `value={text}` and `onChange={handleChange}` down to both inputs:

```jsx
import { useState } from 'react';

export default function SyncedInputs() {
  const [text, setText] = useState('');

  function handleChange(e) {
    setText(e.target.value);
  }

  return (
    <>
      <Input label="First input" value={text} onChange={handleChange} />
      <Input label="Second input" value={text} onChange={handleChange} />
    </>
  );
}

function Input({ label, value, onChange }) {
  return (
    <label>
      {label}{' '}
      <input value={value} onChange={onChange} />
    </label>
  );
}
```
# ⚙️ Extracting State Logic into a Reducer

**Repository Path:** `05-managing-state/extracting-state-logic-into-a-reducer.md`

When a component has many state updates scattered across multiple event handlers, you can move all state update logic outside the component into a single pure function called a **reducer**. Event handlers then become clean and descriptive because they only announce *what happened* by dispatching **actions**.

---

## 1. How `useReducer` Works (Data Flow Diagram)

```text
  User Clicks "Delete"
         |
         v
  Event Handler calls dispatch({ type: 'deleted', id: taskId })
         |
         v
  +---------------------------------------------------+

  | tasksReducer(currentTasks, action)                |
  |  • Pure function outside component                |
  |  • Computes and returns the NEXT state            |
  +---------------------------------------------------+
         |
         v
  React updates 'tasks' state & re-renders <TaskApp />
```

---

## 2. Migrating from `useState` to `useReducer` in 3 Steps

### Step 1: Move from Setting State to Dispatching Actions
Instead of calling `setTasks(...)` inside event handlers, call `dispatch(action)` with an **action object** describing what the user just did:

```jsx
function handleAddTask(text) {
  dispatch({ type: 'added', id: nextId++, text: text });
}

function handleChangeTask(task) {
  dispatch({ type: 'changed', task: task });
}

function handleDeleteTask(taskId) {
  dispatch({ type: 'deleted', id: taskId });
}
```

### Step 2: Write a Pure Reducer Function
A reducer takes `(state, action)` and returns the next state. Wrap each `switch` case in `{ ... }` blocks to avoid variable name collisions, and never mutate state directly:

```js
function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added': {
      return [...tasks, { id: action.id, text: action.text, done: false }];
    }
    case 'changed': {
      return tasks.map(t => (t.id === action.task.id ? action.task : t));
    }
    case 'deleted': {
      return tasks.filter(t => t.id !== action.id);
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}
```

### Step 3: Wire `useReducer` into Your Component
```jsx
import { useReducer } from 'react';

export default function TaskApp() {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);
  // ... event handlers call dispatch(...)
}
```

---

## 3. `useState` vs. `useReducer` Comparison

| Factor | `useState` | `useReducer` |
| :--- | :--- | :--- |
| **Code Size** | Less boilerplate upfront | More upfront code (action objects + reducer function), but cleaner when many handlers update the same state |
| **Readability** | Best for simple, independent updates | Separates **what happened** (handlers) from **how state updates** (reducer) |
| **Debugging** | Harder to trace which handler caused a bad update | Log `(state, action)` in one place inside the reducer to trace every transition |
| **Testing** | Tested through component rendering | Pure function that can be exported and unit-tested in isolation |

---

## 4. Two Golden Rules for Writing Good Reducers

1. **Reducers must be pure:** Because reducers run during rendering, they must never perform API requests, timeouts, or direct object/array mutations. (Use **`useImmerReducer`** if you want mutating `draft` syntax.)
2. **Each action represents one user interaction:** If a user clicks "Reset Form" to clear 5 fields, dispatch **one** `{ type: 'reset_form' }` action rather than 5 separate field actions.

---

## 5. Challenge 1 Solution: Dispatch Actions from Event Handlers

* In **`ContactList.js`** (`onClick` on each contact button):
  ```jsx
  dispatch({
    type: 'changed_selection',
    contactId: contact.id,
  });
  ```
* In **`Chat.js`** (`onChange` on `<textarea>`):
  ```jsx
  dispatch({
    type: 'edited_message',
    message: e.target.value,
  });
  ```
# 📡 Passing Data Deeply with Context

**Repository Path:** `05-managing-state/passing-data-deeply-with-context.md`

Normally, parents pass data to children via **props**. However, when data must pass through many intermediate components that don't actually use it—a problem called **prop drilling**—React's **Context** lets a parent broadcast data directly to any descendant below it, no matter how deeply nested.

---

## 1. Prop Drilling vs. Context ("Data Teleportation")

```text
PROP DRILLING (Verbose middle-men):         CONTEXT (Direct broadcast):
         [ Root (value) ]                           [ Root (Provides value) ]
            /        \                                 /        |        \
     prop  /          \ prop                          :         :         : (skips middle)
          v            v                              :         v         :
     [ Middle ]    [ Middle ]                         :    [ Leaf B ]     :

         |              |                             v                   v
   prop  |              | prop                   [ Leaf A ]          [ Leaf C ]
         v              v                        (useContext)        (useContext)
    [ Leaf A ]     [ Leaf C ]
```

---

## 2. Setting Up Context in 3 Steps

### Step 1: Create and Export the Context (`LevelContext.js`)
Pass a fallback default value to `createContext(defaultValue)`:

```js
import { createContext } from 'react';

export const LevelContext = createContext(1);
```

### Step 2: Provide the Context from a Parent (`Section.js`)
Wrap children in `<LevelContext value={...}>` (in React 19+, `<LevelContext value={...}>` works directly as a provider; older React versions use `<LevelContext.Provider value={...}>`). A component can even **read** a context from above and **provide** an updated value to deeper children:

```jsx
import { useContext } from 'react';
import { LevelContext } from './LevelContext.js';

export default function Section({ children }) {
  const level = useContext(LevelContext); // Read parent section's level
  return (
    <section className="section">
      <LevelContext value={level + 1}>    {/* Provide incremented level below */}
        {children}
      </LevelContext>
    </section>
  );
}
```

### Step 3: Consume the Context in Any Child (`Heading.js`)
Call `useContext(LevelContext)` at the top level of any child component to grab the nearest provider value above it:

```jsx
import { useContext } from 'react';
import { LevelContext } from './LevelContext.js';

export default function Heading({ children }) {
  const level = useContext(LevelContext);
  switch (level) {
    case 1: return <h1>{children}</h1>;
    case 2: return <h2>{children}</h2>;
    case 3: return <h3>{children}</h3>;
    default: throw Error('Unknown level: ' + level);
  }
}
```

---

## 3. Alternatives to Try *Before* Using Context

Context is easy to overuse. Try these two simpler patterns first:

| Step | Approach | Example |
| :--- | :--- | :--- |
| **1st Choice** | **Pass props explicitly** | Makes it obvious which components depend on which data. |
| **2nd Choice** | **Pass JSX as `children`** | Instead of `<Layout posts={posts} />` drilling props down, render `<Layout><Posts posts={posts} /></Layout>`. |
| **3rd Choice** | **Use Context** | Best when distant components across different branches need shared data (**Theming**, **Current User**, **Routing**, **Reducer + Context**). |

---

## 4. Challenge 1 Solution: Replace Prop Drilling with Context

1. **`Context.js`:**
   ```js
   import { createContext } from 'react';
   export const ImageSizeContext = createContext(500);
   ```

2. **`App.js`:** Wrap `<List />` in `<ImageSizeContext value={imageSize}>` and remove `imageSize` props from `List`, `Place`, and `PlaceImage`. Read `const imageSize = useContext(ImageSizeContext);` directly inside `PlaceImage`:
   ```jsx
   import { useState, useContext } from 'react';
   import { places } from './data.js';
   import { getImageUrl } from './utils.js';
   import { ImageSizeContext } from './Context.js';

   export default function App() {
     const [isLarge, setIsLarge] = useState(false);
     const imageSize = isLarge ? 150 : 100;
     return (
       <ImageSizeContext value={imageSize}>
         <label>
           <input
             type="checkbox"
             checked={isLarge}
             onChange={e => setIsLarge(e.target.checked)}
           />
           Use large images
         </label>
         <hr />
         <List />
       </ImageSizeContext>
     );
   }

   function PlaceImage({ place }) {
     const imageSize = useContext(ImageSizeContext);
     return (
       <img
         src={getImageUrl(place)}
         alt={place.name}
         width={imageSize}
         height={imageSize}
       />
     );
   }
   ```
# 🚀 Scaling Up with Reducer and Context

**Repository Path:** `05-managing-state/scaling-up-with-reducer-and-context.md`

When a complex screen needs centralized state logic (`useReducer`) **and** deeply nested components need to read or update that state without prop drilling (`useContext`), combine both patterns into a single clean architecture.

---

## 1. Architecture Diagram: Reducer + Dual Contexts

Instead of passing `tasks` and event handlers down through every intermediate layer, create **two contexts**—one for reading state (`TasksContext`) and one for dispatching actions (`TasksDispatchContext`)—and bundle all wiring inside a single `TasksContext.js` module:

```text
+-------------------------------------------------------------------------+

| TasksContext.js (All State & Wiring Encapsulated in One File)           |
|                                                                         |
|  <TasksProvider>                                                        |
|    const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);    |
|     ├── <TasksContext value={tasks}>             --> Read via useTasks()|
|     └── <TasksDispatchContext value={dispatch}>  --> Write via          |
|                                                      useTasksDispatch() |
+-------------------------------------------------------------------------+
                       /                                  \
                      v                                    v
            +-------------------+                +-------------------+

            |     <AddTask />   |                |   <TaskList />    |
            | Calls useTasks-   |                | Calls useTasks()  |
            | Dispatch() only   |                | & <Task /> calls  |
            | (Zero props!)     |                | useTasksDispatch()|
            +-------------------+                +-------------------+
```

---

## 2. Step-by-Step Implementation

### Step 1: Consolidate Context, Provider, Reducer & Custom Hooks (`TasksContext.js`)
Keeping the reducer, contexts, `TasksProvider` wrapper, and custom Hooks (`useTasks`, `useTasksDispatch`) in one file keeps UI components clean and focused strictly on rendering:

```jsx
import { createContext, useContext, useReducer } from 'react';

const TasksContext = createContext(null);
const TasksDispatchContext = createContext(null);

// 1. Provider component manages state and wraps children
export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  return (
    <TasksContext value={tasks}>
      <TasksDispatchContext value={dispatch}>
        {children}
      </TasksDispatchContext>
    </TasksContext>
  );
}

// 2. Custom Hooks let child components consume state & dispatch cleanly
export function useTasks() {
  return useContext(TasksContext);
}

export function useTasksDispatch() {
  return useContext(TasksDispatchContext);
}

// 3. Pure reducer handles all state transitions
function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added': {
      return [...tasks, { id: action.id, text: action.text, done: false }];
    }
    case 'changed': {
      return tasks.map(t => (t.id === action.task.id ? action.task : t));
    }
    case 'deleted': {
      return tasks.filter(t => t.id !== action.id);
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}

const initialTasks = [
  { id: 0, text: 'Philosopher’s Path', done: true },
  { id: 1, text: 'Visit the temple', done: false },
  { id: 2, text: 'Drink matcha', done: false },
];
```

---

### Step 2: Clean Root Component (`App.js`)
`TaskApp` no longer needs any `useReducer` boilerplate or prop passing:

```jsx
import AddTask from './AddTask.js';
import TaskList from './TaskList.js';
import { TasksProvider } from './TasksContext.js';

export default function TaskApp() {
  return (
    <TasksProvider>
      <h1>Day off in Kyoto</h1>
      <AddTask />
      <TaskList />
    </TasksProvider>
  );
}
```

---

### Step 3: Consume State & Dispatch Anywhere Deep in the Tree
Any child component imports `useTasks()` or `useTasksDispatch()` directly:

```jsx
import { useState } from 'react';
import { useTasks, useTasksDispatch } from './TasksContext.js';

export default function TaskList() {
  const tasks = useTasks(); // Reads tasks directly from context
  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>
          <Task task={task} />
        </li>
      ))}
    </ul>
  );
}

function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const dispatch = useTasksDispatch(); // Reads dispatch directly from context

  return (
    <label>
      <input
        type="checkbox"
        checked={task.done}
        onChange={e => {
          dispatch({
            type: 'changed',
            task: { ...task, done: e.target.checked },
          });
        }}
      />
      {task.text}
      <button onClick={() => dispatch({ type: 'deleted', id: task.id })}>
        Delete
      </button>
    </label>
  );
}
```

---

## 3. Why Split State & Dispatch into Two Contexts?
* Components like `<AddTask />` only need `dispatch`—they don't even read the `tasks` array.
* Splitting `TasksContext` and `TasksDispatchContext` keeps read and write concerns separate and avoids unnecessary re-renders in dispatch-only components.
* Functions starting with `use` (`useTasks`, `useTasksDispatch`) are **Custom Hooks**, allowing them to call `useContext` inside and hide implementation details from UI components.
# 🚪 Escape Hatches — Chapter Overview

**Repository Path:** `06-escape-hatches/README.md`

Most React code relies on props, state, and rendering. **Escape hatches** let you "step outside" React when you need to interact directly with browser DOM nodes, timers, non-React widgets, or external network connections.

---

## 1. Referencing Values with Refs (`useRef`)
A **ref** is like a secret pocket on your component that remembers data between renders **without triggering a re-render** when mutated (`ref.current = ...`). Ideal for timeout IDs and non-visual values:

```jsx
const countRef = useRef(0);

function handleClick() {
  countRef.current = countRef.current + 1; // Updates silently—no re-render!
  alert('Clicked ' + countRef.current + ' times');
}
```

---

## 2. Manipulating the DOM with Refs
Pass a ref to a JSX tag (`<input ref={inputRef} />`) so React places the live browser DOM node into `inputRef.current`, letting you call native browser APIs like `.focus()`, `.scrollIntoView()`, or `.play()`:

```jsx
const inputRef = useRef(null);

function handleClick() {
  inputRef.current.focus();
}

return (
  <>
    <input ref={inputRef} />
    <button onClick={handleClick}>Focus the input</button>
  </>
);
```

---

## 3. Synchronizing with Effects (`useEffect`)
**Effects** run *after* React commits the screen update, synchronizing your component with an external system (such as a `<video>` player, WebSocket, or chat server). Always return a **cleanup function** to disconnect or undo the setup:

```jsx
useEffect(() => {
  const connection = createConnection(serverUrl, roomId);
  connection.connect();
  return () => connection.disconnect(); // Cleanup runs before next Effect & on unmount
}, [roomId]);
```

---

## 4. You Might Not Need an Effect
Do **not** use `useEffect` when no external system is involved:
* ❌ **Transforming data for rendering:** Calculate derived values directly during render (`const fullName = firstName + ' ' + lastName;`) instead of syncing two state variables with an Effect.
* ❌ **Handling user events:** Run action logic directly inside event handlers (`onClick`, `onSubmit`).

---

## 5. Lifecycle of Reactive Effects
Components *mount -> update -> unmount*, whereas an Effect simply **starts synchronizing** and **stops synchronizing** whenever any reactive dependency (`props` or `state`) in `[deps]` changes:

```text
  roomId = "general"  --->  Effect connects to "general"
         |
  User picks "travel" --->  Cleanup disconnects "general" -> Effect connects to "travel"
         |
  Component unmounts  --->  Cleanup disconnects "travel"
```

---

## 6. Separating Events from Effects (`useEffectEvent`)
Code inside `useEffect` is reactive—every prop or state value it reads forces the Effect to re-run when changed. Wrap non-reactive logic (like reading `theme` for a toast notification) inside **`useEffectEvent`** so changing `theme` doesn't force your chat room to reconnect:

```jsx
const onConnected = useEffectEvent(() => {
  showNotification('Connected!', theme); // Reads latest theme without re-triggering Effect
});

useEffect(() => {
  const connection = createConnection(serverUrl, roomId);
  connection.on('connected', () => onConnected());
  connection.connect();
  return () => connection.disconnect();
}, [roomId]); // Only re-connects when roomId changes!
```

---

## 7. Removing Effect Dependencies
Never lie to the linter by deleting items from `[deps]`. Instead, **change the surrounding code** so the dependency is no longer needed—for example, moving an `options` object creation *inside* `useEffect` so it doesn't get recreated on every render.

---

## 8. Reusing Logic with Custom Hooks
Extract reusable stateful logic (and Effects) into your own functions starting with **`use`** (e.g., `usePointerPosition`, `useOnlineStatus`, `useDelayedValue`) so components stay clean and declarative:

```jsx
function Canvas() {
  const pos1 = usePointerPosition();
  const pos2 = useDelayedValue(pos1, 100);
  // ...
}
```
# 📌 Referencing Values with Refs (`useRef`)

**Repository Path:** `06-escape-hatches/referencing-values-with-refs.md`

When you want a component to **"remember" data across re-renders without triggering a new render** whenever that data changes, use a **ref**. Think of a ref as a secret pocket on your component that React preserves between renders without tracking mutations inside it.

---

## 1. How `useRef` Works

```text
  const ref = useRef(0);
         |
         v
  +------------------------+

  |   { current: 0 }       |  <-- Plain JS object retained across renders
  +------------------------+
         |
         +--> ref.current = ref.current + 1;
              • Updates immediately (synchronously)
              • Does NOT trigger a re-render!
```

```jsx
import { useRef } from 'react';

export default function Counter() {
  let ref = useRef(0);

  function handleClick() {
    ref.current = ref.current + 1;
    alert('You clicked ' + ref.current + ' times!');
  }

  return <button onClick={handleClick}>Click me!</button>;
}
```

---

## 2. Combining State & Refs (Stopwatch Example)

* **Displayed on screen** (`startTime`, `now`) -> Keep in **`useState`** so the UI re-renders every 10ms.
* **Hidden timer ID** (`intervalRef`) -> Keep in **`useRef`** because `clearInterval()` only needs it inside event handlers and changing it shouldn't trigger renders.

```jsx
import { useState, useRef } from 'react';

export default function Stopwatch() {
  const [startTime, setStartTime] = useState(null);
  const [now, setNow] = useState(null);
  const intervalRef = useRef(null);

  function handleStart() {
    setStartTime(Date.now());
    setNow(Date.now());

    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setNow(Date.now());
    }, 10);
  }

  function handleStop() {
    clearInterval(intervalRef.current);
  }

  let secondsPassed = 0;
  if (startTime != null && now != null) {
    secondsPassed = (now - startTime) / 1000;
  }

  return (
    <>
      <h1>Time passed: {secondsPassed.toFixed(3)}</h1>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
    </>
  );
}
```

---

## 3. Refs vs. State Comparison

| Feature | `useRef(initialValue)` | `useState(initialValue)` |
| :--- | :--- | :--- |
| **Return Value** | `{ current: initialValue }` | `[value, setValue]` |
| **Triggers Re-render?** | **No** | **Yes** |
| **Mutability** | **Mutable**—modify `ref.current` directly; updates synchronously | **Immutable**—must call `setValue()`; updates on next render snapshot |
| **Reading During Render** | **Avoid!** Do not read or write `ref.current` while rendering | **Safe**—read state anywhere in JSX |

---

## 4. When to Use Refs & Safe Best Practices

* **Common Use Cases:**
  1. Storing **timeout / interval IDs**.
  2. Storing and manipulating **browser DOM nodes** (`<div ref={myRef}>`).
  3. Storing other helper objects that aren't needed to calculate JSX.
* **Golden Rules:**
  * **Never read or write `ref.current` during rendering** (except one-time lazy initialization like `if (!ref.current) ref.current = new Thing()`). If the screen needs to display a value, use `useState`.
  * **Treat refs as an escape hatch:** If most of your app's data flow relies on refs, refactor back to state and props.

---

## 5. Challenge 1 Solution: Fix a Broken Chat Input

### Why It Failed
`let timeoutID = null;` is a regular local variable inside `Chat`. When `setIsSending(true)` triggers a re-render, `Chat()` runs again from scratch and resets `timeoutID` back to `null`—so `clearTimeout(null)` inside `handleUndo` does nothing!

### Fixed Code (Store `timeoutID` in a Ref)
```jsx
import { useState, useRef } from 'react';

export default function Chat() {
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const timeoutRef = useRef(null);

  function handleSend() {
    setIsSending(true);
    timeoutRef.current = setTimeout(() => {
      alert('Sent!');
      setIsSending(false);
    }, 3000);
  }

  function handleUndo() {
    setIsSending(false);
    clearTimeout(timeoutRef.current);
  }

  return (
    <>
      <input
        disabled={isSending}
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button disabled={isSending} onClick={handleSend}>
        {isSending ? 'Sending...' : 'Send'}
      </button>
      {isSending && <button onClick={handleUndo}>Undo</button>}
    </>
  );
}
```
# 🎯 Manipulating the DOM with Refs

**Repository Path:** `06-escape-hatches/manipulating-the-dom-with-refs.md`

React updates the DOM automatically to match your JSX, so you rarely need to touch DOM nodes directly. However, when you need to trigger browser-only actions—like **focusing an input**, **scrolling to an element**, or **measuring its dimensions**—attach a **ref** to the JSX element.

---

## 1. How React Attaches a DOM Ref (3 Steps)

1. **Create a ref:** `const inputRef = useRef(null);`
2. **Attach it in JSX:** `<input ref={inputRef} />`
3. **Call DOM methods in an event handler:** `inputRef.current.focus();`

```text
  1. RENDER PHASE:
     const inputRef = useRef(null)  -->  { current: null } (DOM node not created yet)

  2. COMMIT PHASE:
     React builds <input> in browser DOM and sets inputRef.current = <input DOM node>

  3. EVENT HANDLER (e.g., onClick):
     inputRef.current.focus()  -->  Browser focuses the live <input>!
```

### Example: Focusing a Text Input
```jsx
import { useRef } from 'react';

export default function Form() {
  const inputRef = useRef(null);

  function handleClick() {
    inputRef.current.focus();
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleClick}>Focus the input</button>
    </>
  );
}
```

---

## 2. Multiple Refs & Dynamic Ref Callbacks

* **Fixed number of elements:** Create individual refs (`firstCatRef`, `secondCatRef`, `thirdCatRef`) and call `ref.current.scrollIntoView({ behavior: 'smooth', inline: 'center' })`.
* **Dynamic lists (`map`):** You cannot call `useRef` inside a loop. Instead, pass a **ref callback function** (`ref={(node) => { ... }}`) that stores each DOM node in a `Map` keyed by item ID (and cleans up when `node` is `null`).

---

## 3. Accessing Another Component's DOM Node

Custom components do **not** expose their inner DOM nodes by default. In React 19+, you can pass `ref` directly as a regular prop down to the child's built-in HTML element (or restrict exposed methods using `useImperativeHandle`):

```jsx
import { useRef } from 'react';

// Child accepts 'ref' as a prop and attaches it to <input>
function MyInput({ ref }) {
  return <input ref={ref} />;
}

export default function MyForm() {
  const inputRef = useRef(null);

  function handleClick() {
    inputRef.current.focus();
  }

  return (
    <>
      <MyInput ref={inputRef} />
      <button onClick={handleClick}>Focus the input</button>
    </>
  );
}
```

---

## 4. Safe vs. Destructive DOM Manipulation

| Action Type | Examples | Safe in React? |
| :--- | :--- | :--- |
| **Non-destructive browser APIs** | `.focus()`, `.scrollIntoView()`, `.play()`, `.pause()`, `.getBoundingClientRect()` | ✅ **Yes**—does not conflict with React's DOM tree |
| **Mutating React-managed DOM** | Calling `ref.current.remove()`, `appendChild()`, or editing `innerHTML` on JSX nodes managed by React | ❌ **No**—crashes React when state later tries to update or unmount those nodes |
| **Mutating empty container nodes** | Mounting a third-party chart/map inside an always-empty `<div ref={mapRef} />` | ✅ **Yes**—safe because React has no children to manage inside that `<div>` |

---

## 5. Challenge 1 Solution: Play and Pause the Video

Attach `videoRef` to `<video>`, call `videoRef.current.play()` or `.pause()` inside `handleClick`, and add `onPlay` / `onPause` handlers so built-in browser controls stay synced with `isPlaying`:

```jsx
import { useState, useRef } from 'react';

export default function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  function handleClick() {
    const nextIsPlaying = !isPlaying;
    setIsPlaying(nextIsPlaying);

    if (nextIsPlaying) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  }

  return (
    <>
      <button onClick={handleClick}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <video
        width="250"
        ref={videoRef}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          type="video/mp4"
        />
      </video>
    </>
  );
}
```
# 🚫 You Might Not Need an Effect

**Repository Path:** `06-escape-hatches/you-might-not-need-an-effect.md`

Effects are an escape hatch for synchronizing React components with **external systems** (network, browser APIs, non-React widgets). If no external system is involved, you almost never need `useEffect`—removing unnecessary Effects eliminates extra cascading re-renders and makes your code simpler and faster.

---

## 1. Why Unnecessary Effects Hurt Performance

```text
❌ WITH REDUNDANT EFFECT (2 Full Render Passes):
  Props/State Change -> Render #1 (Stale UI) -> Commit -> Effect runs setState -> Render #2 (Fresh UI)

✅ WITHOUT EFFECT (1 Render Pass):
  Props/State Change -> Calculate during Render #1 -> Commit (Fresh UI immediately!)
```

---

## 2. Complete Refactoring Cheatsheet: Replace `useEffect` With...

| Scenario | ❌ Don't Do This (`useEffect`) | ✅ Do This Instead |
| :--- | :--- | :--- |
| **Derived state from props/state** | `useEffect(() => setFullName(first + ' ' + last), [first, last])` | Calculate directly during render:<br>`const fullName = first + ' ' + last;` |
| **Expensive pure calculation** | Storing filtered results in `useState` + `useEffect` | `useMemo(() => getFiltered(todos, filter), [todos, filter])` *(or React Compiler)* |
| **Resetting ALL state on prop change** | `useEffect(() => setComment(''), [userId])` | Pass `key={userId}` to the child component (`<Profile key={userId} />`) |
| **Adjusting PART of state on prop change** | `useEffect(() => setSelection(null), [items])` | Store an ID (`selectedId`) and derive `selection = items.find(...)` during render |
| **User interactions (Buy, Submit, Toast)** | Setting a flag in state and firing `POST` or `alert` in `useEffect` | Put shared logic in a helper function called directly from **event handlers** |
| **Chains of state updates** | Multiple `useEffect` hooks triggering each other (`card -> gold -> round`) | Compute all next state transitions together inside the **event handler** |
| **App-wide one-time initialization** | `useEffect(() => checkAuthToken(), [])` *(runs twice in Strict Mode)* | Module-level guard (`let didInit = false`) or run before render in `App.js` |
| **Notifying parent of state change** | `useEffect(() => onChange(isOn), [isOn])` | Call `setIsOn(next)` and `onChange(next)` together in the **event handler** (or lift state up) |
| **Passing fetched data up to parent** | Child fetches data and calls `onFetched(data)` inside `useEffect` | Fetch data in the **Parent** and pass `data` down via props |
| **Subscribing to external browser stores** | Manual `addEventListener` + `useState` inside `useEffect` | Use React's built-in **`useSyncExternalStore`** Hook |

---

## 3. When You *Do* Need an Effect (Data Fetching + Race Condition Fix)

Synchronizing search results with a `query` and `page` **is** a valid Effect because search results must stay synced with the network even when `query` comes from a URL or browser Back/Forward navigation.

However, fast typing (`"h"` -> `"he"` -> `"hello"`) can cause **race conditions** where an older, slower response arrives *after* the latest one and overwrites the screen. Always add a cleanup `ignore` flag (or `AbortController`):

```jsx
function SearchResults({ query, page }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    let ignore = false; // Tracks whether this Effect run is still active

    fetchResults(query, page).then(json => {
      if (!ignore) {
        setResults(json); // Only update state if query/page hasn't changed!
      }
    });

    return () => {
      ignore = true; // Cleanup ignores stale responses from previous renders
    };
  }, [query, page]);

  // ...
}
```
# 🔄 Synchronizing with Effects (`useEffect`)

**Repository Path:** `06-escape-hatches/synchronizing-with-effects.md`

**Effects** let you run code *after* React updates the screen so you can synchronize your component with an **external system** (such as browser media APIs, WebSockets, non-React widgets, or timers).

---

## 1. Rendering vs. Event Handlers vs. Effects

| Logic Type | Where It Lives | When It Runs | Pure? | Use For |
| :--- | :--- | :--- | :--- | :--- |
| **Rendering Code** | Top level of component | During render | **Yes** | Calculating JSX from props and state |
| **Event Handlers** | Nested functions (`onClick`, `onSubmit`) | On specific user action | **No** | User-triggered side effects (buying an item, form submit) |
| **Effects (`useEffect`)** | `useEffect(() => { ... })` | *After* commit (screen update) | **No** | Side effects caused by **rendering itself** (connecting to chat, syncing `<video>`) |

---

## 2. Writing an Effect in 3 Steps

### Step 1: Declare the Effect
Wrap the external side effect inside `useEffect` so it runs *after* React puts the DOM nodes on screen:

```jsx
useEffect(() => {
  if (isPlaying) {
    ref.current.play();
  } else {
    ref.current.pause();
  }
}, [isPlaying]);
```

> **Infinite Loop Pitfall:** Calling `setCount(count + 1)` unconditionally inside `useEffect(() => { setCount(count + 1); })` without dependencies creates an infinite render loop (`render -> Effect -> setState -> render...`).

---

### Step 2: Specify the Dependency Array `[deps]`

| Syntax | When the Effect Runs |
| :--- | :--- |
| `useEffect(() => { ... })` *(no array)* | After **every single render** |
| `useEffect(() => { ... }, [])` *(empty array)* | Only on **mount** (when component first appears) |
| `useEffect(() => { ... }, [a, b])` | On **mount** AND whenever `a` or `b` changes (`Object.is`) |

---

### Step 3: Return a Cleanup Function
Return a cleanup function (`return () => ...`) to undo or stop whatever the Effect started. React runs cleanup **before** re-running the Effect on updates, and **one final time** when the component unmounts:

```text
DEVELOPMENT STRICT MODE SEQUENCE (Mount -> Remount Stress Test):
  1. Mounts       -->  ✅ Connecting...
  2. Test Unmount -->  ❌ Disconnected.   (Cleanup runs!)
  3. Remounts     -->  ✅ Connecting...
  4. Real Unmount -->  ❌ Disconnected.   (Final cleanup)
```

> **Never use a `useRef` flag (`didInit.current`) to block Strict Mode's double run!** That hides the symptom without fixing the leak when a user navigates away and back. Always implement a proper cleanup function.

---

## 3. Common Effect & Cleanup Patterns

| Use Case | Setup Inside `useEffect` | Cleanup (`return () => ...`) |
| :--- | :--- | :--- |
| **Browser `<dialog>`** | `dialog.showModal()` | `dialog.close()` |
| **Event Listeners** | `window.addEventListener('scroll', fn)` | `window.removeEventListener('scroll', fn)` |
| **Animations** | `node.style.opacity = 1` | `node.style.opacity = 0` |
| **Data Fetching** | `let ignore = false; fetch(...).then(d => !ignore && set(d))` | `ignore = true` *(or `AbortController`)* |

---

## 4. When *Not* to Use an Effect

* **App-wide one-time initialization:** Run outside your components (`if (typeof window !== 'undefined') { checkAuthToken(); }`).
* **User actions (e.g., buying a product):** Put `fetch('/api/buy', { method: 'POST' })` inside the button's **`onClick` handler**, never inside `useEffect` (otherwise visiting or pressing Back buys the item again!).

# 🔁 Lifecycle of Reactive Effects

**Repository Path:** `06-escape-hatches/lifecycle-of-reactive-effects.md`

Components have a lifecycle (**mount -> update -> unmount**), whereas an Effect has a completely independent synchronization cycle: **start synchronizing -> stop synchronizing**. Whenever a reactive value that your Effect reads changes, React stops the previous synchronization and starts a fresh one.

---

## 1. Component Lifecycle vs. Effect Perspective

Instead of asking *"Should this run on mount, update, or unmount?"*, focus on a single **start/stop cycle**:

```text
COMPONENT'S PERSPECTIVE (Complex):
  Mount ("general") -> Update ("travel") -> Update ("music") -> Unmount

EFFECT'S PERSPECTIVE (Simple Start / Stop Pairs):
  [ Start "general" ] --------> [ Stop "general" ]
                                [ Start "travel" ] --------> [ Stop "travel" ]
                                                             [ Start "music" ] ---> [ Stop "music" ]
```

```jsx
const serverUrl = 'https://localhost:1234';

function ChatRoom({ roomId }) {
  useEffect(() => {
    // 1. How to START synchronizing
    const connection = createConnection(serverUrl, roomId);
    connection.connect();

    // 2. How to STOP synchronizing
    return () => {
      connection.disconnect();
    };
  }, [roomId]); // Re-synchronizes whenever roomId changes
}
```

---

## 2. Each Effect = One Independent Synchronization Process

Never bundle two unrelated side effects into one `useEffect` just because they share the same dependency today:

```jsx
// ❌ BAD: If connection later depends on serverUrl, changing serverUrl would falsely re-log a room visit!
useEffect(() => {
  logVisit(roomId);
  const connection = createConnection(serverUrl, roomId);
  connection.connect();
  return () => connection.disconnect();
}, [roomId, serverUrl]);

// ✅ GOOD: Two separate synchronization processes = two separate Effects
useEffect(() => {
  logVisit(roomId);
}, [roomId]);

useEffect(() => {
  const connection = createConnection(serverUrl, roomId);
  connection.connect();
  return () => connection.disconnect();
}, [roomId, serverUrl]);
```

---

## 3. What Counts as a "Reactive Value"?

Any variable declared **inside the component body** can change on a re-render, making it **reactive**—and the React linter requires every reactive value read inside `useEffect` to be listed in `[deps]`:

| Value Location / Type | Is It Reactive? | Must Be in `[deps]`? |
| :--- | :--- | :--- |
| **`props` & `useState` values** | **Yes** | **Yes** |
| **Variables calculated inside the component body** (e.g., `const url = propUrl ?? defaultUrl`) | **Yes** | **Yes** |
| **Variables declared *outside* the component** (top-level constants) | **No** | **No** |
| **Variables declared *inside* `useEffect` itself** | **No** | **No** |
| **`setState` functions & `useRef` objects** | **No** *(guaranteed stable by React)* | Optional (safe to omit) |

---

## 4. What to Do When You Disagree with the Linter

Never silence the linter with `// eslint-disable-next-line react-hooks/exhaustive-deps`. Instead, change your code so the Effect no longer depends on that value:

1. **Move static values outside the component** (or inside `useEffect`) so they are no longer reactive.
2. **Split independent processes** into separate `useEffect` calls.
3. **Extract non-reactive event logic into `useEffectEvent`** (covered on the next page) when you want to read the latest prop/state without re-triggering the Effect.
4. **Avoid inline objects/functions as dependencies** by creating them inside the Effect instead of during render.

---

## 5. Challenge 1 Solution: Fix Reconnecting on Every Keystroke

### Why It Reconnected on Every Keystroke
`useEffect` had **no dependency array** at all—so it re-ran after every single render, including every keystroke updating `message` state!

### Fixed Code
Add `[roomId]` as the dependency array so the Effect only re-connects when `roomId` changes:

```jsx
function ChatRoom({ roomId }) {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]); // ✅ Only re-syncs when roomId changes!

  return (
    <>
      <h1>Welcome to the {roomId} room!</h1>
      <input value={message} onChange={e => setMessage(e.target.value)} />
    </>
  );
}
```

# 🧹 Removing Effect Dependencies

**Repository Path:** `06-escape-hatches/removing-effect-dependencies.md`

You cannot "choose" an Effect's dependencies—the dependency array `[deps]` must list every reactive value read inside `useEffect`. **To change the dependency list, change the surrounding code first** so the Effect no longer relies on unnecessary reactive values.

---

## 1. The Golden Workflow (Never Suppress the Linter!)

```text
  Goal: Remove an unwanted dependency (e.g., [options], [messages], [isMuted])
         |
         v
  Step 1: Refactor code inside/outside useEffect using the recipes below
         |
         v
  Step 2: Update [deps] to match the reactive values still read inside useEffect
         |
         v
  Result: Linter is happy AND Effect only re-runs when truly needed!
```

> **Pitfall:** Never silence warnings with `// eslint-disable-next-line react-hooks/exhaustive-deps`. Lying to React about dependencies leads to stale closures and hard-to-trace bugs.

---

## 2. Complete Recipe Book: How to Remove Unnecessary Dependencies

| Problem / Symptom | Root Cause | Refactoring Solution |
| :--- | :--- | :--- |
| **Effect runs after a user clicks Submit/Buy** | Event-specific logic was placed in `useEffect` (`[submitted, theme]`) | Move the `POST` request and notification directly into the **event handler** (`handleSubmit`). |
| **Fetching cities re-runs when `city` changes** | One Effect handles two independent processes (`[country, city]`) | Split into **two separate `useEffect` hooks** (`[country]` for cities, `[city]` for areas). |
| **Chat reconnects every time a message arrives** | Effect reads `messages` state (`setMessages([...messages, msg])`) | Use a **state updater function**: `setMessages(msgs => [...msgs, msg])` so `messages` isn't read. |
| **Chat reconnects when toggling `isMuted` or `theme`** | Effect reads non-reactive setting inside callback | Extract the callback into **`useEffectEvent`** so it reads the latest state without re-triggering `[roomId]`. |
| **Parent passes inline callback `onReceiveMessage`** | New function created on every parent render | Wrap the prop call inside **`useEffectEvent`** so `onReceiveMessage` leaves `[deps]`. |
| **Inline `options` object recreates every render** | `Object.is(options1, options2)` is always `false` | Move static objects **outside** the component, or create dynamic objects **inside** `useEffect` (or extract primitives like `options.roomId` before the Effect). |

---

## 3. Fixing Object & Function Dependencies (`Object.is` Trap)

In JavaScript, two newly created objects with identical contents are **not** equal (`Object.is({ a: 1 }, { a: 1 }) === false`), causing Effects to re-run on every single render.

### Fix A: Move Dynamic Objects *Inside* the Effect
```jsx
const serverUrl = 'https://localhost:1234';

function ChatRoom({ roomId }) {
  const [message, setMessage] = useState('');

  useEffect(() => {
    // ✅ Created inside the Effect—no longer an external reactive dependency!
    const options = {
      serverUrl: serverUrl,
      roomId: roomId,
    };
    const connection = createConnection(options);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]); // Only depends on primitive string 'roomId'!

  return <input value={message} onChange={e => setMessage(e.target.value)} />;
}
```

### Fix B: Read Primitives *Before* the Effect (When `options` Comes from Props)
If a parent passes an `options` object prop (`<ChatRoom options={{ serverUrl, roomId }} />`), destructure its primitive values outside `useEffect` and depend only on those primitives:

```jsx
function ChatRoom({ options }) {
  const { roomId, serverUrl } = options; // Extract primitives during render

  useEffect(() => {
    const connection = createConnection({ roomId, serverUrl });
    connection.connect();
    return () => connection.disconnect();
  }, [roomId, serverUrl]); // ✅ Compares strings, not object references!
}
```
# 🪝 Reusing Logic with Custom Hooks

**Repository Path:** `06-escape-hatches/reusing-logic-with-custom-hooks.md`

React provides built-in Hooks like `useState`, `useContext`, and `useEffect`. When multiple components need to share the same stateful behavior or external synchronization logic, you can extract that logic into your own **Custom Hook**—keeping components clean and focused on *what* they render rather than *how* external APIs work.

---

## 1. Extracting a Custom Hook (`useOnlineStatus`)

Instead of duplicating `useState` and `useEffect` event listeners inside both `StatusBar` and `SaveButton`, extract them into `useOnlineStatus`:

```jsx
// useOnlineStatus.js
import { useState, useEffect } from 'react';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    function handleOnline() { setIsOnline(true); }
    function handleOffline() { setIsOnline(false); }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
```

```jsx
// App.js — Clean, declarative components!
import { useOnlineStatus } from './useOnlineStatus.js';

function StatusBar() {
  const isOnline = useOnlineStatus();
  return <h1>{isOnline ? '✅ Online' : '❌ Disconnected'}</h1>;
}

function SaveButton() {
  const isOnline = useOnlineStatus();
  return (
    <button disabled={!isOnline} onClick={() => console.log('✅ Saved')}>
      {isOnline ? 'Save progress' : 'Reconnecting...'}
    </button>
  );
}
```

---

## 2. Custom Hooks Share Stateful Logic—*Not* State Itself

Calling a custom Hook twice creates **two completely independent state variables and Effects**, not shared state:

```text
  <Form>
   ├── const firstNameProps = useFormInput('Mary')    --> Independent state #1 ("Mary")
   └── const lastNameProps  = useFormInput('Poppins') --> Independent state #2 ("Poppins")
```

* If you actually need two components to share the *same* state value, **lift state up** to their common parent instead.

---

## 3. Naming Rules & Pure Hook Execution

| Rule | Requirement | Why It Matters |
| :--- | :--- | :--- |
| **Naming prefix** | Must start with **`use`** + Capital Letter (`useData`, `useChatRoom`) | Allows React's linter to verify that Hooks are only called at the top level of components or other Hooks. *(Regular helper functions without Hooks inside should NOT start with `use`.)* |
| **Pure execution** | Custom Hooks re-run on every render just like components | Never mutate external variables during Hook execution; always receive fresh props/state parameters. |
| **Callback props** | Wrap callback arguments passed into a custom Hook with **`useEffectEvent`** | Prevents passing inline arrow callbacks (`onReceiveMessage={msg => ...}`) from re-triggering internal Effects on every render. |

### Passing Reactive Values & Event Handlers into a Custom Hook
```jsx
import { useEffect, useEffectEvent } from 'react';

export function useChatRoom({ serverUrl, roomId, onReceiveMessage }) {
  const onMessage = useEffectEvent(onReceiveMessage);

  useEffect(() => {
    const connection = createConnection({ serverUrl, roomId });
    connection.connect();
    connection.on('message', msg => onMessage(msg));
    return () => connection.disconnect();
  }, [roomId, serverUrl]); // Re-connects ONLY when roomId or serverUrl changes!
}
```

---

## 4. Why Wrapping Effects in Custom Hooks Future-Proofs Your App

1. **Explicit data flow:** Data goes in as arguments (`useData(url)`), and results come out as return values (`const cities = useData(...)`).
2. **Painless upgrades:** When React introduces better built-in APIs—like upgrading manual `window.addEventListener` inside `useOnlineStatus` to **`useSyncExternalStore`**—you update the Hook's internals once without touching any UI components.
3. **Know when to skip Hooks altogether:** For animations like a simple fade-in, prefer plain **CSS `@keyframes`** over `requestAnimationFrame` Effects!
