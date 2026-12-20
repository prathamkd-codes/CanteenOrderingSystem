import {FoodItem,User} from './models.js';

export const initialMenu=[
  {name:'Vada Pav',description:'Mumbai-style spiced potato fritter in a soft pav',category:'Fast Food',price:30,isVegetarian:true,preparationTime:8,image:'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=700&q=85'},
  {name:'Egg Fried Rice',description:'Wok-tossed rice with egg and fresh vegetables',category:'Meals',price:60,isVegetarian:false,preparationTime:12,image:'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700&q=85'},
  {name:'Veg Fried Rice',description:'Wok-tossed rice with crisp seasonal vegetables',category:'Meals',price:50,isVegetarian:true,preparationTime:12,image:'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700&q=85'},
  {name:'Egg Noodles',description:'Hot wok noodles with egg and vegetables',category:'Meals',price:60,isVegetarian:false,preparationTime:12,image:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700&q=85'},
  {name:'Veg Noodles',description:'Wok noodles tossed with fresh vegetables',category:'Meals',price:50,isVegetarian:true,preparationTime:12,image:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700&q=85'},
  {name:'Chips',description:'Crunchy salted chips for a quick snack',category:'Snacks',price:10,isVegetarian:true,preparationTime:1,image:'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=700&q=85'},
  {name:'Chocolate',description:'A little chocolate treat for your break',category:'Snacks',price:10,isVegetarian:true,preparationTime:1,image:'https://images.unsplash.com/photo-1548907040-4d42d8f5e7d1?w=700&q=85'},
  {name:'Soft Drink Small',description:'Chilled soft drink · small',category:'Beverages',price:10,isVegetarian:true,preparationTime:1,image:'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=700&q=85'},
  {name:'Soft Drink Medium',description:'Chilled soft drink · medium',category:'Beverages',price:20,isVegetarian:true,preparationTime:1,image:'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=700&q=85'},
  {name:'Soft Drink Large',description:'Chilled soft drink · large',category:'Beverages',price:40,isVegetarian:true,preparationTime:1,image:'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=700&q=85'},
  {name:'Egg Puff',description:'Flaky golden puff with a savoury egg filling',category:'Snacks',price:25,isVegetarian:false,preparationTime:3,image:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=85'},
  {name:'Veg Puff',description:'Flaky golden puff with a spiced vegetable filling',category:'Snacks',price:20,isVegetarian:true,preparationTime:3,image:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=85'},
  {name:'Biscuit Small',description:'A small pack of crunchy biscuits',category:'Snacks',price:10,isVegetarian:true,preparationTime:1,image:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700&q=85'},
  {name:'Biscuit Medium',description:'A shareable pack of crunchy biscuits',category:'Snacks',price:20,isVegetarian:true,preparationTime:1,image:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700&q=85'},
  {name:'Veg Sandwich',description:'Toasted sandwich with fresh vegetables and chutney',category:'Fast Food',price:50,isVegetarian:true,preparationTime:8,image:'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700&q=85'},
  {name:'Masala Dosa',description:'Crisp golden dosa, potato masala & coconut chutney',category:'Breakfast',price:55,isVegetarian:true,preparationTime:10,image:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700&q=85'},
  {name:'Paneer Kathi Roll',description:'Tandoori paneer, crunchy onions & mint chutney',category:'Fast Food',price:90,isVegetarian:true,preparationTime:12,image:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=85'},
  {name:'South Indian Meals',description:'A comforting plate of the day’s fresh favourites',category:'Meals',price:110,isVegetarian:true,preparationTime:15,image:'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&q=85'},
  {name:'Filter Coffee',description:'Freshly brewed, rich and beautifully frothy',category:'Beverages',price:30,isVegetarian:true,preparationTime:4,image:'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=700&q=85'},
  {name:'Chilli Cheese Toast',description:'Toasted sourdough with cheese, chilli and herbs',category:'Snacks',price:65,isVegetarian:true,preparationTime:8,image:'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700&q=85'},
  {name:'Classic Veg Burger',description:'House veggie patty, lettuce, tomato & house sauce',category:'Fast Food',price:85,isVegetarian:true,preparationTime:12,image:'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=700&q=85'}
];

export async function seedMenu(){for(const item of initialMenu)await FoodItem.updateOne({name:item.name},{$setOnInsert:{...item,stockQuantity:40,isAvailable:true}},{upsert:true})}

export async function ensureLocalData(){
  await seedMenu();
  const email=(process.env.LOCAL_STAFF_EMAIL||'staff@dbit.local').trim().toLowerCase();
  const fullName=process.env.LOCAL_STAFF_NAME||'Canteen Staff';
  await User.updateOne({email},{$setOnInsert:{email,fullName,role:'canteen_staff',isVerified:true}},{upsert:true});
  console.log(`Local demo staff account: ${email} (request an OTP on /staff; it will print here in development).`);
}
