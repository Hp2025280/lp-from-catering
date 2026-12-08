import { CallButton } from '@/components/catering-interactions'

const menu = [
  {
    category: 'Beans & soups',
    items: ['Feijoada — black bean stew with pork', 'Beans', 'Tutu — beans with flour, bacon & sausage', 'Feijão tropeiro — beans, collard greens & pork', 'Creamed corn', 'Soups — caldo verde, caldo pinto, cassava, tomato, vegetables, canjiquinha or beans'],
  },
  {
    category: 'Meats & seafood',
    items: ['Beef stew', 'Roasted hump steak', 'Roasted brisket', 'Beef with Madeira sauce', 'Beef stroganoff', 'Stuffed ground beef roll', 'Steak rolls', 'Top sirloin steak', 'Baked beef ribs', 'Beef shepherd’s pie', 'Stuffed pork loin', 'Roast pork leg', 'Pork ribs with BBQ sauce', 'Fried pork belly', 'Turkey with cassava flour', 'Moqueca — fish & shrimp stew with pirão', 'Shrimp bobó with cassava purée', 'Fried fish', 'Codfish with cream', 'Codfish stew with potatoes', 'Chicken stroganoff', 'Chicken shepherd’s pie', 'Chicken pancakes', 'Chicken fricassée', 'Chicken Marsala', 'Boneless chicken', 'Chicken stew', 'Chicken wrapped in bacon & cream cheese', 'Chicken wrapped in bacon', 'Garlic fried chicken bites', 'Breaded beef', 'Beef parmigiana', 'Breaded chicken', 'Chicken parmigiana', 'Pork or chicken sausage'],
  },
  {
    category: 'Sides & more',
    items: ['White rice', 'Beef rice', 'Baked rice', 'Toasted cassava flour', 'Cornmeal farofa with bacon', 'Egg farofa', 'Meat farofa', 'Mashed potatoes', 'Cheesy mashed potatoes', 'Potato gratin', 'Fried cassava, French fries or fried plantains', 'Cheese & assorted cold cuts'],
  },
  {
    category: 'Pasta & savory pies',
    items: ['Lasagna — chicken, ham & cheese, or beef', 'Chicken pot pie', 'Chicken or beef pie', 'Bread pie', 'Pasta with tomato sauce', 'Chicken Alfredo pasta'],
  },
  {
    category: 'Desserts',
    items: ['Flan', 'Chocolate flan', 'Coconut flan', 'Chocolate, Oreo or dulce de leche pavé', 'Strawberry, pineapple or coconut pavé', 'Cake', 'Brigadeiro cake', 'Coconut chocolate cake', 'Four milk cake', 'Strawberry cheesecake', 'Rice pudding or corn pudding', 'Chocolate mousse', 'Passion fruit mousse', 'Passion fruit mousse with brigadeiro'],
  },
]

export function ChristmasMenu() {
  return (
    <section className="christmas-menu section" id="catering-menu">
      <div className="wrap">
        <div className="menu-heading" data-track-view="view_catering_menu">
          <div><p className="eyebrow">Brazilian favorites</p><h2>Christmas <em>menu.</em></h2></div>
          <p>Choose a category to explore the dishes. Call for pricing and availability.</p>
        </div>
        <div className="holiday-details">
          <div><strong>Groups of 10+</strong><span>Catering dishes for at least 10 people.</span></div>
          <div><strong>Holiday timing</strong><span>Flyer: order by December 21, delivery December 24. Call to confirm this season.</span></div>
          <div><strong>Pricing & availability</strong><span>Call our team for current details.</span></div>
        </div>
        <div className="menu-list" aria-label="Christmas catering menu categories">
          {menu.map(({ category, items }) => (
            <details key={category} className="menu-category">
              <summary><span>{category}</span><span className="menu-count">{items.length} options <span aria-hidden="true">+</span></span></summary>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </details>
          ))}
        </div>
        <div className="menu-bottom"><p>Have a question or need help choosing? We&apos;re happy to talk through the options with you.</p><CallButton section="christmas_menu" label="Call about catering" /></div>
      </div>
    </section>
  )
}
