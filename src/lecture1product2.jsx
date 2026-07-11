import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux-toolkit/slice";
import {fetchProduct} from './redux-toolkit/productSlice'
import { useEffect } from "react";

const Lecture1product2=()=>{
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(fetchProduct());
    },[])

    const cartselector = useSelector((state) => state.cart.items)


    const productSelector = useSelector((state)=>state.products.items)
    
    return(
        <div className="grid">
            {
                productSelector.length && productSelector.map((items)=>(
                    <div key={items.id} className="card">
                        <img src={items.thumbnail} alt="fv" />
                        <div className="content">
                            <div className="title">{items.title}</div>
                            <div className="brand">{items.brand}</div>
                            <div className="price">{items.price}</div>
                            <div className="rating">{items.rating}</div>
                            {
                                cartselector.find(cartItem => cartItem.id === items.id)?
                                    <button onClick={()=>dispatch(removeItem(items))} className="btn btn-remove">Remove from cart</button>:
                                    <button onClick={()=>dispatch(addItem(items))} className="btn">Add to cart</button>

                                // Now what will happen because of this is that If the item is already there in the card the button will get remove forom cart And won't
                                // be added to the cart 
                                // but it will give  us the option that if we want to remove it 
                            }
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default Lecture1product2