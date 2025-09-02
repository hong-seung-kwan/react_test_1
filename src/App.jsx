import { Routes, Route } from 'react-router-dom'; 
import PostDetail from './features/posts/PostDetail'; 
import './App.css'
import Layout from './layouts/Layout'
import PostList from './features/posts/PostList'
import PostForm from './features/posts/PostForm'

export default function App() {
  

  return (
    <Routes>
      <Route element={<Layout/>}>
        <Route index element={<PostList/>}/>
        <Route path="new" element={<PostForm/>}/>
        <Route path="posts/:id" element={<PostDetail/>} />
        <Route path="edit/:id" element={<PostForm/>} />
        <Route path="*" element={<p>404</p>} />
      </Route>
    </Routes>
  );
}