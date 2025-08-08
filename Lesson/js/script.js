// 2 //

// let elem = document.getElementById('elem');
// elem.style.background = 'green';

///////

// 3 //

// let elements = document.querySelectorAll('ul>li:last-child');

// for (element of elements) {
//   console.log(element);
// }

///////

// 4 //

// let element = document.querySelector('li');
// console.log(element);

///////

// let element = document.getElementsByTagName('div');
// console.log(element);

///////

// 6 //

// let textHidden = document.getElementById('textHidden');
// textHidden.hidden = true;

///////

// 7 //

// let message = document.getElementById('message');
// console.log(message.value);

///////

// 8 //

// let text = document.querySelector('.text-message');
// console.log(text.textContent);

///////

// 9 //

// let text = document.querySelector('.text-message');
// console.log(text.textContent);

// text.textContent = 'Hello, Olga!';

///////

// 10 //

// let btn = document.querySelector('.button');
// btn.style.backgroundColor = 'red';

///////

// 11 //

// let text = document.querySelector('#p_text');
// console.log(text.classList);
// console.log(text.classList.contains('red'));

// text.classList.remove('red');
// console.log(text.classList);
// console.log(text.classList.contains('red'));

// text.classList.add('new');
// console.log(text.classList);

///////

// 12 //

// let image = document.querySelector('.image');
// console.log(image.hasAttribute('src'));
// console.log(image.getAttribute('src'));

///////

// 13 //

// const item = document.createElement('a');
// item.href = '#';
// item.classList.add('btn');
// item.textContent = '3';

// const nav = document.querySelector('.nav');
// nav.appendChild(item);

// const heading = document.createElement('h1');
// heading.textContent = 'Hello';

// const container = document.querySelector('.conteiner');
// container.insertBefore(heading, nav);

// nav.removeChild(item);

// item.remove();

///////

// 14 //

// const text = document.querySelector('.text');
// const parent = document.querySelector('.parent');

// const clone = text.cloneNode(true);

// parent.appendChild(clone);

///////

// 15 //

// const container = document.querySelector('.conteiner');
// const text = `<p>Sorry</p>`;
// container.innerHTML += text;      // рендерить всю сторінку, не дуже ефективно бо // перезаписує весь HTML

///////

// 16 //

// const list = document.querySelector('#list');

// list.insertAdjacentHTML('beforebegin', '<p>beforebegin</p>');
// list.insertAdjacentHTML('afterbegin', '<li>afterbegin</li>');
// list.insertAdjacentHTML('beforeend', '<li>beforeend</li>');
// list.insertAdjacentHTML('afterend', '<p>afterend</p>');
