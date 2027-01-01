import { Fragment } from 'react'
import FurtherReading from './FurtherReading.jsx'

const countries = [
  {
    icon: '🥬',
    country: 'Kenya',
    foods: [
      {
        name: 'Sukuma wiki (kale / collards)',
        description: 'Provides vitamins A, C and K, calcium and fibre. Often sautéed with onions and tomatoes and served with ugali.',
      },
      {
        name: 'Terere or mchicha (amaranth leaves)',
        description: 'A fast-growing leafy green that provides vitamins A and C, calcium and iron. Cooked much like sukuma wiki.',
      },
      {
        name: 'Githeri (maize and beans)',
        description: 'Maize and beans boiled together. Their proteins complement each other, and the dish can be high in fibre.',
      },
      {
        name: 'Orange-fleshed sweet potatoes',
        description: 'Rich in beta-carotene, which the body turns into vitamin A; white-fleshed types generally contain much less. Eaten boiled or steamed.',
      },
    ],
  },
  {
    icon: '🫓',
    country: 'Ethiopia',
    foods: [
      {
        name: 'Teff (injera flatbread)',
        description: 'A tiny whole grain that provides fibre, iron and magnesium. Its flour is fermented into injera, the spongy flatbread, sometimes mixed with other grains.',
      },
      {
        name: 'Misir wot (red lentil stew)',
        description: 'Red lentils simmered with onions and berbere spice. The lentils provide plant protein, fibre, folate and iron.',
      },
      {
        name: 'Shiro (chickpea stew)',
        description: 'Ground chickpeas simmered into a smooth, spiced stew. A plant-protein staple, especially on fasting days.',
      },
      {
        name: 'Atkilt wot (cabbage and carrots)',
        description: 'Cabbage, carrots and potatoes gently cooked with turmeric, onion and garlic. Carrots add beta-carotene and cabbage adds vitamin C.',
      },
    ],
  },
  {
    icon: '🫒',
    country: 'Greece',
    foods: [
      {
        name: 'Extra-virgin olive oil',
        description: 'The main fat in Greek cooking, used for cooking and for dressing salads, greens and beans. Mostly monounsaturated fat, with natural polyphenols.',
      },
      {
        name: 'Fasolada and fakes (bean and lentil soups)',
        description: 'Hearty soups of white beans (fasolada) or lentils (fakes) with tomato, herbs and olive oil. The pulses provide fibre and plant protein.',
      },
      {
        name: 'Horta (boiled greens)',
        description: "Greens such as amaranth (vlita) or dandelion, boiled and dressed with olive oil and lemon. They provide vitamin A, and dandelion greens are rich in vitamin K; lemon's vitamin C can help the body absorb plant iron.",
      },
      {
        name: 'Tomatoes',
        description: 'Eaten fresh in horiatiki (village salad) or cooked into sauces. They provide vitamin C and lycopene; cooking tomatoes with oil can help the body absorb lycopene.',
      },
    ],
  },
  {
    icon: '🍛',
    country: 'India',
    foods: [
      {
        name: 'Dal (lentils and split pulses)',
        description: 'Lentils, pigeon peas or mung beans cooked with turmeric and spices and eaten with rice or roti. The pulses provide plant protein, fibre and folate.',
      },
      {
        name: 'Ragi (finger millet)',
        description: 'A hardy, drought-tolerant grain, called wimbi in Kiswahili. Whole ragi flour is unusually rich in calcium for a cereal, and high in fibre. Made into porridge, roti or ragi mudde (balls similar to ugali).',
      },
      {
        name: 'Drumstick (moringa)',
        description: 'A fast-growing tree whose leaves provide vitamins A and C, calcium and iron. The long pods are cooked in sambar, a lentil and vegetable stew.',
      },
      {
        name: 'Amla (Indian gooseberry)',
        description: 'A sour fruit that is very high in vitamin C when fresh. Eaten raw with a pinch of salt, or made into pickles and chutneys.',
      },
    ],
  },
  {
    icon: '🍱',
    country: 'Japan',
    foods: [
      {
        name: 'Edamame (young soybeans)',
        description: 'Boiled in the pod and lightly salted; the beans are squeezed out to eat. A complete plant protein, rich in folate and a good source of fibre.',
      },
      {
        name: 'Tofu (soybean curd)',
        description: 'Eaten in miso soup, chilled with toppings or simmered in hot pots. A good source of protein; some tofu set with calcium salts is also high in calcium, so check the label.',
      },
      {
        name: 'Daikon (white radish)',
        description: 'Eaten raw, grated, simmered or pickled. The root is low in calories with some vitamin C; the leafy tops are edible and richer in calcium and vitamin C.',
      },
      {
        name: 'Komatsuna (Japanese mustard spinach)',
        description: 'A quick-growing leafy green that provides calcium, vitamin C and vitamin A. Stir-fried or added to miso soup.',
      },
    ],
  },
  {
    icon: '🌮',
    country: 'Mexico',
    foods: [
      {
        name: 'Maize tortillas',
        description: 'The maize is cooked and soaked in limewater (food-grade calcium hydroxide), then rinsed and ground into masa dough. This process, nixtamalization, makes more of its niacin (vitamin B3) available to the body and adds calcium.',
      },
      {
        name: 'Black beans (frijoles negros)',
        description: 'Simmered with onion and garlic or added to soups. High in fibre, with plant protein, folate and magnesium.',
      },
      {
        name: 'Squash and pepitas (pumpkin seeds)',
        description: 'Grown with maize and beans in the traditional milpa. Orange squash flesh supplies beta-carotene; the seeds add protein, magnesium and zinc.',
      },
      {
        name: 'Avocado',
        description: 'Rich in monounsaturated fat and fibre, with potassium and folate. Mashed into guacamole or sliced onto tacos and soups.',
      },
    ],
  },
]

function HealthyFood() {
  return (
    <section id="healthy-food" className="section section-alt">
      <div className="container">
        <h2>Healthy Foods by Country</h2>
        <p className="section-intro">Traditional diets around the world are built on whole foods such as leafy greens, pulses, grains and vegetables, and many of them grow well on a small organic farm. Here are healthy favourites from six countries, what makes them nutritious and how they are eaten.</p>
        <div className="cards cards-wide">
          {countries.map(({ icon, country, foods }) => (
            <article className="card" key={country}>
              <div className="card-icon" aria-hidden="true">{icon}</div>
              <h3>{country}</h3>
              <dl className="food-list">
                {foods.map(({ name, description }) => (
                  <Fragment key={name}>
                    <dt>{name}</dt>
                    <dd>{description}</dd>
                  </Fragment>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="section-note">Nutrition notes are general information, not medical advice. Nutrient levels vary with variety, growing conditions, processing, cooking and portion size. Boil dried beans thoroughly before eating. If you have a food allergy (soy is a common one) or take warfarin, which is affected by vitamin K in leafy greens, ask a health professional for advice.</p>
        <FurtherReading
          links={[
            ['FAO: food-based dietary guidelines', 'https://www.fao.org/nutrition/education/food-based-dietary-guidelines/en/'],
          ]}
          note="Follow the dietary guidelines for your own country."
        />
      </div>
    </section>
  )
}

export default HealthyFood
