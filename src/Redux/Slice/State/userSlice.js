import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    user: {
        name: "",
        email: "",
        phone: "",
        password: "",
    },
    users:[],
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser(state, action) {
            state.user={...state.user,...action.payload}
        },
        setUsers(state, action) {
            state.users = [...state.users, action.payload]
        },
        deleteUser(state,action){
            state.users =action.payload
        },
        editUser(state, action){
            state.users = action.payload
        }
    },
});

export const {setUser, setUsers, deleteUser, editUser } = userSlice.actions
export default userSlice.reducer