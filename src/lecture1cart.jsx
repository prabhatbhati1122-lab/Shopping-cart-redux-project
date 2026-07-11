import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { clearAllItem, removeItem } from "./redux-toolkit/slice";
import { useNavigate } from "react-router-dom";

function Lecture1cart() {
    const cartSelector = useSelector((state) => state.cart.items)
    // Reads the current cart items from the Redux store.
    // This is read-only. To update it, we must dispatch an action.

    const [cartItems,setCartItems] = useState(cartSelector);
    // Creates a local React state initialized with the cart items from Redux.
    // Changes made using setCartItems affect only this component, not the Redux store.

    const dispatch = useDispatch();

    useEffect(()=>{
        setCartItems(cartSelector)
    },[cartSelector])

    const navigate = useNavigate()


    // this is related to the below function 
    // Called whenever the user changes the quantity input.
    // id tells us which product is being updated.
    // q is the quantity entered by the user.
    const manageQuantity =(id,q) =>{
        let quantity = parseInt(q)>1?parseInt(q):1; // bcs the quantity q which is coming is in the string form and it need to be in the int 


        // map() loops through every product in the cart.
        // It creates a brand new array without modifying the original array.
        const cartTempItems = cartSelector.map((item) => {
            return item.id === id?  // Check whether the current item is the one whose quantity was changed.
            {...item,quantity}:item
            // ...item copies all properties of the current product
            // (id, title, price, brand, thumbnail, etc.).
            // Then quantity replaces the old quantity with the new one.
            // If this is not the selected product,
            // return it unchanged.
        })

        setCartItems(cartTempItems)
    }

    const handlePlaceOrder =()=>{
        localStorage.clear();
        dispatch(clearAllItem());
        alert("Order Placed")
        navigate("/")
    }

    return(
        <div className="cart-container">
            <div className="cart-header">
                <h2>Your Cart Items</h2>
                <span>{cartItems.length} items</span>
            </div>

            {
                cartItems.length>0?cartItems.map((item)=>(
                    <div key={item.id} className="cart-item">
                        <div className="item-info">
                            <img src={item.thumbnail} alt="fv" />
                            <div className="item-details">
                                <h4>{item.title}</h4>
                                <p>{item.brand}</p>
                            </div>
                        </div>
                        <div className="item-actions">
                            <div style={{display: "flex"}}>
                                <input type="number" onChange=
                                {(event)=>manageQuantity(item.id,event.target.value)} value={item.quantity?item.quantity:1}
                                placeholder="enter quantity" style={{margin: '15px'}}/>
                                <div>
                                    <span className="price">${(item.quantity?item.price*item.quantity:item.price).toFixed(2)}</span>
                                    <button onClick={()=>dispatch(removeItem(item))} className="btn-remove">Remove</button>
                                    {/* Whenever click on the button remove And on click it will use a reducer Remove item And that reducer when being used Redux toolkit
                                    Will create an Action And in that action the item will be Used as a payload */}
                                </div>
                            </div>
                        </div>
                    </div>
                ))
                :null
            }

            <div className="cart-footer">
                Total : ${(cartItems.reduce((sum,item) =>item.quantity?sum+item.price*item.quantity:sum+item.price,0)).toFixed(2)}
                {/* reduce() loops through every cart item
                and calculates the grand total of the cart. */}
            </div>

            <button onClick={handlePlaceOrder} className="btn">Place Order</button>

        </div>
    )
}

export default Lecture1cart