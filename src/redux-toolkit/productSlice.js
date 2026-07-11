import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
// Whenever you want the API call to be part of your Redux state management, you typically use middleware like Redux Thunk.
// because the api works as a asynchronous code so for that we use a middleware

export const fetchProduct = createAsyncThunk("products",async () =>{
    const resp = await fetch('https://dummyjson.com/products');
    const jsonResp = await resp.json();
    return jsonResp.products
    //Whatever you return here becomes action.payload
})

const initialState = {
    items: [],
    status: undefined,
    error: null
}

const productsSlices = createSlice({
    name: 'productSlice',
    initialState,
    extraReducers:(builder)=>{  // the data will come in this builder 
        builder.addCase(fetchProduct.fulfilled,(state,action)=>{
            state.status = 'succeeded',
            state.items = action.payload
        })
    }
    // we use extraReducers when we need async operation or we call the async operation directly form the ui
    // think of it as "This slice is listening to actions created somewhere else."
})

export default productsSlices.reducer

// First, I create an async thunk using createAsyncThunk(). This thunk performs the API call. Since the API is asynchronous, it uses async and await. 
// After fetching the data, I return jsonResp.products. Redux Toolkit automatically places this returned value into action.payload and also generates 
// three actions: pending, fulfilled, and rejected.

// Then I define the initial state with items, status, and error.

// Next, I create a slice named "productSlice" and pass the initial state.
// Since the async thunk was created outside the slice, I handle it inside extraReducers. Using builder.addCase(fetchProduct.fulfilled, ...), 
// I tell Redux Toolkit that when the API call succeeds, this reducer should run. Inside it, I set state.status = "succeeded" and store the fetched products in state.
// items using action.payload.

// Finally, I export the reducer so it can be added to the Redux store.



// builder is a helper object provided by Redux Toolkit inside extraReducers. It lets us register reducers for 
// actions that were created outside the current slice (such as async thunk actions).

// builder.addCase(action, reducer) means: "When this action is dispatched, execute this reducer function."