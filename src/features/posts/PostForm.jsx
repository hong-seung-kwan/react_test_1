import { useDispatch, useSelector } from 'react-redux';
import { addPost, updatePost } from './postsSlice';
import { useNavigate, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';

function PostForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {id} = useParams();
    const posts = useSelector((s) => s.posts.list);
    const editing = useMemo(() => posts.find(p => p.id === id), [id, posts]);

    const [title,setTitle] = useState(editing?.title || '');
    const [body,setBody] = useState(editing?.body || '');
    const [author, setAuthor] = useState(editing ? editing.author : '');

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!title.trim() || !body.trim()) return;

        if(editing) {
            dispatch(updatePost({id, title, body}));
            navigate(`/posts/${id}`);
        } else {
            dispatch(addPost({title, body, author}));
            navigate('/');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{display:'grid', gap:12}}>
            <h2>{editing ? '게시물 수정' : '새 게시물'}</h2>
            <input value={title} onChange={(e)=> setTitle(e.target.value)} placeholder='제목'/>
            <textarea rows={8} value={body} onChange={(e)=>setBody(e.target.value)} placeholder='본문'/>
            {!editing && (
                <input value={author} onChange={(e)=>setAuthor(e.target.value)}placeholder='작성자 (선택)'/>

            )}
            <div style={{display:'flex', gap:8}}>
                <button type='submit'>{editing ? '수정 완료' : '등록'}</button>
                <button type='button' onClick={() => navigate(-1)}>취소</button>
            </div>
        </form>
    );
}

export default PostForm;