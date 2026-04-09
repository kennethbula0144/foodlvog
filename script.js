const vlogs = [
  {
    title: 'Sinigang Street Classics',
    description: 'A fragrant journey through the best sour soup spots in Manila.',
    uploader: 'Kenneth',
    date: 'Apr 3, 2026',
    category: 'Seafood',
    views: '1.1M',
    likes: 12900,
    image: 'https://images.unsplash.com/photo-1546549037-4fe7a6075437?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Ube Dessert Tour',
    description: 'Tasting the richest ube treats from Baguio to Cebu.',
    uploader: 'Pinoy Kitchen',
    date: 'Mar 28, 2026',
    category: 'Desserts',
    views: '870K',
    likes: 10750,
    image: 'https://images.unsplash.com/photo-1599785209792-cbfa7922d1a4?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Kwek-Kwek & Street Food Finds',
    description: 'Street food favorites that every foodie must try.',
    uploader: 'Foodie Pinas',
    date: 'Apr 6, 2026',
    category: 'Street Food',
    views: '980K',
    likes: 14321,
    image: 'https://images.unsplash.com/photo-1545156521-3d40edb1147c?auto=format&fit=crop&w=900&q=80'
  }
];

const dishes = [
  {
    name: 'Adobo',
    description: 'Chicken or pork cooked in soy sauce, vinegar, garlic, and spices.',
    category: 'Main Dishes',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    trending: true,
    recipe: {
      ingredients: [
        '1 kg chicken (cut into pieces)',
        '1/2 cup soy sauce',
        '1/2 cup vinegar',
        '1 cup water',
        '1 head garlic (crushed)',
        '2–3 bay leaves',
        '1 tsp whole peppercorns',
        '1 tbsp oil'
      ],
      steps: [
        'Marinate chicken in soy sauce and garlic for 30 minutes.',
        'Heat oil in a pot and sauté garlic until fragrant.',
        'Add chicken and sear briefly on both sides.',
        'Pour in the marinade, vinegar, and water.',
        'Add bay leaves and peppercorns.',
        'Simmer for 30–40 minutes until the chicken is tender.',
        'Optional: reduce the sauce for a richer flavor before serving.'
      ]
    }
  },
  {
    name: 'Sinigang na Baboy',
    description: 'Sour soup with tamarind, pork, and fresh vegetables.',
    category: 'Main Dishes',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1512058564366-c9e0c05b73d9?auto=format&fit=crop&w=900&q=80',
    trending: true,
    recipe: {
      ingredients: [
        '1 kg pork (ribs or belly)',
        '1 onion, chopped',
        '2 tomatoes, sliced',
        '1 radish (labanos), sliced',
        '1 eggplant, sliced',
        'Kangkong (water spinach)',
        '1 pack sinigang mix (or tamarind)',
        '6 cups water'
      ],
      steps: [
        'Boil the pork in water with chopped onion and sliced tomatoes for 30–40 minutes.',
        'Add radish and eggplant to the pot.',
        'Stir in the sinigang mix or tamarind for sourness.',
        'Add kangkong last so it stays crisp.',
        'Simmer for 5 more minutes and serve hot.'
      ]
    }
  },
  {
    name: 'Lechon',
    description: 'Whole roasted pig with crispy skin, popular during celebrations.',
    category: 'Main Dishes',
    region: 'Visayas',
    image: 'https://images.unsplash.com/photo-1514516870925-2fde4a9a46a5?auto=format&fit=crop&w=900&q=80',
    trending: true
  },
  {
    name: 'Kare-Kare',
    description: 'Oxtail stew in rich peanut sauce, served with bagoong.',
    category: 'Main Dishes',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80',
    trending: true
  },
  {
    name: 'Bulalo',
    description: 'Beef shank soup with bone marrow and crisp greens.',
    category: 'Main Dishes',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: 'Tinola',
    description: 'Ginger chicken soup with papaya and chili leaves.',
    category: 'Main Dishes',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1505059927986-7cfa86d34b56?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: 'Isaw',
    description: 'Grilled chicken intestines served on a stick.',
    category: 'Street Food',
    region: 'Metro Manila',
    image: 'https://images.unsplash.com/photo-1605478309228-e039bf44e61a?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: 'Kwek-Kwek',
    description: 'Orange batter-coated fried quail eggs with dipping sauce.',
    category: 'Street Food',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1600495524630-2f2d7fa28dc2?auto=format&fit=crop&w=900&q=80',
    trending: true
  },
  {
    name: 'Fish Ball',
    description: 'Crispy fried fish balls served with sweet and spicy sauce.',
    category: 'Street Food',
    region: 'Metro Manila',
    image: 'https://images.unsplash.com/photo-1536530404973-03b84b90d5ba?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: 'Balut',
    description: 'Fertilized duck egg delicacy, famous for adventurous foodies.',
    category: 'Street Food',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1578321261839-40722b316467?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: 'Pancit Canton',
    description: 'Stir-fried noodles with chicken, vegetables, and savory sauce.',
    category: 'Noodles & Rice',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=900&q=80',
    trending: true,
    recipe: {
      ingredients: [
        '250g pancit canton noodles',
        '1 cup sliced chicken',
        '2 cups mixed vegetables (carrots, cabbage)',
        '3 cloves garlic',
        '1 onion',
        '2 tbsp soy sauce',
        '1 tbsp oyster sauce',
        '2 cups broth'
      ],
      steps: [
        'Sauté garlic and onion until fragrant.',
        'Add chicken and cook until fully cooked.',
        'Add vegetables and broth to the pan.',
        'Toss in the pancit canton noodles, soy sauce, and oyster sauce.',
        'Stir until the noodles absorb the liquid and the vegetables are tender.'
      ]
    }
  },
  {
    name: 'Palabok',
    description: 'Rice noodles topped with shrimp sauce and flavorful garnishes.',
    category: 'Noodles & Rice',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: 'Java Rice',
    description: 'Yellow-orange fried rice with garlic and rich spices.',
    category: 'Noodles & Rice',
    region: 'Visayas',
    image: 'https://images.unsplash.com/photo-1562967916-eb82221dfb30?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: 'Halo-Halo',
    description: 'Mixed dessert with ice, milk, beans, fruits, and ube.',
    category: 'Desserts & Snacks',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80',
    trending: true,
    recipe: {
      ingredients: [
        'Shaved ice',
        'Evaporated milk',
        'Sweet beans, nata de coco, jelly',
        'Banana and jackfruit',
        'Ube ice cream',
        'Leche flan (optional)'
      ],
      steps: [
        'Add sweet ingredients to the bottom of a tall glass.',
        'Fill the glass with shaved ice.',
        'Pour evaporated milk on top.',
        'Add ube ice cream and optional leche flan.',
        'Stir gently before eating to combine the flavors.'
      ]
    }
  },
  {
    name: 'Leche Flan',
    description: 'Creamy caramel custard dessert that melts in your mouth.',
    category: 'Desserts & Snacks',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1589307005910-4e1b0c9bbf85?auto=format&fit=crop&w=900&q=80',
    trending: false,
    recipe: {
      ingredients: [
        '10 egg yolks',
        '1 can condensed milk',
        '1 can evaporated milk',
        '1 cup sugar for caramel'
      ],
      steps: [
        'Melt sugar in a pan until it caramelizes and pour into a mold.',
        'Mix egg yolks with condensed milk and evaporated milk until smooth.',
        'Pour the mixture into the caramel-lined mold.',
        'Steam for 30–40 minutes until set.',
        'Cool and refrigerate before serving.'
      ]
    }
  },
  {
    name: 'Bibingka',
    description: 'Rice cake baked with salted egg and cheese, perfect for fiestas.',
    category: 'Desserts & Snacks',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: 'Puto',
    description: 'Soft steamed rice cakes with a light, fluffy texture.',
    category: 'Desserts & Snacks',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1562967916-eb82221dfb30?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: 'Buko Juice',
    description: 'Fresh coconut water served straight from the shell.',
    category: 'Drinks',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    trending: false
  },
  {
    name: "Sago't Gulaman",
    description: 'Brown sugar drink with tapioca pearls and jelly.',
    category: 'Drinks',
    region: 'Luzon',
    image: 'https://images.unsplash.com/photo-1505253211338-9d3ba3dc8d60?auto=format&fit=crop&w=900&q=80',
    trending: false
  }
];

