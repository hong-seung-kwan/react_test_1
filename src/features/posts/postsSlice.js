import {createSlice, nanoid} from '@reduxjs/toolkit';
import dayjs from 'dayjs';

const postsSlice = createSlice({
    name: 'posts',
    initialState: {
        list: [
            {
                id: 'p1',
                title: '진범용은 돼지',
                body: '진범용이 돼지인 이유를 게시물로 설명하시오',
                author: '돼범용!!',
                likes: 100,
                createdAt: dayjs().subtract(1,'day').toISOString(),
                updatedAt: null,
            },
        ],
    },
    reducers: {
        addPost: {
            reducer(state, action) {
                state.list.unshift(action.payload);
            },
            prepare({title,body,author}) {
                return {
                    payload: {
                        id: nanoid(),
                        title,
                        body,
                        author: author || 'anonymous',
                        likes: 0,
                        createdAt: dayjs().toISOString(),
                        updatedAt: null,
                    },
                };
            },
        },
        updatePost(state, action) {
            const {id, title, body} = action.payload;
            const target = state.list.find((p) => p.id === id);
            if(target) {
                target.title = title;
                target.body = body;
                target.updatedAt = dayjs().toISOString();
            }
        },
        deletePost(state, action) {
            state.list = state.list.filter((p) => p.id !== action.payload);
        },
        toggleLike(state,action) {
            const target = state.list.find((p) => p.id === action.payload);
            if(target) target.likes += 1;
        },
    },
});

export const {addPost, updatePost, deletePost,toggleLike} = postsSlice.actions;
export default postsSlice.reducer;