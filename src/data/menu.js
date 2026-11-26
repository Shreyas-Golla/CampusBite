// Starter menu for the visual prototype. Names, prices and availability are samples.
// Each item has separate category, dietary, and cuisine tags so filters can combine.
const photos = {
  dosa: 'photo-1589301760014-d929f3979dbc',
  biryani: 'photo-1563379091339-03246963d51a',
  burger: 'photo-1568901346375-23c9450c58cd',
  sandwich: 'photo-1528735602780-2552fd46c7af',
  coffee: 'photo-1461023058943-07fcbe16d735',
  sweets: 'photo-1551024506-0f0b2d8d3b34',
  noodles: 'photo-1569718212165-3a8278d5f624',
  pizza: 'photo-1579751626657-72bc17010498',
  icecream: 'photo-1563805042-7684c019e1cb',
  salad: 'photo-1512621776951-a57141f2eefd',
  roll: 'photo-1626700051175-6818013e1d4f',
  juice: 'photo-1600271886742-f049cd451bba',
  fries: 'photo-1573080496219-bb080dd4f877',
  thali: 'photo-1547592180-85f173990554',
}
const image = (key) => `https://images.unsplash.com/${photos[key]}?auto=format&fit=crop&w=900&q=85`

export const menuItems = [
  { id: 1, name: 'Masala Dosa', description: 'Golden, crisp dosa with potato masala and coconut chutney.', price: 50, time: 12, rating: 4.8, category: 'Breakfast', diet: 'Veg', cuisine: 'Indian', tags: ['South Indian'], image: image('dosa'), popular: true, available: true },
  { id: 2, name: 'Chicken Biryani', description: 'Fragrant basmati rice, slow-cooked with warming spices.', price: 110, time: 22, rating: 4.9, category: 'Main course', diet: 'Chicken', cuisine: 'Indian', tags: ['Non-Veg'], image: image('biryani'), popular: true, available: true },
  { id: 3, name: 'Paneer Biryani', description: 'Aromatic dum biryani with soft paneer and fried onions.', price: 90, time: 20, rating: 4.7, category: 'Main course', diet: 'Veg', cuisine: 'Indian', tags: ['Non-Veg free'], image: image('biryani'), popular: true, available: true },
  { id: 4, name: 'Classic Veg Burger', description: 'Crispy veggie patty, fresh lettuce and house sauce.', price: 75, time: 10, rating: 4.6, category: 'Fast food', diet: 'Veg', cuisine: 'International', tags: ['Quick bite'], image: image('burger'), popular: true, available: true },
  { id: 5, name: 'Chicken Burger', description: 'Crispy chicken, pickles and a little campus-made magic.', price: 105, time: 14, rating: 4.7, category: 'Fast food', diet: 'Chicken', cuisine: 'International', tags: ['Non-Veg'], image: image('burger'), popular: true, available: true },
  { id: 6, name: 'Veg Grilled Sandwich', description: 'Toasty bread layered with veggies and mint chutney.', price: 55, time: 8, rating: 4.5, category: 'Fast food', diet: 'Veg', cuisine: 'Indian', tags: ['Quick bite'], image: image('sandwich'), popular: false, available: true },
  { id: 7, name: 'Egg Cheese Sandwich', description: 'Fluffy egg, melted cheese and a toasted finish.', price: 65, time: 9, rating: 4.5, category: 'Fast food', diet: 'Egg', cuisine: 'International', tags: ['Quick bite'], image: image('sandwich'), popular: false, available: true },
  { id: 8, name: 'Veg Hakka Noodles', description: 'Wok-tossed noodles with crunchy vegetables.', price: 80, time: 15, rating: 4.6, category: 'Fast food', diet: 'Veg', cuisine: 'Chinese', tags: [], image: image('noodles'), popular: true, available: true },
  { id: 9, name: 'Chicken Fried Rice', description: 'Comforting fried rice with tender chicken and spring onion.', price: 100, time: 18, rating: 4.7, category: 'Main course', diet: 'Chicken', cuisine: 'Chinese', tags: ['Non-Veg'], image: image('noodles'), popular: false, available: true },
  { id: 10, name: 'Margherita Pizza', description: 'Cheesy, saucy and baked until the edges turn golden.', price: 120, time: 20, rating: 4.6, category: 'Fast food', diet: 'Veg', cuisine: 'International', tags: [], image: image('pizza'), popular: false, available: true },
  { id: 11, name: 'Paneer Wrap', description: 'Spiced paneer and crunchy salad tucked into a soft wrap.', price: 85, time: 12, rating: 4.6, category: 'Fast food', diet: 'Veg', cuisine: 'Indian', tags: ['Quick bite'], image: image('roll'), popular: false, available: true },
  { id: 12, name: 'Chicken Kathi Roll', description: 'Juicy chicken wrapped up with onions and mint chutney.', price: 95, time: 13, rating: 4.8, category: 'Fast food', diet: 'Chicken', cuisine: 'Indian', tags: ['Non-Veg'], image: image('roll'), popular: true, available: true },
  { id: 13, name: 'Egg Bhurji Pav', description: 'Spicy scrambled eggs with warm, buttery pav.', price: 60, time: 10, rating: 4.5, category: 'Breakfast', diet: 'Egg', cuisine: 'Indian', tags: [], image: image('thali'), popular: false, available: true },
  { id: 14, name: 'Idli & Sambar', description: 'Soft idlis served with comforting sambar and chutney.', price: 40, time: 7, rating: 4.6, category: 'Breakfast', diet: 'Veg', cuisine: 'Indian', tags: ['South Indian'], image: image('dosa'), popular: false, available: true },
  { id: 15, name: 'Poori Masala', description: 'Puffy pooris with mildly spiced potato curry.', price: 55, time: 12, rating: 4.4, category: 'Breakfast', diet: 'Veg', cuisine: 'Indian', tags: [], image: image('thali'), popular: false, available: true },
  { id: 16, name: 'Veg Thali', description: 'A satisfying plate of rice, dal, vegetables and sides.', price: 95, time: 18, rating: 4.7, category: 'Main course', diet: 'Veg', cuisine: 'Indian', tags: [], image: image('thali'), popular: true, available: true },
  { id: 17, name: 'Chicken Curry & Rice', description: 'Homestyle chicken curry with a fluffy serving of rice.', price: 120, time: 25, rating: 4.8, category: 'Main course', diet: 'Chicken', cuisine: 'Indian', tags: ['Non-Veg'], image: image('biryani'), popular: false, available: true },
  { id: 18, name: 'Paneer Butter Masala', description: 'Creamy tomato gravy with soft paneer and warm spices.', price: 105, time: 20, rating: 4.7, category: 'Main course', diet: 'Veg', cuisine: 'Indian', tags: [], image: image('thali'), popular: false, available: true },
  { id: 19, name: 'French Fries', description: 'Hot, golden fries with a sprinkle of seasoning.', price: 45, time: 6, rating: 4.5, category: 'Fast food', diet: 'Veg', cuisine: 'International', tags: ['Quick bite'], image: image('fries'), popular: true, available: true },
  { id: 20, name: 'Cold Coffee', description: 'Chilled, creamy coffee for your afternoon reset.', price: 55, time: 4, rating: 4.7, category: 'Beverages', diet: 'Veg', cuisine: 'International', tags: ['Cool drinks'], image: image('coffee'), popular: true, available: true },
  { id: 21, name: 'Fresh Lime Soda', description: 'Bright, bubbly and made fresh with lime.', price: 35, time: 3, rating: 4.5, category: 'Beverages', diet: 'Veg', cuisine: 'Indian', tags: ['Cool drinks'], image: image('juice'), popular: false, available: true },
  { id: 22, name: 'Mango Smoothie', description: 'A cool, creamy blend of mango and yoghurt.', price: 65, time: 5, rating: 4.6, category: 'Beverages', diet: 'Veg', cuisine: 'International', tags: ['Cool drinks'], image: image('juice'), popular: false, available: true },
  { id: 23, name: 'Gulab Jamun', description: 'Soft, syrup-soaked bites with a hint of cardamom.', price: 35, time: 3, rating: 4.8, category: 'Sweets', diet: 'Veg', cuisine: 'Indian', tags: ['Dessert'], image: image('sweets'), popular: true, available: true },
  { id: 24, name: 'Chocolate Ice Cream', description: 'A scoop of rich, feel-good chocolate ice cream.', price: 45, time: 2, rating: 4.7, category: 'Ice cream', diet: 'Veg', cuisine: 'International', tags: ['Dessert'], image: image('icecream'), popular: false, available: true },
  { id: 25, name: 'Brownie Sundae', description: 'Warm chocolate brownie topped with a scoop of ice cream.', price: 75, time: 5, rating: 4.9, category: 'Sweets', diet: 'Veg', cuisine: 'International', tags: ['Dessert', 'Ice cream'], image: image('sweets'), popular: true, available: false },
]

export const categories = [
  { name: 'All items', emoji: '🍽️', tone: 'peach' },
  { name: 'Breakfast', emoji: '🥞', tone: 'yellow' },
  { name: 'Fast food', emoji: '🍔', tone: 'pink' },
  { name: 'Main course', emoji: '🍛', tone: 'green' },
  { name: 'Beverages', emoji: '🥤', tone: 'blue' },
  { name: 'Sweets', emoji: '🍰', tone: 'lavender' },
  { name: 'Ice cream', emoji: '🍦', tone: 'mint' },
]