const categories = ['All', 'Main Dishes', 'Street Food', 'Noodles & Rice', 'Desserts & Snacks', 'Drinks'];
let activeCategory = 'All';
const searchInput = document.getElementById('searchInput');
const filterButtons = document.getElementById('filterButtons');
const vlogCards = document.getElementById('vlogCards');
const dishGallery = document.getElementById('dishGallery');
const showAllVlogs = document.getElementById('showAllVlogs');

function createCard(item) {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <img src="${item.image}" alt="${item.title || item.name}" />
    <div class="card-body">
      <span class="badge">${item.category}</span>
      <h3>${item.title || item.name}</h3>
      <p>${item.description}</p>
      ${item.uploader ? `<div class="badge-row"><span>By ${item.uploader}</span><span>${item.date}</span></div>` : ''}
    </div>
  `;
  return card;
}

function renderVlogs(items) {
  vlogCards.innerHTML = '';
  items.forEach((item) => {
    const card = createCard(item);
    vlogCards.appendChild(card);
  });
}

function renderGallery(items) {
  dishGallery.innerHTML = '';
  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'dish-card';
    const imageMarkup = item.image 
      ? `<img src="${item.image}" alt="${item.name}" />`
      : `<div class="dish-placeholder">📷</div>`;
    card.innerHTML = `
      ${imageMarkup}
      <div class="dish-caption">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
    `;
    card.addEventListener('click', () => showRecipe(item));
    dishGallery.appendChild(card);
  });
}

function showRecipe(item) {
  const recipeTitle = document.getElementById('recipeTitle');
  const recipeDescription = document.getElementById('recipeDescription');
  const recipeIngredients = document.getElementById('recipeIngredients');
  const recipeSteps = document.getElementById('recipeSteps');
  const recipeModal = document.getElementById('recipeModal');

  recipeTitle.textContent = item.name;
  recipeDescription.textContent = item.description;
  recipeIngredients.innerHTML = '';
  recipeSteps.innerHTML = '';

  if (item.recipe) {
    item.recipe.ingredients.forEach((ingredient) => {
      const li = document.createElement('li');
      li.textContent = ingredient;
      recipeIngredients.appendChild(li);
    });

    item.recipe.steps.forEach((step) => {
      const li = document.createElement('li');
      li.textContent = step;
      recipeSteps.appendChild(li);
    });
  } else {
    const li = document.createElement('li');
    li.textContent = 'Recipe details are coming soon for this dish.';
    recipeIngredients.appendChild(li);
    const step = document.createElement('li');
    step.textContent = 'Please explore more dishes while we add recipes.';
    recipeSteps.appendChild(step);
  }

  recipeModal.classList.add('active');
  recipeModal.setAttribute('aria-hidden', 'false');
}

function hideRecipe() {
  const recipeModal = document.getElementById('recipeModal');
  recipeModal.classList.remove('active');
  recipeModal.setAttribute('aria-hidden', 'true');
}

const recipeModal = document.getElementById('recipeModal');
const closeRecipe = document.getElementById('closeRecipe');
closeRecipe.addEventListener('click', hideRecipe);
recipeModal.addEventListener('click', (event) => {
  if (event.target === recipeModal) hideRecipe();
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && recipeModal.classList.contains('active')) {
    hideRecipe();
  }
});

function updateFilters() {
  // Filter buttons disabled - removed search suggestions
}

function filterResults() {
  const query = searchInput.value.trim().toLowerCase();
  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory = activeCategory === 'All' || dish.category === activeCategory;
    const matchesQuery = dish.name.toLowerCase().includes(query) || dish.description.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  const filteredVlogs = vlogs.filter((vlog) => {
    const matchesCategory = activeCategory === 'All' || vlog.category === activeCategory;
    const matchesQuery = vlog.title.toLowerCase().includes(query) || vlog.description.toLowerCase().includes(query) || vlog.uploader.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  renderGallery(filteredDishes);
  renderVlogs(filteredVlogs);
}

showAllVlogs.addEventListener('click', () => {
  window.location.hash = '#vlogs';
});

searchInput.addEventListener('input', () => {
  // If on about page, redirect to main page with search
  if (window.location.pathname.includes('about.html')) {
    const query = searchInput.value.trim();
    if (query) {
      window.location.href = `index.html?search=${encodeURIComponent(query)}`;
    } else {
      window.location.href = 'index.html#gallery';
    }
    return;
  }
  filterResults();
  // updateFilters removed - search suggestions disabled
});

// updateFilters(); - Filter buttons removed
renderVlogs(vlogs);
renderGallery(dishes);

// Handle URL search parameter
const urlParams = new URLSearchParams(window.location.search);
const searchParam = urlParams.get('search');
const categoryParam = urlParams.get('category');

if (searchParam) {
  searchInput.value = searchParam;
  filterResults();
} else if (categoryParam && categories.includes(categoryParam)) {
  activeCategory = categoryParam;
  updateFilters();
  filterResults();
}
