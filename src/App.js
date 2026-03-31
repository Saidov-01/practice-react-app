import React from 'react';

function App() {
// Задача 1
const array = [22, 0, -45, 1001, 8, -6, -0.1, 101, 2.5, -55555];
const positive = array.filter((number) => number > 0)
const positive2 = positive.map(number => <li>{number}</li>)

// Задача 2
const messages = [
  {message: 'hello', error: true},  
  {message: 'javascript', error: false},  
  {message: 'lincode', error: true},  
  {message: 'react', error: true},  
  {message: 'angular', error: false}, 
  {message: 'es6', error: false}, 
];

const filterMessages = messages.filter(item => item.error === false);
console.log(filterMessages);

// Задача 3
const words = ['lincode', 'js', 'react', 'css', 'angular', 'bootstrap', 'html'];
const result = words.map(word => word.length < 5 ? '*' : word);
console.log(result);


// Задача 4
const sendMessage = (message) => {
  fetch('/api/send', {
    method: 'POST',
    body: JSON.stringify({ message }),
    title: 'React',
  })
  .then((response) => response.json())
  .then((data) => console.log('Успех:', data))
  .catch((error) => console.error('Ошибка:', error));
};

const half = (number) => {
  return number / 2;
}

const showConsole = () => {
  console.log('lincode');
}

const concatWords = (first, second) => {
  return first + second;
}

// Задача 5

function justText() {
  return 'lincode'
}

function logging (text) {
  console.log(text);
} 

function add (x,y) {
  const z = 3;

  return z * x * y;
}
function onlyPositive (number) {
  if(number < 0) {
    return false;
  }

  return true;
}


  return (
    <div className="App">
      <ul>
        {positive2}
      </ul>
    </div>
  );
}

export default App;
