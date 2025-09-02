import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { toggleLike, deletePost } from './postsSlice';

function PostList() {
    const posts = useSelector((s) => s.posts.list);
    const dispatch = useDispatch();

    if(!posts.length) return <p>아직 게시물이 업성요. 상단의 <b>새 글</b>을 눌러 작성해보세요.</p>

    return(
        <div style={{display:'grid', gap:16}}>
            {posts.map((p) => (
                <article key={p.id} style={{border:'1px solid #eee', borderRadius:12, padding:16}}>
                    <h3 style={{margin:'0 0 8px'}}>
                        <Link to={`/posts/${p.id}`}>{p.title}</Link>
                    </h3>
                    <p style={{margin:'0 0 8px', color:'#666'}}>{p.body.slice(0, 120)}{p.body.length>120?'...':''}</p>
                    <div style={{display:'flex', gap:12, fontSize:14,color:'#777'}}>
                        <span>by {p.author}</span>
                        <span>· {dayjs(p.createdAt).format('YYYY-MM-DD HH:mm')}</span>
                        {p.updatedAt && <span>(수정됨)</span>}
                    </div>
                    <div style={{marginTop:10, display:'flex', gap:8}}>
                        <button onClick={() => dispatch(toggleLike(p.id))}>👍 {p.likes}</button>
                        <Link to={`/posts/${p.id}`}>자세히</Link>
                        <button onClick={()=> dispatch(deletePost(p.id))}>삭제</button>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default PostList;