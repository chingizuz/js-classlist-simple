const wrap = document.querySelector('.wrap');
const btn1 = document.querySelector('.btn1');
const btn2 = document.querySelector('.btn2');
const image = document.querySelector('.image');
const captionSpan = document.querySelector('.span');

btn1.addEventListener('click', () => {
    wrap.classList.add('bg');
    captionSpan.textContent = 'Magic';
    btn1.classList.add('active');
    btn1.textContent = 'Clicked';

    btn2.classList.remove('active');
    btn2.textContent = 'Button';
});

btn2.addEventListener('click', () => {
    wrap.classList.remove('bg');
    captionSpan.textContent = 'Welcome';
    btn1.classList.remove('active');
    btn1.textContent = 'Button';

    btn2.classList.add('active');
    btn2.textContent = 'Clicked';
});