import {configureStore} from '@reduxjs/toolkit';
import todoReducer from '../assets/features/todo/todoslice';

export const store = configureStore({
    reducer: todoReducer
})