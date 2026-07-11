import { createSlice } from "@reduxjs/toolkit"


const initialState = {  // initial value of the state 
    items: localStorage.getItem('cart')?JSON.parse(localStorage.getItem('cart')):[] 
    // What's happening over here is that I am checking if there is some data Along with some key like card so if there's a key name card is there any data for it
    // If no then Set item as null and if yes then Take item as that
}

const addToCart = createSlice({
    name: 'cart',  //  name of the slice 
    initialState, // initial value of the state 
    reducers: {
        addItem:(state,action) =>{  // reducer with the help of which we are updating the state and then later that state is stored
            // this reducer has two parameters one is the state and the other one is the action 

            // state.value+=1;

            state.items.push(action.payload)
            // And now because of this The items which now has become a array Gets updated Because of the actions payload

            localStorage.setItem('cart',JSON.stringify(state.items));
            // there could be anyother name then cart 
            // so What was happening till now is If we add the item to the card It was getting added But when we refreshed the Screen or link It was getting removed
            // So for the data to be there or to persist there we need to use local storage Like above And we just can't add data Randomly we need to stringify it 
            // Means we can just Jason data or any object data In the local storage we need to stringify it

            // Over here card is the key And among with that key we Adding the data or the Data in the stingy form Which is state item
        },
        removeItem:(state,action) =>{
            const cartData = state.items.filter(items => items.id != action.payload.id)
            state.items = cartData
            localStorage.setItem('cart',JSON.stringify(cartData))
        },
        clearAllItem:(state) =>{
            state.items = [];
        }
    }
})

export const {addItem,removeItem,clearAllItem} = addToCart.actions;
export default addToCart.reducer


// initialState contains the starting value of the slice's state.

// name is the name of the slice (cart). Redux Toolkit uses this name to generate action types like cart/addItem.

// reducers contains functions that update the state. In this example, addItem increases state.value by 1.

// When dispatch(addItem()) is called, Redux Toolkit creates an action with the type cart/addItem, finds the matching reducer,
// executes it, updates the state, and then updates the store. 