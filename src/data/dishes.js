const dishes = {
  Burgers: [
    {
      name: "Classic Cheeseburger",
      description:
        "Juicy beef patty topped with melted cheese, lettuce, tomato, and pickles on a toasted bun.",
      price: 9.99,
      imgSrc:
        "https://images.pexels.com/photos/16014750/pexels-photo-16014750/free-photo-of-close-up-of-cheeseburger-and-coca-cola-can.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Bacon BBQ Burger",
      description:
        "Grilled beef patty topped with crispy bacon, tangy BBQ sauce, and onion rings on a brioche bun.",
      price: 11.99,
      imgSrc:
        "https://images.pexels.com/photos/2983099/pexels-photo-2983099.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Mushroom Swiss Burger",
      description:
        "Beef patty topped with sautéed mushrooms, melted Swiss cheese, lettuce, and mayo on a sesame seed bun.",
      price: 10.99,
      imgSrc:
        "https://images.pexels.com/photos/5474630/pexels-photo-5474630.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Veggie Burger",
      description:
        "Plant-based patty with lettuce, tomato, onion, and special sauce on a whole grain bun.",
      price: 9.49,
      imgSrc:
        "https://images.pexels.com/photos/1624473/pexels-photo-1624473.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Spicy Jalapeno Burger",
      description:
        "Beef patty with jalapeno peppers, pepper jack cheese, lettuce, and chipotle mayo on a jalapeno bun.",
      price: 10.99,
      imgSrc:
        "https://images.pexels.com/photos/6488939/pexels-photo-6488939.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Avocado Turkey Burger",
      description:
        "Grilled turkey patty topped with sliced avocado, Swiss cheese, lettuce, and herb mayo on a wheat bun.",
      price: 10.99,
      imgSrc:
        "https://images.pexels.com/photos/14911455/pexels-photo-14911455.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Blue Cheese Burger",
      description:
        "Beef patty with crumbled blue cheese, caramelized onions, arugula, and balsamic glaze on a pretzel bun.",
      price: 11.49,
      imgSrc:
        "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Hawaiian Burger",
      description:
        "Grilled beef patty topped with grilled pineapple, teriyaki sauce, Swiss cheese, and lettuce on a Hawaiian bun.",
      price: 11.49,
      imgSrc:
        "https://images.pexels.com/photos/17035140/pexels-photo-17035140/free-photo-of-photo-of-a-burger-with-carrot-salad-on-a-vintage-plate.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "BBQ Chicken Burger",
      description:
        "Grilled chicken breast smothered in BBQ sauce, topped with cheddar cheese, lettuce, and crispy onions on a ciabatta bun.",
      price: 10.99,
      imgSrc:
        "https://images.pexels.com/photos/3764353/pexels-photo-3764353.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Portobello Mushroom Burger",
      description:
        "Grilled portobello mushroom cap with roasted red peppers, provolone cheese, arugula, and garlic aioli on a ciabatta bun.",
      price: 9.99,
      imgSrc:
        "https://images.pexels.com/photos/16013227/pexels-photo-16013227/free-photo-of-burger-with-onion-on-hand.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
  ],
  Appetizers: [
    {
      name: "Bruschetta",
      description:
        "Toasted bread topped with diced tomatoes, garlic, basil, and olive oil.",
      price: 8.99,
      imgSrc:
        "https://images.pexels.com/photos/5638331/pexels-photo-5638331.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Chicken Wings",
      description:
        "Crispy chicken wings tossed in a choice of sauce (BBQ, Buffalo, or Teriyaki).",
      price: 10.99,
      imgSrc:
        "https://images.pexels.com/photos/6941026/pexels-photo-6941026.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Spinach and Artichoke Dip",
      description:
        "Creamy dip made with spinach, artichoke hearts, and melted cheese, served with tortilla chips.",
      price: 7.99,
      imgSrc:
        "https://images.pexels.com/photos/4198024/pexels-photo-4198024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Mozzarella Sticks",
      description:
        "Breaded and deep-fried mozzarella cheese sticks, served with marinara sauce.",
      price: 6.99,
      imgSrc:
        "https://images.pexels.com/photos/5639378/pexels-photo-5639378.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Nachos Supreme",
      description:
        "Tortilla chips topped with melted cheese, seasoned ground beef, salsa, sour cream, guacamole, and jalapenos.",
      price: 9.99,
      imgSrc:
        "https://images.pexels.com/photos/7613427/pexels-photo-7613427.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Spring Rolls",
      description:
        "Crispy rolls filled with vegetables, chicken, and spices, served with a sweet chili dipping sauce.",
      price: 5.99,
      imgSrc:
        "https://images.pexels.com/photos/6129129/pexels-photo-6129129.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Shrimp Cocktail",
      description:
        "Chilled shrimp served with a tangy cocktail sauce and lemon wedges.",
      price: 12.99,
      imgSrc:
        "https://images.pexels.com/photos/16043262/pexels-photo-16043262/free-photo-of-drink-on-bar-counter.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1s",
    },
    {
      name: "Caprese Skewers",
      description:
        "Skewers with cherry tomatoes, fresh mozzarella balls, and basil leaves, drizzled with balsamic glaze.",
      price: 8.99,
      imgSrc:
        "https://images.pexels.com/photos/6419720/pexels-photo-6419720.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Onion Rings",
      description:
        "Beer-battered onion rings fried until golden brown, served with a dipping sauce.",
      price: 6.99,
      imgSrc:
        "https://images.pexels.com/photos/8880738/pexels-photo-8880738.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Stuffed Mushrooms",
      description:
        "Mushroom caps filled with a savory mixture of breadcrumbs, herbs, and cheese, baked to perfection.",
      price: 7.99,
      imgSrc:
        "https://images.pexels.com/photos/248428/pexels-photo-248428.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
  ],
  seafood: [
    {
      name: "Grilled Salmon",
      description: "Freshly grilled salmon fillet with a lemon-butter sauce.",
      price: 16.99,
      imgSrc:
        "https://images.pexels.com/photos/11267161/pexels-photo-11267161.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Shrimp Scampi",
      description:
        "Juicy shrimp cooked in garlic, butter, and white wine sauce, served with pasta.",
      price: 14.99,
      imgSrc:
        "https://images.pexels.com/photos/8697539/pexels-photo-8697539.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Lobster Bisque",
      description:
        "Creamy soup made with tender chunks of lobster meat and aromatic spices.",
      price: 12.99,

      imgSrc:
        "https://images.pexels.com/photos/5490142/pexels-photo-5490142.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Fish Tacos",
      description:
        "Soft tortillas filled with crispy fish, shredded cabbage, salsa, and avocado crema.",
      price: 11.99,
      imgSrc:
        "https://images.pexels.com/photos/16064365/pexels-photo-16064365/free-photo-of-salmon-on-plate.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Crab Cakes",
      description:
        "Golden brown crab cakes made with lump crab meat and a savory blend of spices.",
      price: 13.99,
      imgSrc:
        "https://images.pexels.com/photos/16025873/pexels-photo-16025873/free-photo-of-pancakes-on-the-plate.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Grilled Shrimp Skewers",
      description:
        "Marinated shrimp skewers grilled to perfection, served with a tangy dipping sauce.",
      price: 15.99,
      imgSrc:
        "https://images.pexels.com/photos/6419749/pexels-photo-6419749.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Clam Chowder",
      description:
        "Creamy soup made with clams, potatoes, onions, and herbs, served with crusty bread.",
      price: 10.99,
      imgSrc:
        "https://images.pexels.com/photos/8112244/pexels-photo-8112244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Seared Scallops",
      description:
        "Perfectly seared scallops with a buttery caramelized crust, served with a citrus sauce.",
      price: 18.99,
      imgSrc:
        "https://images.pexels.com/photos/11100906/pexels-photo-11100906.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Stuffed Crab Shells",
      description:
        "Crab shells filled with a creamy mixture of crab meat, breadcrumbs, and seasonings.",
      price: 13.99,
      imgSrc:
        "https://images.pexels.com/photos/775863/pexels-photo-775863.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Grilled Swordfish",
      description:
        "Flavorful swordfish steak marinated in herbs and grilled to perfection.",
      price: 17.99,
      imgSrc:
        "https://images.pexels.com/photos/2983099/pexels-photo-2983099.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
  ],
  Pizzas: [
    {
      name: "Margherita Pizza",
      description:
        "Classic pizza with tomato sauce, mozzarella cheese, and fresh basil leaves.",
      price: 10.99,
      imgSrc:
        "https://images.pexels.com/photos/7474114/pexels-photo-7474114.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Pepperoni Pizza",
      description:
        "Traditional pizza topped with pepperoni slices and melted cheese.",
      price: 12.99,
      imgSrc:
        "https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Vegetarian Pizza",
      description:
        "Pizza loaded with a variety of fresh vegetables and melted cheese.",
      price: 11.99,
      imgSrc:
        "https://images.pexels.com/photos/162744/tomatoes-tomato-quiche-red-yellow-162744.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "BBQ Chicken Pizza",
      description:
        "Pizza topped with BBQ sauce, grilled chicken, red onions, and mozzarella cheese.",
      price: 13.99,
      imgSrc:
        "https://images.pexels.com/photos/12365244/pexels-photo-12365244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Mushroom Pizza",
      description: "Pizza loaded with savory mushrooms, cheese, and herbs.",
      price: 11.99,
      imgSrc:
        "https://images.pexels.com/photos/1435900/pexels-photo-1435900.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Hawaiian Pizza",
      description:
        "Pizza topped with ham, pineapple chunks, and mozzarella cheese.",
      price: 12.99,
      imgSrc:
        "https://images.pexels.com/photos/16994473/pexels-photo-16994473/free-photo-of-person-pouring-olive-oil-on-a-pizza.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Meat Lover's Pizza",
      description:
        "Pizza loaded with a variety of meats such as pepperoni, sausage, bacon, and ham.",
      price: 13.99,
      imgSrc:
        "https://images.pexels.com/photos/2762942/pexels-photo-2762942.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Four Cheese Pizza",
      description:
        "Pizza topped with a blend of four cheeses, such as mozzarella, cheddar, Parmesan, and feta.",
      price: 11.99,
      imgSrc:
        "https://images.pexels.com/photos/16015035/pexels-photo-16015035/free-photo-of-preparing-a-pizza.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Spinach and Feta Pizza",
      description:
        "Pizza topped with fresh spinach, tangy feta cheese, and sliced black olives.",
      price: 12.99,
      imgSrc:
        "https://images.pexels.com/photos/7813568/pexels-photo-7813568.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      name: "Buffalo Chicken Pizza",
      description:
        "Pizza topped with spicy buffalo chicken, ranch dressing, and melted cheese.",
      price: 13.99,
      imgSrc:
        "https://images.pexels.com/photos/4394612/pexels-photo-4394612.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
  ],
};

export default dishes;
