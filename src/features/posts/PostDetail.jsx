import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { deletePost, toggleLike } from "./postsSlice";

function PostDetail() {
    const {id} = useParams();
    const post = useSelector((s) => s.posts.list.find((p) => p.id === id));
    const dispatch = useDispatch();
    const navigate = useNavigate();

    if (!post) return <p>게시물을 찾을 수 없습니다.</p>;

    return (
        <article>
            <h2>{post.title}</h2>
            <div style={{color:'#777', marginBottom:12}}>
                by {post.author} · {dayjs(post.createdAt).format('YYYY-MM-DD HH:mm')}
                {post.updatedAt && <span>(수정 {dayjs(post.updatedAt).format('MM-DD HH:mm')})</span>}
            </div>
            <p style={{whiteSpace:'pre-wrap'}}>{post.body}</p>

            <div style={{display:'flex', gap:8, marginTop:16}}>
                <button onClick={() => dispatch(toggleLike(post.id))}>👍 {post.likes}</button>
                <Link to={`/edit/${post.id}`}>수정</Link>
                <button onClick={()=> {dispatch(deletePost(post.id)); navigate('/');}}>삭제</button>
                <Link to = '/'>목록</Link>
            </div>
        </article>
    );
}

export default PostDetail;