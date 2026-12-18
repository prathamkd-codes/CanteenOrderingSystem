import {FoodItem,User} from './models.js';

export const initialMenu=[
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
