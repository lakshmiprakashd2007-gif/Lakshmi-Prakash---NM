// Simple Search Filter

const search = document.getElementById('search');

const cars = document.querySelectorAll('.car');

search.addEventListener('keyup', () => {

  const value = search.value.toLowerCase();

  cars.forEach(car => {

    const name = car.getAttribute('data-name').toLowerCase();

    car.style.display = name.includes(value) ? 'block' : 'none';

  });

});