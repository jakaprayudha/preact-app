import { useState } from "preact/hooks"
import "./style.css"

const products = [
  { id:1, name:"Laptop", price:12000000 },
  { id:2, name:"Mouse Gaming", price:250000 },
  { id:3, name:"Keyboard Mechanical", price:750000 },
  { id:4, name:"Monitor 24 inch", price:3200000 },
  { id:5, name:"Headset", price:500000 },
  { id:6, name:"Webcam", price:800000 },
]

export function Home(){

  const [cart,setCart] = useState([])
  const [search,setSearch] = useState("")

  function add(product){

    const exist = cart.find(i => i.id === product.id)

    if(exist){

      setCart(cart.map(i =>
        i.id === product.id
        ? { ...i, qty:i.qty+1 }
        : i
      ))

    }else{

      setCart([...cart,{...product,qty:1}])

    }

  }

  function plus(id){

    setCart(cart.map(i =>
      i.id === id ? { ...i, qty:i.qty+1 } : i
    ))

  }

  function minus(id){

    setCart(
      cart
      .map(i =>
        i.id === id ? { ...i, qty:i.qty-1 } : i
      )
      .filter(i => i.qty > 0)
    )

  }

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const total = cart.reduce((t,i)=> t + (i.price*i.qty),0)

  return(

    <div class="container">

      <div class="catalog">

        <input
          class="search"
          placeholder="Search product..."
          onInput={e=>setSearch(e.target.value)}
        />

        <div class="product-grid">

          {filtered.map(p => (

            <div class="product">

              <h3>{p.name}</h3>

              <p>Rp {p.price.toLocaleString()}</p>

              <button onClick={()=>add(p)}>
                Add
              </button>

            </div>

          ))}

        </div>

      </div>


      <div class="cart">

        <h2>Cart</h2>

        {cart.map(i => (

          <div class="cart-item">

            <div>

              <b>{i.name}</b>

              <p>
                Rp {(i.price*i.qty).toLocaleString()}
              </p>

            </div>

            <div class="qty">

              <button onClick={()=>minus(i.id)}>-</button>

              <span>{i.qty}</span>

              <button onClick={()=>plus(i.id)}>+</button>

            </div>

          </div>

        ))}

        <hr/>

        <h3>Total</h3>

        <p class="total">
          Rp {total.toLocaleString()}
        </p>

        <button class="checkout">
          Bayar
        </button>

      </div>

    </div>

  )

}
