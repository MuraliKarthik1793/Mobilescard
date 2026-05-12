import './App.css';
function App() {
  let products = [
  {
    id: 1,
    name: "iPhone 15",
    price: "Rs.79999",
    rating: 4.8,
    img: "https://inspireonline.in/cdn/shop/files/iPhone_15_Pro_Max_Blue_Titanium_PDP_Image_Position-1__en-IN_2221c52a-0666-4127-ba19-98f9d3c54067.jpg?v=1694759273&width=1445"
  },
  {
    id: 2,
    name: "Samsung S24",
    price: "Rs.74999",
    rating: 4.7,
    img: "https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/303853_0_xrcscr.png"
  },
  {
    id: 3,
    name: "OnePlus 12",
    price: "Rs.64999",
    rating: 4.6,
    img: "https://image01-in.oneplus.net/media/202407/04/41900be750fcc2707894c7eb516d1ce8.png"
  },
  {
    id: 4,
    name: "Realme GT",
    price: "Rs.32999",
    rating: 4.4,
    img: "https://sell.gameloot.in/wp-content/uploads/sites/4/2023/07/Realme-GT-5G-8GB-RAM-128GB-Storage.jpg"
  },
  {
    id: 5,
    name: "Redmi Note 13",
    price: "Rs.21999",
    rating: 4.3,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDUfCSvwf9SyF30YBvG63baTn4mfj8uCUADA&s"
  },
  {
    id: 6,
    name: "Vivo X100",
    price: "Rs.55999",
    rating: 4.5,
    img: "https://m.media-amazon.com/images/I/51D7bicj2gL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    id: 7,
    name: "Oppo Reno 11",
    price: "Rs.38999",
    rating: 4.2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUA-JG2miVVn7dcsotE1saQMzh2VZKtypKIw&s"
  },
  {
    id: 8,
    name: "Nothing Phone 2",
    price: "Rs.45999",
    rating: 4.6,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMkBR-h2NJwSgCEgHkjoymihdQN0LbVm7tyA&s"
  },
  {
    id: 9,
    name: "Pixel 8",
    price: "Rs.68999",
    rating: 4.8,
    img: "https://rukminim2.flixcart.com/image/480/640/xif0q/mobile/y/b/u/-original-imahegqhnkvkgkkj.jpeg?q=90"
  },
  {
    id: 10,
    name: "Moto Edge 50",
    price: "Rs.34999",
    rating: 4.3,
    img: "https://cdn.getminto.com/mobiles/Motorola/Edge-50.jpg"
  },
  {
    id: 11,
    name: "Asus ROG Phone",
    price: "Rs.89999",
    rating: 4.7,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-WEG-GWF5IayStMvbbR959rChN2_w44hA6Q&s"
  },
  {
    id: 12,
    name: "iQOO Neo 9",
    price: "Rs.37999",
    rating: 4.5,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrAK0DbBGvrP5GO4GkboDiRbgtL_P5c6CLUw&s"
  },
  {
    id: 13,
    name: "Poco X6 Pro",
    price: "Rs.27999",
    rating: 4.4,
    img: "https://indiagadgetz.com/cdn/shop/files/MPH2988H_1200x1200.jpg?v=1725050546"
  },
  {
    id: 14,
    name: "Nokia G42",
    price: "Rs.18999",
    rating: 4.1,
    img: "https://cdn.beebom.com/mobile/nokia-g42-5g2.png"
  },
  {
    id: 15,
    name: "Infinix Zero Ultra",
    price: "Rs.29999",
    rating: 4.2,
    img: "https://gpcdn.ams3.cdn.digitaloceanspaces.com/deals/infinix-zero.jpg"
  },
  {
    id: 16,
    name: "Tecno Camon 20",
    price: "Rs.24999",
    rating: 4.0,
    img: "https://cellbay.in/wp-content/uploads/2023/07/Tecno-Camon-20-Serenity-Blue-256gb-8gb-Ram-Front-Back-View.png"
  },
  {
    id: 17,
    name: "Lava Blaze",
    price: "Rs.15999",
    rating: 3.9,
    img: "https://m.media-amazon.com/images/I/61Y0Kr5tx8L.jpg"
  },
  {
    id: 18,
    name: "Sony Xperia 1",
    price: "Rs.94999",
    rating: 4.6,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgshjPnOzid9W3bCLUsc0UUw7V9oqBvsHG_w&s"
  },
  {
    id: 19,
    name: "Huawei P60",
    price: "Rs.69999",
    rating: 4.5,
    img: "https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/admin-image/phones/p60-art/azure-blue.png  "
  },
  {
    id: 20,
    name: "Honor Magic 6",
    price: "Rs.59999",
    rating: 4.4,
    img: "https://www.assuredzone.com/it/wp-content/uploads/sites/8/2024/01/Honor-Magic-6.jpg"
  }
];
   
      let result=products.map((item)=>{
          return(
            <div className="cards" key={item.id}>
              <img src={item.img} alt="" className='image'/>
              <h2>{item.name}</h2>
              <h3>{item.price}</h3>
              <h5>{item.rating}</h5>
              <button className='btn'>Buy Now</button>
            </div>
          )
      });


  return (
    <div>
          <div className='container'>
              {result}
          </div>
    </div>
  )
}


export default App



