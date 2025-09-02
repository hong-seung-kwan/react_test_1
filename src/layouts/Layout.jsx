import { Link, Outlet, NavLink} from 'react-router-dom';

function Layout() {
    return (
        <div style={{maxWidth:820, margin:'40px auto', padding:24}}>
            <header style={{display:'flex', justifyContent:'space-between',alignItems:'center',marginBottom: 24}}>
                <Link to="/" style={{textDecoration:'none'}}><h1>Mini Board</h1></Link>
                <nav style={{display: 'flex', gap: 12}}>
                    <NavLink to="/" end>목록</NavLink>
                    <NavLink to='/new'>새 글</NavLink>
                </nav>
            </header>
            <Outlet/>
            <footer style={{marginTop:32, opacity:.6}}>ⓒ {new Date().getFullYear()} Mini Board</footer>
        </div>
    );
}

export default Layout;