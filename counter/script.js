// Step 1: Create a counter factory


function createCounter() {
  let count = 0;

  return {
    increment() {
      return ++count;
    },

    decrement() {
      return --count;
    },

    reset() {
      count = 0;
      return count;
    },

    getCount() {
      return count;
    }
  };
}


// Step 2: Create a reusable UI component
function createCounterUI(title){
    const counter = createCounter();
    const element = document.createElement("article");
    element.classList.add("counter");
    element.innerHTML = `
    <h1>${title}</h1>
    <p class="count" aria-live="polite">0</p>
    <div class="actions">
        <button class="decrement" aria-label="Decrease ${title}">-</button>
        <button class="increment" aria-label="Increment ${title}">+</button>
        <button class="reset">Reset</button>
     </div>
    `;

    const countDisplay = element.querySelector(".count");
    const incrementBtn = element.querySelector(".increment");
    const decrementBtn = element.querySelector(".decrement");
    const resetBtn = element.querySelector(".reset");

    //update UI

    function updateDisplay() {
        countDisplay.textContent = counter.getCount();
        
    }

    //Event Listeners
    incrementBtn.addEventListener("click", () => {
        counter.increment();
        updateDisplay();
    });
    
    decrementBtn.addEventListener("click", () => {
        counter.decrement();
        updateDisplay();
    });
    return element;
}

// Step 3: Render three independent counters

const container = document.querySelector("#counter-container");

for (let i = 1; i <= 4; i++) {
  const counterUI = createCounterUI(`Counter ${i}`);
  container.appendChild(counterUI);
}