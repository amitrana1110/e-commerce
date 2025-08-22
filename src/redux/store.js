import { configureStore } from '@reduxjs/toolkit'
import {persistStore, persistReducer} from 'redux-persist'
import { combineReducers } from 'redux'
import storage from 'redux-persist/lib/storage'
import profileReducer from "./profile/profileSlice"

const rootConfig = {
  key:"root",
  storage
}

const rootReducer = combineReducers({
  profile: profileReducer
})

const persistedReducer = persistReducer(rootConfig,rootReducer);

export const store = configureStore({reducer:persistedReducer});
export const persistor = persistStore(store);
