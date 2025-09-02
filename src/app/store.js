import {configureStore} from '@reduxjs/toolkit';
import postsReducer from '../features/posts/postsSlice';
import {loadState, saveState} from './persist';

const preloaded = loadState();

export const store = configureStore({
    reducer: {
        posts: postsReducer,
    },
    preloadedState: preloaded,
});

store.subscribe(() => {
    const {posts} = store.getState();
    saveState({posts});
});