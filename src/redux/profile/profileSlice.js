import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: false,
}

export const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    
    // incrementByAmount: (state, action) => {
    //   state.value += action.payload
    // },

    toggleLogin: (state) => {
          state.value = !state.value;
        },
  },
})

// Action creators are generated for each case reducer function
export const { toggleLogin } = profileSlice.actions

export default profileSlice.reducer


/// what is state and action when to use , useSelector and useDispatch
//what is store in redux 
// what is slice 
// what is feature  and slice